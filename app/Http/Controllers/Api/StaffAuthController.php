<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class StaffAuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'email'    => 'required|email',
            'password' => 'required|string',
        ]);

        $user = User::where('email', $request->email)->first();

        if (! $user || ! Hash::check($request->password, $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Email atau password salah',
            ], 401);
        }

        // Pastikan hanya role loket yang boleh pakai endpoint ini
        if (! in_array($user->role, ['loket1', 'loket2'])) {
            return response()->json([
                'success' => false,
                'message' => 'Akun ini bukan petugas loket',
            ], 403);
        }

        // Kalau nanti pakai Sanctum:
        // $token = $user->createToken('staff-token')->plainTextToken;

        return response()->json([
            'success' => true,
            'user'    => [
                'id'    => $user->id,
                'name'  => $user->name,
                'email' => $user->email,
                'role'  => $user->role,
                'loket' => $user->role === 'loket1' ? '1' : '2',
            ],
            // 'token'  => $token, // aktifkan kalau butuh token
        ]);
    }
}
