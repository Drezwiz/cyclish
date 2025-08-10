import moment from 'moment'
import React from 'react'

export default function GamblerItem({ item,index }) {
    return (
        <div className='flex relative items-center justify-between bg-gradient-to-b from-[#07061D] to-[#1D1B83] py-6 px-6 rounded-lg h-[130px] min-w-[350px] relative'>
            <div className='absolute top-2 left-2 text-[12px] text-gray-400'>
                <p>{index+1}</p>
            </div>

            <div className='flex items-center gap-4'>
                <img
                    src={item.user.profile_picture || "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAd5avdba8EiOZH8lmV3XshrXx7dKRZvhx-A&s"}
                    alt={item.user.first_name}
                    className='w-[45px] h-[45px] rounded-full'
                />
                <div>
                    <p>{item.user.first_name} {item.user.last_name}</p>
                    <p className='text-gray-400 text-sm'>{item.user.username}</p>
                </div>
            </div>

            <p className='text-green-400 font-bold'>{item.other ? "Other" : item.team_1_score + ":" + item.team_2_score}</p>

            <div className='absolute bottom-4 right-4'>
                <p className='text-gray-300 text-[10px]'>{moment(item.created_at).format("lll")}</p>
            </div>
        </div>
    )
}

