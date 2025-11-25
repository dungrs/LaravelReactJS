<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use App\Http\Requests\AuthRequest;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Cookie;

class AuthController extends Controller
{
    public function __construct()
    {
        // Middleware auth:api, bỏ comment nếu muốn bảo vệ các route trừ login
        // $this->middleware('auth:api')->except(['login']);
    }

    /**
     * Login user và trả về JWT token
     */
    public function login(AuthRequest $request): JsonResponse
    {
        $credentials = [
            'email' => $request->input('username'), // nếu bạn dùng email làm username
            'password' => $request->input('password'),
        ];

        // Kiểm tra thông tin đăng nhập
        if (!$token = Auth::attempt($credentials)) {
            return response()->json([
                'error' => 'Tài khoản hoặc mật khẩu không chính xác!'
            ], Response::HTTP_UNAUTHORIZED);
        }

        // Tạo cookie để gửi token về client
        $cookie = Cookie::make(
            'access_token', // tên cookie
            $token,         // giá trị token
            Auth::factory()->getTTL(), // thời gian sống (phút)
        );

        return $this->respondWithToken($token)->withCookie($cookie);
    }

    /**
     * Trả JWT token chuẩn
     */
    protected function respondWithToken(string $token): JsonResponse
    {
        return response()->json([
            'access_token' => $token,
            'token_type'   => 'bearer',
            'expires_in'   => Auth::factory()->getTTL() * 60, // TTL tính theo giây
        ], Response::HTTP_OK);
    }
}
