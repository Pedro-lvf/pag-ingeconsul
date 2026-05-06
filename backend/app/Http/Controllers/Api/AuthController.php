<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;

class AuthController extends Controller
{
    /**
     * Step 1: Login Request. Verifies credentials and generates OTP.
     */
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $user = User::where('email', $request->email)->first();

        if (! $user || ! Hash::check($request->password, $user->password)) {
            return response()->json(['message' => 'Credenciales incorrectas.'], 401);
        }

        // Generate 6-digit OTP
        $otp = rand(100000, 999999);
        Cache::put('otp_' . $user->id, $otp, now()->addMinutes(10));

        // TO-DO: Trigger Mailtrap / Postmark Real Email. 
        // For Local Development, we log it and return it in the response secretly.
        Log::info("Login attempt for User ID {$user->id}. OTP Generated: {$otp}");

        return response()->json([
            'message' => 'Código OTP de validación enviado a su correo electrónico.',
            // Only visible locally for debugging
            'dev_mode_otp' => app()->environment('local') ? $otp : null
        ]);
    }

    /**
     * Step 2: Verification Request. Matches OTP and generates JWT/Bearer token.
     */
    public function verify(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'otp' => 'required|digits:6'
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user) {
            return response()->json(['message' => 'Usuario no encontrado o sesión inválida.'], 404);
        }

        $cachedOtp = Cache::get('otp_' . $user->id);

        if (!$cachedOtp || $cachedOtp != $request->otp) {
            return response()->json(['message' => 'Código OTP inválido o expirado.'], 401);
        }

        // Success - Clear OTP Cache
        Cache::forget('otp_' . $user->id);

        // Generate Sanctum Access Token
        $token = $user->createToken('admin-panel-access')->plainTextToken;

        return response()->json([
            'message' => 'Autenticación exitosa. Bienvenido.',
            'token' => $token,
            'user' => $user
        ]);
    }

    /**
     * Logout
     */
    public function logout(Request $request)
    {
        if ($request->user()) {
            $request->user()->currentAccessToken()->delete();
        }
        
        return response()->json(['message' => 'Sesión terminada.']);
    }
}
