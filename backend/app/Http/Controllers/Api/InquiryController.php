<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Inquiry;
use App\Http\Requests\StoreInquiryRequest;
use Illuminate\Http\Request;

class InquiryController extends Controller
{
    // Listado de Solicitudes (Solo Admins)
    public function index()
    {
        // Se cargan los adjuntos de la librería spatie automáticamente o se acceden por media
        return response()->json(Inquiry::latest()->paginate(20));
    }

    // Método Público para que los usuarios dejen un Formulario Híbrido
    public function store(StoreInquiryRequest $request)
    {
        $data = $request->validated();
        
        // TODO: Integrar lógica de validación de Google reCAPTCHA v3 / Cloudflare Turnstile
        
        $inquiry = Inquiry::create($data);

        // Guardado transparente de Archivos usando Spatie MediaLibrary
        if ($request->hasFile('files')) {
            foreach ($request->file('files') as $file) {
                $inquiry->addMedia($file)->toMediaCollection('attachments');
            }
        }

        // TODO: Despachar Trabajo en Cola (Queue/Job) para enviar un Email de Notificación a Admins.

        return response()->json([
            'message' => 'Su solicitud ha sido enviada exitosamente. Nos contactaremos pronto.',
            'reference_id' => $inquiry->id 
        ], 201);
    }

    public function show(Inquiry $inquiry)
    {
        $inquiry->load('media'); // Cargar la relacion de media
        return response()->json($inquiry);
    }

    public function destroy(Inquiry $inquiry)
    {
        $inquiry->delete();
        return response()->json(['message' => 'Solicitud eliminada.']);
    }
}
