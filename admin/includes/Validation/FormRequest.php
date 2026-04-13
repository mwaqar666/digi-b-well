<?php

namespace DigiB\Validation;

use DigiB\Validation\Contracts\Validatable;
use DigiB\Http\Request;

abstract class FormRequest implements Validatable
{
    protected array $validatedData = [];

    public function __construct(protected Request $request, protected ValidationService $validationService) {}

    abstract public function rules(): array;

    public function validate(): void
    {
        $this->validationService->validate($this);
    }

    public function validated(): array
    {
        return $this->validatedData;
    }

    public function setValidatedData(array $data): void
    {
        $this->validatedData = $data;
    }

    public function get(string $key, $default = null)
    {
        return $this->request->input($key, $default);
    }

    public function getRequest(): Request
    {
        return $this->request;
    }
}
