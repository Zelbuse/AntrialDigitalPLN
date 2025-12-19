<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // Administator
        User::updateOrCreate(
        ['email' => 'admin@pln.test'],
        [
            'name' => 'Administrator Utama',
            'password' => Hash::make('password123'),
            'role' => 'admin', // WAJIB ada 'admin'
        ]
    );

        // Petugas Loket 1
        User::updateOrCreate(
            ['email' => 'loket1@pln.test'],
            [
                'name' => 'Petugas Loket 1',
                'password' => Hash::make('password123'),
                'role' => 'loket1',
            ]
        );

        // Petugas Loket 2
        User::updateOrCreate(
            ['email' => 'loket2@pln.test'],
            [
                'name' => 'Petugas Loket 2',
                'password' => Hash::make('password123'),
                'role' => 'loket2',
            ]
        );
    }
}