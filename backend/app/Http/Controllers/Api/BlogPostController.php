<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use App\Http\Requests\StoreBlogPostRequest;
use App\Http\Requests\UpdateBlogPostRequest;
use App\Http\Resources\BlogPostResource;

class BlogPostController extends Controller
{
    private function calculateReadingTime($contentArray)
    {
        $text = strip_tags($contentArray['es'] ?? $contentArray['en'] ?? '');
        $wordCount = str_word_count($text);
        return (int) ceil($wordCount / 200);
    }

    public function index()
    {
        return BlogPostResource::collection(BlogPost::with(['category', 'author'])->paginate(10));
    }

    public function store(StoreBlogPostRequest $request)
    {
        $data = $request->validated();
        $data['reading_time'] = $this->calculateReadingTime($data['content']);
        
        $post = BlogPost::create($data);

        if ($request->hasFile('image')) {
            $post->addMediaFromRequest('image')->toMediaCollection('blog_posts');
            $post->featured_image = $post->getFirstMediaUrl('blog_posts');
            $post->save();
        }

        return new BlogPostResource($post->load(['category', 'author']));
    }

    public function show(BlogPost $blogPost)
    {
        return new BlogPostResource($blogPost->load(['category', 'author']));
    }

    public function update(UpdateBlogPostRequest $request, BlogPost $blogPost)
    {
        $data = $request->validated();
        
        if (isset($data['content'])) {
            $data['reading_time'] = $this->calculateReadingTime($data['content']);
        }
        
        $blogPost->update($data);

        if ($request->hasFile('image')) {
            $blogPost->clearMediaCollection('blog_posts');
            $blogPost->addMediaFromRequest('image')->toMediaCollection('blog_posts');
            $blogPost->featured_image = $blogPost->getFirstMediaUrl('blog_posts');
            $blogPost->save();
        }

        return new BlogPostResource($blogPost->load(['category', 'author']));
    }

    public function destroy(BlogPost $blogPost)
    {
        $blogPost->delete();
        return response()->json(['message' => 'Artículo eliminado.']);
    }
}
