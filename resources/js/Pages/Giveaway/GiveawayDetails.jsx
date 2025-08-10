import GamblerItem from '@/Components/Giveaway/GamblerItem';
import GamblerList from '@/Components/Giveaway/GamblerList';
import GiveawayCard from '@/Components/Giveaway/GiveawayCard';
import PredictionFiltereModal from '@/Components/Giveaway/PredictionFilterModal';
import ScoreCard from '@/Components/Giveaway/ScoreCard';
import PrimaryButton from '@/Components/primary-button';
import { AppContext } from '@/Context/app-context';
import GiveawayLayout from '@/Layouts/GiveawayLayout'
import { Head, Link, router, usePage } from '@inertiajs/react'
import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import toast, { Toaster } from 'react-hot-toast';
import secureLocalStorage from 'react-secure-storage';

export default function GiveawayDetails() {
    const { activePath, setActivePath, setNextRoute } = useContext(AppContext);
    const { giveaway, scores, predictions, auth, access_token } = usePage().props
    const [active, setActive] = useState(null)
    const [activeScore, setActiveScore] = useState(null)
    const [processing, setProcessing] = useState(false)
    const [modal, setModal] = useState(false)
    const [gamblers, setGamblers] = useState(predictions.data || [])

    useEffect(() => {
        setActivePath(window.location.href);
    }, []);

    const title = `${giveaway.team_1.name} vs ${giveaway.team_2.name} Giveaway - Cyclish`
    const description = `${giveaway.team_1.name} vs ${giveaway.team_2.name} Giveaway - Cyclish`
    const ogImage = `${giveaway.image}`

    function toggleActive(item) {
        setActive(item)
    }

    function toggleActiveScore(item) {
        setActiveScore(item)
    }

    async function placePrediction() {
        try {
            if (!auth.user) {
                setNextRoute(activePath)
                secureLocalStorage.setItem("activePath", activePath)
                router.visit("/login")
            } else if (!active) {
                toast.error("Please select your prediction")
            } else {
                setProcessing(true)
                const url = "/api/giveaway/place-prediction"
                const data = {
                    user_id: auth.user.id,
                    giveaway_id: giveaway.id,
                    team_1_score: active.team_1_score,
                    team_2_score: active.team_2_score,
                    other: active.other,
                }

                const response = await axios.post(url, data, {
                    headers: {
                        "Authorization": "Bearer " + access_token
                    }
                })
                if (response.data.status == "Success") {
                    toast.success(response.data.message)
                    setGamblers(response.data.data.data)
                } else {
                    toast.error(response.data.message)
                }
                setProcessing(false)
                setActive(null)
            }
        } catch (error) {
            setProcessing(false)
            toast.error("An error has occured while placing prediction")
        }
    }

    async function filterPredictions() {

        try {
            setProcessing(true)
            const response = await axios.get(`/api/giveaway/get-predictions?team_1_score=${activeScore.team_1_score}&team_2_score=${activeScore.team_2_score}&other=${activeScore.other}`)
            if (response.data.status == "Success") {
                setModal(false)
                setGamblers(response.data.data)
            } else {
                toast.error(response.data.message)
            }
            setProcessing(false)
        } catch (error) {
            setProcessing(false)
            toast.error("An error occured while filtering predictions")
        }
    }

    return (
        <GiveawayLayout>
            <Head>
                <title>{title}</title>
                <meta name="description" content={description} />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:url" content={activePath} />
                <meta property="og:image" content={ogImage || "/custom-jerseys-og-image.png"} />
            </Head>
            <Toaster />

            <div className='relative'>
                <GiveawayCard key={giveaway.id} item={giveaway} />
                <div className='flex justify-between'>
                    <img className='w-1/2 object-contain' src={JSON.parse(giveaway.product_1.images)[0]} alt={giveaway.product_1.name} />
                    <img className='w-1/2 object-contain' src={JSON.parse(giveaway.product_2.images)[0]} alt={giveaway.product_2.name} />
                </div>

                <div className='mt-10'>
                    <p className='font-bold'>Select your correct score prediction</p>

                    <div className='grid grid-cols-5 gap-2 mt-10'>
                        {
                            scores.map((item) => (
                                <ScoreCard item={item} key={item.id} active={active} toggleActive={toggleActive} />
                            ))
                        }
                    </div>

                    <div className='flex items-center justify-between mt-10'>
                        <p className='font-bold'>Recent predictions</p>

                        <Link href={`/giveaway/${giveaway.slug}/predictions`} className='font-bold text-orange-400 flex items-center gap-[2px] hover:text-orange-600'>
                            View all
                        </Link>

                        {/* <button onClick={() => setModal(true)} className='font-bold text-orange-400 flex items-center gap-[2px]'>Filter <svg
                            fill="currentColor"
                            viewBox="0 0 16 16"
                            height="1em"
                            width="1em"
                        >
                            <path d="M6 10.5a.5.5 0 01.5-.5h3a.5.5 0 010 1h-3a.5.5 0 01-.5-.5zm-2-3a.5.5 0 01.5-.5h7a.5.5 0 010 1h-7a.5.5 0 01-.5-.5zm-2-3a.5.5 0 01.5-.5h11a.5.5 0 010 1h-11a.5.5 0 01-.5-.5z" />
                        </svg></button> */}
                    </div>
                    {
                        gamblers.length > 0 ? (
                            <GamblerList gamblers={gamblers} />

                        ) : (
                            <p className='text-gray-400 text-center mt-10'>No predictions available for this game. Be the first</p>

                        )
                    }

                </div>

                <div className='fixed bottom-0 py-10 right-0 left-0 w-full flex items-center justify-center bg-blue-950'>
                    <button disabled={!active || processing} onClick={placePrediction} className={`w-[90%] lg:w-[31%] bg-blue-900 rounded-lg h-[50px] hover:bg-blue-800 ${processing || !active && "bg-blue-700"}`}>{processing ? "Processing..." : "Submit Prediction"}</button>
                </div>
            </div>

            {
                modal && <PredictionFiltereModal processing={processing} setModal={setModal} scores={scores} activeScore={activeScore} toggleActiveScore={toggleActiveScore} filterPredictions={filterPredictions} />
            }
        </GiveawayLayout>
    )
}
