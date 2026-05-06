<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class BlogPostResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'slug' => $this->slug,
            'title' => $this->getTranslations('title'),
            'content' => $this->getTranslations('content'),
            'excerpt' => $this->excerpt ? $this->getTranslations('excerpt') : null,
            'reading_time' => $this->reading_time,
            'status' => $this->status,
            'published_at' => $this->published_at,
            'category' => [
                'id' => $this->category->id ?? null,
                'name' => $this->category ? $this->category->getTranslations('name') : null,
            ],
            'author' => [
                'id' => $this->author->id ?? null,
                'name' => $this->author->name ?? null,
            ],
            'image_url' => $this->featured_image,
            'created_at' => $this->created_at->toDateTimeString(),
        ];
    }
}
