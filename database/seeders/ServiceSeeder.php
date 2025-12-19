<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Service;

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        // Loket 1 Services
        Service::create(['code' => 'L1-KOM', 'name' => 'Komplain Pelanggan', 'loket' => '1', 'estimated_duration' => 12, 'status' => 'active']);
        Service::create(['code' => 'L1-BYR', 'name' => 'Pembayaran/Tagihan', 'loket' => '1', 'estimated_duration' => 8, 'status' => 'active']);
        Service::create(['code' => 'L1-INF', 'name' => 'Informasi Layanan', 'loket' => '1', 'estimated_duration' => 10, 'status' => 'active']);
        Service::create(['code' => 'L1-ADU', 'name' => 'Pengaduan', 'loket' => '1', 'estimated_duration' => 12, 'status' => 'active']);
        Service::create(['code' => 'L1-P2L', 'name' => 'P2TL', 'loket' => '1', 'estimated_duration' => 15, 'status' => 'active']);

        // Loket 2 Services
        Service::create(['code' => 'L2-PSG', 'name' => 'Pasang Baru', 'loket' => '2', 'estimated_duration' => 15, 'status' => 'active']);
        Service::create(['code' => 'L2-TDY', 'name' => 'Tambah Daya', 'loket' => '2', 'estimated_duration' => 15, 'status' => 'active']);
        Service::create(['code' => 'L2-LSM', 'name' => 'Loss Meter', 'loket' => '2', 'estimated_duration' => 12, 'status' => 'active']);
        Service::create(['code' => 'L2-MIG', 'name' => 'Migrasi', 'loket' => '2', 'estimated_duration' => 12, 'status' => 'active']);
        Service::create(['code' => 'L2-PRP', 'name' => 'Prabayar Pasca/Pasca Prabayar', 'loket' => '2', 'estimated_duration' => 10, 'status' => 'active']);
        Service::create(['code' => 'L2-TGK', 'name' => 'Tunggakan', 'loket' => '2', 'estimated_duration' => 10, 'status' => 'active']);
        Service::create(['code' => 'L2-GNM', 'name' => 'Ganti Nama', 'loket' => '2', 'estimated_duration' => 12, 'status' => 'active']);
    }
}
