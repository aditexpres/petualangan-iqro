@echo off
echo ========================================================
echo       MEMBANGUN FILE APK (PETUALANGAN IQRO ANAK)
echo ========================================================
echo.
cd /d "d:\gemini ae"
echo 1. Membangun aset web dan sinkronisasi ke Android...
call npm run build
call npx cap sync
echo.
echo 2. Mengompilasi APK menggunakan Gradle...
cd /d "d:\gemini ae\android"
set "JAVA_HOME=d:\gemini ae\jdk17"
set "ANDROID_HOME=D:\android project\sdk"
call gradlew.bat assembleDebug
echo.
echo 3. Menyalin APK ke folder utama...
copy /y "d:\gemini ae\android\app\build\outputs\apk\debug\app-debug.apk" "d:\gemini ae\Petualangan-Iqro-Anak.apk"
echo.
echo ========================================================
echo SELESAI! File APK siap di:
echo d:\gemini ae\Petualangan-Iqro-Anak.apk
echo ========================================================
pause
