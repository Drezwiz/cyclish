import React, { useContext, useEffect, useState } from "react";

import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { FileUploader } from "react-drag-drop-files";
import { AppContext } from "@/Context/app-context";
import AdminLayout from "@/Layouts/admin-layout";
import { Head, usePage } from "@inertiajs/react";
import LoadingData from "@/Components/loading-data";
import PrimaryButton from "@/Components/primary-button";
import Label from "@/Components/label";
import PrimaryInput from "@/Components/primary-input";
import MyCKEditor from "@/Components/my-ck-editor";
import Line from "@/Components/line";

export default function CreateBlog() {
    const { userData, activePath, setActivePath } = useContext(AppContext);
    const { blog_categories, auth, access_token } = usePage().props
    const [title, setTitle] = useState("");
    const [preview, setPreview] = useState("");
    const [content, setContent] = useState("");
    const [image, setImage] = useState("");
    const [category, setCategory] = useState("");
    const [loadingData, setLoadingData] = useState(false);

    const [uploadingImage, setUploadingImage] = useState(false);
    const [processing, setProcessing] = useState(false);

    const fileTypes = ["jpg", "png", "jpeg", "webp"];

    useEffect(() => {
        setActivePath(window.location.href)
    }, []);

    const handleChange = async (file) => {
        try {
            const url = `/api/file-upload`
            setUploadingImage(true);

            const data = new FormData();
            data.append("file", file);
            data.append("folder", "blog");

            const headers = {
                "Authorization": "Bearer " + access_token
            }

            const response = await axios.post(url, data, { headers });
            setUploadingImage(false);
            if (response.data.uploaded) {
                setImage(response.data.url);
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {

            setUploadingImage(false);
            toast.error("An error occured");
        }
    };

    async function createPost(e) {
        try {
            e.preventDefault();
            setProcessing(true);
            const data = {
                user_id: auth.user.id,
                title,
                content,
                image,
                category_id: category,
                preview,
            };
            const response = await axios.post(`/api/blog/create`, data);
            setProcessing(false);
            if (response.data.status === "Success") {
                toast.success(response.data.message);
                setImage("");
                setTitle("");
                setContent("");
                setCategory("");
                setPreview("");
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            setProcessing(false);
            toast.error("An error occured");
        }
    }

    return (
        <AdminLayout>
            <Head>
                <title>{"Create Blog"}</title>
            </Head>

            {loadingData && <LoadingData />}
            <Toaster />
            <h1 className="font-black text-[40px] text-white mb-4">CREATE A BLOG POST</h1>
            <Line />

            <div className="z-0 text-black">
                <Label myStyles="mb-4 text-white">Display image*</Label>

                <FileUploader
                    multiple={false}
                    handleChange={handleChange}
                    name="file"
                    types={fileTypes}
                >
                    <div className="flex items-center justify-center w-full">
                        <label className="px-2 flex flex-col items-center justify-center w-full border-2 border-gray-300 border-dashed rounded-sm cursor-pointer bg-white hover:bg-purple-50 overflow-auto">
                            {image ? (
                                <img src={image} alt="" className="object-cover" />
                            ) : (
                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                    <svg
                                        fill="currentColor"
                                        viewBox="0 0 16 16"
                                        className="w-10 h-10 text-gray-400"
                                    >
                                        <path d="M.002 3a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2h-12a2 2 0 01-2-2V3zm1 9v1a1 1 0 001 1h12a1 1 0 001-1V9.5l-3.777-1.947a.5.5 0 00-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 00-.63.062L1.002 12zm5-6.5a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0z" />
                                    </svg>

                                    {uploadingImage ? (
                                        <p className="text-gray-400 text-sm mt-4">
                                            Processing image...
                                        </p>
                                    ) : (
                                        <p className="text-gray-400 text-sm mt-4">
                                            Click to add an image or drag and drop
                                        </p>
                                    )}
                                </div>
                            )}
                        </label>
                    </div>
                </FileUploader>

                <Label myStyles="mb-4 mt-4 text-white">Post Title*</Label>
                <PrimaryInput
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g An Introvert's Guide to Being Successful at Work."
                    className="mb-4 text-black rounded-sm"
                    px="px-2"
                    type="text"
                    required={true}
                    maxLength={100}
                />

                <Label myStyles="mb-4 mt-4 text-white">Post preview*</Label>
                <textarea
                    value={preview}
                    onChange={(e) => setPreview(e.target.value)}
                    placeholder="e.g An Introvert's Guide to Being Successful at Work."
                    className="mb-4 text-black rounded-sm w-full p-2 min-h-[50px]"
                    maxLength={240}
                ></textarea>

                <Label myStyles="mb-4 text-white">Content*</Label>


                <MyCKEditor description={content} set_description={setContent} access_token={access_token} />


                <Label myStyles="my-4 text-white">Category*</Label>

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className={`h-[50px] rounded-sm px-2 w-full `}
                >
                    {blog_categories.map((item, i) => (
                        <option key={i} value={item.id}>
                            {item.name}
                        </option>
                    ))}
                </select>

                {/* <div className="text-white ck-content">{parse(content)}</div> */}

                <PrimaryButton
                    processing={processing}
                    disabled={!image || !title || !content || !preview}
                    onClick={createPost}
                    className="w-full mt-10 text-white"
                >
                    Create Post
                </PrimaryButton>
            </div>
        </AdminLayout>
    );
}
