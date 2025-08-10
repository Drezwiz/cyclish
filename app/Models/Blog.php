<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Blog extends Model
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
        return $this->belongsTo(User::class);
    }


    public function category(){
        return $this->belongsTo(BlogCategory::class);
    }



}
