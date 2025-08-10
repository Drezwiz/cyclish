<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;
use App\Models\Team;
use App\Models\Product;
use App\Models\User;

class Giveaway extends Model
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

    public function team_1(){
        return $this->belongsTo(Team::class,"team_1_id");
    }

    public function team_2(){
        return $this->belongsTo(Team::class,"team_2_id");
    }

    public function product_1(){
        return $this->belongsTo(Product::class,"product_1_id");
    }

    public function product_2(){
        return $this->belongsTo(Product::class,"product_2_id");
    }

    public function winner(){
        return $this->belongsTo(User::class,"winner_id");
    }
}
