# Panduan Menghubungkan Database Real-Time Supabase (Gratis)

Dengan menghubungkan aplikasi **Toko Malik Interview Guide** ke **Supabase**, setiap jawaban yang diketik oleh Mas Aris / Mba dari HP atau laptopnya akan **langsung muncul secara real-time (< 1 detik)** di layar Admin Anda — dan tetap tersimpan permanen untuk dilanjutkan keesokan harinya!

---

## Langkah 1: Buat Project Gratis di Supabase
1. Buka **https://supabase.com** lalu klik **Start your project** (bisa login langsung dengan akun GitHub atau Google).
2. Klik **New Project**.
3. Isi nama project, misalnya `toko-malik-wawancara`.
4. Buat password database (bebas, catat saja), pilih Region **Singapore (`ap-southeast-1`)** agar paling cepat dari Indonesia, lalu klik **Create new project**.
5. Tunggu sekitar 1–2 menit hingga project selesai disiapkan.

---

## Langkah 2: Buat Tabel & Aktifkan Real-Time (Cukup 1x Copy-Paste)
1. Di dashboard Supabase project Anda, klik menu **SQL Editor** di sidebar kiri.
2. Klik **New query**.
3. Buka file `supabase/schema.sql` di folder proyek ini, **salin (Copy) seluruh isinya**, lalu **tempel (Paste)** ke SQL Editor Supabase.
4. Klik tombol **Run** (pojok kanan bawah).
5. Pastikan muncul pesan **`Success. No rows returned`**.

> Anda tidak perlu mengisi 78 pertanyaan secara manual ke database! Saat aplikasi pertama kali terhubung, aplikasi akan **otomatis mengunggah (auto-seed) seluruh 78 pertanyaan Toko Malik** ke tabel `interview_questions`.

---

## Langkah 3: Ambil Project URL dan Anon Public Key
1. Di dashboard Supabase, klik **Project Settings** (ikon gerigi di pojok kiri bawah) → pilih **Data API** (atau **API** / **API Keys**).
2. Salin 2 nilai berikut:
   - **Project URL** — contoh: `https://abcdefghijkl.supabase.co`
   - **anon / public key** — teks panjang diawali `eyJhbGci...` (atau *Publishable key* `sb_publishable_...`)

---

## Langkah 4: Pasang ke Proyek Anda

### Cara A (Direkomendasikan — otomatis aktif di semua perangkat saat online):
1. Buat file baru bernama `.env` di folder utama proyek (sejajar dengan `package.json`), atau salin dari `.env.example`.
2. Isi dengan kunci dari Langkah 3:
   ```env
   VITE_SUPABASE_URL=https://abcdefghijkl.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIs...
   ```
3. Restart server (`Ctrl + C` lalu jalankan `pnpm dev`).
4. Login sebagai Admin → lihat di navbar atas akan muncul badge hijau **`Live DB`**!

### Cara B (Tes Cepat dari Menu Pengaturan):
1. Login sebagai Admin di website → buka menu **Pengaturan**.
2. Pada kotak **Database Real-Time (Supabase)**, tempel **Project URL** & **Anon Key**, lalu klik **Hubungkan Supabase**.

---

## Langkah 5: Agar Mas Aris Bisa Membuka Link dari HP-nya (Deploy Gratis ke Vercel)
Supaya Mas Aris bisa menjawab dari HP-nya kapan saja sementara Anda memantau dari laptop Anda secara real-time:
1. Upload folder proyek ini ke **GitHub** (file `.env` otomatis diabaikan oleh `.gitignore` sehingga aman).
2. Buka **https://vercel.com** → login dengan GitHub → klik **Add New Project** → pilih repository Anda.
3. Sebelum klik Deploy, buka bagian **Environment Variables** lalu tambahkan:
   - `VITE_SUPABASE_URL` = (isi Project URL Supabase Anda)
   - `VITE_SUPABASE_ANON_KEY` = (isi Anon Key Supabase Anda)
4. Klik **Deploy**. Dalam ~1 menit Anda mendapat link publik (misalnya `https://toko-malik-interview.vercel.app`).
5. Kirim link tersebut ke WhatsApp Mas Aris / Mba:
   - Mas Aris langsung masuk ke **tampilan Narasumber** yang simpel dan tinggal menjawab.
   - Anda buka link yang sama di laptop, klik **Login Admin**, dan **setiap jawaban Mas Aris langsung masuk secara real-time** di layar Anda!
