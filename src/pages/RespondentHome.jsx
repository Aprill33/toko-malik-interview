import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ClipboardCheck,
  Play,
  User,
  Sparkles,
  MousePointerClick,
  ShieldCheck,
  FileCheck2,
  GitBranch,
  HelpCircle,
} from 'lucide-react';
import { useInterview } from '../context/InterviewContext';
import FadeContent from '../components/reactbits/FadeContent';
import BlurText from '../components/reactbits/BlurText';
import ShinyText from '../components/reactbits/ShinyText';
import Magnet from '../components/reactbits/Magnet';
import FloatingParticles from '../components/reactbits/FloatingParticles';
import CircularProgress from '../components/CircularProgress';
import CategoryCard from '../components/CategoryCard';

function getMilestoneMessage(pct) {
  if (pct === 0) return 'Siap Dimulai!';
  if (pct < 30) return 'Awal yang Bagus!';
  if (pct < 70) return 'Separuh Perjalanan!';
  if (pct < 100) return 'Hampir Selesai!';
  return 'Luar Biasa! Lengkap!';
}

export default function RespondentHome() {
  const navigate = useNavigate();
  const { stats, metadata, setMetadata } = useInterview();

  const hasStarted = stats.answered > 0;
  const targetQuestionId = hasStarted ? stats.firstUnanswered : 1;
  const completedTopics = stats.byCategory.filter((c) => c.total > 0 && c.answered === c.total).length;

  return (
    <FadeContent className="space-y-6 pb-8 sm:space-y-8 sm:pb-12">
      {/* Interactive Sky-Blue & White Luminous Hero */}
      <section className="animate-aurora relative overflow-hidden rounded-3xl border-2 border-[#BAE6FD] bg-gradient-to-br from-[#E0F2FE] via-[#FFFFFF] to-[#CFFAFE] p-4.5 shadow-xl shadow-sky-500/12 sm:rounded-[2.25rem] sm:p-9 lg:p-11 dark:border-[#1E4270] dark:from-[#0C2242] dark:via-[#0D1E38] dark:to-[#0C334D]">
        <FloatingParticles />

        <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Greeting & Interactive Name + CTA */}
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#7DD3FC] bg-white/90 px-4 py-1.5 text-xs font-bold shadow-xs backdrop-blur-md dark:border-[#1E4270] dark:bg-[#10284A]">
              <Sparkles className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#38BDF8]" />
              <ShinyText text="Wawancara Interaktif Toko Malik" />
            </div>

            <div className="space-y-2.5">
              <h1 className="text-2xl font-extrabold leading-[1.15] tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.5rem] dark:text-white">
                <BlurText text="Halo Mas Aris & Mba Novi!" delay={55} />
              </h1>
              <p className="max-w-xl text-sm font-medium leading-relaxed text-[#334155] sm:text-[15px] dark:text-[#CBD5E1]">
                Minta tolong bantuannya banget ya Mas/Mba buat jawab pertanyaan-pertanyaan di bawah
                ini untuk bahan Tugas Akhir aku. Kalau berkenan, boleh dijawab{' '}
                <strong className="font-extrabold text-[#0369A1] dark:text-[#7DD3FC]">
                  serinci mungkin
                </strong>{' '}
                sesuai kebiasaan sehari-hari di Toko Malik — makin detail ceritanya makin ngebantu
                banget buat aku! Jawabannya langsung kesimpan otomatis kok, jadi bisa diisi santai
                dan dicicil kapan aja.
              </p>
            </div>

            {/* Interactive Name Capsule */}
            <div className="max-w-md rounded-2xl border-2 border-[#BAE6FD] bg-white/95 px-3.5 py-2.5 shadow-xs backdrop-blur-sm transition focus-within:border-[#0284C7] focus-within:ring-4 focus-within:ring-[#38BDF8]/20 dark:border-[#1E4270] dark:bg-[#0B1B33]">
              <label
                htmlFor="respondent-name"
                className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#0369A1] dark:text-[#7DD3FC]"
              >
                <User className="h-3 w-3" />
                Nama Anda (Narasumber)
              </label>
              <input
                id="respondent-name"
                type="text"
                value={metadata?.respondentName || ''}
                onChange={(e) => setMetadata({ ...metadata, respondentName: e.target.value })}
                placeholder="Contoh: Mas Aris/Mba Novi"
                className="mt-0.5 w-full bg-transparent text-sm font-bold text-[#0F172A] placeholder-[#94A3B8] outline-none sm:text-base dark:text-white"
              />
            </div>

            {/* Magnetic Primary CTA */}
            <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
              <Magnet magnetStrength={7} padding={24} className="w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => navigate(`/interview?q=${targetQuestionId}`)}
                  className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#06B6D4] px-5 py-3 text-xs font-extrabold text-white shadow-lg shadow-sky-500/30 transition hover:brightness-105 active:scale-[0.98] sm:w-auto sm:px-6 sm:py-3.5 sm:text-sm"
                >
                  <Play className="h-4 w-4 shrink-0 fill-current" />
                  <span>
                    {hasStarted
                      ? `Lanjutkan Menjawab (No. ${targetQuestionId})`
                      : 'Mulai Menjawab Pertanyaan'}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
              </Magnet>

              <button
                type="button"
                onClick={() => navigate('/summary')}
                className="flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-2xl border-2 border-[#0284C7] bg-white px-4 py-3 text-xs font-extrabold text-[#0369A1] shadow-xs transition hover:-translate-y-0.5 hover:bg-[#F0F9FF] sm:w-auto sm:px-5 sm:py-3.5 sm:text-sm dark:border-[#38BDF8] dark:bg-[#0D213D] dark:text-[#7DD3FC]"
              >
                <ClipboardCheck className="h-4 w-4 shrink-0" />
                Jawaban Saya ({stats.answered})
              </button>
            </div>
          </div>

          {/* Right Interactive Circular Progress Pod */}
          <div className="lg:col-span-5">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="glass-card mx-auto max-w-sm rounded-[2rem] p-6 text-center shadow-xl shadow-sky-500/15"
            >
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#E0F2FE] px-3 py-1 text-xs font-extrabold text-[#0369A1] dark:bg-[#102E54] dark:text-[#7DD3FC]">
                {getMilestoneMessage(stats.percentage)}
              </div>

              <div className="my-2 flex justify-center">
                <CircularProgress percentage={stats.percentage} size={136} strokeWidth={12} label="Terisi" />
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="rounded-2xl bg-[#F0F9FF] p-3 dark:bg-[#122847]">
                  <div className="text-lg font-extrabold text-[#0284C7] dark:text-[#38BDF8]">
                    {stats.answered}
                  </div>
                  <div className="text-[11px] font-bold text-[#475569] dark:text-[#94A3B8]">
                    Dijawab
                  </div>
                </div>
                <div className="rounded-2xl bg-[#ECFEFF] p-3 dark:bg-[#0F2F3E]">
                  <div className="text-lg font-extrabold text-[#0891B2] dark:text-[#22D3EE]">
                    {stats.unanswered}
                  </div>
                  <div className="text-[11px] font-bold text-[#475569] dark:text-[#94A3B8]">
                    Tersisa
                  </div>
                </div>
                <div className="rounded-2xl bg-[#ECFDF5] p-3 dark:bg-[#0E2F2C]">
                  <div className="text-lg font-extrabold text-[#0D9488] dark:text-[#2DD4BF]">
                    {completedTopics}/8
                  </div>
                  <div className="text-[11px] font-bold text-[#475569] dark:text-[#94A3B8]">
                    Topik
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Panduan Cara Menjawab untuk Narasumber */}
      <section className="glass-card rounded-3xl p-4.5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0284C7] to-[#06B6D4] text-white shadow-xs">
              <HelpCircle className="h-4.5 w-4.5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-[#0F172A] sm:text-lg dark:text-white">
                Tips Singkat Sebelum Menjawab
              </h2>
              <p className="text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
                Santai aja pakai bahasa sehari-hari ya Mas/Mba, yang penting diceritain serinci mungkin.
              </p>
            </div>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-extrabold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
            Bisa dicicil &amp; lanjut besok
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              step: '1. Jawab Serinci Mungkin',
              title: 'Ceritain Detailnya Ya',
              desc: 'Pilih opsi yang pas, lalu boleh banget tambahin cerita lengkapnya (contoh barang, alur biasa di toko, atau kendalanya).',
              icon: MousePointerClick,
              grad: 'from-[#0284C7] to-[#38BDF8]',
            },
            {
              step: '2. Pertanyaan Tambahan',
              title: 'Bantu Isi Juga Ya',
              desc: 'Kalau setelah pilih jawaban muncul pertanyaan lanjutan di bawahnya, tolong diisi juga ya biar infonya makin lengkap.',
              icon: GitBranch,
              grad: 'from-[#0891B2] to-[#22D3EE]',
            },
            {
              step: '3. Nggak Harus Sekaligus',
              title: 'Otomatis Kesimpan',
              desc: 'Capek atau lagi ramai pembeli? Tutup aja dulu, jawabannya langsung kesimpan otomatis dan bisa dilanjut nanti.',
              icon: ShieldCheck,
              grad: 'from-[#0D9488] to-[#2DD4BF]',
            },
            {
              step: '4. Beres Deh!',
              title: 'Langsung Masuk ke Aku',
              desc: 'Jawabannya otomatis langsung masuk ke aku, nggak perlu kirim file apa-apa lagi. Makasih banyak ya Mas/Mba!',
              icon: FileCheck2,
              grad: 'from-[#2563EB] to-[#60A5FA]',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="flex items-start gap-3 rounded-2xl border border-[#BAE6FD] bg-[#F8FCFF] p-3.5 transition hover:-translate-y-0.5 hover:border-[#0284C7] dark:border-[#1E4270] dark:bg-[#0D1F38]"
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm ${item.grad}`}
                >
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <div>
                  <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
                    {item.step}
                  </div>
                  <h3 className="text-xs font-extrabold text-[#0F172A] sm:text-sm dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-[11.5px] font-medium leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 8 Interactive Spotlight Topic Cards */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-[#0F172A] dark:text-white">
              Pilih Topik Pertanyaan
            </h2>
            <p className="mt-0.5 text-sm font-medium text-[#475569] dark:text-[#CBD5E1]">
              Arahkan kursor dan klik salah satu dari 8 topik di bawah untuk langsung menjawab.
            </p>
          </div>
          <span className="rounded-full bg-[#E0F2FE] px-3.5 py-1 text-xs font-extrabold text-[#0369A1] dark:bg-[#102E54] dark:text-[#7DD3FC]">
            Total {stats.total} Pertanyaan
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.byCategory.map((cat) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              onClick={() => navigate(`/interview?q=${cat.firstQuestionId || 1}`)}
            />
          ))}
        </div>
      </section>
    </FadeContent>
  );
}
