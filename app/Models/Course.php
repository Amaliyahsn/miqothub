<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Course extends Model
{
    protected $fillable = ['name', 'description', 'price', 'duration_value', 'duration_unit'];

    public function users()
    {
        return $this->belongsToMany(User::class)
                    ->withPivot('expires_at')
                    ->withTimestamps();
    }
}
