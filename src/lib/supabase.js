import { createClient } from '@supabase/supabase-js';

const RUNTIME_CFG_KEY = 'tm_supabase_runtime_cfg_v1';

export function getSupabaseConfig() {
  const envUrl = import.meta.env.VITE_SUPABASE_URL?.trim() || '';
  const envKey =
    import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim() ||
    import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ||
    '';

  if (envUrl && envKey) {
    return { url: envUrl, anonKey: envKey, source: 'env' };
  }

  try {
    const raw = window.localStorage.getItem(RUNTIME_CFG_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.url?.trim() && parsed?.anonKey?.trim()) {
        return {
          url: parsed.url.trim(),
          anonKey: parsed.anonKey.trim(),
          source: 'localStorage',
        };
      }
    }
  } catch {
    // ignore storage read error
  }

  return { url: '', anonKey: '', source: 'none' };
}

export function saveRuntimeSupabaseConfig({ url, anonKey }) {
  try {
    const cleanUrl = (url || '').trim();
    const cleanKey = (anonKey || '').trim();
    if (!cleanUrl || !cleanKey) {
      window.localStorage.removeItem(RUNTIME_CFG_KEY);
    } else {
      window.localStorage.setItem(
        RUNTIME_CFG_KEY,
        JSON.stringify({ url: cleanUrl, anonKey: cleanKey })
      );
    }
  } catch (err) {
    console.error('Gagal menyimpan konfigurasi Supabase:', err);
  }
}

export function buildSupabaseClient(config = getSupabaseConfig()) {
  if (!config?.url || !config?.anonKey) return null;
  try {
    return createClient(config.url, config.anonKey, {
      realtime: {
        params: {
          eventsPerSecond: 10,
        },
      },
    });
  } catch (err) {
    console.error('Gagal membuat Supabase client:', err);
    return null;
  }
}

// ============================================================================
// Data Mappers: App camelCase <-> Postgres snake_case
// ============================================================================
export function questionToRow(q, { includeFollowUpData = true } = {}) {
  const row = {
    id: Number(q.id),
    category_id: q.categoryId,
    category: q.category,
    question: q.question,
    input_type: q.inputType || 'text',
    options: Array.isArray(q.options) ? q.options : [],
    target_respondent: q.targetRespondent || 'Mas Aris/Mba Novi',
    selected_option: q.selectedOption || '',
    answer: q.answer || '',
    notes: q.notes || '',
    is_answered: Boolean(q.isAnswered),
    is_bookmarked: Boolean(q.isBookmarked),
    needs_follow_up: Boolean(q.needsFollowUp),
    is_custom: Boolean(q.isCustom),
    updated_at: q.updatedAt || new Date().toISOString(),
  };

  if (includeFollowUpData) {
    row.follow_up_data = {
      followUpAnswers: q.followUpAnswers || {},
      manualFollowUps: Array.isArray(q.manualFollowUps) ? q.manualFollowUps : [],
      branchHistory: Array.isArray(q.branchHistory) ? q.branchHistory : [],
    };
  }

  return row;
}

export function rowToQuestion(row, fallbackLocal = null) {
  const fu = row.follow_up_data && typeof row.follow_up_data === 'object' ? row.follow_up_data : null;
  return {
    id: Number(row.id),
    categoryId: row.category_id,
    category: row.category,
    question: row.question,
    inputType: row.input_type || 'text',
    options: Array.isArray(row.options) ? row.options : [],
    targetRespondent: row.target_respondent || 'Mas Aris/Mba Novi',
    selectedOption: row.selected_option || '',
    answer: row.answer || '',
    notes: row.notes || '',
    isAnswered: Boolean(row.is_answered),
    isBookmarked: Boolean(row.is_bookmarked),
    needsFollowUp: Boolean(row.needs_follow_up),
    isCustom: Boolean(row.is_custom),
    followUpAnswers: fu?.followUpAnswers ?? fallbackLocal?.followUpAnswers ?? {},
    manualFollowUps: Array.isArray(fu?.manualFollowUps)
      ? fu.manualFollowUps
      : fallbackLocal?.manualFollowUps ?? [],
    branchHistory: Array.isArray(fu?.branchHistory)
      ? fu.branchHistory
      : fallbackLocal?.branchHistory ?? [],
    updatedAt: row.updated_at || null,
  };
}

export function metadataToRow(meta) {
  return {
    id: 'toko-malik',
    interviewer_name: meta?.interviewerName || '',
    respondent_name: meta?.respondentName || 'Mas Aris/Mba Novi',
    respondent_role: meta?.respondentRole || 'Pemilik & Pengelola Toko Malik',
    interview_date: meta?.interviewDate || new Date().toISOString().split('T')[0],
    location: meta?.location || 'Toko Malik',
    thesis_title:
      meta?.thesisTitle ||
      'Perancangan Sistem Informasi Pengadaan, Stok, dan Penjualan Toko Malik',
    updated_at: new Date().toISOString(),
  };
}

export function rowToMetadata(row) {
  return {
    interviewerName: row.interviewer_name || '',
    respondentName: row.respondent_name || 'Mas Aris/Mba Novi',
    respondentRole: row.respondent_role || 'Pemilik & Pengelola Toko Malik',
    interviewDate: row.interview_date || new Date().toISOString().split('T')[0],
    location: row.location || 'Toko Malik',
    thesisTitle:
      row.thesis_title ||
      'Perancangan Sistem Informasi Pengadaan, Stok, dan Penjualan Toko Malik',
  };
}
