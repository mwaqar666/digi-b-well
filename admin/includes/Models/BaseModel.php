<?php

namespace DigiB\Models;

use Dbout\WpOrm\Orm\AbstractModel;

/**
 * Base model for Digi-B custom tables.
 */
abstract class BaseModel extends AbstractModel
{
    const DELETED_AT = "deleted_at";

    public function getTable(): string
    {
        return $this->table;
    }

    public function toArray(): array
    {
        $this->hidden = array_unique(array_merge($this->hidden, [$this->primaryKey, $this::DELETED_AT]));

        return parent::toArray();
    }
}
