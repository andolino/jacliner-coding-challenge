<?php

namespace App\Providers;

use Illuminate\Support\Facades\Route;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Support\Facades\RateLimiter; // <-- Add this if missing
use Illuminate\Foundation\Support\Providers\RouteServiceProvider as ServiceProvider;

class RouteServiceProvider extends ServiceProvider
{
    public const HOME = '/home';

    public function boot(): void
{
    // Define the rate limiters (optional, but good practice)
    RateLimiter::for('api', function (\Request $request) {
        return Limit::perMinute(60)->by($request->user()?->id ?: $request->ip());
    });

    $this->routes(function () {
        // API Routes configuration
        Route::prefix('api')
            ->middleware('api') // <-- CRUCIAL: Applies API middleware group
            // ->namespace($this->namespace) // Use this if you define a $namespace property for controllers
            ->group(base_path('routes/api.php'));

        // Web Routes configuration
        Route::middleware('web')
            ->group(base_path('routes/web.php'));
    });
}
}
