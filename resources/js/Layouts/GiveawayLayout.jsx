import GiveawayHeader from '@/Components/Giveaway/GiveawayHeader'
import React from 'react'

export default function GiveawayLayout({ children }) {
    return (
        <div className='bg-[#0A0A2E] flex flex-col items-center text-white'>
            <GiveawayHeader />
            <main className='min-h-screen pt-[100px] w-[90%] lg:w-[30%] bg-[#0A0A2E] shadow-lg pb-[200px]'>
                {children}
            </main>
        </div>
    )
}
