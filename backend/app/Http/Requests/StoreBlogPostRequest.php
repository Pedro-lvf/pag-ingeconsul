<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreBlogPostRequest extends FormRequest
{
    public function authorize(): bool { return true; }

    public function rules(): array
    {
        return [
            'slug' => 'required|string|unique:blog_posts,slug|max:255',
            'title' => 'required|array',
            'title.es' => 'required|string',
            'title.en' => 'required|string',
            'content' => 'required|array',
            'content.es' => 'required|string',
            'content.en' => 'required|string',
            'excerpt' => 'nullable|array',
            'category_id' => 'required|exists:blog_categories,id',
            'author_id' => 'required|exists:users,id',
            'image' => 'nullable|image|max:10240',
            'status' => 'required|in:draft,published',
            'published_at' => 'nullable|date',
        ];
    }
}
