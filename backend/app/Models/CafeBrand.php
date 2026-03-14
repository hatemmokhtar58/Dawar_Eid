<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CafeBrand extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'logo',
        'is_active',
        'cups',  // campaign-level total allocation
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'cups'      => 'integer',
    ];

    public function cafes()
    {
        return $this->hasMany(Cafe::class);
    }
}
