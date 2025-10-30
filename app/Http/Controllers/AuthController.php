<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $request->validate([
            "name" => "required|string|max:255",
            "email" => "required|email|unique:users,email",
            "password" => "required|string|min:6|confirmed"
        ]);

        $user = User::create([
            "name" => $request->name,
            "email" => $request->email,
            "password" => $request->password,
            "role" => "user",
        ]);

        Auth::login($user);

        return redirect("/dashboard");
    }

    public function login(Request $request)
    {
        Log::info('Login attempt started.');

        $credentials = $request->validate([
            "email" => "required|email",
            "password" => "required",
        ]);

        // Breadcrumb 2: What credentials are we using?
        Log::info('Credentials validated:', $credentials);

        // Breadcrumb 3: The most important check. What is Auth::attempt returning?
        if (Auth::attempt($credentials)) {
            Log::info('Auth::attempt was successful.'); // Did we get in here?

            $request->session()->regenerate();

            if (Auth::user()->role === "admin") {
                Log::info('User is an admin, redirecting to admin dashboard.');
                return redirect()->route("admin.dashboard");
            }

            Log::info('User is a standard user, redirecting to dashboard.');
            return redirect("/dashboard");
        }

        // Breadcrumb 4: If we are here, it means Auth::attempt failed.
        Log::info('Auth::attempt failed. Redirecting back with errors.');

        return back()->withErrors([
            "email" => "invalid credentials",
        ]);
    }

    public function logout(Request $request)
    {
        Auth::logout();

        $request->session()->invalidate();

        $request->session()->regenerateToken();

        return redirect()->route("login");
    }
}
