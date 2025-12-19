<?php

namespace App\Http\Controllers;

use App\Models\Service;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

class AdminController extends Controller
{
    public function index()
    {
        return view('admin');
    }

    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $user = User::where('email', $credentials['email'])->first();

        if (!$user || !Hash::check($credentials['password'], $user->password)) {
            return response()->json([
                'message' => 'Email atau password salah.',
            ], 401);
        }

        if ($user->role !== 'admin') {
            return response()->json([
                'message' => 'Akun ini bukan admin.',
            ], 403);
        }

        Auth::login($user);
        $request->session()->regenerate();

        return response()->json([
            'message' => 'Login berhasil',
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
            ],
        ]);
    }

    public function getServices()
    {
        if (!Auth::check() || Auth::user()->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        $services = Service::orderBy('loket')->orderBy('code')->get();

        return response()->json([
            'services' => $services,
        ]);
    }

    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json(['message' => 'Logout berhasil']);
    }

    public function storeService(Request $request)
    {
        if (!Auth::check() || Auth::user()->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        $data = $request->validate([
            'code' => 'required|string|max:10|unique:services,code',
            'name' => 'required|string|max:100',
            'loket' => 'required|integer',
            'estimated_duration' => 'required|integer|min:1',
            'status' => 'required|in:active,inactive',
        ]);

        $service = Service::create($data);

        return response()->json([
            'message' => 'Layanan berhasil ditambahkan',
            'service' => $service,
        ], 201);
    }
    public function updateService(Request $request, $id)
{
    if (!Auth::check() || Auth::user()->role !== 'admin') {
        return response()->json(['message' => 'Unauthorized'], 401);
    }

    $service = Service::findOrFail($id);

    $data = $request->validate([
        'code' => 'required|string|max:10|unique:services,code,' . $id,
        'name' => 'required|string|max:100',
        'loket' => 'required|integer',
        'estimated_duration' => 'required|integer|min:1',
        'status' => 'required|in:active,inactive',
    ]);

    $service->update($data);

    return response()->json([
        'message' => 'Layanan berhasil diupdate',
        'service' => $service,
    ]);
}

public function deleteService($id)
{
    if (!Auth::check() || Auth::user()->role !== 'admin') {
        return response()->json(['message' => 'Unauthorized'], 401);
    }

    $service = Service::findOrFail($id);
    $service->delete();

    return response()->json([
        'message' => 'Layanan berhasil dihapus',
    ]);
}

public function getReport(Request $request)
{
    if (!Auth::check() || Auth::user()->role !== 'admin') {
        return response()->json(['message' => 'Unauthorized'], 401);
    }

    $startDate = $request->input('start_date', now()->format('Y-m-d'));
    $endDate = $request->input('end_date', now()->format('Y-m-d'));

    // Total antrian
    $totalQueues = \App\Models\Queue::whereBetween('created_at', [
        $startDate . ' 00:00:00',
        $endDate . ' 23:59:59'
    ])->count();

    // Antrian per status
    $completed = \App\Models\Queue::whereBetween('created_at', [
        $startDate . ' 00:00:00',
        $endDate . ' 23:59:59'
    ])->where('status', 'completed')->count();

    $cancelled = \App\Models\Queue::whereBetween('created_at', [
        $startDate . ' 00:00:00',
        $endDate . ' 23:59:59'
    ])->where('status', 'cancelled')->count();

    // ✅ FIX: Tambahkan waiting dan processing
    $waiting = \App\Models\Queue::whereBetween('created_at', [
        $startDate . ' 00:00:00',
        $endDate . ' 23:59:59'
    ])->where('status', 'waiting')->count();

    $processing = \App\Models\Queue::whereBetween('created_at', [
        $startDate . ' 00:00:00',
        $endDate . ' 23:59:59'
    ])->where('status', 'processing')->count();

    // Ambil semua queue dalam periode dengan relasi service
    $queues = \App\Models\Queue::whereBetween('created_at', [
        $startDate . ' 00:00:00',
        $endDate . ' 23:59:59'
    ])->with('service')->get();

    $serviceStats = [];
    $loketStats = [];
    $ratings = [];
    $reviews = [];

    foreach ($queues as $queue) {
        $service = $queue->service;
        if ($service) {
            // Statistik per layanan
            $key = $service->code;
            if (!isset($serviceStats[$key])) {
                $serviceStats[$key] = [
                    'code' => $service->code,
                    'name' => $service->name,
                    'total' => 0
                ];
            }
            $serviceStats[$key]['total']++;

            // Statistik per loket
            $loketKey = $service->loket;
            if (!isset($loketStats[$loketKey])) {
                $loketStats[$loketKey] = [
                    'loket' => 'Loket ' . $service->loket,
                    'total' => 0
                ];
            }
            $loketStats[$loketKey]['total']++;
        }

        // Kumpulkan rating
        if ($queue->rating !== null) {
            $ratings[] = $queue->rating;
        }
        
        // Kumpulkan review (dengan atau tanpa rating)
        if ($queue->review || $queue->rating) {
            $reviews[] = [
                'queue_number' => $queue->queue_number,
                'customer_name' => $queue->customer_name,
                'service_name' => $service ? $service->name : '-',
                'loket' => $service ? 'Loket ' . $service->loket : '-',
                'rating' => $queue->rating,
                'review' => $queue->review,
                'created_at' => $queue->created_at->format('d-m-Y H:i'),
            ];
        }
    }

    // ✅ FIX: Rata-rata waktu tunggu (created_at sampai called_at)
    $avgWaitTime = 0;
    $waitTimes = [];
    foreach ($queues as $queue) {
        // ✅ KOREKSI: Pakai called_at, bukan started_at
        if ($queue->created_at && $queue->called_at) {
            $waitTimes[] = $queue->created_at->diffInMinutes($queue->called_at);
        }
    }
    if (count($waitTimes) > 0) {
        $avgWaitTime = round(array_sum($waitTimes) / count($waitTimes), 1);
    }

    // ✅ TAMBAHKAN: Rata-rata waktu layanan (called_at sampai completed_at)
    $avgServiceTime = 0;
    $serviceTimes = [];
    foreach ($queues as $queue) {
        if ($queue->called_at && $queue->completed_at) {
            $serviceTimes[] = $queue->called_at->diffInMinutes($queue->completed_at);
        }
    }
    if (count($serviceTimes) > 0) {
        $avgServiceTime = round(array_sum($serviceTimes) / count($serviceTimes), 1);
    }

    // Rata-rata rating
    $avgRating = count($ratings) > 0 ? round(array_sum($ratings) / count($ratings), 1) : 0;

    // ✅ TAMBAHKAN: Breakdown rating per bintang
    $ratingBreakdown = [
        '5' => array_count_values($ratings)[5] ?? 0,
        '4' => array_count_values($ratings)[4] ?? 0,
        '3' => array_count_values($ratings)[3] ?? 0,
        '2' => array_count_values($ratings)[2] ?? 0,
        '1' => array_count_values($ratings)[1] ?? 0,
    ];

    return response()->json([
        'start_date' => $startDate,
        'end_date' => $endDate,
        'total_queues' => $totalQueues,
        
        // ✅ FIX: Tambahkan semua status
        'queues_by_status' => [
            ['status' => 'Selesai', 'value' => 'completed', 'total' => $completed],
            ['status' => 'Dibatalkan', 'value' => 'cancelled', 'total' => $cancelled],
            ['status' => 'Menunggu', 'value' => 'waiting', 'total' => $waiting],
            ['status' => 'Diproses', 'value' => 'processing', 'total' => $processing],
        ],
        
        'queues_by_service' => array_values($serviceStats),
        'queues_by_loket' => array_values($loketStats),
        
        // ✅ Waktu tunggu & layanan
        'avg_wait_time' => $avgWaitTime,
        'avg_service_time' => $avgServiceTime,
        
        // ✅ Rating & Review
        'avg_rating' => $avgRating,
        'total_ratings' => count($ratings),
        'rating_breakdown' => $ratingBreakdown,
        'reviews' => $reviews,
        
        // ✅ TAMBAHKAN: Detail semua queue untuk tabel
        'queue_details' => $queues->map(function($queue) {
            return [
                'queue_number' => $queue->queue_number,
                'customer_name' => $queue->customer_name,
                'customer_id' => $queue->customer_id,
                'email' => $queue->email,
                'service_name' => $queue->service ? $queue->service->name : '-',
                'service_code' => $queue->service ? $queue->service->code : '-',
                'loket' => $queue->loket ? 'Loket ' . $queue->loket : '-',
                'status' => $queue->status,
                'rating' => $queue->rating,
                'review' => $queue->review,
                'created_at' => $queue->created_at->format('d-m-Y H:i:s'),
                'called_at' => $queue->called_at ? $queue->called_at->format('d-m-Y H:i:s') : '-',
                'completed_at' => $queue->completed_at ? $queue->completed_at->format('d-m-Y H:i:s') : '-',
                'wait_time' => ($queue->created_at && $queue->called_at) 
                    ? $queue->created_at->diffInMinutes($queue->called_at) . ' menit' 
                    : '-',
                'service_time' => ($queue->called_at && $queue->completed_at) 
                    ? $queue->called_at->diffInMinutes($queue->completed_at) . ' menit' 
                    : '-',
            ];
        }),
    ]);
}

public function exportReport(Request $request)
{
    if (!Auth::check() || Auth::user()->role !== 'admin') {
        return response()->json(['message' => 'Unauthorized'], 401);
    }

    $startDate = $request->input('start_date', now()->format('Y-m-d'));
    $endDate = $request->input('end_date', now()->format('Y-m-d'));

    $queues = \App\Models\Queue::whereBetween('created_at', [
        $startDate . ' 00:00:00',
        $endDate . ' 23:59:59'
    ])->with('service')->get();

    // Buat CSV
    $filename = "laporan_pelayanan_{$startDate}_to_{$endDate}.csv";
    
    $headers = [
        'Content-Type' => 'text/csv',
        'Content-Disposition' => "attachment; filename=\"{$filename}\"",
    ];

    $callback = function() use ($queues) {
        $file = fopen('php://output', 'w');
        
        // Header CSV
        fputcsv($file, [
            'No Antrian',
            'Layanan',
            'Loket',
            'Status',
            'Waktu Dibuat',
            'Waktu Mulai',
            'Waktu Selesai',
            'Waktu Tunggu (menit)',
            'Rating',
            'Ulasan'
        ]);

        // Data rows
        foreach ($queues as $queue) {
            $service = $queue->service;
            $waitTime = ($queue->created_at && $queue->started_at) 
                ? $queue->created_at->diffInMinutes($queue->started_at) 
                : '-';

            fputcsv($file, [
                $queue->queue_number,
                $service ? $service->name : '-',
                $service ? $service->loket : '-',
                $queue->status,
                $queue->created_at->format('Y-m-d H:i:s'),
                $queue->started_at ? $queue->started_at->format('Y-m-d H:i:s') : '-',
                $queue->completed_at ? $queue->completed_at->format('Y-m-d H:i:s') : '-',
                $waitTime,
                $queue->rating ?? '-',
                $queue->review ?? '-',
            ]);
        }

        fclose($file);
    };

    return response()->stream($callback, 200, $headers);
}
// ========== CRUD PETUGAS ==========
public function getStaff()
{
    if (!Auth::check() || Auth::user()->role !== 'admin') {
        return response()->json(['message' => 'Unauthorized'], 401);
    }

    $staff = User::whereIn('role', ['loket1', 'loket2'])
        ->orderBy('created_at', 'desc')
        ->get();

    return response()->json([
        'staff' => $staff,
    ]);
}

public function storeStaff(Request $request)
{
    if (!Auth::check() || Auth::user()->role !== 'admin') {
        return response()->json(['message' => 'Unauthorized'], 401);
    }

    $data = $request->validate([
        'name' => 'required|string|max:100',
        'email' => 'required|email|unique:users,email',
        'password' => 'required|string|min:8',
        'role' => 'required|in:loket1,loket2',
    ]);

    $data['password'] = Hash::make($data['password']);

    $staff = User::create($data);

    return response()->json([
        'message' => 'Petugas berhasil ditambahkan',
        'staff' => $staff,
    ], 201);
}

public function updateStaff(Request $request, $id)
{
    if (!Auth::check() || Auth::user()->role !== 'admin') {
        return response()->json(['message' => 'Unauthorized'], 401);
    }

    $staff = User::whereIn('role', ['loket1', 'loket2'])->findOrFail($id);

    $data = $request->validate([
        'name' => 'required|string|max:100',
        'email' => 'required|email|unique:users,email,' . $id,
        'role' => 'required|in:loket1,loket2',
    ]);

    // Update password jika diisi
    if ($request->filled('password')) {
        $request->validate(['password' => 'string|min:8']);
        $data['password'] = Hash::make($request->password);
    }

    $staff->update($data);

    return response()->json([
        'message' => 'Petugas berhasil diupdate',
        'staff' => $staff,
    ]);
}

public function deleteStaff($id)
{
    if (!Auth::check() || Auth::user()->role !== 'admin') {
        return response()->json(['message' => 'Unauthorized'], 401);
    }

    $staff = User::whereIn('role', ['loket1', 'loket2'])->findOrFail($id);
    $staff->delete();

    return response()->json([
        'message' => 'Petugas berhasil dihapus',
    ]);
}

}
