<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return inertia('Home');
});

// Tentang route
Route::get('/tentang', function () {
    return inertia('Tentang');
});

// Artikel route
Route::get('/artikel', function () {
    return inertia('Artikel/Index');
});
Route::get('/artikel/{id}', function () {
    return inertia('Artikel/Show');
});

// Kontak route
Route::get('/kontak', function () {
    return inertia('Kontak/Index');
});

// Chat route
Route::get('/chat', function () {
    return inertia('Chat/Index');
});

// Login route - hanya tampilan untuk saat ini
Route::get('/login', function () {
    return inertia('Auth/Login');
});

// Change password route - hanya tampilan untuk saat ini
Route::get('/change-password', function () {
    return inertia('Auth/ChangePassword');
});

// Dashboard route - hanya untuk melihat tampilan (sementara)
Route::get('/dashboard', function () {
    return inertia('Dashboard', [
        'user' => [
            'name' => 'Admin Dummy' // Data bohongan agar nama tampil
        ]
    ]);
});

Route::get('/dashboard/artikel', function () {
    return inertia('Dashboard/KelolaArtikel', [
        'user' => [
            'name' => 'Admin Dummy'
        ]
    ]);
});

Route::get('/dashboard/pesan', function () {
    return inertia('Dashboard/PesanPengguna', [
        'user' => [
            'name' => 'Admin Dummy'
        ]
    ]);
});
