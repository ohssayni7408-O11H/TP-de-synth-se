<?php

namespace App\Services;

use App\Models\Livre;

class LivreService
{
    public function all()
    {
        return Livre::all();
    }

    public function find(int $id): ?Livre
    {
        return Livre::find($id);
    }

    public function create(array $data): Livre
    {
        return Livre::create($data);
    }
    public function update(Livre $livre, array $data): Livre
    {
        $livre->update($data);

         return $livre;
    }
    public function delete(Livre $livre): void
    {
        $livre->delete();
    }
}