<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Queue extends Model
{
    protected $fillable = [
        'queue_number',
        'service_id',
        'customer_name',
        'customer_id',
        'email',
        'nik',
        'loket',
        'status',
        'called_at',
        'served_at',
        'completed_at',
        'wait_duration',
        'service_duration',
        'served_by',
        'recall_count',
    ];

    protected function casts(): array
    {
        return [
            'called_at' => 'datetime',
            'served_at' => 'datetime',
            'completed_at' => 'datetime',
        ];
    }

    // Relationships
    public function service()
    {
        return $this->belongsTo(Service::class);
    }

    public function officer()
    {
        return $this->belongsTo(User::class, 'served_by');
    }

    // Scopes
    public function scopeWaiting($query)
    {
        return $query->where('status', 'waiting');
    }

    public function scopeToday($query)
    {
        return $query->whereDate('created_at', today());
    }

    public function scopeLoket1($query)
    {
        return $query->where('loket', '1');
    }

    public function scopeLoket2($query)
    {
        return $query->where('loket', '2');
    }
    public function scopeForLoketToday($query, $loket)
    {
        return $query->where('loket', $loket)
                    ->whereDate('created_at', today());
    }
}
