<?php

use App\Http\Controllers\FinancialAccountController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth'])->group(function () {
    Route::inertia('/dashboard', 'dashboard')->name('dashboard');

    Route::get('/accounts', [FinancialAccountController::class, 'index'])
        ->name('accounts.index');

    Route::post('/accounts', [FinancialAccountController::class, 'store'])
        ->name('accounts.store');

    Route::patch('/accounts/{account}', [FinancialAccountController::class, 'update'])
        ->name('accounts.update');

    Route::patch('/accounts/{account}/deactivate', [FinancialAccountController::class, 'deactivate'])
        ->name('accounts.deactivate');
});

require __DIR__.'/settings.php';
