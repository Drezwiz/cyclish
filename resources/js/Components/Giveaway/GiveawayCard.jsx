import React from 'react'
import moment from "moment";
import { Link } from '@inertiajs/react';

export default function GiveawayCard({ item,href }) {
    return (
        <Link href={href} className='bg-gradient-to-b from-[#07061D] to-[#1D1B83] hover:border-[1px] hover:border-gray-700 hover:scale-[1.01] transition-transform duration-300 rounded-lg w-full p-10 leading-0 flex justify-between items-center'>
            <div className='flex flex-col items-center justify-center gap-2'>
                <img src={item.team_1.image} alt={item.team_1.name} className='w-[40px] h-[40px] lg:w-[80px] lg:h-[80px] object-contain' />
                <p className='font-bold text-[14px]'>{item.team_1.name}</p>
            </div>

            <div className='flex flex-col items-center gap-2'>
                <p className='text-[12px]'>{moment(item.start_date).format('LT')}</p>

                <svg
                    fill="currentColor"
                    viewBox="0 0 16 16"
                    height="1em"
                    width="1em"
                    className='text-orange-400'
                >
                    <path d="M8 3.5a.5.5 0 00-1 0V9a.5.5 0 00.252.434l3.5 2a.5.5 0 00.496-.868L8 8.71V3.5z" />
                    <path d="M8 16A8 8 0 108 0a8 8 0 000 16zm7-8A7 7 0 111 8a7 7 0 0114 0z" />
                </svg>

                <p className='text-gray-400 text-[12px]'>{moment(item.start_date).format('ll')}</p>

            </div>

            <div className='flex flex-col  items-center justify-center gap-2'>
                <img src={item.team_2.image} alt={item.team_2.name} className='w-[40px] h-[40px] lg:w-[80px] lg:h-[80px] object-contain' />
                <p className='font-bold text-[14px]'>{item.team_2.name}</p>
            </div>

        </Link>
    )
}
