<?php

namespace App\Console\Commands;

use App\Models\Product;
use Illuminate\Console\Command;
use Illuminate\Support\Str;

class PopulateShortDescription extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'app:populate-short-description';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = '';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $products = Product::all();
        $count = 0;
        foreach ($products as $product) {
            $count = $count + 1;
            $markdown = $product->description;
            $html = Str::markdown($markdown);
            $plainText = strip_tags($html);

            $product->update([
                "short_description" => $plainText
            ]);

            dump("Product number ", $count, " updated");
        }
    }
}
