import AdminLayout from "@/Layouts/admin-layout";
import LoadingData from "@/Components/loading-data";
import OverviewCard from "@/Components/overview-card";
import Title from "@/Components/title";
import { AppContext } from "@/Context/app-context";
import axios from "axios";
import React, { useContext, useEffect, useRef, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { Head, router, usePage } from "@inertiajs/react";
import { Pagination, ToggleSwitch } from "flowbite-react";
import TextInput from "@/Components/text-input";

export default function Admin() {
    const { userData, activePath, setActivePath } = useContext(AppContext);
    const [loadingData, setLoadingData] = useState(false);
    const [processing, setProcessing] = useState(false);

    const { products, auth } = usePage().props;

    const [loadedProducts, setLoadedProducts] = useState(products.data || []);
    const [pagination, set_pagination] = useState(products);

    const [activeItem, setActiveItem] = useState(null);
    const [dropdown, setDropdown] = useState(false);
    const [loadingMoreData, setLoadingMoreData] = useState(false);

    const title = `Admin Dashboard - Cyclish`;
    const description = `Have a look at your shop's performance`;

    const dropdownRef = useRef(null);
    const [currentPage, setCurrentPage] = useState(1);

    let [endReached, setEndReached] = useState(false);
    let [page, setPage] = useState(1);
    let [limit, setLimit] = useState(500);
    const [searchTerm, setSearchTerm] = useState("");
    const [searching, setSearching] = useState(false);
    const [newSale, setNewSale] = useState("");
    const [editedSales, setEditedSales] = useState({});

    const onPageChange = (page) => {
        loadMoreProducts();
        setCurrentPage(page);
    };

    useEffect(() => {
        setActivePath(window.location.href);

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const productsIcon = (
        <svg
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            viewBox="0 0 24 24"
            className="w-[100px] text-gray-100"
        >
            <path stroke="none" d="M0 0h24v24H0z" />
            <path d="M15 4l6 2v5h-3v8a1 1 0 01-1 1H7a1 1 0 01-1-1v-8H3V6l6-2a3 3 0 006 0" />
            <path d="M10.5 11H13l-1.5 5" />
        </svg>
    );

    const addIcon = (
        <svg
            fill="none"
            viewBox="0 0 24 24"
            className="w-[100px] text-gray-100"
        >
            <path
                fill="currentColor"
                d="M12 6a1 1 0 011 1v4h4a1 1 0 110 2h-4v4a1 1 0 11-2 0v-4H7a1 1 0 110-2h4V7a1 1 0 011-1z"
            />
            <path
                fill="currentColor"
                fillRule="evenodd"
                d="M5 22a3 3 0 01-3-3V5a3 3 0 013-3h14a3 3 0 013 3v14a3 3 0 01-3 3H5zm-1-3a1 1 0 001 1h14a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v14z"
                clipRule="evenodd"
            />
        </svg>
    );

    function toggleDropdown(item) {
        setActiveItem(item);
        setDropdown(!dropdown);
    }

    const handleClickOutside = (event) => {
        if (
            dropdownRef.current &&
            !dropdownRef.current.contains(event.target)
        ) {
            setDropdown(false);
        }
    };

    async function updateProduct(action, product) {
        try {
            setProcessing(true);
            let data = {
                product_id: product.id,
                user_id: auth.user.id,
            };
            if (action == "status_tweak") {
                data = {
                    ...data,
                    status: product.status == 1 ? 2 : 1,
                };
            }
            if (action == "count_tweak") {
                data = {
                    ...data,
                    show_count: product.show_count == 0 ? 1 : 0,
                };
            }
            if (action == "featured") {
                data = {
                    ...data,
                    featured: product.featured == 1 ? 0 : 1,
                };
            }
            if (action == "sale") {
                let sale_percentage = 0;
                if (editedSales[product.id]) {
                    sale_percentage =
                        ((parseInt(product.price) -
                            parseInt(editedSales[product.id])) /
                            parseInt(product.price)) *
                        100;
                }
                data = {
                    ...data,
                    sale_price: editedSales[product.id],
                    discounted:
                        editedSales[product.id] && editedSales[product.id] > 0
                            ? 1
                            : 0,
                    sale_percentage,
                };
            }
            const response = await axios.put("/api/product", data);
            if (response.data.status == "Success") {
                toast.success(response.data.message);
                const updatedProduct = response.data.data;
                setLoadedProducts((prevProducts) => {
                    const productIndex = prevProducts.findIndex(
                        (p) => p.id === updatedProduct.id
                    );
                    if (productIndex !== -1) {
                        const updatedProducts = [...prevProducts];
                        updatedProducts[productIndex] = updatedProduct;
                        return updatedProducts;
                    }
                    return prevProducts;
                });
                setDropdown(false);
            } else {
                toast.error(response.data.message);
            }
            setProcessing(false);
        } catch (error) {
            setProcessing(false);
            toast.error("An error occured while updating product");
        }
    }

    async function loadMoreProducts() {
        if (endReached || loadingMoreData) return;

        setLoadingMoreData(true);

        const nextPage = page + 1;

        const url = `/api/product?limit=${limit}&page=${nextPage}`;

        try {
            const response = await axios.get(url);

            if (response.data.status === "Success") {
                const newProducts = response.data.data.data;
                const currentPage = response.data.data.current_page;
                const lastPage = response.data.data.last_page;

                setLoadedProducts((prevData) => [...prevData, ...newProducts]);
                setPage(nextPage);

                if (currentPage >= lastPage) {
                    setEndReached(true);
                }
            } else {
                toast.error("Failed to load more products. Please try again.");
            }
        } catch (error) {
            const errorMessage =
                error.response?.data?.message ||
                "An error occurred while loading more data.";
            toast.error(errorMessage);
        } finally {
            setLoadingMoreData(false);
        }
    }

    async function handleSearch(e) {
        try {
            if (!searching) {
                e.preventDefault();
                setSearching(true);
                const results = await axios.get(
                    `/api/product?limit=${limit}&searchTerm=${searchTerm}`
                );
                setSearching(false);

                if (results.data.status === "Success") {
                    setLoadedProducts(results.data.data.data);
                } else {
                    toast.error(results.data.message);
                }
            }
        } catch (error) {
            setSearching(false);
            toast.error("An error has occured while searching for products");
        }
    }

    return (
        <AdminLayout>
            <Head>
                <title>{title}</title>
                <meta name="description" content={description} />

                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:url" content={`${activePath}`} />
                <meta
                    property="og:image"
                    content={"/custom-jerseys-og-image.png"}
                />
            </Head>

            {loadingData || (processing && <LoadingData />)}
            <Toaster />
            <Title className={"text-white"}>
                Welcome back {userData?.firstName} {userData?.lastName}
            </Title>
            <h2 className="text-gray-400">
                Have a look at your shop's statistics today
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 mt-10 gap-4">
                <OverviewCard
                    title={"Total Products"}
                    content={`${products.total}`}
                    icon={productsIcon}
                />
                <OverviewCard
                    title={"New Product"}
                    content="Add New Product"
                    icon={addIcon}
                    onClick={() => router.visit("/admin/products/create")}
                />
            </div>

            <div className="flex justify-between items-center mt-10">
                <h2 className="text-white font-bold">All Products</h2>

                <form onSubmit={handleSearch} className="relative w-[400px]">
                    <TextInput
                        className="h-[50px] w-full"
                        placeholder={"e.g Barcelona jersey"}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        // required={true}
                    />

                    <button
                        // disabled={!searchTerm || searching}
                        className={`absolute right-2 top-3 hover:scale-[1.15] transition-transform duration-300 text-blue-500 hover:text-blue-700 ${
                            !searchTerm && "opacity-40"
                        }`}
                    >
                        {searching ? (
                            <div role="status">
                                <svg
                                    aria-hidden="true"
                                    className="w-[25px] text-gray-200 animate-spin dark:text-gray-600 text-blue-600 fill-blue-700"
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
                                <span className="sr-only">Loading...</span>
                            </div>
                        ) : (
                            <svg
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="w-[25px]"
                            >
                                <path d="M21.426 11.095l-17-8A1 1 0 003.03 4.242l1.212 4.849L12 12l-7.758 2.909-1.212 4.849a.998.998 0 001.396 1.147l17-8a1 1 0 000-1.81z" />
                            </svg>
                        )}
                    </button>
                </form>
            </div>

            <div className="relative overflow-x-auto shadow-md sm:rounded-lg mt-4">
                <table className="w-full text-sm text-left rtl:text-right text-gray-200">
                    <thead className="text-gray-100 bg-blue-900 ">
                        <tr>
                            <th scope="col" className="px-6 py-3">
                                #
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Name
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Image
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Price (Ksh)
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Sale Price (Ksh)
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Team
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Count
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Featured
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Active
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Show Count
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Action
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {loadedProducts?.map((item, index) => (
                            <tr
                                key={item.id}
                                className="odd:bg-gray-900 even:bg-blue-900"
                            >
                                <td className="px-6 py-4">{index + 1}</td>
                                <td
                                    onClick={() =>
                                        router.visit(
                                            `/admin/product/${item.slug}`
                                        )
                                    }
                                    className="px-6 py-4 cursor-pointer hover:text-blue-400"
                                >
                                    {item.name}
                                </td>
                                <td
                                    // onClick={() =>
                                    //     window.open(
                                    //         JSON.parse(item.images)[0],
                                    //         "_blank"
                                    //     )
                                    // }
                                    className="px-6 py-4 cursor-pointer"
                                >
                                    <img
                                        src={JSON.parse(item.images)[0]}
                                        alt={`${item.name}`}
                                        className="hover:scale-[10] duration-300 transition-transform hover:shadow-lg w-[50px] h-[50px]"
                                    />
                                </td>
                                <td className="px-6 py-4">{item.price}</td>
                                <td className="px-6 py-4">
                                    <input
                                        className="bg-transparent border-none"
                                        type="text"
                                        value={
                                            editedSales[item.id] ??
                                            item.sale_price ??
                                            ""
                                        }
                                        onChange={(e) =>
                                            setEditedSales((prev) => ({
                                                ...prev,
                                                [item.id]: e.target.value,
                                            }))
                                        }
                                        onBlur={() =>
                                            updateProduct("sale", item)
                                        }
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                                e.target.blur(); // triggers onBlur, which already calls updateProduct
                                            }
                                        }}
                                    />
                                </td>

                                <td className="px-6 py-4">{item.team?.name}</td>
                                <td className="px-6 py-4">
                                    {item.count_in_stock}
                                </td>
                                <td className={`px-6 py-4`}>
                                    <ToggleSwitch
                                        className="z-0"
                                        checked={item.featured}
                                        label=""
                                        onChange={() =>
                                            updateProduct("featured", item)
                                        }
                                    />
                                </td>
                                <td className="px-6 py-4 z-0">
                                    <ToggleSwitch
                                        className="z-0"
                                        checked={
                                            item.status == 1 ? true : false
                                        }
                                        label=""
                                        onChange={() =>
                                            updateProduct("status_tweak", item)
                                        }
                                    />
                                </td>
                                <td className="px-6 py-4 z-0">
                                    <ToggleSwitch
                                        className="z-0"
                                        checked={item.show_count}
                                        label=""
                                        onChange={() =>
                                            updateProduct("count_tweak", item)
                                        }
                                    />
                                </td>
                                <td
                                    className={`px-6 py-4 font-bold relative z-40`}
                                >
                                    <svg
                                        className="w-[30px] h-[30px] cursor-pointer"
                                        onClick={() => toggleDropdown(item)}
                                    >
                                        <g
                                            fill="currentColor"
                                            fillRule="evenodd"
                                        >
                                            <path d="M11.5 10.5 A1 1 0 0 1 10.5 11.5 A1 1 0 0 1 9.5 10.5 A1 1 0 0 1 11.5 10.5 z" />
                                            <path d="M11.5 5.5 A1 1 0 0 1 10.5 6.5 A1 1 0 0 1 9.5 5.5 A1 1 0 0 1 11.5 5.5 z" />
                                            <path d="M11.5 15.5 A1 1 0 0 1 10.5 16.5 A1 1 0 0 1 9.5 15.5 A1 1 0 0 1 11.5 15.5 z" />
                                        </g>
                                    </svg>

                                    {dropdown && activeItem.id == item.id && (
                                        <ul
                                            ref={dropdownRef}
                                            className="bg-white rounded-lg text-gray-500 w-[200px] absolute right-10 shadow-lg"
                                        >
                                            <button
                                                onClick={() =>
                                                    router.visit(
                                                        `/admin/product/${item.slug}`
                                                    )
                                                }
                                                className="w-full text-left p-4 hover:bg-gray-100 border-b-[1px]"
                                            >
                                                View Details
                                            </button>

                                            <button
                                                onClick={() =>
                                                    updateProduct(
                                                        "delete",
                                                        item.id
                                                    )
                                                }
                                                className="w-full text-left p-4 hover:bg-gray-100"
                                            >
                                                Delete
                                            </button>
                                        </ul>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* <div className="flex overflow-x-auto sm:justify-end">
        <Pagination currentPage={pagination.current_page} totalPages={pagination.last_page} onPageChange={onPageChange} showIcons />
      </div> */}
        </AdminLayout>
    );
}
