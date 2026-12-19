<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Http\Exceptions\HttpResponseException;

class StoreLivreRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'titre'    => 'required|string|max:255',
            'auteur'   => 'required|string|max:150',
            'prix'     => 'required|numeric|min:0',
            'quantite' => 'required|integer|min:0',
        ];
    }

    public function messages(): array
    {
        return [
            'required' => 'Le champ :attribute est obligatoire.',
            'numeric'  => 'Le champ :attribute doit être un nombre.',
            'integer'  => 'Le champ :attribute doit être un entier.',
            'min'      => 'Le champ :attribute doit être positif ou nul.',
        ];
    }

    protected function failedValidation(Validator $validator)
    {
        throw new HttpResponseException(response()->json([
            'message' => 'Données invalides',
            'errors'  => $validator->errors(),
        ], 422));
    }
        
}