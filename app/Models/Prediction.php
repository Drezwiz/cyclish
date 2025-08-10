<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;
use App\Models\Team;
use App\Models\Product;
use App\Models\User;

class Prediction extends Model
{
    use HasFactory;

    protected $primaryKey = 'id';
    public $incrementing = false;
    protected $keyType = 'string';
    protected $guarded=[];
    
    protected static function boot(){
        parent::boot();

        static::creating(function($model){
            if(!$model->getKey()){
                $model->{$model->getKeyName()}=(string) Str::uuid();
            }
        });
    }

    public function user(){
        return $this->belongsTo(User::class,"user_id");
    }
}
