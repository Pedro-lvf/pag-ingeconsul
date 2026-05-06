<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreInquiryRequest extends FormRequest
{
    public function authorize(): bool { return true; }

    public function rules(): array
    {
        return [
            'type' => 'required|in:contact,quote',
            'company' => 'required_if:type,quote|string|max:255',
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:50',
            'country' => 'required|string|max:100',
            'industry' => 'nullable|string|max:255',
            'job_title' => 'nullable|string|max:255',
            'contact_method' => 'nullable|in:email,phone',
            'subject' => 'nullable|string|max:255',
            'message' => 'required|string',
            'privacy_accepted' => 'required|accepted',
            'newsletter_opt_in' => 'nullable|boolean',
            
            // Validación Extrema: Máximo 3 archivos, de hasta 10MB c/u (10240 KB), formatos estandar.
            'files' => 'nullable|array|max:3',
            'files.*' => 'file|max:10240|mimes:pdf,dwg,dxf,png,jpg,jpeg', 
        ];
    }
}
