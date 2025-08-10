import React, { useContext, useState } from "react";
import TextInput from "./text-input";
import { AppContext } from "@/Context/app-context";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import Product from "./product";
import { Button, Checkbox, Drawer, Label, Radio } from "flowbite-react";
import PrimaryButton from "./primary-button";
import { router, usePage } from "@inertiajs/react";
import TeamsMap from "./teams-map";
import qs from "qs";

export default function SearchContainer({ isOpen, handleClose, processing }) {
    const {
        searchTerm,
        setSearchTerm,
        setSearchContainer,
        filterResults,
        setFilterResults,
        selectedMaterials,
        setSelectedMaterials,
        selectedSort,
        setSelectedSort,
        selectedColors,
        setSelectedColors,
        selectedTeams,
        setSelectedTeams,
    } = useContext(AppContext);
    const [filtering, setFiltering] = useState(false);
    const { teams, params } = usePage().props;
    const noFiltersSelected =
        !searchTerm &&
        selectedColors.length === 0 &&
        selectedMaterials.length === 0 &&
        selectedTeams.length === 0 &&
        !selectedSort;

    const isDisabled = filtering || noFiltersSelected;
    const { url } = usePage();

    const colors = [
        {
            id: 1,
            name: "Black",
            hex: "#000000",
        },
        {
            id: 2,
            name: "White",
            hex: "#ffffff",
        },
        {
            id: 3,
            name: "Beige",
            hex: "#F5F5DC",
        },
    ];

    const materials = [
        {
            id: 1,
            name: "Cotton",
        },
        {
            id: 2,
            name: "Jersey Fabric",
        },
        {
            id: 3,
            name: "Rice Net",
        },
    ];

    const sortBy = [
        {
            id: 1,
            name: "Lowest Price First",
            value: "price_asc",
        },
        {
            id: 2,
            name: "Highest Price First",
            value: "price_desc",
        },
    ];

    async function handleFilter() {
        try {
            setFiltering(true);

            const query = qs.stringify(
                {
                    searchTerm,
                    team: selectedTeams,
                    material: selectedMaterials,
                    sort_by: selectedSort,
                    color: selectedColors,
                },
                { arrayFormat: "brackets" }
            );
            const results = await axios.get(`/api/product?${query}`);

            if (results.data.status === "Success") {
                handleClose();
                setFilterResults(results.data.data.data);

                const currentPath = window.location.pathname;
                const params = {
                    searchTerm: searchTerm || "",
                    team: selectedTeams || [],
                    material: selectedMaterials || [],
                    color: selectedColors || [],
                    sort_by: selectedSort || "",
                };
                if (currentPath === "/search") {
                    // If already on /search, just update the query params without reloading the page
                    router.get("/search", params, {
                        preserveState: true,
                        preserveScroll: false,
                        replace: true,
                    });
                } else {
                    // If not on /search, navigate normally
                    router.get(
                        "/search",
                        { ...params, manual: true },
                        {
                            preserveState: false,
                            preserveScroll: false,
                            replace: true,
                        }
                    );
                }
            } else {
                toast.error(results.data.message);
            }

            setFiltering(false);
        } catch (error) {
            setFiltering(false);
            toast.error("An error has occured while filtering products");
        }
    }

    function MiniCont({ text, children }) {
        return (
            <div className="bg-white p-4 rounded-lg">
                <p className="text-black text-[16px] font-bold mb-2">{text}</p>

                {children}
            </div>
        );
    }

    const handleMaterialChange = (e) => {
        const value = e.target.value;
        setSelectedMaterials(
            (prev) =>
                prev.includes(value)
                    ? prev.filter((item) => item !== value) // remove if exists
                    : [...prev, value] // add if not exists
        );
    };

    const handleSortChange = (e) => {
        setSelectedSort(e.target.value);
    };

    function handleColorClick(item) {
        setSelectedColors(
            (prev) =>
                prev.includes(item.name)
                    ? prev.filter((color) => color !== item.name) // remove if exists
                    : [...prev, item.name] // add if not exists
        );
    }

    function handleTeamClick(item) {
        setSelectedTeams(
            (prev) =>
                prev.includes(item.id)
                    ? prev.filter((team) => team !== item.id) // remove if exists
                    : [...prev, item.id] // add if not exists
        );
    }

    function reset() {
        setSearchTerm("");
        setFilterResults([]);
        setSelectedMaterials([]);
        setSelectedSort("");
        setSelectedColors([]);
        setSelectedTeams([]);
    }

    return (
        <Drawer
            open={isOpen}
            onClose={handleClose}
            position="right"
            className="p-0 bg-gray-50"
        >
            <div className="absolute top-0 z-40 sticky bg-gray-50 left-0 p-4 flex items-center justify-between w-full">
                <p className="font-black text-[20px]">Filter Products</p>
                <button
                    className="active:border active:rounded-lg active:p-[2px] active:border-gray-500"
                    onClick={() => handleClose()}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        width="1em"
                        height="1em"
                    >
                        <path
                            fill="currentColor"
                            d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z"
                        ></path>
                    </svg>
                </button>
            </div>

            <Drawer.Items className="p-4 flex flex-col gap-6 mt- pb-[50px]">
                <div className="bg-white p-4 rounded-lg">
                    <p className="text-black text-[16px] font-bold mb-2">
                        Product Name
                    </p>

                    <div className="relative">
                        <TextInput
                            className="h-[50px] w-full mt-2 bg-gray-50 placeholder:text-sm"
                            placeholder={"e.g Barcelona jersey"}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />

                        <svg
                            onClick={() => setSearchTerm("")}
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            width="1em"
                            height="1em"
                            className={`cursor-pointer absolute right-2 top-6 active:border active:rounded-lg active:p-[2px] active:border-gray-500 ${
                                searchTerm ? "block" : "hidden"
                            }`}
                        >
                            <path
                                fill="currentColor"
                                d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z"
                            ></path>
                        </svg>
                    </div>
                </div>

                <MiniCont text={"Team"}>
                    <div className={`grid grid-cols-4 gap-2 z-0`}>
                        {teams.map((team) => (
                            <div
                                onClick={() => handleTeamClick(team)}
                                key={team.id}
                                className={`w-[60px] h-[60px] flex items-center justify-center rounded-lg border z-0 ${
                                    selectedTeams.includes(team.id)
                                        ? "border-2 border-blue-500"
                                        : "border-gray-100"
                                }`}
                            >
                                <img
                                    alt={team.image}
                                    src={team.image}
                                    className="w-[40px] h-[40px] object-contain cursor-pointer hover:scale-[1.15] transition-transform duration-300 transform z-0"
                                />
                            </div>
                        ))}
                    </div>
                </MiniCont>

                <MiniCont text={"Color"}>
                    <div className="flex gap-2">
                        {colors.map((item) => (
                            <button
                                onClick={() => handleColorClick(item)}
                                key={item.id}
                                style={{ backgroundColor: item.hex }}
                                className={`border ${
                                    selectedColors.includes(item.name)
                                        ? "border-blue-500 border-2"
                                        : "border-gray-300"
                                } w-[40px] h-[40px] rounded-full`}
                            ></button>
                        ))}
                    </div>
                </MiniCont>

                <MiniCont text={"Material"}>
                    <div className="flex max-w-md flex-col gap-4">
                        {materials.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center gap-2"
                            >
                                <Checkbox
                                    id={item.name}
                                    name="materials"
                                    value={item.name}
                                    checked={selectedMaterials.includes(
                                        item.name
                                    )}
                                    onChange={handleMaterialChange}
                                />
                                <Label htmlFor={item.name}>{item.name}</Label>
                            </div>
                        ))}
                    </div>
                </MiniCont>

                <MiniCont text={"Sort By"}>
                    <div className="flex max-w-md flex-col gap-4">
                        {sortBy.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center gap-2"
                            >
                                <Radio
                                    id={item.name}
                                    name="sortBy"
                                    value={item.value}
                                    checked={selectedSort === item.value}
                                    onChange={handleSortChange}
                                />
                                <Label htmlFor={item.name}>{item.name}</Label>
                            </div>
                        ))}
                    </div>
                </MiniCont>
            </Drawer.Items>

            <div className="absolute bg-gray-50 bottom-0 fixed sticky flex gap-2 w-full p-4">
                <button
                    disabled={filtering}
                    onClick={reset}
                    className={`w-1/2 h-[50px] rounded-lg border border-[#3D5A98] bg-gray-50 text-[#3D5A98] transition-font ${
                        filtering
                            ? `opacity-40`
                            : ` hover:font-bold hover:bg-blue-100`
                    }`}
                >
                    Reset All
                </button>

                <button
                    disabled={filtering}
                    onClick={handleFilter}
                    className={`w-1/2 h-[50px] rounded-lg bg-[#3D5A98] text-white transition-font ${
                        filtering
                            ? `opacity-40`
                            : ` hover:font-bold hover:bg-blue-800`
                    }`}
                >
                    {filtering ? "Filtering..." : " Apply Filters"}
                </button>
            </div>
        </Drawer>
    );
}
