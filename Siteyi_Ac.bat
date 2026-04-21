@echo off
title Merve Zopcuk - Egitim Portfolyosu Sunucusu
color 0D
echo ========================================================
echo Merve Zopcuk Web Sitesi ve Yonetici Paneli Baslatiliyor..
echo ========================================================
echo.
echo Lutfen siteyi veya paneli kullanirken BU SIYAH EKRANI KAPATMAYIN!
echo Ekranin durumunu gorebilmek icin simge durumuna kucultebilirsiniz.
echo.
echo Tarayici otomatik olarak yonetici paneline (Admin) yonlendiriliyor...
echo Eger acilmazsa su adrese girin: http://localhost:3000/admin
echo.
echo Sunucu aktif hale geliyor...
echo ========================================================

cd /d "%~dp0"
start http://localhost:3000/admin
"C:\Program Files\nodejs\node.exe" server.js
pause
