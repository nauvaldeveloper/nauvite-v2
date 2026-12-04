# Isi undangan dari chat klien

Tombol **Isi dari chat klien** di editor (khusus admin) mengisi form undangan dari balasan format data yang dikirim klien lewat WhatsApp. Yang membaca chatnya adalah aplikasi Claude milik admin (memakai langganan yang sudah dibayar), jadi tidak ada biaya tambahan.

## Pasang sekali: Project Claude "Nauvite Isi Data"

1. Buka editor undangan mana saja sebagai admin, klik **Isi dari chat klien**, lalu klik **Salin perintah untuk Project Claude**.
2. Buka **claude.ai** (atau aplikasi Claude di HP), pilih **Projects**, lalu **Create project**. Beri nama `Nauvite Isi Data`.
3. Di project itu, buka **Project instructions** (di HP: ikon pengaturan project), tempel perintah yang tadi disalin, lalu simpan.

Kalau format data atau isian editor berubah, ulangi langkah 1 dan 3 supaya perintahnya ikut terbaru.

## Setiap ada data klien

1. Di WhatsApp, salin seluruh balasan data dari klien.
2. Di project **Nauvite Isi Data**, buat chat baru, tempel, kirim. Claude membalas satu blok data.
3. Salin blok itu (tombol **Copy** di pojok blok kode).
4. Di editor undangan klien, klik **Isi dari chat klien**, tempel, klik **Isi form**.
5. Baca bagian **Perlu dicek**, periksa form, unggah foto, lalu tekan **Simpan**.

Isian yang sudah ada hanya diganti kalau klien menulis datanya. Foto tidak pernah disentuh.

## Opsional: tanpa salin-tempel ke Claude

Kalau suatu saat kunci Claude API dipasang (`ANTHROPIC_API_KEY`, lihat DEPLOY.md bagian Kunci AI), chat mentah dari WhatsApp bisa langsung ditempel di tombol yang sama tanpa lewat Project Claude. Ini ditagih terpisah dari langganan Claude, kira-kira beberapa ratus rupiah per chat.
