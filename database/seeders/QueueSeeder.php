<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Queue;
use App\Models\Service;

class QueueSeeder extends Seeder
{
    public function run(): void
    {
        $service1 = Service::where('loket', '1')->first();
        $service2 = Service::where('loket', '2')->first();

        // Loket 1
        for ($i = 1; $i <= 5; $i++) {
            Queue::create([
                'queue_number' => 'L1-00' . $i,
                'service_id' => $service1->id,
                'customer_name' => 'Customer L1 #' . $i,
                'customer_id' => '12345678' . $i,
                'email' => 'cust' . $i . '@test.com',
                'loket' => '1',
                'status' => 'waiting'
            ]);
        }

        // Loket 2
        for ($i = 1; $i <= 5; $i++) {
            Queue::create([
                'queue_number' => 'L2-00' . $i,
                'service_id' => $service2->id,
                'customer_name' => 'Customer L2 #' . $i,
                'customer_id' => '98765432' . $i,
                'email' => 'l2_' . $i . '@test.com',
                'loket' => '2',
                'status' => 'waiting'
            ]);
        }
    }
}
