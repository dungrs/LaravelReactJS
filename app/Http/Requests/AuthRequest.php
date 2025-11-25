<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class AuthRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true; // phải để true mới cho phép request thực hiện
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'username' => 'required|email',
            'password' => 'required'
        ];
    }

    /**
     * Custom validation messages
     */
    public function messages()
    {
        return [
            'username.required' => 'Email không được để trống.',
            'username.email' => 'Email không hợp lệ.',
            'password.required' => 'Mật khẩu không được để trống.',
        ];
    }
}
