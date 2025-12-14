<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Quote;
use App\Mail\QuoteReceived;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Mail;

class QuoteController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $quotes = Quote::latest()->paginate(20);
        return response()->json($quotes);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'full_name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'company' => 'nullable|string|max:255',
            'project_type' => 'required|string|max:255',
            'project_details' => 'required|string|min:20',
            'budget' => 'nullable|string|max:100',
            'timeline' => 'nullable|string|max:100',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $quote = Quote::create([
            'full_name' => $request->full_name,
            'email' => $request->email,
            'company' => $request->company,
            'project_type' => $request->project_type,
            'project_details' => $request->project_details,
            'budget' => $request->budget,
            'timeline' => $request->timeline,
            'ip_address' => $request->ip(),
        ]);

        // Send confirmation email to user
        try {
            Mail::to($quote->email)->send(new QuoteReceived($quote));
        } catch (\Exception $e) {
            \Log::error('Failed to send quote confirmation email: ' . $e->getMessage());
        }

        return response()->json([
            'success' => true,
            'message' => 'Quote request received! We will contact you within 24 hours.',
            'data' => $quote
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $quote = Quote::findOrFail($id);
        return response()->json($quote);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
