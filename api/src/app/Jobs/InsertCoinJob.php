<?php

namespace App\Jobs;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use App\Models\Coin;
use Illuminate\Support\Facades\Http;
use Throwable;

class InsertCoinJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public string $coinId;
    public int $coinValue;

    public function __construct(string $coinId, int $coinValue)
    {
        $this->coinId = $coinId;
        $this->coinValue = $coinValue;
    }

    public function handle(): void
    {
        // Simulated slow external call (2 seconds)
        Http::timeout(5)->get('https://postman-echo.com/delay/2');

        // Idempotent insert — insert only if not exists
        Coin::firstOrCreate(
            ['id' => $this->coinId],
            ['value' => $this->coinValue]
        );
    }

    public function failed(Throwable $exception)
    {
        // Optional: log or retry
    }
}
