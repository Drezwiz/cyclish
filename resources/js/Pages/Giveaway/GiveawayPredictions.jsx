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

export default function GiveawayPredictions() {
    const { activePath, setActivePath, setNextRoute } = useContext(AppContext);
    const { giveaway, scores, predictions, auth, access_token } = usePage().props
    const [active, setActive] = useState(null)
    const [activeScore, setActiveScore] = useState(null)
    const [processing, setProcessing] = useState(false)
    const [modal, setModal] = useState(false)
    const [page, setPage] = useState(1)
    const [limit, setLimit] = useState(10)
    const [loadingMore, setLoadingMore] = useState(false)
    const [gamblers, setGamblers] = useState(predictions.data || [])
    let [endReached, setEndReached] = useState(false);

    useEffect(() => {
        setActivePath(window.location.href);
        if(gamblers.length<limit){
            setEndReached(true)
        }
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
                    setGamblers(response.data.data)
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

    async function filterPredictions(score) {
        try {
            setProcessing(true)
            const response = await axios.get(`/api/giveaway/get-predictions?team_1_score=${score ? score.team_1_score : ""}&team_2_score=${score ? score.team_2_score : ""}&other=${score ? score.other : ""}`, {
                headers: {
                    "Authorization": "Bearer " + access_token

                }
            })
            if (response.data.status == "Success") {
                setModal(false)
                setGamblers(response.data.data.data)
            } else {
                toast.error(response.data.message)
            }
            setProcessing(false)
        } catch (error) {
            setProcessing(false)
            toast.error("An error occured while filtering predictions")
        }
    }

    async function clearFilters() {
        setPage(1)
        setActiveScore(null)
        setEndReached(false)
        filterPredictions(null)
    }

    async function loadMore() {
        try {
            if (endReached || loadingMore) return;

            setLoadingMore(true)
            const nextPage = page + 1;

            const url = `/api/giveaway/get-predictions?page=${nextPage}&limit=${limit}&team_1_score=${activeScore ? activeScore.team_1_score : ""}&team_2_score=${activeScore ? activeScore.team_2_score : ""}&other=${activeScore ? activeScore.other : ""}`

            const response = await axios.get(url, {
                headers: {
                    "Authorization": "Bearer " + access_token
                }
            })
            if (response.data.status == "Success") {
                const currentPage = response.data.data.current_page;
                const lastPage = response.data.data.last_page;
                const new_data = response.data.data.data

                setGamblers((prevData) => [...prevData, ...new_data]);
                setPage(nextPage);

                if (currentPage >= lastPage) {
                    setEndReached(true);
                } else {
                    setEndReached(false)
                }

            } else {
                toast.error(response.data.message)
            }
            setLoadingMore(false)
        } catch (error) {
            setLoadingMore(false)
            toast.error("An error occured while loading predictions")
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

                <div className='mt-10'>
                    <div className='flex items-center justify-between mt-10 mb-4'>
                        <p className='font-bold'>Recent predictions</p>

                        <button onClick={() => setModal(true)} className='font-bold text-orange-400 flex items-center gap-[2px]'>Filter <svg
                            fill="currentColor"
                            viewBox="0 0 16 16"
                            height="1em"
                            width="1em"
                        >
                            <path d="M6 10.5a.5.5 0 01.5-.5h3a.5.5 0 010 1h-3a.5.5 0 01-.5-.5zm-2-3a.5.5 0 01.5-.5h7a.5.5 0 010 1h-7a.5.5 0 01-.5-.5zm-2-3a.5.5 0 01.5-.5h11a.5.5 0 010 1h-11a.5.5 0 01-.5-.5z" />
                        </svg></button>
                    </div>

                    {
                        gamblers.length > 0 ? (
                            <div>
                                {
                                    gamblers.map((item,index) => (
                                        <GamblerItem item={item} index={index} key={item.id} />
                                    ))
                                }

                                {
                                    !endReached ? (

                                        <button onClick={loadMore} className={`text-center w-full mt-10 font-bold ${loadingMore ? "text-gray-400" : "text-blue-400 hover:text-blue-600"}`}>
                                            {loadingMore ? "Loading more..." : "Click to load more"}
                                        </button>
                                    ) : (
                                        <p className='text-center mt-10 text-gray-600'>These are all the predictions for these game</p>
                                    )
                                }
                            </div>
                        ) : (
                            <p className='text-gray-400 text-center mt-10'>No predictions available for this game</p>
                        )
                    }

                </div>
            </div>

            {
                modal && <PredictionFiltereModal processing={processing} setModal={setModal} scores={scores} activeScore={activeScore} toggleActiveScore={toggleActiveScore} filterPredictions={filterPredictions} clearFilters={clearFilters} />
            }
        </GiveawayLayout>
    )
}
