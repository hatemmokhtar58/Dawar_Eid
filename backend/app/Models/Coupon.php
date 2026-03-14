<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Coupon extends Model
{
    use HasFactory;

    protected $fillable = [
        'customer_phone',
        'branch_id',     // Dawar branch that issued it
        'cafe_id',       // Cafe assigned for redemption
        'status',        // 'sent' | 'redeemed' | 'expired'
        'sent_at',
        'redeemed_at',
        'expires_at',    // 5 days from sent_at
        'whatsapp_sent', // Whether the WhatsApp message was sent
    ];

    protected $casts = [
        'sent_at' => 'datetime',
        'redeemed_at' => 'datetime',
        'expires_at' => 'datetime',
        'whatsapp_sent' => 'boolean',
    ];

    public function branch()
    {
        return $this->belongsTo(Branch::class);
    }

    public function cafe()
    {
        return $this->belongsTo(Cafe::class);
    }

    public function isExpired(): bool
    {
        return $this->expires_at && now()->isAfter($this->expires_at);
    }

    public function isAvailable(): bool
    {
        return $this->status === 'sent' && !$this->isExpired();
    }
}
