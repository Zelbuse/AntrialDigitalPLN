<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    protected $fillable = [
        'code',
        'name',
        'loket',
        'estimated_duration',
        'status',
    ];

    // Relationship
    public function queues()
    {
        return $this->hasMany(Queue::class);
    }

    // Scope untuk filter
    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }

    public function scopeLoket1($query)
    {
        return $query->where('loket', '1');
    }

    public function scopeLoket2($query)
    {
        return $query->where('loket', '2');
    }
}
