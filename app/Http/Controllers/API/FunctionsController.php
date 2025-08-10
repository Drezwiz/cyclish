<?php

namespace App\Http\Controllers\API;

use App\Helpers\GeneralHelper;
use App\Http\Controllers\Controller;
use App\Models\ClientDesign;
use Illuminate\Http\Request;
use App\Models\Team;
use Intervention\Image\Facades\Image;
use Illuminate\Support\Facades\Storage;
use Aws\S3\S3Client;
use Aws\S3\Exception\S3Exception;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class FunctionsController extends Controller
{
    public function updateTeamImages(Request $request)
    {
        try {
            $images = $request->file('images');
            $uploaded = [];

            foreach ($images as $image) {
                $originalName = pathinfo($image->getClientOriginalName(), PATHINFO_FILENAME);
                $slug = strtolower($originalName);

                $team = Team::where('slug', $slug)->first();

                if (!$team) {
                    return response()->json(['error' => "Team with slug {$slug} not found"], 404);
                }

                $filename = uniqid() . '.' . $image->getClientOriginalExtension();
                $path = $image->storeAs('teams', $filename, 's3');
                $imageUrl = Storage::disk('s3')->url($path);
                $uploaded[] = $imageUrl;

                $team->image = $imageUrl;
                $team->save();
            }

            return response()->json([
                "status" => "success",
                "message" => "Team images updated successfully",
                "data" => $uploaded
            ]);
        } catch (\Throwable $th) {
            dd($th);
        }
    }

    public function uploadFile(Request $request)
    {
        try {
            $file = $request->file('file');
            $folder = $request->folder;
            $originalName = pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME);
            $filename = uniqid() . '.' . $file->getClientOriginalExtension();
            $path = $file->storeAs($folder, $filename, 's3');
            $imageUrl = Storage::disk('s3')->url($path);

            return response()->json([
                "uploaded" => true,
                "url" => $imageUrl
            ]);
        } catch (\Throwable $th) {
            return response()->json([
                "uploaded" => false,
                "message" => "An error occured while uploading file"
            ]);
        }
    }

    public function uploadClientMockups(Request $request)
    {
        try {
            $files = $request->file('files');
            $folder = $request->folder;

            $uploadedUrls = [];

            foreach ($files as $file) {
                $originalName = pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME);
                $filename = uniqid() . '-' . $originalName . '.' . $file->getClientOriginalExtension();
                $path = $file->storeAs($folder, $filename, 's3');
                $imageUrl = Storage::disk('s3')->url($path);
                $uploadedUrls[] = $imageUrl;
            }

            return response()->json([
                "uploaded" => true,
                "urls" => $uploadedUrls
            ]);
        } catch (\Throwable $th) {
            dd($th);
            return response()->json([
                "uploaded" => false,
                "message" => "An error occurred while uploading files"
            ]);
        }
    }

    public function create_client(Request $request)
    {
        try {
            //code...
            $images = json_encode($request->images);
            ClientDesign::create([
                'id' => (string) Str::uuid(),
                "client_name" => $request->client_name,
                "client_name_slug" => GeneralHelper::generate_slug($request->client_name, ClientDesign::class),
                "description" => $request->description,
                "images" => $images,
                "thumbnail" => $request->thumbnail,
            ]);

            return response()->json([
                "status" => "Success",
                "message" => "Created successfully"
            ]);
        } catch (\Throwable $th) {
            //throw $th;
            dd($th);
        }
    }
}
