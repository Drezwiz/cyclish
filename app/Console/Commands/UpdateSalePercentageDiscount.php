<?php

namespace App\Console\Commands;

use App\Models\Product;
use Illuminate\Console\Command;

class UpdateSalePercentageDiscount extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'update-sale-percentage-discount';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Command description';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $products = Product::where("discounted",1)->whereNotNull("sale_price")->where("sale_price",">",0)->get();
        foreach ($products as $product) {
           //calculate sale percentage 
           $price = $product->price;
           $sale_price = $product->sale_price;
           $sale_percentage = round((($price - $sale_price)/$price)*100,2);

            $product->update([
                "sale_percentage"=>$sale_percentage
            ]);

            dump("---Sale updated---");
        }
    }
}
