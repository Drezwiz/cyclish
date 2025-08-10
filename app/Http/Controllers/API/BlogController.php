<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Blog;
use App\Models\BlogView;

class BlogController extends Controller
{
    public function incrementViewCount(Request $request){
        try {
            $user_fingerprint = $request->user_fingerprint;
            $blog_id = $request->blog_id;

            $existing = BlogView::where("user_fingerprint",$user_fingerprint)->where('blog_id', $blog_id)->first();
            if($existing){
                return response()->json([
                    "status"=>"Success",
                    "message"=>"User had already viewed"
                ]);
            }else{
                BlogView::create([
                    "user_fingerprint"=>$user_fingerprint,
                    "blog_id"=>$blog_id
                ]);

                Blog::where("id",$blog_id)->increment("view_count");

                return response()->json([
                    "status"=>"Success",
                    "message"=>"Successfully stored user view"
                ]);
            }
        } catch (\Throwable $th) {
            dd($th);
            return response()->json([
                "status"=>"Failed",
                "message"=>"An error occured while incrementing view count"
            ]);
        }
    }
}
