<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use Illuminate\Http\Request;

class BlogController extends Controller
{
    /**
     * Get all published blog posts (public access)
     */
    public function index(Request $request)
    {
        $category = $request->get('category');
        $limit = $request->get('limit', 20);

        $query = BlogPost::with('author')
            ->where('status', 'published')
            ->whereNotNull('published_at')
            ->orderBy('published_at', 'desc');

        if ($category) {
            $query->where('category', $category);
        }

        $posts = $query->paginate($limit);

        return response()->json([
            'success' => true,
            'data' => $posts
        ]);
    }

    /**
     * Get a single published blog post by slug or ID (public access)
     */
    public function show($slugOrId)
    {
        // Try to find by slug first, then by ID
        $post = BlogPost::with('author')
            ->where('status', 'published')
            ->where(function($query) use ($slugOrId) {
                $query->where('slug', $slugOrId)
                      ->orWhere('id', $slugOrId);
            })
            ->firstOrFail();

        return response()->json([
            'success' => true,
            'data' => $post
        ]);
    }

    /**
     * Get blog categories with post counts
     */
    public function categories()
    {
        $categories = BlogPost::where('status', 'published')
            ->select('category')
            ->selectRaw('COUNT(*) as count')
            ->groupBy('category')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $categories
        ]);
    }
}
