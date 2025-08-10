<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;
use App\Models\PickupMtaaniLocation;

class PickupMtaaniAgent extends Model
{
    use HasFactory;

    protected $primaryKey = 'id';
    public $incrementing = false;
    protected $keyType = 'string';
    
    protected static function boot(){
        parent::boot();

        static::creating(function($model){
            if(!$model->getKey()){
                $model->{$model->getKeyName()}=(string) Str::uuid();
            }
        });
    }

    public function location()
    {
        return $this->belongsTo(PickupMtaaniLocation::class, 'pickup_mtaani_location_id');
    }
}
