<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Jobs\InsertCoinJob;
use App\Models\Coin;

class CoinController extends Controller
{
    public function collect(Request $request)
    {
        $coinValue = $request->input('amount');
        $coinId = $request->header('X-Coin-ID');

        if (!$coinId || !$coinValue) {
            return response()->json(['error' => 'Invalid request'], 422);
        }

        // Dispatch to queue — return immediately (<100ms)
        InsertCoinJob::dispatch($coinId, $coinValue);

        return response()->json(['status' => 'OK'], 200);
    }

    /**
     * GET /api/results
     * Returns: { "coins": <integer_sum> }
     */
    public function results()
    {
        $sum = Coin::sum('value');

        return response()->json([
            'coins' => (int) $sum,
        ]);
    }

    /**
     * POST /api/reset
     * Truncates all coin records.
     */
    public function reset()
    {
        \DB::table('coins')->truncate();

        return response()->json(['status' => 'reset'], 200);
    }
}
