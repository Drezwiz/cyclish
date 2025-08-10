import React from "react";
import Title from "../title";
import ScoreCard from "./ScoreCard";
import PrimaryButton from "../primary-button";


export default function PredictionFiltereModal({ processing, setModal, scores, activeScore, toggleActiveScore, filterPredictions, clearFilters }) {
    return (
        <div className="fixed left-0 right-0 z-50 flex items-center justify-center w-full bg-[rgba(0,0,0,0.9)] md:inset-0 h-screen">
            <div className="w-[90%] md:w-[30%] bg-blue-950 rounded-lg p-6 gap-4">
                <div id="alert-additional-content-1" className="p-4 mb-4 text-blue-800 border border-blue-300 rounded-lg bg-blue-50 dark:bg-gray-800 dark:text-blue-400 dark:border-blue-800" role="alert">
                    <div className="flex items-center">
                        <svg className="flex-shrink-0 w-4 h-4 me-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
                        </svg>
                        <span className="sr-only">Info</span>
                        <h3 className="text-lg font-bold">Filter Prediction</h3>
                        <button onClick={() => setModal(false)} type="button" className="ms-auto -mx-1.5 -my-1.5 bg-blue-50 text-blue-500 rounded-lg focus:ring-2 focus:ring-blue-400 p-1.5 hover:bg-blue-200 inline-flex items-center justify-center h-8 w-8 dark:bg-gray-800 dark:text-blue-400 dark:hover:bg-gray-700" data-dismiss-target="#alert-1" aria-label="Close">
                            <span className="sr-only">Close</span>
                            <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6" />
                            </svg>
                        </button>
                    </div>
                    <div className="mt-2 mb-4 text-sm">
                        Play with the filter options below to see how you compare to others in winning this giveaway
                    </div>
                </div>



                <p className="text-white font-bold mt-4">Filter by correct score</p>

                <div className='grid grid-cols-5 gap-2 mt-4'>
                    {
                        scores.map((item) => (
                            <ScoreCard item={item} key={item.id} activeScore={activeScore} toggleActiveScore={toggleActiveScore} filter={true} />
                        ))
                    }
                </div>

                <PrimaryButton processing={processing} onClick={() => filterPredictions(activeScore)} disabled={!activeScore || processing} className="mt-10 bg-blue-700">Filter Predictions</PrimaryButton>
                <PrimaryButton processing={processing} onClick={clearFilters} disabled={!activeScore || processing} className="mt-2 bg-orange-500 hover:bg-orange-600">Clear Filters</PrimaryButton>
            </div>
        </div>
    );
}
