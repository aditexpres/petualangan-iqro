@echo off
echo ===================================================
echo     PETUALANGAN IQRO - GAME ANAK UNTUK ANDROID
echo ===================================================
echo.
echo Menjalankan server aplikasi game...
echo Buka browser di komputer: http://localhost:5173
echo Buka di HP Android (WiFi yang sama): http://192.168.1.11:5173
echo.
echo Pada browser Chrome di HP Android:
echo Klik titik tiga di kanan atas, lalu pilih "Instal Aplikasi" atau "Tambahkan ke Layar Utama"
echo untuk memasang game secara penuh di HP!
echo.
npm run preview -- --host 0.0.0.0 --port 5173
pause
