<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\AuthRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cookie;
use Symfony\Component\HttpFoundation\Response;
use Tymon\JWTAuth\Facades\JWTAuth;

class AuthController extends Controller
{
    private $refreshTTL;  // phút

    public function __construct()
    {
        $this->refreshTTL = config('jwt.refresh_ttl'); 
    }

    /**
     * Login và trả token
     */
    public function login(AuthRequest $request): JsonResponse
    {
        $credentials = [
            'email'    => $request->input('username'),
            'password' => $request->input('password'),
        ];

        if (!$token = Auth::attempt($credentials)) {
            return response()->json([
                'error' => 'Tài khoản hoặc mật khẩu không chính xác!'
            ], Response::HTTP_UNAUTHORIZED);
        }

        $user = auth()->user();

        [$accessCookie, $refreshCookie, $refreshToken] =
            $this->generateCookies($user, $token);

        return $this->respondWithToken(
            $token,
            $refreshToken,
            $user,
        )
        ->withCookie($accessCookie)
        ->withCookie($refreshCookie);
    }

    /**
     * Chuẩn hóa dữ liệu trả về
     */
    protected function respondWithToken(
        string $token,
        string $refreshToken,
        User $user,

    ): JsonResponse
    {
        return response()->json([
            'user'                => new UserResource($user),
            'access_token'        => $token,
            'refresh_token'       => $refreshToken,
            'token_type'          => 'bearer',
        ]);
    }

    /**
     * Thông tin user hiện tại
     */
    public function me(): JsonResponse
    {
        return response()->json(new UserResource(auth()->user()), 200);
    }

    /**
     * Refresh token
     */
    public function refresh(Request $request): JsonResponse
    {
        try {
            if ($request->hasCookie('refresh_token')) {
                $refreshToken = $request->cookie('refresh_token');
                $decoded = JWTAuth::getJWTProvider()->decode($refreshToken);

                $user = User::findOrFail($decoded['user_id']);

                $newAccess = Auth::login($user);
                [$accessCookie, $refreshCookie, $newRefreshToken] =
                    $this->generateCookies($user, $newAccess);

                return $this->respondWithToken(
                    $newAccess,
                    $newRefreshToken,
                    $user,
                )
                ->withCookie($accessCookie)
                ->withCookie($refreshCookie);
            } else {
                // return response()->json(['message' => 'Token không hợp lệ!'], 401);
                die();
            }
        } catch (\Exception $e) {
            return response()->json(['message' => 'Token không hợp lệ!'], 401);
        }
    }

    /**
     * Tạo cookies
     */
    private function generateCookies(User $user, string $accessToken): array
    {
        // Payload refresh token
        $refreshPayload = [
            'user_id'    => $user->id,
            'expires_in' => $this->refreshTTL,
            'random'     => uniqid()
        ];

        $refreshToken = JWTAuth::getJWTProvider()->encode($refreshPayload);

        // Access cookie
        $accessCookie = Cookie::make(
            'access_token',
            $accessToken,
            auth()->factory()->getTTL(), // phút
            '/',
            null,
            true,
            true,
            false,
            'None'
        );

        // Refresh cookie
        $refreshCookie = Cookie::make(
            'refresh_token',
            $refreshToken,
            config('jwt.refresh_ttl'), // phút
            '/',
            null,
            true,
            true,
            false,
            'None'
        );

        return [$accessCookie, $refreshCookie, $refreshToken];
    }
}
