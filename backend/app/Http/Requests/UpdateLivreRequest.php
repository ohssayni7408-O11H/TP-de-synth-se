<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Http\Exceptions\HttpResponseException;

class UpdateLivreRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $prefix = $this->isMethod('PUT') ? 'required' : 'sometimes|required';

        return [
            'titre'    => $prefix . '|string|max:255',
            'auteur'   => $prefix . '|string|max:150',
            'prix'     => $prefix . '|numeric|min:0',
            'quantite' => $prefix . '|integer|min:0',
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