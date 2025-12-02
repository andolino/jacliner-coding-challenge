<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('coins', function (Blueprint $table) {
            // Frontend sends UUID → use string PK
            $table->string('id')->primary();

            // Coin value (integer)
            $table->integer('value');

            $table->timestamps(); // optional, but useful
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('coins');
    }
};
