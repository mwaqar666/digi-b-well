<?php

namespace DigiB\Models;

use Dbout\WpOrm\Orm\AbstractModel;

/**
 * Base model for Digi-B custom tables.
 */
abstract class BaseModel extends AbstractModel
{
    /**
     * Return the table name exactly as defined in the model,
     *
     * @return string
     */
    public function getTable(): string
    {
        return $this->table;
    }
}
