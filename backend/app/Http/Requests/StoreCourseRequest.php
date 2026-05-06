<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreCourseRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; 
    }

    public function rules(): array
    {
        return [
            'slug' => 'required|string|unique:courses,slug|max:255',
            'title' => 'required|array',
            'title.es' => 'required|string',
            'title.en' => 'required|string',
            'description' => 'required|array',
            'description.es' => 'required|string',
            'description.en' => 'required|string',
            'instructor_id' => 'required|exists:users,id',
            'image' => 'nullable|image|max:10240',
        ];
    }
}
