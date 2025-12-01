# Sistem Booking Ruangan - RoomBook FST

Prototipe aplikasi sistem booking ruangan berbasis web untuk Fakultas Sains dan Teknologi (FST).

## 📋 Deskripsi

Aplikasi ini merupakan implementasi dari proposal penelitian "Perancangan Antarmuka Sistem Booking Ruangan Berbasis Web untuk Meningkatkan Efisiensi dan Kejelasan Informasi Ketersediaan Ruang di Lingkungan Fakultas Sains dan Teknologi".

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## ✨ Fitur Utama

### 1. Dashboard Ketersediaan Ruangan Real-Time
- Menampilkan status ruangan secara visual (Tersedia, Terisi, Maintenance)
- Informasi detail ruangan (kapasitas, fasilitas, gedung)
- Update waktu ketersediaan secara real-time
- Desain card yang intuitif dan mudah dipahami

### 2. Sistem Booking Ruangan
- Form booking yang user-friendly
- Validasi input untuk mencegah kesalahan
- Notifikasi konfirmasi booking yang jelas
- Feedback visual setelah booking berhasil

### 3. Riwayat dan Manajemen Booking
- Daftar semua booking yang telah dilakukan
- Status tracking (Aktif, Dibatalkan, Selesai)
- Fitur pembatalan booking dengan konfirmasi
- Detail lengkap setiap booking

## 🎯 Prinsip HCI yang Diterapkan

Aplikasi ini menerapkan **10 Prinsip Nielsen's Heuristics**:

1. **Visibility of System Status** - Status ruangan dan booking ditampilkan secara jelas
2. **Match Between System and Real World** - Menggunakan bahasa yang familiar (Indonesia)
3. **User Control and Freedom** - Fitur pembatalan booking tersedia
4. **Consistency and Standards** - Desain konsisten di seluruh halaman
5. **Error Prevention** - Validasi form dan konfirmasi sebelum aksi penting
6. **Recognition Rather Than Recall** - Informasi ditampilkan, tidak perlu diingat
7. **Flexibility and Efficiency** - Navigasi mudah untuk semua user
8. **Aesthetic and Minimalist Design** - Desain clean dan tidak berlebihan
9. **Error Recognition and Recovery** - Pesan error yang jelas dan membantu
10. **Help and Documentation** - Interface yang self-explanatory

## 🚀 Cara Menjalankan

### Prasyarat
- Node.js (versi 14 atau lebih baru)
- npm atau yarn

### Instalasi dan Menjalankan

1. Install dependencies:
```bash
npm install
```

2. Jalankan aplikasi:
```bash
npm start
```

3. Buka browser dan akses: `http://localhost:3000`

## 📱 Fitur Responsif

Aplikasi telah dioptimasi untuk berbagai ukuran layar:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🎨 Teknologi yang Digunakan

- **React 19.2.0** - Framework JavaScript
- **CSS3** - Styling dengan Flexbox & Grid
- **React Hooks** - State management (useState)
- **Responsive Design** - Mobile-first approach

## 📊 Struktur Komponen

```
src/
├── components/
│   ├── Header.js           # Navigasi utama
│   ├── Header.css
│   ├── Dashboard.js        # Tampilan ketersediaan ruangan
│   ├── Dashboard.css
│   ├── BookingForm.js      # Form booking
│   ├── BookingForm.css
│   ├── BookingHistory.js   # Riwayat booking
│   └── BookingHistory.css
├── App.js                  # Main component
├── App.css
├── index.js
└── index.css
```

## 👥 Tim Pengembang

Kelompok 3 - Informatika Kelas B:
- Firman Adi Nugraha (1237050016)
- Fadil Mubarok (1237050144)
- Ma'rip Ramadhan (1237050018)

**Dosen Pengampu:** Dr. Cepy Slamet S.T., M.Kom.

**Universitas Islam Negeri Sunan Gunung Djati Bandung**

---

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
