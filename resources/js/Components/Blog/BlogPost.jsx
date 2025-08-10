import moment from "moment";
import React, { useContext } from "react";
import { AppContext } from "@/Context/app-context";
import { Link } from "@inertiajs/react";

export default function BlogPost(props) {
    const { userData } = useContext(AppContext);

    const { item, className, admin } = props;
    return (
        <Link
            style={{
                backgroundImage: `url(${item.image})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
            }}
            href={
                admin
                    ? `/admin/blog/post/${item.slug}`
                    : `/blog/post/${item.slug}`
            }
            className="rounded-lg relative h-[500px] bg-gray-900 hover:scale-[1.02] duration-300"
        >
            <div className="absolute bg-gradient-to-t from-blue-950 to-blue-950/30 via-[#152237] h-full w-full p-10 flex flex-col gap-4 justify-end rounded-lg">
                <div className="h-[60%] flex flex-col justify-end">
                    <h4 className={"text-[24px] font-bold text-white"}>
                        {item.title.length < 60
                            ? item.title
                            : item.title.slice(0, 59) + "..."}
                    </h4>

                    <p className="text-gray-400 text-[12px] my-4">
                        {item.preview.length < 100
                            ? item.preview
                            : item.preview.slice(0, 99) + "..."}
                    </p>

                    <hr className="border-gray-500 my-2" />

                    <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                            <img
                                alt={`${item.user.first_name} ${item.user.last_name} - Cyclish`}
                                src={
                                    item.user.profile_picture
                                        ? item.user.profile_picture
                                        : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHeQUtUsEJAftsE_gFOJogO5D3OdBR-a0ZhA&s"
                                }
                                className="w-[30px] h-[30px] rounded-full bg-white"
                            />
                            <div className="text-[12px]">
                                <p className="text-gray-200">
                                    {item.user.first_name} {item.user.last_name}
                                </p>
                                <p className="text-gray-300">
                                    {moment(item.created_at).format("ll")}
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <p className="text-[12px] text-gray-200">
                                {item.read_time} Minutes Read
                            </p>

                            <span className="flex items-center gap-[2px] text-orange-200 font-bold text-[12px] justify-end">
                                <svg
                                    viewBox="0 0 16 16"
                                    fill="currentColor"
                                    className="w-[20px] h-[20px]"
                                >
                                    <path
                                        fill="currentColor"
                                        d="M8 3C4.511 3 1.486 5.032 0 8c1.486 2.968 4.511 5 8 5s6.514-2.032 8-5c-1.486-2.968-4.511-5-8-5zm3.945 2.652c.94.6 1.737 1.403 2.335 2.348a7.594 7.594 0 01-2.335 2.348 7.326 7.326 0 01-7.889 0A7.615 7.615 0 011.721 8a7.594 7.594 0 012.52-2.462 4 4 0 107.518 0c.062.037.124.075.185.114zM8 6.5a1.5 1.5 0 11-3.001-.001A1.5 1.5 0 018 6.5z"
                                    />
                                </svg>
                                {item.view_count} view(s)
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}
