<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Contact;
use App\Models\Quote;
use App\Models\EnquiryComment;
use Illuminate\Http\Request;

class EnquiryController extends Controller
{
    // Get all contacts
    public function contacts(Request $request)
    {
        $status = $request->get('status');

        $query = Contact::with('comments.user')->latest();

        if ($status) {
            $query->where('status', $status);
        }

        $contacts = $query->paginate(20);

        return response()->json([
            'success' => true,
            'data' => $contacts,
            'stats' => [
                'total' => Contact::count(),
                'new' => Contact::where('status', 'new')->count(),
                'read' => Contact::where('status', 'read')->count(),
                'closed' => Contact::where('status', 'closed')->count(),
            ]
        ]);
    }

    // Get all quotes
    public function quotes(Request $request)
    {
        $status = $request->get('status');

        $query = Quote::with('comments.user')->latest();

        if ($status) {
            $query->where('status', $status);
        }

        $quotes = $query->paginate(20);

        return response()->json([
            'success' => true,
            'data' => $quotes,
            'stats' => [
                'total' => Quote::count(),
                'new' => Quote::where('status', 'new')->count(),
                'read' => Quote::where('status', 'read')->count(),
                'closed' => Quote::where('status', 'closed')->count(),
            ]
        ]);
    }

    // Update enquiry status
    public function updateStatus(Request $request, $type, $id)
    {
        $request->validate([
            'status' => 'required|in:new,read,closed'
        ]);

        $model = $type === 'contact' ? Contact::class : Quote::class;
        $enquiry = $model::findOrFail($id);
        $enquiry->status = $request->status;
        $enquiry->save();

        return response()->json([
            'success' => true,
            'message' => 'Status updated successfully',
            'data' => $enquiry
        ]);
    }

    // Add comment to enquiry
    public function addComment(Request $request, $type, $id)
    {
        $request->validate([
            'comment' => 'required|string|min:1'
        ]);

        $comment = EnquiryComment::create([
            'enquiry_type' => $type,
            'enquiry_id' => $id,
            'comment' => $request->comment,
            'user_id' => $request->user()->id,
        ]);

        $comment->load('user');

        return response()->json([
            'success' => true,
            'message' => 'Comment added successfully',
            'data' => $comment
        ]);
    }

    // Delete enquiry
    public function delete($type, $id)
    {
        $model = $type === 'contact' ? Contact::class : Quote::class;
        $enquiry = $model::findOrFail($id);

        // Delete associated comments
        EnquiryComment::where('enquiry_type', $type)
            ->where('enquiry_id', $id)
            ->delete();

        $enquiry->delete();

        return response()->json([
            'success' => true,
            'message' => ucfirst($type) . ' deleted successfully'
        ]);
    }

    // Get dashboard stats
    public function stats()
    {
        return response()->json([
            'success' => true,
            'data' => [
                'contacts' => [
                    'total' => Contact::count(),
                    'new' => Contact::where('status', 'new')->count(),
                    'today' => Contact::whereDate('created_at', today())->count(),
                ],
                'quotes' => [
                    'total' => Quote::count(),
                    'new' => Quote::where('status', 'new')->count(),
                    'today' => Quote::whereDate('created_at', today())->count(),
                ],
                'recent_contacts' => Contact::latest()->take(5)->get(),
                'recent_quotes' => Quote::latest()->take(5)->get(),
            ]
        ]);
    }
}
