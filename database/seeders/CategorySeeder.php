<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;
use App\Models\Category;
use App\Models\SubCategory;
use App\Models\SubSubCategory;
use App\Models\ProductType;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $category=[
            "id"=>(string) Str::uuid(),
            "name"=>"Fashion & Apparel",
            "description"=>"",
            "image"=>"",
            "icon"=>"",
            "slug"=>"fashion-and-apparel"
        ];

        $data = Category::create($category);
        $category_id = $data->id;

        $sub_category=[
            "id"=>(string) Str::uuid(),
            "name"=>"Men's Clothing",
            "description"=>"",
            "image"=>"",
            "icon"=>"",
            "slug"=>"mens-clothing",
            "category_id"=>$category_id
        ];
        $sub_category_data = SubCategory::create($sub_category);

        //T shirt sub sub category
        $sub_sub_category=[
            "name"=>"T-Shirts",
            "description"=>"",
            "image"=>"",
            "icon"=>"",
            "slug"=>"t-shirts",
            "sub_category_id"=>$sub_category_data->id
        ];
        $sub_sub_category_data = SubSubCategory::create($sub_sub_category);

        //Sweaters sub sub category
        $sweaters=[
            "name"=>"Sweaters",
            "description"=>"",
            "image"=>"",
            "icon"=>"",
            "slug"=>"sweaters",
            "sub_category_id"=>$sub_category_data->id
        ];
        $sweaters_data = SubSubCategory::create($sweaters);

        //Caps sub sub category
        $hats=[
            "name"=>"Hats",
            "description"=>"",
            "image"=>"",
            "icon"=>"",
            "slug"=>"hats",
            "sub_category_id"=>$sub_category_data->id
        ];
        $hat_data = SubSubCategory::create($hats);




        //------------------------------Product types------------------------------------

        //Jerseys ptype
        $product_type=[
            "id"=>(string) Str::uuid(),
            "name"=>"Jerseys",
            "description"=>"",
            "image"=>"",
            "icon"=>"",
            "slug"=>"jerseys",
            "sub_sub_category_id"=>$sub_sub_category_data->id
        ];
        $prde = ProductType::create($product_type);

        //T shirt product type
        $product_type_2=[
            "id"=>(string) Str::uuid(),
            "name"=>"T-Shirts",
            "description"=>"",
            "image"=>"",
            "icon"=>"",
            "slug"=>"t-shirts",
            "sub_sub_category_id"=>$sub_sub_category_data->id
        ];
        ProductType::create($product_type_2);

        $hoodies=[
            "id"=>(string) Str::uuid(),
            "name"=>"Hoodies",
            "description"=>"",
            "image"=>"",
            "icon"=>"",
            "slug"=>"hoodies",
            "sub_sub_category_id"=>$sweaters_data->id
        ];
        ProductType::create($hoodies);

        $cap=[
            "id"=>(string) Str::uuid(),
            "name"=>"Caps",
            "description"=>"",
            "image"=>"",
            "icon"=>"",
            "slug"=>"caps",
            "sub_sub_category_id"=>$hat_data->id
        ];
        ProductType::create($cap);

    }
}
