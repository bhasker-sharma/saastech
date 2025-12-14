<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class UserController extends Controller
{
    /**
     * Get all users (except super admin from .env)
     */
    public function index(Request $request)
    {
        // Only super admin can manage users
        if (!$request->user()->isSuperAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized. Only super admin can manage users.'
            ], 403);
        }

        // Exclude the super admin from .env from the list
        $superAdminEmail = config('app.super_admin_email');
        $users = User::where('email', '!=', $superAdminEmail)->latest()->get();

        return response()->json([
            'success' => true,
            'data' => $users
        ]);
    }

    /**
     * Create a new user
     */
    public function store(Request $request)
    {
        // Only super admin can create users
        if (!$request->user()->isSuperAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized. Only super admin can create users.'
            ], 403);
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:8',
            'role' => 'required|in:viewer,editor,admin,super_admin',
            'permissions' => 'nullable|array',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => $validated['role'],
            'permissions' => $validated['permissions'] ?? [],
            'is_admin' => in_array($validated['role'], ['admin', 'super_admin']),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'User created successfully',
            'data' => $user
        ], 201);
    }

    /**
     * Update user
     */
    public function update(Request $request, $id)
    {
        // Only super admin can update users
        if (!$request->user()->isSuperAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized. Only super admin can update users.'
            ], 403);
        }

        $user = User::findOrFail($id);

        // Cannot modify super admin from .env
        if ($user->email === config('app.super_admin_email')) {
            return response()->json([
                'success' => false,
                'message' => 'Cannot modify the super administrator account.'
            ], 403);
        }

        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'email' => ['sometimes', 'email', Rule::unique('users')->ignore($user->id)],
            'password' => 'sometimes|string|min:8',
            'role' => 'sometimes|in:viewer,editor,admin,super_admin',
            'permissions' => 'nullable|array',
        ]);

        if (isset($validated['name'])) {
            $user->name = $validated['name'];
        }

        if (isset($validated['email'])) {
            $user->email = $validated['email'];
        }

        if (isset($validated['password'])) {
            $user->password = Hash::make($validated['password']);
        }

        if (isset($validated['role'])) {
            $user->role = $validated['role'];
            $user->is_admin = in_array($validated['role'], ['admin', 'super_admin']);
        }

        if (isset($validated['permissions'])) {
            $user->permissions = $validated['permissions'];
        }

        $user->save();

        return response()->json([
            'success' => true,
            'message' => 'User updated successfully',
            'data' => $user
        ]);
    }

    /**
     * Delete user
     */
    public function destroy(Request $request, $id)
    {
        // Only super admin can delete users
        if (!$request->user()->isSuperAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized. Only super admin can delete users.'
            ], 403);
        }

        $user = User::findOrFail($id);

        // Cannot delete super admin
        if ($user->email === config('app.super_admin_email')) {
            return response()->json([
                'success' => false,
                'message' => 'Cannot delete the super administrator account.'
            ], 403);
        }

        // Cannot delete yourself
        if ($user->id === $request->user()->id) {
            return response()->json([
                'success' => false,
                'message' => 'You cannot delete your own account.'
            ], 403);
        }

        $user->delete();

        return response()->json([
            'success' => true,
            'message' => 'User deleted successfully'
        ]);
    }
}
