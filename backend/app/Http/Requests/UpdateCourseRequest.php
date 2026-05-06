<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateCourseRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; 
    }

    public function rules(): array
    {
        return [
            'slug' => ['sometimes', 'string', 'max:255', Rule::unique('courses')->ignore($this->course)],
            'title' => 'sometimes|array',
            'title.es' => 'sometimes|string',
            'title.en' => 'sometimes|string',
            'description' => 'sometimes|array',
            'description.es' => 'sometimes|string',
            'description.en' => 'sometimes|string',
            'instructor_id' => 'sometimes|exists:users,id',
            'image' => 'nullable|image|max:10240',
        ];
    }
}
