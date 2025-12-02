<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Coin extends Model
{
    public $incrementing = false;  // UUID/string PK
    protected $keyType = 'string';
    protected $fillable = ['id', 'value'];
}
