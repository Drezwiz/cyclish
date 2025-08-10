import PrimaryButton from '@/Components/primary-button'
import RequiredSign from '@/Components/required-sign'
import SelectComponent from '@/Components/select-component'
import TextInput from '@/Components/text-input'
import Title from '@/Components/title'
import { AppContext } from '@/Context/app-context'
import AdminLayout from '@/Layouts/admin-layout'
import { Head, usePage } from '@inertiajs/react'
import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import toast, { Toaster } from 'react-hot-toast'

export default function NewGiveaway() {
    const { event, auth, teams } = usePage().props
    const { activePath, setActivePath } = useContext(AppContext)

    const [team_1_products, set_team_1_products] = useState([])
    const [team_2_products, set_team_2_products] = useState([])
    const [team_1, set_team_1] = useState("")
    const [team_2, set_team_2] = useState("")
    const [product_1, set_product_1] = useState("")
    const [product_2, set_product_2] = useState("")
    const [start_date, set_start_date] = useState("")
    const [processing, set_processing] = useState(false)

    useEffect(() => {
        setActivePath(window.location.href)
    }, [])

    async function get_products(team_number, team_id) {
        try {

            const url = `/api/product?team=${team_id}`;
            const response = await axios.get(url);

            if (response.data.status === "Success") {
                if (team_number == "team_1") {
                    set_team_1_products(response.data.data.data)

                } else {
                    set_team_2_products(response.data.data.data)
                }
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            toast.error("An error occured while getting products")
        }
    }

    async function create_giveaway() {
        try {
            set_processing(true)
            const data = {
                start_date,
                product_1_id: product_1,
                product_2_id: product_2,
                team_1_id: team_1,
                team_2_id: team_2,
                team_1_name: find_team_name(team_1),
                team_2_name: find_team_name(team_2)
            }

            const url = "/api/admin/giveaway/create"
            const response = await axios.post(url, data)
            if (response.data.status == "Success") {
                toast.success(response.data.message)
            } else {
                toast.error(response.data.message)
            }
            set_processing(false)

        } catch (error) {
            set_processing(false)
            toast.error("An error occured while creating new giveaway")
        }
    }

    function find_team_name(team_id) {
        const team = teams.find((item) => item.id == team_id)
        return team.name
    }

    return (
        <AdminLayout>
            <Head>
                <title>{event?.title}</title>
                <meta name="description" content={event?.description} />

                <meta property="og:title" content={event?.title} />
                <meta property="og:description" content={event?.description} />
                <meta property="og:url" content={`${activePath}`} />
                <meta property="og:image" content={event?.image} />
            </Head>

            <Toaster />
            <Title className={"text-white"}>
                Welcome Back {auth?.user?.first_name} {auth?.user?.last_name}
            </Title>
            <h2 className="text-gray-400">
                Create a giveaway
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-10">
                <div>
                    <p className={"text-white text-[20px] mb-2 font-bold"}>Team 1<RequiredSign /></p>
                    <SelectComponent required value={team_1} onChange={(e) => { get_products("team_1", e.target.value); set_team_1(e.target.value) }} data={teams} />
                </div>

                <div>
                    <p className={"text-white text-[20px] mb-2 font-bold"}>Product 1<RequiredSign /></p>
                    <SelectComponent disabled={team_1_products.length < 1} required value={product_1} onChange={(e) => { set_product_1(e.target.value) }} data={team_1_products} />
                </div>

                <div>
                    <p className={"text-white text-[20px] mb-2 font-bold"}>Team 2<RequiredSign /></p>
                    <SelectComponent required value={team_2} onChange={(e) => { get_products("team_2", e.target.value); set_team_2(e.target.value) }} data={teams} />
                </div>

                <div>
                    <p className={"text-white text-[20px] mb-2 font-bold"}>Product 2<RequiredSign /></p>
                    <SelectComponent disabled={team_2_products.length < 1} required value={product_2} onChange={(e) => { set_product_2(e.target.value) }} data={team_2_products} />
                </div>

                <div>
                    <p className={"text-white text-[20px] mb-2 font-bold"}>Start Date & Time<RequiredSign /></p>
                    <TextInput value={start_date || ""} type="datetime-local" onChange={(e) => set_start_date(e.target.value)} required className="h-[50px] w-full" />
                </div>
            </div>

            <PrimaryButton processing={processing} disabled={processing || !team_1 || !team_2 || !product_1 || !product_2} onClick={create_giveaway} className="mt-10">Create Giveaway</PrimaryButton>

        </AdminLayout>
    )
}
