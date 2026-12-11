import React, {
  createContext,
  useContext,
  useMemo,
  useState,
  useCallback,
  useEffect,
  useRef,
} from 'react';
import { CATEGORIES, INITIAL_QUESTIONS } from '../data/questions';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  buildSupabaseClient,
  getSupabaseConfig,
  saveRuntimeSupabaseConfig,
  questionToRow,
  rowToQuestion,
  metadataToRow,
  rowToMetadata,
} from '../lib/supabase';

const InterviewContext = createContext(null);

const DEFAULT_METADATA = {
  interviewerName: '',
  respondentName: 'Mas Aris/Mba Novi',
  respondentRole: 'Pemilik & Pengelola Toko Malik',
  interviewDate: new Date().toISOString().split('T')[0],
  location: 'Toko Malik',
  thesisTitle: 'Perancangan Sistem Informasi Pengadaan, Stok, dan Penjualan Toko Malik',
};

export function InterviewProvider({ children }) {
  const [questions, setQuestions] = useLocalStorage('tm_interview_questions_v1', INITIAL_QUESTIONS);
  const [metadata, setMetadataState] = useLocalStorage('tm_interview_metadata_v1', DEFAULT_METADATA);
  const [darkMode, setDarkMode] = useLocalStorage('tm_interview_dark_mode_v1', false);
  const [lastQuestionId, setLastQuestionId] = useLocalStorage('tm_interview_last_q_v1', 1);

  // Admin / Researcher Auth (LocalStorage)
  const [researcherAccount, setResearcherAccount] = useLocalStorage('tm_researcher_account_v1', null);
  const [researcherSession, setResearcherSession] = useLocalStorage('tm_researcher_session_v1', null);

  // Supabase Real-Time Connection State
  const [dbConfigVersion, setDbConfigVersion] = useState(0);
  const [syncStatus, setSyncStatus] = useState('offline'); // 'offline' | 'connecting' | 'live' | 'syncing' | 'error'
  const [syncError, setSyncError] = useState('');
  const [lastSyncedAt, setLastSyncedAt] = useState(null);

  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [toasts, setToasts] = useState([]);

  const isResearcher = Boolean(researcherSession && researcherAccount);
  const isRespondent = !isResearcher;
  const role = isResearcher ? 'researcher' : 'respondent';

  // Keep refs so realtime callbacks always read fresh values without resubscribing
  const isResearcherRef = useRef(isResearcher);
  const questionsRef = useRef(questions);
  const metadataRef = useRef(metadata);
  const recentLocalWriteRef = useRef(new Map()); // questionId -> timestamp
  const lastLiveToastRef = useRef(0);
  const supportsFollowUpColRef = useRef(true);

  useEffect(() => {
    isResearcherRef.current = isResearcher;
  }, [isResearcher]);

  useEffect(() => {
    questionsRef.current = questions;
  }, [questions]);

  useEffect(() => {
    metadataRef.current = metadata;
  }, [metadata]);

  const supabaseConfig = useMemo(() => getSupabaseConfig(), [dbConfigVersion]);
  const supabase = useMemo(() => buildSupabaseClient(supabaseConfig), [supabaseConfig]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // ============================================================================
  // Supabase Sync Helpers (Optimistic UI + Background Cloud Sync)
  // ============================================================================
  const markLocalWrite = (questionId) => {
    recentLocalWriteRef.current.set(Number(questionId), Date.now());
  };

  const syncQuestionUpsert = useCallback(
    async (questionObj) => {
      if (!supabase) return;
      try {
        setSyncStatus('syncing');
        markLocalWrite(questionObj.id);
        let { error } = await supabase
          .from('interview_questions')
          .upsert(
            questionToRow(questionObj, { includeFollowUpData: supportsFollowUpColRef.current }),
            { onConflict: 'id' }
          );

        // Graceful fallback if user has not yet added follow_up_data column in Supabase
        if (error && /follow_up_data/i.test(error.message || '')) {
          supportsFollowUpColRef.current = false;
          const retry = await supabase
            .from('interview_questions')
            .upsert(questionToRow(questionObj, { includeFollowUpData: false }), { onConflict: 'id' });
          error = retry.error;
        }

        if (error) throw error;
        setSyncStatus('live');
        setSyncError('');
        setLastSyncedAt(new Date().toISOString());
      } catch (err) {
        console.error('Supabase upsert question error:', err);
        setSyncStatus('error');
        setSyncError(err.message || 'Gagal menyinkronkan jawaban ke database.');
      }
    },
    [supabase]
  );

  const syncAllQuestionsToCloud = useCallback(
    async (listToPush) => {
      if (!supabase) return false;
      try {
        setSyncStatus('syncing');
        const rows = listToPush.map((q) =>
          questionToRow(q, { includeFollowUpData: supportsFollowUpColRef.current })
        );
        rows.forEach((r) => markLocalWrite(r.id));
        let { error } = await supabase
          .from('interview_questions')
          .upsert(rows, { onConflict: 'id' });

        if (error && /follow_up_data/i.test(error.message || '')) {
          supportsFollowUpColRef.current = false;
          const fallbackRows = listToPush.map((q) =>
            questionToRow(q, { includeFollowUpData: false })
          );
          const retry = await supabase
            .from('interview_questions')
            .upsert(fallbackRows, { onConflict: 'id' });
          error = retry.error;
        }

        if (error) throw error;
        setSyncStatus('live');
        setSyncError('');
        setLastSyncedAt(new Date().toISOString());
        return true;
      } catch (err) {
        console.error('Supabase bulk upsert error:', err);
        setSyncStatus('error');
        setSyncError(err.message || 'Gagal mengunggah seluruh data ke Supabase.');
        return false;
      }
    },
    [supabase]
  );

  const syncQuestionDelete = useCallback(
    async (questionId) => {
      if (!supabase) return;
      try {
        setSyncStatus('syncing');
        markLocalWrite(questionId);
        const { error } = await supabase
          .from('interview_questions')
          .delete()
          .eq('id', Number(questionId));
        if (error) throw error;
        setSyncStatus('live');
        setLastSyncedAt(new Date().toISOString());
      } catch (err) {
        console.error('Supabase delete error:', err);
        setSyncStatus('error');
        setSyncError(err.message || 'Gagal menghapus pertanyaan di database.');
      }
    },
    [supabase]
  );

  const syncMetadataUpsert = useCallback(
    async (metaObj) => {
      if (!supabase) return;
      try {
        const { error } = await supabase
          .from('interview_metadata')
          .upsert(metadataToRow(metaObj), { onConflict: 'id' });
        if (error) throw error;
        setLastSyncedAt(new Date().toISOString());
      } catch (err) {
        console.error('Supabase metadata sync error:', err);
      }
    },
    [supabase]
  );

  // Pull latest from Supabase (or auto-seed 78 questions if DB is fresh & empty)
  const pullFromCloud = useCallback(
    async ({ silent = false } = {}) => {
      if (!supabase) return false;
      try {
        setSyncStatus('connecting');
        const [qRes, mRes] = await Promise.all([
          supabase.from('interview_questions').select('*').order('id', { ascending: true }),
          supabase.from('interview_metadata').select('*').eq('id', 'toko-malik').maybeSingle(),
        ]);

        if (qRes.error) throw qRes.error;
        if (mRes.error) throw mRes.error;

        if (!qRes.data || qRes.data.length === 0) {
          // Database table is empty — seed automatically with current questions (78 default + any local answers)
          const seedList =
            questionsRef.current.length > 0 ? questionsRef.current : INITIAL_QUESTIONS;
          await syncAllQuestionsToCloud(seedList);
          await syncMetadataUpsert(metadataRef.current);
          if (!silent) {
            addToast('Database kosong — 78 pertanyaan Toko Malik otomatis diunggah!', 'success');
          }
        } else {
          const localMap = Object.fromEntries(questionsRef.current.map((q) => [q.id, q]));
          const mapped = qRes.data.map((row) => rowToQuestion(row, localMap[Number(row.id)]));
          setQuestions(mapped);
          if (mRes.data) {
            setMetadataState((prev) => ({ ...prev, ...rowToMetadata(mRes.data) }));
          }
          setSyncStatus('live');
          setSyncError('');
          setLastSyncedAt(new Date().toISOString());
          if (!silent) {
            addToast('Data berhasil disinkronkan dari database Supabase!', 'success');
          }
        }
        return true;
      } catch (err) {
        console.error('Supabase initial load error:', err);
        setSyncStatus('error');
        setSyncError(
          err.message || 'Gagal terhubung ke Supabase. Pastikan tabel sudah dibuat via SQL Editor.'
        );
        if (!silent) {
          addToast('Gagal terhubung ke Supabase. Periksa URL, Anon Key, atau tabel SQL.', 'error');
        }
        return false;
      }
    },
    [supabase, setQuestions, setMetadataState, syncAllQuestionsToCloud, syncMetadataUpsert, addToast]
  );

  // Subscribe to Supabase Realtime Postgres Changes
  useEffect(() => {
    if (!supabase) {
      setSyncStatus('offline');
      setSyncError('');
      return undefined;
    }

    let cancelled = false;
    pullFromCloud({ silent: true });

    const channel = supabase
      .channel('toko-malik-realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'interview_questions' },
        (payload) => {
          if (cancelled) return;

          if (payload.eventType === 'DELETE') {
            const deletedId = Number(payload.old?.id);
            if (!deletedId) return;
            setQuestions((prev) => prev.filter((q) => q.id !== deletedId));
            setLastSyncedAt(new Date().toISOString());
            return;
          }

          if (payload.new) {
            const localExisting = questionsRef.current.find((q) => q.id === Number(payload.new.id));
            const incoming = rowToQuestion(payload.new, localExisting);
            const lastLocalTs = recentLocalWriteRef.current.get(incoming.id) || 0;
            const isOwnEcho = Date.now() - lastLocalTs < 1800;

            setQuestions((prev) => {
              const exists = prev.some((q) => q.id === incoming.id);
              if (exists) {
                return prev.map((q) => (q.id === incoming.id ? incoming : q));
              }
              return [...prev, incoming].sort((a, b) => a.id - b.id);
            });
            setLastSyncedAt(new Date().toISOString());

            // Show live notification to Admin when Narasumber submits/updates an answer from another device!
            if (isResearcherRef.current && !isOwnEcho) {
              const now = Date.now();
              if (now - lastLiveToastRef.current > 3500) {
                lastLiveToastRef.current = now;
                addToast(
                  `Update real-time masuk pada Pertanyaan #${incoming.id}!`,
                  'info'
                );
              }
            }
          }
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'interview_metadata' },
        (payload) => {
          if (cancelled || !payload.new) return;
          setMetadataState((prev) => ({ ...prev, ...rowToMetadata(payload.new) }));
          setLastSyncedAt(new Date().toISOString());
        }
      )
      .subscribe((status) => {
        if (cancelled) return;
        if (status === 'SUBSCRIBED') {
          setSyncStatus('live');
          setSyncError('');
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          setSyncStatus('error');
          setSyncError('Koneksi Realtime terputus. Cek koneksi internet atau konfigurasi Supabase.');
        }
      });

    return () => {
      cancelled = true;
      supabase.removeChannel(channel);
    };
  }, [supabase, pullFromCloud, setQuestions, setMetadataState, addToast]);

  // Wrapped metadata setter that also syncs to Supabase
  const setMetadata = useCallback(
    (updater) => {
      setMetadataState((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        syncMetadataUpsert(next);
        return next;
      });
    },
    [setMetadataState, syncMetadataUpsert]
  );

  // Runtime Supabase configuration update (from Settings)
  const updateSupabaseConfig = useCallback(
    ({ url, anonKey }) => {
      saveRuntimeSupabaseConfig({ url, anonKey });
      setDbConfigVersion((v) => v + 1);
      if (url && anonKey) {
        addToast('Menghubungkan ke database Supabase Real-Time...', 'info');
      } else {
        addToast('Koneksi Supabase dilepas. Beralih ke Mode Lokal.', 'info');
      }
    },
    [addToast]
  );

  // ============================================================================
  // Admin Auth Actions (LocalStorage)
  // ============================================================================
  const registerResearcher = useCallback(
    ({ username, password, displayName }) => {
      const cleanUser = username.trim().toLowerCase();
      const cleanName = displayName.trim() || username.trim();
      if (!cleanUser || cleanUser.length < 3) {
        return { ok: false, error: 'Username minimal 3 karakter.' };
      }
      if (!password || password.length < 4) {
        return { ok: false, error: 'Password minimal 4 karakter.' };
      }
      const account = {
        username: cleanUser,
        password,
        displayName: cleanName,
        createdAt: new Date().toISOString(),
      };
      setResearcherAccount(account);
      setResearcherSession({
        username: cleanUser,
        displayName: cleanName,
        loggedInAt: new Date().toISOString(),
      });
      setMetadata((prev) => ({
        ...prev,
        interviewerName: prev.interviewerName || cleanName,
      }));
      setLoginModalOpen(false);
      addToast(`Akun Admin "${cleanName}" dibuat & berhasil masuk!`, 'success');
      return { ok: true };
    },
    [setResearcherAccount, setResearcherSession, setMetadata, addToast]
  );

  const loginResearcher = useCallback(
    ({ username, password }) => {
      if (!researcherAccount) {
        return { ok: false, error: 'Belum ada akun admin terdaftar. Silakan buat akun terlebih dahulu.' };
      }
      const cleanUser = username.trim().toLowerCase();
      if (cleanUser !== researcherAccount.username || password !== researcherAccount.password) {
        return { ok: false, error: 'Username atau password salah. Coba periksa kembali.' };
      }
      setResearcherSession({
        username: researcherAccount.username,
        displayName: researcherAccount.displayName,
        loggedInAt: new Date().toISOString(),
      });
      setLoginModalOpen(false);
      addToast(`Selamat datang kembali, ${researcherAccount.displayName}!`, 'success');
      return { ok: true };
    },
    [researcherAccount, setResearcherSession, addToast]
  );

  const logoutResearcher = useCallback(() => {
    setResearcherSession(null);
    addToast('Keluar dari Panel Admin. Sekarang dalam tampilan Narasumber.', 'info');
  }, [setResearcherSession, addToast]);

  const updateResearcherCredentials = useCallback(
    ({ currentPassword, newUsername, newDisplayName, newPassword }) => {
      if (!researcherAccount) {
        return { ok: false, error: 'Akun admin tidak ditemukan.' };
      }
      if (currentPassword !== researcherAccount.password) {
        return { ok: false, error: 'Password saat ini tidak sesuai.' };
      }
      const cleanUser = (newUsername || researcherAccount.username).trim().toLowerCase();
      const cleanName = (newDisplayName || researcherAccount.displayName).trim();
      const finalPassword = newPassword ? newPassword : researcherAccount.password;

      if (cleanUser.length < 3) {
        return { ok: false, error: 'Username minimal 3 karakter.' };
      }
      if (finalPassword.length < 4) {
        return { ok: false, error: 'Password baru minimal 4 karakter.' };
      }

      const updated = {
        ...researcherAccount,
        username: cleanUser,
        displayName: cleanName,
        password: finalPassword,
      };
      setResearcherAccount(updated);
      setResearcherSession({
        username: cleanUser,
        displayName: cleanName,
        loggedInAt: new Date().toISOString(),
      });
      addToast('Kredensial akun Admin berhasil diperbarui!', 'success');
      return { ok: true };
    },
    [researcherAccount, setResearcherAccount, setResearcherSession, addToast]
  );

  // ============================================================================
  // Answer & Question Mutations (Synced to LocalStorage + Supabase Real-Time)
  // ============================================================================
  const updateAnswer = useCallback(
    (questionId, updates, { silent = false, toastMessage } = {}) => {
      let updatedItem = null;
      setQuestions((prev) =>
        prev.map((q) => {
          if (q.id !== questionId) return q;
          const next = { ...q, ...updates, updatedAt: new Date().toISOString() };
          if (updates.isAnswered === undefined) {
            const hasContent = Boolean(
              (next.answer && next.answer.trim().length > 0) ||
                (next.selectedOption && next.selectedOption.trim().length > 0)
            );
            next.isAnswered = hasContent;
          }
          updatedItem = next;
          return next;
        })
      );
      if (updatedItem) {
        syncQuestionUpsert(updatedItem);
      }
      if (!silent) {
        addToast(toastMessage || 'Jawaban berhasil disimpan', 'success');
      }
    },
    [setQuestions, syncQuestionUpsert, addToast]
  );

  const toggleAnswered = useCallback(
    (questionId) => {
      let updatedItem = null;
      setQuestions((prev) =>
        prev.map((q) => {
          if (q.id !== questionId) return q;
          updatedItem = { ...q, isAnswered: !q.isAnswered, updatedAt: new Date().toISOString() };
          return updatedItem;
        })
      );
      if (updatedItem) syncQuestionUpsert(updatedItem);
      addToast('Status jawaban diperbarui', 'info');
    },
    [setQuestions, syncQuestionUpsert, addToast]
  );

  const toggleBookmark = useCallback(
    (questionId) => {
      let nextState = false;
      let updatedItem = null;
      setQuestions((prev) =>
        prev.map((q) => {
          if (q.id !== questionId) return q;
          nextState = !q.isBookmarked;
          updatedItem = { ...q, isBookmarked: nextState, updatedAt: new Date().toISOString() };
          return updatedItem;
        })
      );
      if (updatedItem) syncQuestionUpsert(updatedItem);
      addToast(nextState ? 'Pertanyaan ditambahkan ke Bookmark' : 'Bookmark dihapus', 'info');
    },
    [setQuestions, syncQuestionUpsert, addToast]
  );

  const toggleFollowUp = useCallback(
    (questionId) => {
      let nextState = false;
      let updatedItem = null;
      setQuestions((prev) =>
        prev.map((q) => {
          if (q.id !== questionId) return q;
          nextState = !q.needsFollowUp;
          updatedItem = { ...q, needsFollowUp: nextState, updatedAt: new Date().toISOString() };
          return updatedItem;
        })
      );
      if (updatedItem) syncQuestionUpsert(updatedItem);
      addToast(
        nextState ? 'Ditandai untuk ditanyakan saat wawancara' : 'Tanda untuk ditanyakan dihapus',
        'info'
      );
    },
    [setQuestions, syncQuestionUpsert, addToast]
  );

  const clearAnswer = useCallback(
    (questionId) => {
      let updatedItem = null;
      setQuestions((prev) =>
        prev.map((q) => {
          if (q.id !== questionId) return q;
          updatedItem = {
            ...q,
            selectedOption: '',
            answer: '',
            notes: '',
            followUpAnswers: {},
            manualFollowUps: [],
            branchHistory: [],
            isAnswered: false,
            updatedAt: new Date().toISOString(),
          };
          return updatedItem;
        })
      );
      if (updatedItem) syncQuestionUpsert(updatedItem);
      addToast('Jawaban pada pertanyaan ini telah dihapus', 'warning');
    },
    [setQuestions, syncQuestionUpsert, addToast]
  );

  // ============================================================================
  // Dynamic Follow-Up Questions & Branch History Mutations
  // ============================================================================
  const updateFollowUpAnswer = useCallback(
    (parentQuestionId, followUpId, entry, { silent = true } = {}) => {
      let updatedItem = null;
      setQuestions((prev) =>
        prev.map((q) => {
          if (q.id !== parentQuestionId) return q;
          const prevMap = q.followUpAnswers || {};
          const nextMap = {
            ...prevMap,
            [followUpId]: {
              ...(prevMap[followUpId] || {}),
              ...entry,
              updatedAt: new Date().toISOString(),
            },
          };
          updatedItem = {
            ...q,
            followUpAnswers: nextMap,
            updatedAt: new Date().toISOString(),
          };
          return updatedItem;
        })
      );
      if (updatedItem) syncQuestionUpsert(updatedItem);
      if (!silent) {
        addToast('Jawaban pertanyaan lanjutan tersimpan', 'success');
      }
    },
    [setQuestions, syncQuestionUpsert, addToast]
  );

  const archiveBranchHistory = useCallback(
    (parentQuestionId, { fromOption, toOption, archivedAnswers }) => {
      if (!archivedAnswers || Object.keys(archivedAnswers).length === 0) return;
      let updatedItem = null;
      setQuestions((prev) =>
        prev.map((q) => {
          if (q.id !== parentQuestionId) return q;
          const prevHistory = Array.isArray(q.branchHistory) ? q.branchHistory : [];
          updatedItem = {
            ...q,
            branchHistory: [
              {
                id: `hist_${Date.now()}`,
                fromOption: fromOption || 'Jawaban sebelumnya',
                toOption: toOption || '-',
                archivedAt: new Date().toISOString(),
                answers: archivedAnswers,
              },
              ...prevHistory,
            ],
            updatedAt: new Date().toISOString(),
          };
          return updatedItem;
        })
      );
      if (updatedItem) syncQuestionUpsert(updatedItem);
      addToast('Jawaban lanjutan cabang sebelumnya disimpan ke Riwayat', 'info');
    },
    [setQuestions, syncQuestionUpsert, addToast]
  );

  const addManualFollowUp = useCallback(
    (parentQuestionId, { question: text, answer: ans = '' }) => {
      if (!text || !text.trim()) return;
      let updatedItem = null;
      setQuestions((prev) =>
        prev.map((q) => {
          if (q.id !== parentQuestionId) return q;
          const prevList = Array.isArray(q.manualFollowUps) ? q.manualFollowUps : [];
          updatedItem = {
            ...q,
            manualFollowUps: [
              ...prevList,
              {
                id: `mfu_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
                question: text.trim(),
                answer: ans.trim(),
                createdAt: new Date().toISOString(),
              },
            ],
            updatedAt: new Date().toISOString(),
          };
          return updatedItem;
        })
      );
      if (updatedItem) syncQuestionUpsert(updatedItem);
      addToast('Pertanyaan lanjutan manual ditambahkan', 'success');
    },
    [setQuestions, syncQuestionUpsert, addToast]
  );

  const updateManualFollowUp = useCallback(
    (parentQuestionId, manualId, updates) => {
      let updatedItem = null;
      setQuestions((prev) =>
        prev.map((q) => {
          if (q.id !== parentQuestionId) return q;
          const prevList = Array.isArray(q.manualFollowUps) ? q.manualFollowUps : [];
          updatedItem = {
            ...q,
            manualFollowUps: prevList.map((m) =>
              m.id === manualId ? { ...m, ...updates, updatedAt: new Date().toISOString() } : m
            ),
            updatedAt: new Date().toISOString(),
          };
          return updatedItem;
        })
      );
      if (updatedItem) syncQuestionUpsert(updatedItem);
    },
    [setQuestions, syncQuestionUpsert]
  );

  const deleteManualFollowUp = useCallback(
    (parentQuestionId, manualId) => {
      let updatedItem = null;
      setQuestions((prev) =>
        prev.map((q) => {
          if (q.id !== parentQuestionId) return q;
          const prevList = Array.isArray(q.manualFollowUps) ? q.manualFollowUps : [];
          updatedItem = {
            ...q,
            manualFollowUps: prevList.filter((m) => m.id !== manualId),
            updatedAt: new Date().toISOString(),
          };
          return updatedItem;
        })
      );
      if (updatedItem) syncQuestionUpsert(updatedItem);
      addToast('Pertanyaan lanjutan manual dihapus', 'warning');
    },
    [setQuestions, syncQuestionUpsert, addToast]
  );

  // Admin-only CRUD
  const addQuestion = useCallback(
    ({ categoryId, question, inputType = 'text', options = [], targetRespondent = 'Mas Aris/Mba Novi' }) => {
      if (!isResearcher) {
        addToast('Hanya Admin yang dapat menambahkan pertanyaan.', 'error');
        return null;
      }
      const cat = CATEGORIES.find((c) => c.id === categoryId) || CATEGORIES[0];
      let createdItem = null;
      setQuestions((prev) => {
        const maxId = prev.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0);
        createdItem = {
          id: maxId + 1,
          categoryId: cat.id,
          category: cat.name,
          question: question.trim(),
          inputType,
          options:
            inputType === 'yes_no'
              ? ['Ya', 'Tidak']
              : inputType === 'choice'
              ? options.filter((o) => o.trim().length > 0)
              : [],
          targetRespondent: targetRespondent.trim() || 'Mas Aris/Mba Novi',
          selectedOption: '',
          answer: '',
          notes: '',
          isAnswered: false,
          isBookmarked: false,
          needsFollowUp: false,
          isCustom: true,
          updatedAt: new Date().toISOString(),
        };
        return [...prev, createdItem];
      });
      if (createdItem) syncQuestionUpsert(createdItem);
      addToast('Pertanyaan baru berhasil ditambahkan', 'success');
      return createdItem?.id ?? null;
    },
    [isResearcher, setQuestions, syncQuestionUpsert, addToast]
  );

  const editQuestion = useCallback(
    (questionId, { categoryId, question, inputType, options, targetRespondent }) => {
      if (!isResearcher) {
        addToast('Hanya Admin yang dapat mengubah pertanyaan.', 'error');
        return;
      }
      const cat = CATEGORIES.find((c) => c.id === categoryId);
      let updatedItem = null;
      setQuestions((prev) =>
        prev.map((q) => {
          if (q.id !== questionId) return q;
          updatedItem = {
            ...q,
            categoryId: cat ? cat.id : q.categoryId,
            category: cat ? cat.name : q.category,
            question: question.trim(),
            inputType,
            options:
              inputType === 'yes_no'
                ? ['Ya', 'Tidak']
                : inputType === 'choice'
                ? options.filter((o) => o.trim().length > 0)
                : [],
            targetRespondent: targetRespondent?.trim() || q.targetRespondent,
            updatedAt: new Date().toISOString(),
          };
          return updatedItem;
        })
      );
      if (updatedItem) syncQuestionUpsert(updatedItem);
      addToast('Pertanyaan berhasil diperbarui', 'success');
    },
    [isResearcher, setQuestions, syncQuestionUpsert, addToast]
  );

  const deleteQuestion = useCallback(
    (questionId) => {
      if (!isResearcher) {
        addToast('Hanya Admin yang dapat menghapus pertanyaan.', 'error');
        return;
      }
      setQuestions((prev) => prev.filter((q) => q.id !== questionId));
      syncQuestionDelete(questionId);
      addToast('Pertanyaan berhasil dihapus', 'warning');
    },
    [isResearcher, setQuestions, syncQuestionDelete, addToast]
  );

  const resetAllAnswers = useCallback(() => {
    if (!isResearcher) {
      addToast('Hanya Admin yang dapat mereset seluruh jawaban.', 'error');
      return;
    }
    const cleared = questionsRef.current.map((q) => ({
      ...q,
      selectedOption: '',
      answer: '',
      notes: '',
      isAnswered: false,
      isBookmarked: false,
      needsFollowUp: false,
      updatedAt: new Date().toISOString(),
    }));
    setQuestions(cleared);
    setLastQuestionId(1);
    syncAllQuestionsToCloud(cleared);
    addToast('Seluruh jawaban wawancara telah direset', 'warning');
  }, [isResearcher, setQuestions, setLastQuestionId, syncAllQuestionsToCloud, addToast]);

  const resetDefaultQuestions = useCallback(async () => {
    if (!isResearcher) {
      addToast('Hanya Admin yang dapat memulihkan daftar pertanyaan.', 'error');
      return;
    }
    setQuestions(INITIAL_QUESTIONS);
    setLastQuestionId(1);
    if (supabase) {
      try {
        await supabase.from('interview_questions').delete().gt('id', 78);
        await syncAllQuestionsToCloud(INITIAL_QUESTIONS);
      } catch (err) {
        console.error('Error resetting Supabase questions:', err);
      }
    }
    addToast('Daftar 78 pertanyaan bawaan Toko Malik telah dipulihkan', 'info');
  }, [isResearcher, setQuestions, setLastQuestionId, supabase, syncAllQuestionsToCloud, addToast]);

  const importInterviewData = useCallback(
    (payload) => {
      if (!isResearcher) {
        addToast('Silakan login sebagai Admin untuk mengimpor data.', 'error');
        return false;
      }
      try {
        if (!payload || !Array.isArray(payload.questions)) {
          throw new Error('Format file JSON tidak valid.');
        }
        setQuestions(payload.questions);
        syncAllQuestionsToCloud(payload.questions);
        if (payload.metadata) {
          setMetadata((prev) => ({ ...prev, ...payload.metadata }));
        }
        addToast(`Berhasil mengimpor ${payload.questions.length} pertanyaan & jawaban`, 'success');
        return true;
      } catch (err) {
        addToast(err.message || 'Gagal mengimpor file JSON', 'error');
        return false;
      }
    },
    [isResearcher, setQuestions, syncAllQuestionsToCloud, setMetadata, addToast]
  );

  const pushLocalToCloud = useCallback(async () => {
    const ok = await syncAllQuestionsToCloud(questionsRef.current);
    await syncMetadataUpsert(metadataRef.current);
    if (ok) {
      addToast('Seluruh data lokal berhasil diunggah ke database Supabase!', 'success');
    }
    return ok;
  }, [syncAllQuestionsToCloud, syncMetadataUpsert, addToast]);

  const stats = useMemo(() => {
    const total = questions.length;
    const answered = questions.filter((q) => q.isAnswered).length;
    const unanswered = total - answered;
    const bookmarked = questions.filter((q) => q.isBookmarked).length;
    const followUp = questions.filter((q) => q.needsFollowUp).length;
    const customCount = questions.filter((q) => q.isCustom).length;
    const percentage = total > 0 ? Math.round((answered / total) * 100) : 0;

    const byCategory = CATEGORIES.map((cat) => {
      const items = questions.filter((q) => q.categoryId === cat.id);
      const catAnswered = items.filter((q) => q.isAnswered).length;
      const catPercent = items.length > 0 ? Math.round((catAnswered / items.length) * 100) : 0;
      return {
        ...cat,
        total: items.length,
        answered: catAnswered,
        unanswered: items.length - catAnswered,
        percentage: catPercent,
        firstQuestionId: items[0]?.id ?? null,
      };
    });

    const firstUnanswered = questions.find((q) => !q.isAnswered)?.id ?? questions[0]?.id ?? 1;

    return {
      total,
      answered,
      unanswered,
      bookmarked,
      followUp,
      customCount,
      percentage,
      byCategory,
      firstUnanswered,
    };
  }, [questions]);

  const value = {
    categories: CATEGORIES,
    questions,
    metadata,
    setMetadata,
    role,
    isResearcher,
    isRespondent,
    hasResearcherAccount: Boolean(researcherAccount),
    researcherAccount,
    researcherSession,
    loginModalOpen,
    setLoginModalOpen,
    registerResearcher,
    loginResearcher,
    logoutResearcher,
    updateResearcherCredentials,
    // Supabase Realtime state & controls
    isCloudConnected: Boolean(supabase),
    supabaseConfig,
    syncStatus,
    syncError,
    lastSyncedAt,
    updateSupabaseConfig,
    pullFromCloud,
    pushLocalToCloud,
    // UI state
    darkMode,
    setDarkMode,
    toggleDarkMode: () => setDarkMode((d) => !d),
    lastQuestionId,
    setLastQuestionId,
    globalSearch,
    setGlobalSearch,
    stats,
    toasts,
    addToast,
    dismissToast,
    updateAnswer,
    toggleAnswered,
    toggleBookmark,
    toggleFollowUp,
    clearAnswer,
    updateFollowUpAnswer,
    archiveBranchHistory,
    addManualFollowUp,
    updateManualFollowUp,
    deleteManualFollowUp,
    addQuestion,
    editQuestion,
    deleteQuestion,
    resetAllAnswers,
    resetDefaultQuestions,
    importInterviewData,
  };

  return <InterviewContext.Provider value={value}>{children}</InterviewContext.Provider>;
}

export function useInterview() {
  const ctx = useContext(InterviewContext);
  if (!ctx) {
    throw new Error('useInterview must be used within an InterviewProvider');
  }
  return ctx;
}
