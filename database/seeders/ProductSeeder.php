<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Product;
use App\Models\Category;
use App\Models\SubCategory;
use App\Models\SubSubCategory;
use App\Models\ProductType;
use App\Models\Gender;
use Illuminate\Support\Str;
use App\Models\Team;
use Illuminate\Support\Facades\File;
use App\Models\Size;
use App\Models\Material;
use App\Models\Color;
use App\Models\ProductVariation;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $jsonFile = storage_path('app/public/products.json');
        $jsonData = File::get($jsonFile);
        $products = json_decode($jsonData, true);

        $category = Category::where("slug","fashion-and-apparel")->get()->first();
        $sub_category = SubCategory::where("slug","mens-clothing")->get()->first();
        $sub_sub_category = SubSubCategory::where("slug","t-shirts")->get()->first();
        $product_type = ProductType::where("slug","jerseys")->get()->first();
        $gender = Gender::where("name","Unisex")->get()->first();

        $mancity = Team::where("slug","manchester-city")->get()->first();
        $mancity_id = $mancity->id;

        $manutd = Team::where("slug","manchester-united")->get()->first();
        $manutd_id = $manutd->id;

        $arsenal = Team::where("slug","arsenal")->get()->first();
        $arsenal_id = $arsenal->id;

        $chelsea = Team::where("slug","manchester-city")->get()->first();
        $chelsea_id = $chelsea->id;

        $chelsea = Team::where("slug","chelsea")->get()->first();
        $chelsea_id = $chelsea->id;

        $liverpool = Team::where("slug","liverpool")->get()->first();
        $liverpool_id = $liverpool->id;

        $barcelona = Team::where("slug","barcelona")->get()->first();
        $barcelona_id = $barcelona->id;

        $real_madrid = Team::where("slug","real-madrid")->get()->first();
        $real_madrid_id = $real_madrid->id;

        $juventus = Team::where("slug","juventus")->get()->first();
        $juventus_id = $juventus->id;

        $ac_milan = Team::where("slug","ac-milan")->get()->first();
        $ac_milan_id = $ac_milan->id;

        $inter_milan = Team::where("slug","inter-milan")->get()->first();
        $inter_milan_id = $inter_milan->id;

        $psg = Team::where("slug","psg")->get()->first();
        $psg_id = $psg->id;

        $brazil = Team::where("slug","brazil")->get()->first();
        $brazil_id = $brazil->id;

        $argentina = Team::where("slug","argentina")->get()->first();
        $argentina_id = $argentina->id;


        $japan = Team::where("slug","japan")->get()->first();
        $japan_id = $japan->id;

        $bayern = Team::where("slug","bayern-munich")->get()->first();
        $bayern_id = $bayern->id;

        $red_bull = Team::where("slug","red-bull")->get()->first();
        $red_bull_id = $red_bull->id;

        $teamIds = [
            "663697e77bcabc2d4900b3ce" => $mancity_id,
            "663697e77bcabc2d4900b3cf" => $barcelona_id,
            "663697e77bcabc2d4900b3d0" => $manutd_id,
            "663697e77bcabc2d4900b3d1" => $arsenal_id,
            "663697e77bcabc2d4900b3d2" => $real_madrid_id,
            "663697e77bcabc2d4900b3d3" => $liverpool_id,
            "663697e77bcabc2d4900b3d4" => $bayern_id,
            "663697e77bcabc2d4900b3d5" => $chelsea_id,
            "663697e77bcabc2d4900b3d6" => $psg_id,
            "663697e77bcabc2d4900b3d7" => $ac_milan_id,
            "663697e77bcabc2d4900b3d8" => $inter_milan_id,
            "663697e77bcabc2d4900b3d9" => $juventus_id,
            "66538f67836b3e4d4f81fa00" => $japan_id,
            "6660bef55abd1a9ae08f34f0" => $brazil_id,
            "6660c2c33a500cf08431c4a6" => $red_bull_id,
            "666fd891fa7a0f57f87423e5" => $argentina_id,
        ];
        
        foreach ($products as $product) {
            $data = [
                "id" => (string)Str::uuid(),
                "oid" => $product["_id"]['$oid'],
                "name" => $product["name"],
                "description" => $product["description"],
                "category_id" => $category->id,
                "sub_category_id" => $sub_category->id,
                "sub_sub_category_id" => $sub_sub_category->id,
                "product_type_id" => $product_type->id,
                "slug" => $product["slug"],
                "brand_id" => null,
                "price" => $product['price'],
                "discounted" => 0,
                "images" => isset($product['images'][0]['url']) 
                            ? (is_array($product['images'][0]['url']) 
                                ? json_encode([$product['images'][0]['url'][0]])
                                : json_encode([$product['images'][0]['url']])
                            )
                            : json_encode([]),
                "sizes" => json_encode($product['sizes']),
                "colors" => json_encode($product['colors']),
                "materials" => json_encode(['Cotton']),
                "gender_id" => $gender->id,
                "count_in_stock" => $product["countInStock"],
                "saved_by" => json_encode($product["savedBy"]),
                "team_id" => $teamIds[$product["team"]['$oid']] ?? null,
            ];
        
            $new_product = Product::create($data);

            $black = Color::where("name","Black")->get()->first();
            $cotton = Material::where("name","Cotton")->get()->first();

            $s = Size::where("name","S")->get()->first();
            $m = Size::where("name","M")->get()->first();
            $l = Size::where("name","L")->get()->first();
            $xl = Size::where("name","XL")->get()->first();
            $xxl = Size::where("name","XXL")->get()->first();
            $xxxl = Size::where("name","XXXL")->get()->first();

        
        $variations= [ [
                "id" => (string)Str::uuid(),
                "color_id" => $black->id,
                "material_id" => $cotton->id,
                "size_id" => $s->id,
                "price" => $product['price'],
                "images" => json_encode(array_column($product['images'], 'url')),
                "product_id" => $new_product->id,
          ],

           [
                "id" => (string)Str::uuid(),
                "color_id" => $black->id,
                "material_id" => $cotton->id,
                "size_id" => $m->id,
                "price" => $product['price'],
                "images" => json_encode(array_column($product['images'], 'url')),
                "product_id" => $new_product->id,
           ],

            [
                "id" => (string)Str::uuid(),
                "color_id" => $black->id,
                "material_id" => $cotton->id,
                "size_id" => $l->id,
                "price" => $product['price'],
                "images" => json_encode(array_column($product['images'], 'url')),
                "product_id" => $new_product->id,
            ],
            [
                "id" => (string)Str::uuid(),
                "color_id" => $black->id,
                "material_id" => $cotton->id,
                "size_id" => $xl->id,
                "price" => "2200",
                "images" => json_encode(array_column($product['images'], 'url')),
                "product_id" => $new_product->id,
            ],
            [
                "id" => (string)Str::uuid(),
                "color_id" => $black->id,
                "material_id" => $cotton->id,
                "size_id" => $xxl->id,
                "price" => "2200",
                "images" => json_encode(array_column($product['images'], 'url')),
                "product_id" => $new_product->id,
            ],
            [
                "id" => (string)Str::uuid(),
                "color_id" => $black->id,
                "material_id" => $cotton->id,
                "size_id" => $xxxl->id,
                "price" => "2200",
                "images" => json_encode(array_column($product['images'], 'url')),
                "product_id" => $new_product->id,
            ],
        ];

        foreach($variations as $variation){
            ProductVariation::create($variation);
        }
        }
    }
}
