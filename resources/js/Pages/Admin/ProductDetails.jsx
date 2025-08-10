import Label from "@/Components/label";
import MyCKEditor from "@/Components/my-ck-editor";
import RequiredSign from "@/Components/required-sign";
import SelectComponent from "@/Components/select-component";
import TextInput from "@/Components/text-input";
import { AppContext } from "@/Context/app-context";
import AdminLayout from "@/Layouts/admin-layout";
import { Head, usePage } from "@inertiajs/react";
import React, { useContext, useEffect, useState } from "react";
import { Button, Drawer } from "flowbite-react";
import PrimaryButton from "@/Components/primary-button";
import RightIcon from "@/Components/right-icon";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import Select from "react-select";
import makeAnimated from "react-select/animated";

export default function ProductDetails() {
    const { activePath, setActivePath } = useContext(AppContext);
    const { product, teams, brands, genders, categories, auth, access_token } =
        usePage().props;

    const formatDate = (date) => {
        if (!date) return null;
        const d = new Date(date);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    };

    const [images, setImages] = useState([]);
    const [image_1, set_image_1] = useState(
        JSON.parse(product.images)[0] || null
    );
    const [image_2, set_image_2] = useState(
        JSON.parse(product.images)[1] || null
    );
    const [image_3, set_image_3] = useState(
        JSON.parse(product.images)[2] || null
    );
    const [image_4, set_image_4] = useState(
        JSON.parse(product.images)[3] || null
    );
    const [image_5, set_image_5] = useState(
        JSON.parse(product.images)[4] || null
    );
    const [image_6, set_image_6] = useState(null);
    const [image_7, set_image_7] = useState(null);
    const [image_8, set_image_8] = useState(null);
    const [name, set_name] = useState(product.name || "");
    const [team, set_team] = useState(product.team?.id);
    const [gender, set_gender] = useState(product.gender_id);
    const [brand, set_brand] = useState(product.brand_id);
    const [price, set_price] = useState(product.price);
    const [sale_price, set_sale_price] = useState(product.sale_price || "");
    const [sale_start_date, set_sale_start_date] = useState(
        formatDate(product.sale_start_date) || null
    );
    const [sale_end_date, set_sale_end_date] = useState(
        formatDate(product.sale_end_date) || null
    );
    const [count_in_stock, set_count_in_stock] = useState(
        product.count_in_stock
    );
    const [color, set_color] = useState(JSON.parse(product.colors)[0]);
    const [material, set_material] = useState(JSON.parse(product.materials)[0]);
    const [description, set_description] = useState(product.description || "");
    const [short_description, set_short_description] = useState(product.short_description || "");
    const [category, set_category] = useState(product.category);
    const [sub_category, set_sub_category] = useState(product.sub_category);
    const [sub_categories, set_sub_categories] = useState([]);
    const [sub_sub_category, set_sub_sub_category] = useState(
        product.sub_sub_category
    );
    const [sub_sub_categories, set_sub_sub_categories] = useState([]);
    const [product_type, set_product_type] = useState(product.product_type);
    const [product_types, set_product_types] = useState([]);
    const [tab_index, set_tab_index] = useState(0);
    const [uploading, setUploading] = useState(false);
    const [active_image, set_active_image] = useState(false);
    const [processing, setProcessing] = useState(false);
    const [selected_sizes, set_selected_sizes] = useState([]);

    const sizes = [
        { value: "S", label: "S" },
        { value: "M", label: "M" },
        { value: "XL", label: "XL" },
        { value: "XXL", label: "XXL" },
        { value: "XXXL", label: "XXXL" },
    ];

    const image_components = [
        "image_1",
        "image_2",
        "image_3",
        "image_4",
        "image_5",
    ];

    const [isOpen, setIsOpen] = useState(false);

    const handleClose = () => setIsOpen(false);
    const animatedComponents = makeAnimated();

    useEffect(() => {
        setActivePath(window.location.href);
        formatSizes();
    }, []);

    function formatSizes() {
        let default_sizes = product.sizes;
        default_sizes = JSON.parse(default_sizes);
        const formated = default_sizes.map((item) => {
            return {
                value: item,
                label: item,
            };
        });

        set_selected_sizes(formated);
    }

    const handleFileChange = async (e, index) => {
        set_active_image(index);
        const file = e.target.files[0];
        if (file) {
            setUploading(true);
            const fileURL = await uploadFile(file);
            // const fileURL = URL.createObjectURL(file);
            if (index == 0) {
                set_image_1(fileURL);
            } else if (index == 1) {
                set_image_2(fileURL);
            } else if (index == 2) {
                set_image_3(fileURL);
            } else if (index == 3) {
                set_image_4(fileURL);
            } else if (index == 4) {
                set_image_5(fileURL);
            } else if (index == 5) {
                set_image_6(fileURL);
            } else if (index == 6) {
                set_image_7(fileURL);
            } else if (index == 7) {
                set_image_8(fileURL);
            }
            setUploading(false);
        }
    };

    async function uploadFile(file) {
        const file_upload_url = "/api/file-upload";
        const body = new FormData();
        body.append("file", file);
        body.append("folder", "products");
        const response = await axios.post(file_upload_url, body, {
            headers: {
                "Content-Type": "form-data",
                Authorization: "Bearer " + access_token,
            },
        });
        return response.data.url;
    }

    const triggerFileInput = (image) => {
        document.getElementById(image).click();
    };

    function removeImage(index) {
        if (index == 0) {
            set_image_1(null);
        } else if (index == 1) {
            set_image_2(null);
        } else if (index == 2) {
            set_image_3(null);
        } else if (index == 3) {
            set_image_4(null);
        } else if (index == 4) {
            set_image_5(null);
        } else if (index == 5) {
            set_image_6(null);
        } else if (index == 6) {
            set_image_7(null);
        } else if (index == 7) {
            set_image_8(null);
        }
    }

    async function updateProduct(e) {
        e.preventDefault();
        try {
            const images = [];
            if (image_1) images.push(image_1);
            if (image_2) images.push(image_2);
            if (image_3) images.push(image_3);
            if (image_4) images.push(image_4);
            if (image_5) images.push(image_5);

            if (images.length < 1) {
                toast.error("Add at least 1 image");
            } else if (!name) {
                toast.error("Name is required");
            } else if (!description) {
                toast.error("Description is required");
            } else if (!short_description) {
                toast.error("Short description is required");
            } else if (!price) {
                toast.error("Price is required");
            } else if (!category) {
                toast.error("Category is required");
            } else if (!sub_category) {
                toast.error("Sub category is required");
            } else if (!sub_sub_category) {
                toast.error("Sub sub category is required");
            } else if (!product_type) {
                toast.error("Product type is required");
            } else if (!gender) {
                toast.error("Gender is required");
            } else if (!count_in_stock) {
                toast.error("count in stock id=s required");
            } else if (!color) {
                toast.error("Colors is required");
            } else if (sizes.length < 1) {
                toast.error("Sizes are required");
            } else if (!material) {
                toast.error("Material is required");
            } else {
                setProcessing(true);
                let sale_percentage = 0;
                if (sale_price) {
                    sale_percentage =
                        ((parseInt(price) - parseInt(sale_price)) /
                            parseInt(price)) *
                        100;
                }
                const data = {
                    product_id: product.id,
                    user_id: auth.user.id,
                    name,
                    price,
                    sale_price,
                    sale_start_date,
                    sale_end_date,
                    sale_percentage,
                    discounted: sale_price ? 1 : 0,
                    description,
                    short_description,
                    images,
                    category_id: category.id,
                    sub_category_id: sub_category.id,
                    sub_sub_category_id: sub_sub_category.id,
                    product_type_id: product_type.id,
                    gender_id: gender,
                    team_id: team,
                    count_in_stock: count_in_stock,
                    colors: [color],
                    sizes: selected_sizes.map((item) => {
                        return item.value;
                    }),
                    materials: [material],
                    brand_id: brand,
                };
                const url = `/api/product`;
                const response = await axios.put(url, data);
                if (response.data.status === "Success") {
                    toast.success(response.data.message);
                } else {
                    toast.error(response.data.message);
                }
            }
            setProcessing(false);
        } catch (error) {
            setProcessing(false);
            toast.error("An error has occured while adding product");
        }
    }

    return (
        <AdminLayout>
            <Head>
                <title>{name}</title>
                <meta name="description" content={description} />

                <meta property="og:title" content={name} />
                <meta property="og:description" content={description} />
                <meta property="og:url" content={`${activePath}`} />
                <meta property="og:image" content={image_1} />
            </Head>

            <Toaster />
            <form onSubmit={updateProduct}>
                <h2 className="text-white font-bold text-[20px] mb-10">
                    Update Product Information
                </h2>
                <div className="flex gap-4 w-full">
                    {image_components.map((item, i) => (
                        <div key={i} className="relative">
                            {(item == "image_1" && image_1) ||
                            (item == "image_2" && image_2) ||
                            (item == "image_3" && image_3) ||
                            (item == "image_4" && image_4) ||
                            (item == "image_5" && image_5) ? (
                                <button
                                    onClick={() => removeImage(i)}
                                    className="w-[30px] h-[30px] rounded-full bg-orange-600 flex items-center justify-center text-white absolute right-[-10px]"
                                >
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                        height="1em"
                                        width="1em"
                                    >
                                        <path fill="none" d="M0 0h24v24H0z" />
                                        <path d="M4 8h16v13a1 1 0 01-1 1H5a1 1 0 01-1-1V8zm2 2v10h12V10H6zm3 2h2v6H9v-6zm4 0h2v6h-2v-6zM7 5V3a1 1 0 011-1h8a1 1 0 011 1v2h5v2H2V5h5zm2-1v1h6V4H9z" />
                                    </svg>
                                </button>
                            ) : (
                                <></>
                            )}

                            <input
                                type="file"
                                id={item}
                                onChange={(e) => handleFileChange(e, i)}
                                style={{ display: "none" }}
                            />

                            <button
                                disabled={uploading}
                                className="w-[200px] h-[200px] bg-gray-100 rounded-lg border-doted flex items-center justify-center hover:bg-gray-200"
                                onClick={() => triggerFileInput(item)}
                            >
                                {(item == "image_1" && image_1) ||
                                (item == "image_2" && image_2) ||
                                (item == "image_3" && image_3) ||
                                (item == "image_4" && image_4) ||
                                (item == "image_5" && image_5) ? (
                                    <img
                                        className="object-contain w-full h-full"
                                        src={
                                            item == "image_1"
                                                ? image_1
                                                : item == "image_2"
                                                ? image_2
                                                : item == "image_3"
                                                ? image_3
                                                : item == "image_4"
                                                ? image_4
                                                : image_5
                                        }
                                        alt={"product-image"}
                                    />
                                ) : uploading && i == active_image ? (
                                    <div role="status">
                                        <svg
                                            aria-hidden="true"
                                            className="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
                                            viewBox="0 0 100 101"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                                                fill="currentColor"
                                            />
                                            <path
                                                d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                                                fill="currentFill"
                                            />
                                        </svg>
                                        <span className="sr-only">
                                            Loading...
                                        </span>
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center justify-center">
                                        <svg
                                            viewBox="0 0 512 512"
                                            fill="currentColor"
                                            className="w-[40px] h-[40px] text-orange-500"
                                        >
                                            <path
                                                fill="none"
                                                stroke="currentColor"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={32}
                                                d="M256 112v288M400 256H112"
                                            />
                                        </svg>
                                        <span className="text-gray-400 font-bold">
                                            Image
                                        </span>
                                    </div>
                                )}
                            </button>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-10">
                    <div>
                        <p className={"text-white text-[20px] mb-2 font-bold"}>
                            Product Name
                            <RequiredSign />
                        </p>
                        <TextInput
                            required
                            value={name}
                            onChange={(e) => set_name(e.target.value)}
                            className="h-[50px] w-full"
                            placeholder="e.g Japanese custom jersey"
                        />
                    </div>

                    <div>
                        <p className={"text-white text-[20px] mb-2 font-bold"}>
                            Category
                            <RequiredSign />
                        </p>
                        <button
                            onClick={() => setIsOpen(true)}
                            className="h-[50px] bg-white rounded-lg flex items-center text-gray-800 px-4 w-full"
                        >
                            {!product_type
                                ? "Click to select category"
                                : product_type.name}
                        </button>
                    </div>

                    <div>
                        <p className={"text-white text-[20px] mb-2 font-bold"}>
                            Team
                        </p>
                        <SelectComponent
                            required
                            value={team}
                            onChange={(e) => set_team(e.target.value)}
                            data={teams}
                        />
                    </div>

                    <div>
                        <p className={"text-white text-[20px] mb-2 font-bold"}>
                            Gender
                            <RequiredSign />
                        </p>
                        <SelectComponent
                            required
                            value={gender}
                            onChange={(e) => set_gender(e.target.value)}
                            data={genders}
                        />
                    </div>

                    <div>
                        <p className={"text-white text-[20px] mb-2 font-bold"}>
                            Global Price
                            <RequiredSign />
                        </p>
                        <TextInput
                            required
                            value={price}
                            onChange={(e) => set_price(e.target.value)}
                            className="h-[50px] w-full"
                            placeholder="e.g 1850"
                        />
                    </div>

                    <div>
                        <p className={"text-white text-[20px] mb-2 font-bold"}>
                            Sale Price
                        </p>
                        <TextInput
                            value={sale_price}
                            onChange={(e) => set_sale_price(e.target.value)}
                            required
                            className="h-[50px] w-full"
                            placeholder="e.g 1290"
                        />
                    </div>

                    <div>
                        <p className={"text-white text-[20px] mb-2 font-bold"}>
                            Sale Start Date
                        </p>
                        <TextInput
                            value={sale_start_date || ""}
                            type="date"
                            onChange={(e) =>
                                set_sale_start_date(e.target.value)
                            }
                            required
                            className="h-[50px] w-full"
                        />
                    </div>

                    <div>
                        <p className={"text-white text-[20px] mb-2 font-bold"}>
                            Sale End Date
                        </p>
                        <TextInput
                            value={sale_end_date || ""}
                            type="date"
                            onChange={(e) => set_sale_end_date(e.target.value)}
                            required
                            className="h-[50px] w-full"
                        />
                    </div>

                    <div>
                        <p className={"text-white text-[20px] mb-2 font-bold"}>
                            Brand
                            <RequiredSign />
                        </p>
                        <SelectComponent
                            required
                            value={brand}
                            onChange={(e) => set_brand(e.target.value)}
                            data={brands}
                        />
                    </div>

                    <div>
                        <p className={"text-white text-[20px] mb-2 font-bold"}>
                            Color
                            <RequiredSign />
                        </p>
                        <TextInput
                            required
                            value={color}
                            onChange={(e) => set_color(e.target.value)}
                            className="h-[50px] w-full"
                            placeholder="e.g Red"
                        />
                    </div>

                    <div>
                        <p className={"text-white text-[20px] mb-2 font-bold"}>
                            Material
                            <RequiredSign />
                        </p>
                        <TextInput
                            required
                            value={material}
                            onChange={(e) => set_material(e.target.value)}
                            className="h-[50px] w-full"
                            placeholder="e.g Cotton"
                        />
                    </div>

                    <div>
                        <p className={"text-white text-[20px] mb-2 font-bold"}>
                            Count in Stock
                            <RequiredSign />
                        </p>
                        <TextInput
                            required
                            value={count_in_stock}
                            onChange={(e) => set_count_in_stock(e.target.value)}
                            className="h-[50px] w-full"
                            placeholder="e.g 10"
                        />
                    </div>

                    <div>
                        <p className={"text-white text-[20px] mb-2 font-bold"}>
                            Sizes
                            <RequiredSign />
                        </p>
                        <Select
                            styles={{
                                control: (baseStyles, state) => ({
                                    ...baseStyles,
                                    height: 50,
                                    borderRadius: 8,
                                }),
                            }}
                            closeMenuOnSelect={false}
                            components={animatedComponents}
                            defaultValue={sizes}
                            isMulti
                            options={sizes}
                            value={selected_sizes}
                            onChange={set_selected_sizes}
                        />
                    </div>
                </div>

                <div className="mt-4">
                                    <p className={"text-white text-[20px] mb-2 font-bold"}>
                                        Short Description
                                        <RequiredSign />
                                    </p>
                                    <textarea 
                                        className="appearance-none rounded-lg h-[100px] w-full px-4 border-0 focus:border-[1px] ring-0 focus:outline-none text-gray-700 bg-gray-200 focus:border-gray-300"
                                        required
                                        value={short_description}
                                        onChange={(e) => set_short_description(e.target.value)}
                                        placeholder="Your descripton here">
                                    </textarea>
                                    
                                </div>
                

                <p className={"text-white text-[20px] mt-4 mb-2 font-bold"}>
                    Product Description
                    <RequiredSign />
                </p>
                <MyCKEditor
                    description={description}
                    set_description={set_description}
                    access_token={access_token}
                />

                <Drawer
                    open={isOpen}
                    onClose={handleClose}
                    position="right"
                    className="mt-[80px] w-[25%]"
                >
                    <Drawer.Header title="Select Product Category" />

                    <Drawer.Items>
                        <h2 className="font-bold mb-4 flex">
                            {tab_index == 0 ? (
                                <span>All the Categories</span>
                            ) : tab_index == 1 ? (
                                <span className="flex items-center cursor-pointer">
                                    Category <RightIcon /> {category.name}
                                </span>
                            ) : tab_index == 2 ? (
                                <span className="flex items-center cursor-pointer">
                                    Category <RightIcon /> {category.name}{" "}
                                    <RightIcon /> {sub_category.name}
                                </span>
                            ) : tab_index == 3 ? (
                                <span className="flex items-center cursor-pointer">
                                    Category <RightIcon /> {category.name}{" "}
                                    <RightIcon /> {sub_category.name}{" "}
                                    <RightIcon /> {sub_sub_category.name}
                                </span>
                            ) : (
                                <span className="flex items-center cursor-pointer">
                                    Category {category.name} <RightIcon />{" "}
                                    {sub_category.name} <RightIcon />{" "}
                                    {sub_sub_category.name} <RightIcon />{" "}
                                    {product_type?.name}
                                </span>
                            )}
                        </h2>

                        {tab_index == 0 ? (
                            <>
                                {categories.map((item) => (
                                    <button
                                        onClick={() => {
                                            set_category(item);
                                            set_sub_categories(
                                                item.sub_categories
                                            );
                                            set_tab_index(1);
                                        }}
                                        className="border w-full text-left p-2 flex items-center justify-between"
                                        key={item.id}
                                    >
                                        {item.name}

                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                            height="1em"
                                            width="1em"
                                        >
                                            <path d="M10.707 17.707L16.414 12l-5.707-5.707-1.414 1.414L13.586 12l-4.293 4.293z" />
                                        </svg>
                                    </button>
                                ))}
                            </>
                        ) : tab_index == 1 ? (
                            <>
                                {sub_categories.map((item) => (
                                    <button
                                        onClick={() => {
                                            set_sub_category(item);
                                            set_sub_sub_categories(
                                                item.sub_sub_categories
                                            );
                                            set_tab_index(2);
                                        }}
                                        className="border w-full text-left p-2 flex items-center justify-between"
                                        key={item.id}
                                    >
                                        {item.name}

                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                            height="1em"
                                            width="1em"
                                        >
                                            <path d="M10.707 17.707L16.414 12l-5.707-5.707-1.414 1.414L13.586 12l-4.293 4.293z" />
                                        </svg>
                                    </button>
                                ))}
                            </>
                        ) : tab_index == 2 ? (
                            <>
                                {sub_sub_categories.map((item) => (
                                    <button
                                        onClick={() => {
                                            set_sub_sub_category(item);
                                            set_product_types(
                                                item.product_types
                                            );
                                            set_tab_index(3);
                                        }}
                                        className="border w-full text-left p-2 flex items-center justify-between"
                                        key={item.id}
                                    >
                                        {item.name}

                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                            height="1em"
                                            width="1em"
                                        >
                                            <path d="M10.707 17.707L16.414 12l-5.707-5.707-1.414 1.414L13.586 12l-4.293 4.293z" />
                                        </svg>
                                    </button>
                                ))}
                            </>
                        ) : tab_index == 3 ? (
                            <>
                                {product_types.map((item) => (
                                    <button
                                        onClick={() => {
                                            set_product_type(item);
                                            setIsOpen(false);
                                        }}
                                        className={`"border w-full text-left p-2 flex items-center justify-between ${
                                            product_type?.id == item.id
                                                ? "border border-blue-500"
                                                : "border"
                                        }`}
                                        key={item.id}
                                    >
                                        {item.name}
                                    </button>
                                ))}
                            </>
                        ) : (
                            <></>
                        )}
                    </Drawer.Items>
                </Drawer>

                <PrimaryButton
                    processing={processing}
                    disabled={uploading}
                    onClick={updateProduct}
                    className="mt-10"
                >
                    Update Product
                </PrimaryButton>
            </form>
        </AdminLayout>
    );
}
