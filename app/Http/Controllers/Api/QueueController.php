<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Queue;
use App\Models\Service;
use Illuminate\Http\Request;

class QueueController extends Controller
{
    public function getServices()
    {
        $services = Service::all();
        return response()->json($services);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'customer_name' => 'required|string|max:255',
            'email' => 'required|email',
            'customer_id' => 'nullable|string',
            'service_id' => 'required|exists:services,id'
        ]);

        try {
            $service = Service::findOrFail($validated['service_id']);
            $loket = $service->loket;
            
            // Generate unique queue number dengan logic yang benar
            $prefix = "L{$loket}";
            $today = now()->format('Y-m-d');
            
            // Cari nomor terakhir hari ini untuk loket ini
            $lastQueue = Queue::where('queue_number', 'like', "{$prefix}-%")
                ->whereDate('created_at', $today)
                ->orderByRaw('CAST(SUBSTRING(queue_number, 4) AS UNSIGNED) DESC')
                ->first();
            
            if ($lastQueue) {
                // Extract angka dari nomor terakhir (contoh: L2-002 -> 2)
                preg_match('/\d+$/', $lastQueue->queue_number, $matches);
                $lastNumber = isset($matches[0]) ? intval($matches[0]) : 0;
                $nextNumber = $lastNumber + 1;
            } else {
                // Kalau belum ada antrean hari ini, mulai dari 1
                $nextNumber = 1;
            }
            
            $queueNumber = sprintf("%s-%03d", $prefix, $nextNumber);
            
            // Double check: pastikan nomor belum ada (safety)
            $attempt = 0;
            while (Queue::where('queue_number', $queueNumber)->exists() && $attempt < 100) {
                $nextNumber++;
                $queueNumber = sprintf("%s-%03d", $prefix, $nextNumber);
                $attempt++;
            }
            
            // Create queue
            $queue = Queue::create([
                'queue_number' => $queueNumber,
                'service_id' => $validated['service_id'],
                'customer_name' => $validated['customer_name'],
                'customer_id' => $validated['customer_id'] ?? null,
                'email' => $validated['email'],
                'loket' => $loket,
                'status' => 'waiting',
            ]);
            
            return response()->json([
                'success' => true,
                'message' => 'Queue created successfully',
                'queue' => $queue->load('service')
            ], 201);
            
        } catch (\Exception $e) {
            \Log::error('Queue creation failed: ' . $e->getMessage());
            
            return response()->json([
                'success' => false,
                'message' => 'Failed to create queue: ' . $e->getMessage()
            ], 500);
        }
    }

    public function show($queueNumber)
    {
        $queue = Queue::where('queue_number', $queueNumber)
            ->with('service')
            ->first();
            
        if (!$queue) {
            return response()->json([
                'success' => false,
                'message' => 'Queue not found'
            ], 404);
        }
        
        return response()->json([
            'success' => true,
            'queue' => $queue
        ]);
    }
    
    public function index()
    {
        $queues = Queue::with('service')
            ->orderBy('created_at', 'desc')
            ->paginate(20);
            
        return response()->json($queues);
    }

    public function submitReview(Request $request, $queueNumber)
{
    try {
        $validated = $request->validate([
            'rating' => 'required|integer|min:1|max:5',
            'review' => 'nullable|string',
        ]);

        $queue = Queue::where('queue_number', $queueNumber)->first();

        if (!$queue) {
            return response()->json(['message' => 'Queue not found'], 404);
        }

        $queue->rating = $validated['rating'];
        $queue->review = $validated['review'] ?? null;
        $queue->save();

        return response()->json([
            'success' => true,
            'message' => 'Terima kasih atas feedback Anda!'
        ]);
    } catch (\Exception $e) {
        return response()->json([
            'success' => false,
            'message' => $e->getMessage()
        ], 500);
    }
}


    // ✅ TAMBAHKAN METHOD INI - Get waiting queues
    public function getWaitingQueues($loket)
    {
        $queues = Queue::where('loket', $loket)
            ->where('status', 'waiting')
            ->with('service')
            ->orderBy('created_at', 'asc')
            ->get();

        return response()->json([
            'success' => true,
            'queues' => $queues,
        ]);
    }

    // ✅ TAMBAHKAN METHOD INI - Get current queue
    public function getCurrentQueue($loket)
    {
        $queue = Queue::where('loket', $loket)
            ->where('status', 'processing')
            ->with('service')
            ->first();

        return response()->json([
            'success' => true,
            'queue' => $queue,
        ]);
    }

    // ✅ TAMBAHKAN METHOD INI - Get stats for loket
    public function getStats($loket)
    {
        $stats = [
            'total_queues' => Queue::where('loket', $loket)
                ->whereDate('created_at', today())
                ->count(),
            'waiting' => Queue::where('loket', $loket)
                ->where('status', 'waiting')
                ->count(),
            'completed' => Queue::where('loket', $loket)
                ->where('status', 'completed')
                ->whereDate('created_at', today())
                ->count(),
            'cancelled' => Queue::where('loket', $loket)
                ->where('status', 'cancelled')
                ->whereDate('created_at', today())
                ->count(),
        ];

        return response()->json([
            'success' => true,
            'stats' => $stats,
        ]);
    }
}
