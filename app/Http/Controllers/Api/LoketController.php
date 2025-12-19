<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Queue;
use App\Models\Service;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class LoketController extends Controller
{
    /**
     * Get all queues for specific loket
     * GET /api/loket/{loket}/queues
     */
    public function getQueues($loket)
    {
        try {
            $today = now()->format('Y-m-d');
            
            $queues = Queue::where('loket', $loket)
                ->whereDate('created_at', $today)
                ->with('service')
                ->orderBy('created_at', 'asc')
                ->get();
            
            $stats = [
                'total' => $queues->count(),
                'waiting' => $queues->where('status', 'waiting')->count(),
                'processing' => $queues->where('status', 'processing')->count(),
                'completed' => $queues->where('status', 'completed')->count(),
            ];
            
            return response()->json([
                'success' => true,
                'loket' => $loket,
                'queues' => $queues,
                'stats' => $stats
            ]);
            
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch queues: ' . $e->getMessage()
            ], 500);
        }
    }
    
    /**
     * Get only waiting queues for specific loket
     * GET /api/loket/{loket}/waiting
     */
    public function getWaitingQueues($loket)
    {
        try {
            $today = now()->format('Y-m-d');
            
            $queues = Queue::where('loket', $loket)
                ->where('status', 'waiting')
                ->whereDate('created_at', $today)
                ->with('service')
                ->orderBy('created_at', 'asc')
                ->get();
            
            return response()->json([
                'success' => true,
                'loket' => $loket,
                'queues' => $queues,
                'count' => $queues->count()
            ]);
            
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch waiting queues: ' . $e->getMessage()
            ], 500);
        }
    }
    
    /**
     * Call next queue (change status to processing)
     * POST /api/loket/{loket}/call-next
     */
    public function callNext($loket)
    {
        try {
            $today = now()->format('Y-m-d');
            
            // Cek apakah ada queue yang sedang diproses
            $processingQueue = Queue::where('loket', $loket)
                ->where('status', 'processing')
                ->whereDate('created_at', $today)
                ->first();
            
            if ($processingQueue) {
                return response()->json([
                    'success' => false,
                    'message' => 'Masih ada antrean yang sedang diproses',
                    'current_queue' => $processingQueue->load('service')
                ], 400);
            }
            
            // Ambil antrean waiting berikutnya
            $nextQueue = Queue::where('loket', $loket)
                ->where('status', 'waiting')
                ->whereDate('created_at', $today)
                ->orderBy('created_at', 'asc')
                ->first();
            
            if (!$nextQueue) {
                return response()->json([
                    'success' => false,
                    'message' => 'Tidak ada antrean waiting'
                ], 404);
            }
            
            // Update status ke processing
            $nextQueue->update([
                'status' => 'processing',
                'called_at' => now()
            ]);
            
            return response()->json([
                'success' => true,
                'message' => 'Antrean berhasil dipanggil',
                'queue' => $nextQueue->load('service')
            ]);
            
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to call next queue: ' . $e->getMessage()
            ], 500);
        }
    }
    
    /**
     * Get current processing queue
     * GET /api/loket/{loket}/current
     */
    public function getCurrentQueue($loket)
    {
        try {
            $today = now()->format('Y-m-d');
            
            $currentQueue = Queue::where('loket', $loket)
                ->where('status', 'processing')
                ->whereDate('created_at', $today)
                ->with('service')
                ->first();
            
            if (!$currentQueue) {
                return response()->json([
                    'success' => false,
                    'message' => 'Tidak ada antrean yang sedang diproses'
                ], 404);
            }
            
            return response()->json([
                'success' => true,
                'queue' => $currentQueue
            ]);
            
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch current queue: ' . $e->getMessage()
            ], 500);
        }
    }
    
    /**
     * Complete current queue
     * PUT /api/queue/{id}/complete
     */
    public function completeQueue($id)
    {
        try {
            $queue = Queue::findOrFail($id);
            
            if ($queue->status !== 'processing') {
                return response()->json([
                    'success' => false,
                    'message' => 'Queue harus dalam status processing untuk diselesaikan'
                ], 400);
            }
            
            $queue->update([
                'status' => 'completed',
                'completed_at' => now()
            ]);
            
            return response()->json([
                'success' => true,
                'message' => 'Antrean berhasil diselesaikan',
                'queue' => $queue->load('service')
            ]);
            
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to complete queue: ' . $e->getMessage()
            ], 500);
        }
    }
    
    /**
     * Get statistics for loket today
     * GET /api/loket/{loket}/stats
     */
    public function getStats($loket)
    {
        try {
            $today = now()->format('Y-m-d');
            
            $queues = Queue::where('loket', $loket)
                ->whereDate('created_at', $today)
                ->get();
            
            $stats = [
                'loket' => $loket,
                'date' => $today,
                'total_queues' => $queues->count(),
                'waiting' => $queues->where('status', 'waiting')->count(),
                'processing' => $queues->where('status', 'processing')->count(),
                'completed' => $queues->where('status', 'completed')->count(),
                'cancelled' => $queues->where('status', 'cancelled')->count(),
                'average_wait_time' => $this->calculateAverageWaitTime($queues),
                'services_breakdown' => $this->getServicesBreakdown($queues)
            ];
            
            return response()->json([
                'success' => true,
                'stats' => $stats
            ]);
            
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch stats: ' . $e->getMessage()
            ], 500);
        }
    }
    
    /**
     * Cancel/Skip queue
     * PUT /api/queue/{id}/cancel
     */
    public function cancelQueue($id)
    {
        try {
            $queue = Queue::findOrFail($id);
            
            $queue->update([
                'status' => 'cancelled',
                'updated_at' => now()
            ]);
            
            return response()->json([
                'success' => true,
                'message' => 'Antrean berhasil dibatalkan',
                'queue' => $queue->load('service')
            ]);
            
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to cancel queue: ' . $e->getMessage()
            ], 500);
        }
    }
    
    /**
     * Helper: Calculate average wait time
     */
    private function calculateAverageWaitTime($queues)
    {
        $completedQueues = $queues->where('status', 'completed')->where('called_at', '!=', null);
        
        if ($completedQueues->count() === 0) {
            return 0;
        }
        
        $totalWaitTime = 0;
        foreach ($completedQueues as $queue) {
            $waitTime = strtotime($queue->called_at) - strtotime($queue->created_at);
            $totalWaitTime += $waitTime;
        }
        
        return round($totalWaitTime / $completedQueues->count() / 60); // in minutes
    }
    
    /**
     * Helper: Get services breakdown
     */
    private function getServicesBreakdown($queues)
    {
        return $queues->groupBy('service_id')->map(function ($items) {
            return [
                'service_name' => $items->first()->service->name ?? 'Unknown',
                'count' => $items->count()
            ];
        })->values();
    }
}
