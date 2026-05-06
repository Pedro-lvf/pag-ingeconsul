<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateBlogPostRequest extends FormRequest
{
    public function authorize(): bool { return true; }

    public function rules(): array
    {
        return [
            'slug' => ['sometimes', 'string', 'max:255', Rule::unique('blog_posts')->ignore($this->blog_post)],
            'title' => 'sometimes|array',
            'content' => 'sometimes|array',
            'excerpt' => 'nullable|array',
            'category_id' => 'sometimes|exists:blog_categories,id',
            'author_id' => 'sometimes|exists:users,id',
            'image' => 'nullable|image|max:10240',
            'status' => 'sometimes|in:draft,published',
            'published_at' => 'nullable|date',
        ];
    }
}
