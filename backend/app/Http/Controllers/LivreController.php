<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreLivreRequest;
use App\Http\Resources\LivreResource;
use App\Services\LivreService;
use App\Http\Requests\UpdateLivreRequest;

class LivreController extends Controller
{
    public function __construct(private LivreService $service) {}

    public function index()
    {
        return LivreResource::collection($this->service->all());
    }

    public function show(int $id)
    {
        $livre = $this->service->find($id);

        if (!$livre) {
            return response()->json(['message' => 'Livre non trouvé'], 404);
        }

        return new LivreResource($livre);
    }

    public function store(StoreLivreRequest $request)
    {
        $livre = $this->service->create($request->validated());

        return (new LivreResource($livre))->response()->setStatusCode(201);
    }
   
    public function update(UpdateLivreRequest $request, int $id)
    {
     $livre = $this->service->find($id);

    if (!$livre) {
        return response()->json(['message' => 'Livre non trouvé'], 404);
    }

    $livre = $this->service->update($livre, $request->validated());

    return new LivreResource($livre);
    }
    
    public function destroy(int $id)
    {
      $livre = $this->service->find($id);

      if (!$livre) {
        return response()->json(['message' => 'Livre non trouvé'], 404);
       }

       $this->service->delete($livre);

        return response()->noContent();
    }
}