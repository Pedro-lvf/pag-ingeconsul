<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BlogCategory;
use Illuminate\Http\Request;

class BlogCategoryController extends Controller
{
    public function index()
    {
        return response()->json(BlogCategory::all());
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'slug' => 'required|string|unique:blog_categories,slug',
            'name' => 'required|array',
            'name.es' => 'required|string',
            'name.en' => 'required|string',
        ]);
        return response()->json(BlogCategory::create($data), 201);
    }

    public function show(BlogCategory $blogCategory)
    {
        return response()->json($blogCategory);
    }

    public function update(Request $request, BlogCategory $blogCategory)
    {
        $data = $request->validate([
            'slug' => 'sometimes|string|unique:blog_categories,slug,' . $blogCategory->id,
            'name' => 'sometimes|array',
        ]);
        $blogCategory->update($data);
        return response()->json($blogCategory);
    }

    public function destroy(BlogCategory $blogCategory)
    {
        $blogCategory->delete();
        return response()->noContent();
    }
}
