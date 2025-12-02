<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CoinController;

Route::post('/collect', [CoinController::class, 'collect']);
Route::get('/results', [CoinController::class, 'results']);
Route::post('/reset', [CoinController::class, 'reset']);