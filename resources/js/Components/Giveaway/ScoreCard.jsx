import React from 'react'

export default function ScoreCard({ item, toggleActive, toggleActiveScore, active, activeScore, filter }) {
    return (
        <button onClick={() => {
            if (filter) {
                toggleActiveScore(item)
            } else {
                toggleActive(item)
            }
        }}
            className={`bg-gradient-to-b text-[12px] from-[#0A0A2E] to-[#111042] hover:from-blue-700 hover:to-blue-900 p-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all duration-10 ease-in-out 
            ${active?.id == item.id || activeScore?.id == item.id ? "from-blue-700 to-blue-900 outline-none ring-2 ring-indigo-500 ring-offset-2" : ""}`}>
            {item.other ? "other" : item.team_1_score + ":" + item.team_2_score}
        </button>
    )
}
