<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;    
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException; 
use App\Enum\UserRole;   

class AuthController extends Controller
{
    public function register(Request $request){
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => UserRole::Member->value,
        ]);
        
        return response()->json(
            ['user' => $user, 
            'token' => $user->createToken('auth')->plainTextToken]
        );

    }

    public function login(Request $request){
        $validated = $request->validate([
            'email' => 'required|string|email',
            'password' => 'required|string',
        ]);

        $user = User::where('email', $validated['email'])->first();

        if (! $user || !Hash::check($validated['password'], $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['Email atau password salah.'],
            ]);
        }   

        return response()->json(
            ['user' => $user, 
            'token' => $user->createToken('auth')->plainTextToken]
        );
        
    }

    public function logout(Request $request){
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'Logged out berhasil']);
    }
}