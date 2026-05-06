<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Http\Requests\StoreCourseRequest;
use App\Http\Requests\UpdateCourseRequest;
use App\Http\Resources\CourseResource;
use Illuminate\Http\Request;

class CourseController extends Controller
{
    public function index()
    {
        return CourseResource::collection(Course::with('instructor')->paginate(10));
    }

    public function store(StoreCourseRequest $request)
    {
        $data = $request->validated();
        
        $course = Course::create($data);

        if ($request->hasFile('image')) {
            $course->addMediaFromRequest('image')->toMediaCollection('courses');
            $course->image_path = $course->getFirstMediaUrl('courses');
            $course->save();
        }

        return new CourseResource($course->load('instructor'));
    }

    public function show(Course $course)
    {
        $course->load('instructor');
        return new CourseResource($course);
    }

    public function update(UpdateCourseRequest $request, Course $course)
    {
        $data = $request->validated();
        $course->update($data);

        if ($request->hasFile('image')) {
            $course->clearMediaCollection('courses');
            $course->addMediaFromRequest('image')->toMediaCollection('courses');
            $course->image_path = $course->getFirstMediaUrl('courses');
            $course->save();
        }

        return new CourseResource($course->load('instructor'));
    }

    public function destroy(Course $course)
    {
        $course->delete();
        return response()->json(['message' => 'Curso eliminado exitosamente.']);
    }
}
