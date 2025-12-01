# 📖 Cara Penggunaan Aplikasi RoomBook FST

## 🚀 Menjalankan Aplikasi

1. **Install dependencies** (jika belum):
   ```bash
   npm install
   ```

2. **Jalankan aplikasi**:
   ```bash
   npm start
   ```

3. **Buka browser** di: `http://localhost:3000`

## 🎯 Fitur dan Cara Menggunakan

### 1. Dashboard - Melihat Ketersediaan Ruangan

**Lokasi**: Menu "Dashboard" atau "Booking Ruangan"

**Fitur**:
- Melihat semua ruangan yang tersedia
- Status ruangan real-time:
  - 🟢 **Tersedia** - Ruangan bisa dibooking
  - 🔴 **Terisi** - Ruangan sedang digunakan
  - 🟡 **Maintenance** - Ruangan dalam pemeliharaan
- Informasi detail: kapasitas, fasilitas, gedung
- Tombol "Booking Sekarang" untuk ruangan yang tersedia

**Cara Pakai**:
1. Lihat daftar ruangan
2. Cari ruangan yang statusnya "Tersedia"
3. Klik tombol **"Booking Sekarang"**

---

### 2. Form Booking Ruangan

**Muncul saat**: Klik tombol "Booking Sekarang" pada ruangan

**Field yang perlu diisi**:
- ✅ **Nama Lengkap** (wajib)
- ✅ **NIM/NIP** (wajib)
- **Keperluan** (opsional)
- ✅ **Tanggal** (wajib) - minimal hari ini
- ✅ **Waktu Mulai** (wajib)
- ✅ **Waktu Selesai** (wajib) - harus lebih besar dari waktu mulai
- **Jumlah Peserta** (opsional) - maksimal sesuai kapasitas ruangan

**Cara Pakai**:
1. Isi semua field yang wajib (*)
2. Klik **"Konfirmasi Booking"**
3. Tunggu notifikasi "Booking Berhasil!"
4. Anda akan otomatis diarahkan ke halaman Riwayat Booking

**Validasi**:
- Semua field wajib harus diisi
- Waktu selesai harus lebih besar dari waktu mulai
- Jumlah peserta tidak boleh melebihi kapasitas ruangan

---

### 3. Riwayat Booking

**Lokasi**: Menu "Riwayat Booking"

**Fitur**:
- Melihat semua booking yang pernah dilakukan
- Status booking:
  - 🟢 **Aktif** - Booking masih berlaku
  - 🔴 **Dibatalkan** - Booking telah dibatalkan
  - 🔵 **Selesai** - Booking sudah lewat
- Detail lengkap setiap booking
- Tombol "Batalkan Booking" untuk booking yang masih aktif

**Cara Membatalkan Booking**:
1. Buka halaman "Riwayat Booking"
2. Cari booking yang ingin dibatalkan (status: Aktif)
3. Klik tombol **"Batalkan Booking"**
4. Konfirmasi pembatalan di modal yang muncul
5. Klik **"Ya, Batalkan"**
6. Booking akan berubah status menjadi "Dibatalkan"

---

## 🎨 Navigasi

Gunakan menu di header untuk berpindah halaman:
- **Dashboard** - Lihat ketersediaan ruangan
- **Booking Ruangan** - Sama dengan Dashboard
- **Riwayat Booking** - Lihat riwayat dan kelola booking

---

## 💡 Tips Penggunaan

1. **Dashboard Real-Time**: Status ruangan diupdate secara otomatis
2. **Validasi Form**: Sistem akan memberitahu jika ada kesalahan input
3. **Konfirmasi Pembatalan**: Selalu ada konfirmasi sebelum membatalkan booking
4. **Notifikasi Jelas**: Setiap aksi akan mendapat feedback visual
5. **Responsive Design**: Aplikasi bisa digunakan di desktop, tablet, atau mobile

---

## 📱 Fitur User Experience (UX)

### Prinsip Nielsen's Heuristics yang Diterapkan:

1. ✅ **Visibility of System Status**
   - Status ruangan ditampilkan dengan badge berwarna
   - Notifikasi untuk setiap aksi penting

2. ✅ **User Control and Freedom**
   - Tombol "Batal" di form booking
   - Fitur pembatalan booking
   - Tombol close (X) di form

3. ✅ **Error Prevention**
   - Validasi input form
   - Konfirmasi sebelum pembatalan
   - Disabled button untuk ruangan tidak tersedia

4. ✅ **Consistency and Standards**
   - Warna konsisten (hijau=tersedia, merah=terisi, kuning=maintenance)
   - Tombol dan layout konsisten di semua halaman

5. ✅ **Recognition Rather Than Recall**
   - Semua informasi ditampilkan
   - Tidak perlu mengingat status ruangan

6. ✅ **Flexibility and Efficiency**
   - Navigasi mudah dengan menu header
   - Akses cepat ke semua fitur

7. ✅ **Aesthetic and Minimalist Design**
   - Desain bersih dan modern
   - Informasi relevan saja yang ditampilkan

8. ✅ **Help Users Recognize, Diagnose, and Recover from Errors**
   - Pesan error yang jelas
   - Solusi yang mudah dipahami

---

## 🎯 Skenario Penggunaan

### Skenario 1: Mahasiswa Booking Ruangan untuk Presentasi
1. Buka aplikasi → Menu "Dashboard"
2. Lihat ruangan yang tersedia
3. Pilih "Ruang Kelas 301" → Klik "Booking Sekarang"
4. Isi form:
   - Nama: Ahmad Fauzi
   - NIM: 1237050001
   - Keperluan: Presentasi Tugas Akhir
   - Tanggal: 28/11/2025
   - Waktu: 10:00 - 12:00
   - Peserta: 30
5. Klik "Konfirmasi Booking"
6. Lihat notifikasi sukses
7. Otomatis masuk ke Riwayat Booking

### Skenario 2: Dosen Membatalkan Booking
1. Buka aplikasi → Menu "Riwayat Booking"
2. Lihat daftar booking yang aktif
3. Pilih booking yang ingin dibatalkan
4. Klik "Batalkan Booking"
5. Baca konfirmasi → Klik "Ya, Batalkan"
6. Lihat notifikasi pembatalan berhasil
7. Status booking berubah jadi "Dibatalkan"

---

## 🐛 Troubleshooting

### Aplikasi tidak jalan?
```bash
# Install ulang dependencies
npm install

# Jalankan kembali
npm start
```

### Port 3000 sudah digunakan?
- Tutup aplikasi yang menggunakan port 3000
- Atau React akan otomatis menawarkan port lain

### Form tidak bisa di-submit?
- Pastikan semua field wajib (*) sudah diisi
- Pastikan waktu selesai > waktu mulai
- Periksa console browser untuk error

---

## 👨‍💻 Developer

**Kelompok 3 - Informatika Kelas B**
- Firman Adi Nugraha (1237050016)
- Fadil Mubarok (1237050144)
- Ma'rip Ramadhan (1237050018)

**Dosen Pengampu**: Dr. Cepy Slamet S.T., M.Kom.

**Mata Kuliah**: Interaksi Manusia dan Komputer

**Universitas**: UIN Sunan Gunung Djati Bandung

---

## 📞 Support

Jika menemukan bug atau ingin memberikan feedback, silakan hubungi tim developer.

**Selamat Menggunakan RoomBook FST! 🎉**
