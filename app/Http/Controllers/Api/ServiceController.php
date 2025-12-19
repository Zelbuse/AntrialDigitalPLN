<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Illuminate\Http\Request;

class ServiceController extends Controller
{
    // Get all active services
    public function index()
    {
        $services = Service::active()->orderBy('loket')->orderBy('name')->get();
        return response()->json($services);
    }

    // Get services by loket
    public function getByLoket($loket)
    {
        $services = Service::active()
            ->where('loket', $loket)
            ->orderBy('name')
            ->get();
        
        return response()->json($services);
    }
}
