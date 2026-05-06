<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CourseResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'slug' => $this->slug,
            'title' => $this->getTranslations('title'),
            'description' => $this->getTranslations('description'),
            'instructor' => [
                'id' => $this->instructor->id ?? null,
                'name' => $this->instructor->name ?? null,
            ],
            'image_url' => $this->image_path,
            'created_at' => $this->created_at->toDateTimeString(),
        ];
    }
}
