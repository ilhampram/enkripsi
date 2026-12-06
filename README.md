# 🔐 Web Kriptografi Teks (Enkripsi & Dekripsi)

Aplikasi web *client-side* sederhana untuk melakukan enkripsi dan dekripsi teks menggunakan kombinasi algoritma kriptografi klasik dan modern. Seluruh proses kriptografi berjalan langsung di browser pengguna (*stateless*) tanpa menggunakan *backend* maupun database.

🌐 **Live Demo:** [https://ilhampram.github.io/enkripsi/](https://ilhampram.github.io/enkripsi/)

---

## ✨ Fitur Utama

- **3 Metode Kriptografi:** Mendukung algoritma Substitusi, Transposisi, dan Simetris Modern dalam satu antarmuka.
- **100% Client-Side & Zero-Database:** Teks dan kunci diproses langsung di memori browser menggunakan JavaScript dan Web Crypto API.
- **Swap Input/Output (⇄):** Memindahkan hasil *ciphertext* langsung ke kotak *input* untuk pengujian dekripsi instan.
- **Dynamic Key Validation:** Penyesuaian otomatis aturan dan format kunci sesuai metode yang dipilih.
- **Real-time Counter & One-Click Copy:** Penghitung jumlah karakter otomatis serta tombol salin cepat.

---

## 🛡️ Metode Kriptografi yang Digunakan

1. **Vigenère Cipher *(Kriptografi Klasik - Substitusi)***
   - Mengenkripsi teks alfabet dengan menggeser huruf berdasarkan deretan huruf pada kata kunci (*polyalphabetic substitution*).
   - **Format Kunci:** Huruf alfabet (`A–Z`).

2. **Rail Fence Cipher *(Kriptografi Klasik - Transposisi)***
   - Mengacak posisi karakter pesan asli dengan menyusunnya secara zig-zag ke dalam sejumlah baris/rel (*rail*), lalu membacanya per baris.
   - **Format Kunci:** Angka bulat minimal `2` (jumlah baris/rel).

3. **AES-256-GCM *(Kriptografi Modern - Simetris)***
   - Standar enkripsi modern menggunakan **Web Crypto API** bawaan browser (`window.crypto.subtle`).
   - Menggunakan **PBKDF2** (SHA-256, 100.000 iterasi) dengan *Salt* acak (16 byte) dan *IV* acak (12 byte), lalu mengemas hasilnya dalam format Base64 agar dapat didekripsi kembali tanpa penyimpanan server.
   - **Format Kunci:** Karakter bebas (*password*).

---

## 🛠️ Teknologi yang Digunakan

- **HTML5** — Struktur antarmuka halaman web.
- **CSS3** — Styling antarmuka responsif (*Neo-Brutalism / Technical Utility*).
- **Vanilla JavaScript (ES6+)** — Logika algoritma klasik dan integrasi **Web Crypto API**.

---

## 🚀 Cara Menjalankan Secara Lokal

1. *Clone* repositori ini:
   ```bash
   git clone [https://github.com/USERNAME_GITHUB/enkripsi.git](https://github.com/USERNAME_GITHUB/enkripsi.git)
