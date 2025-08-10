import { AppContext } from '@/Context/app-context'
import React, { useContext } from 'react'
import Title from './title'

export default function PickupMtaaniLocationsModal({ locations }) {
  const { locationsModal, setLocationsModal } = useContext(AppContext)
  return (
    <div className="fixed left-0 top-0 right-0 z-50 flex items-center justify-center w-full bg-[rgba(0,0,0,0.9)] md:inset-0 h-screen">
      <div className="w-[95%] md:w-[40%] bg-gray-50 rounded-lg p-6 gap-4 max-h-[90%]">
        <div className="flex items-center justify-between">
          <Title className="text-[30px] text-gray-700">Delivery Location</Title>
          <svg
            onClick={() => setLocationsModal(false)}
            fill="none"
            viewBox="0 0 24 24"
            className="w-[30px] text-red-500 hover:text-red-300 cursor-pointer"
          >
            <path
              fill="currentColor"
              d="M16.34 9.322a1 1 0 10-1.364-1.463l-2.926 2.728L9.322 7.66A1 1 0 007.86 9.024l2.728 2.926-2.927 2.728a1 1 0 101.364 1.462l2.926-2.727 2.728 2.926a1 1 0 101.462-1.363l-2.727-2.926 2.926-2.728z"
            />
            <path
              fill="currentColor"
              fillRule="evenodd"
              d="M1 12C1 5.925 5.925 1 12 1s11 4.925 11 11-4.925 11-11 11S1 18.075 1 12zm11 9a9 9 0 110-18 9 9 0 010 18z"
              clipRule="evenodd"
            />
          </svg>
        </div>

        <p className='mt-4'>We use <strong>Pickup Mtaani</strong> for delivery. Kindly select a location suitable to you. If you can't find any,
          <strong>skip this step</strong>. Our agent will reach out to you.
        </p>

        <hr className="mt-6" />

        <div className='overflow-y-auto mt-10 h-96 flex flex-col gap-4'>
          {
            locations.map((item, i) => (
              <details key={item.id}>
                <summary className="cursor-pointer">
                  {item.location_name}
                </summary>
                {
                  item.agents.map((item) => (
                    <p key={item.id} className='ml-4'>{item.agent_name}</p>
                  ))
                }
              </details>
            ))
          }
        </div>
      </div>
    </div>

  )
}
