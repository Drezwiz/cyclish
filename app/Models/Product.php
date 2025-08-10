<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;
use App\Models\Team;
use App\Models\Category;
use App\Models\SubCategory;
use App\Models\SubSubCategory;
use App\Models\ProductType;

class Product extends Model
{
    use HasFactory;
    protected $primaryKey = 'id';
    public $incrementing = false;
    protected $keyType = 'string';
    protected $guarded=[];
    // protected $casts = [
    //     'images' => 'array',
    // ];
    
    protected static function boot(){
        parent::boot();

        static::creating(function($model){
            if(!$model->getKey()){
                $model->{$model->getKeyName()}=(string) Str::uuid();
            }
        });
    }

    public function team(){
        return $this->belongsTo(Team::class);
    }
    public function category(){
        return $this->belongsTo(Category::class);
    }
    public function sub_category(){
        return $this->belongsTo(SubCategory::class);
    }
    public function sub_sub_category(){
        return $this->belongsTo(SubSubCategory::class);
    }
    public function product_type(){
        return $this->belongsTo(ProductType::class);
    }
    
}
