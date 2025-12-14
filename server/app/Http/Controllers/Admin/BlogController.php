<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

class BlogController extends Controller
{
    public function index(Request $request)
    {
        $status = $request->get('status');

        $query = BlogPost::with('author')->latest();

        if ($status) {
            $query->where('status', $status);
        }

        $posts = $query->paginate(20);

        return response()->json([
            'success' => true,
            'data' => $posts,
            'stats' => [
                'total' => BlogPost::count(),
                'published' => BlogPost::where('status', 'published')->count(),
                'draft' => BlogPost::where('status', 'draft')->count(),
            ]
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'excerpt' => 'required|string|max:500',
            'content' => 'required|string',
            'category' => 'required|string',
            'tags' => 'nullable|array',
            'featured_image' => 'nullable|image|max:2048', // 2MB max
            'status' => 'required|in:draft,published',
        ]);

        $post = new BlogPost();
        $post->title = $validated['title'];
        $post->slug = Str::slug($validated['title']);
        $post->excerpt = $validated['excerpt'];
        $post->content = $validated['content'];
        $post->category = $validated['category'];
        $post->tags = $validated['tags'] ?? [];
        $post->status = $validated['status'];
        $post->author_id = $request->user()->id;

        // Handle image upload
        if ($request->hasFile('featured_image')) {
            $path = $request->file('featured_image')->store('blog-images', 'public');
            $post->featured_image = config('app.url') . '/storage/' . $path;
        }

        if ($validated['status'] === 'published' && !$post->published_at) {
            $post->published_at = now();
        }

        $post->save();

        return response()->json([
            'success' => true,
            'message' => 'Blog post created successfully',
            'data' => $post
        ], 201);
    }

    public function show($id)
    {
        $post = BlogPost::with('author')->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => $post
        ]);
    }

    public function update(Request $request, $id)
    {
        $post = BlogPost::findOrFail($id);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'excerpt' => 'required|string|max:500',
            'content' => 'required|string',
            'category' => 'required|string',
            'tags' => 'nullable|array',
            'featured_image' => 'nullable|image|max:2048',
            'status' => 'required|in:draft,published',
        ]);

        $post->title = $validated['title'];
        $post->slug = Str::slug($validated['title']);
        $post->excerpt = $validated['excerpt'];
        $post->content = $validated['content'];
        $post->category = $validated['category'];
        $post->tags = $validated['tags'] ?? [];
        $post->status = $validated['status'];

        // Set published date when publishing
        if ($validated['status'] === 'published' && !$post->published_at) {
            $post->published_at = now();
        }

        // Handle image upload or removal
        if ($request->hasFile('featured_image')) {
            // Delete old image if exists
            if ($post->featured_image) {
                $oldImagePath = str_replace(config('app.url') . '/storage/', '', $post->featured_image);
                Storage::disk('public')->delete($oldImagePath);
            }

            // Upload new image
            $path = $request->file('featured_image')->store('blog-images', 'public');
            $post->featured_image = config('app.url') . '/storage/' . $path;
        } elseif ($request->input('remove_image') === '1') {
            // User wants to remove the image
            if ($post->featured_image) {
                $oldImagePath = str_replace(config('app.url') . '/storage/', '', $post->featured_image);
                Storage::disk('public')->delete($oldImagePath);
                $post->featured_image = null;
            }
        }

        $post->save();

        return response()->json([
            'success' => true,
            'message' => 'Blog post updated successfully',
            'data' => $post
        ]);
    }

    public function destroy($id)
    {
        $post = BlogPost::findOrFail($id);

        // Delete featured image if exists
        if ($post->featured_image) {
            $imagePath = str_replace(config('app.url') . '/storage/', '', $post->featured_image);
            Storage::disk('public')->delete($imagePath);
        }

        $post->delete();

        return response()->json([
            'success' => true,
            'message' => 'Blog post deleted successfully'
        ]);
    }

    public function publish($id)
    {
        $post = BlogPost::findOrFail($id);
        $post->status = 'published';
        $post->published_at = now();
        $post->save();

        return response()->json([
            'success' => true,
            'message' => 'Blog post published successfully',
            'data' => $post
        ]);
    }

    public function unpublish($id)
    {
        $post = BlogPost::findOrFail($id);
        $post->status = 'draft';
        $post->save();

        return response()->json([
            'success' => true,
            'message' => 'Blog post unpublished successfully',
            'data' => $post
        ]);
    }
}
