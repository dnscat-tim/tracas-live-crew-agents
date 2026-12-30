# Panduan OBS

1. Jalankan `npm start` (tanpa dependensi, Node 18+).
2. Di OBS tambahkan Browser Source ke `http://127.0.0.1:8790`.
3. Satu browser source saja agar audio tidak bercampur.
4. Refresh browser source tiap restart sesi, lalu cek meter suara bersampel.
5. TTS dan file SFX disuntikkan lewat opsi `speak` dan `playSfx` pada
   `new LiveCrew({...})`. Kunci API pengguna sendiri, jangan commit ke repo.
