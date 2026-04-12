<?php

namespace DigiB\API\Controllers;

use DigiB\Http\Exceptions\NotFoundException;

abstract class BaseCrudController
{
    abstract protected function getModelClass(): string;

    // -------------------------------------------------------------------------
    // Route action methods (named to match Router::resource() conventions)
    // -------------------------------------------------------------------------

    public function index(): array
    {
        return $this->getModelClass()::all()->toArray();
    }

    public function show(int $id): object
    {
        $item = $this->getModelClass()::find($id);

        if (!$item) {
            throw new NotFoundException();
        }

        return $item;
    }

    public function store(): object
    {
        return $this->getModelClass()::create($this->fillableFields());
    }

    public function update(int $id): object
    {
        $item = $this->getModelClass()::find($id);

        if (!$item) {
            throw new NotFoundException();
        }

        $item->update($this->fillableFields());

        return $item;
    }

    public function destroy(int $id): array
    {
        $item = $this->getModelClass()::find($id);

        if (!$item) {
            throw new NotFoundException();
        }

        $item->delete();

        return ['deleted' => true, 'id' => $id];
    }

    // -------------------------------------------------------------------------
    // Helpers
    // -------------------------------------------------------------------------

    /**
     * Extract only the model's fillable fields from the current request inputs.
     * RouteDispatcher passes request params as primitives via container->call().
     */
    protected function fillableFields(): array
    {
        $model = $this->getModelClass();
        $instance = new $model();
        $fillable = $instance->getFillable();

        // All request params are available via the container-resolved Request
        $request = \Illuminate\Container\Container::getInstance()->make(\DigiB\Http\Request::class);

        return array_filter(
            $request->all(),
            fn($key) => in_array($key, $fillable),
            ARRAY_FILTER_USE_KEY
        );
    }
}
