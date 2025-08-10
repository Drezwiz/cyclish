import { Link } from "@inertiajs/react";
import React from "react";

export default function TeamsMap({ teams, className }) {
  return (
    <div
      className={`grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-2 ${className}`}
    >
      {teams.map((team) => (
        <Link
          key={team.name}
          className="w-[70px] h-[70px] lmd:w-[80px] lmd:h-[80px] lg:w-[90px] lg:h-[90px] flex items-center justify-center rounded-lg shadow-lg"
          href={`/team/${team.slug}`}
        >
          <img
            alt={team.image}
            src={team.image}
            className="w-[40px] h-[40px] lg:w-[60px] lg:h-[60px] object-contain cursor-pointer hover:scale-[1.15] transition-transform duration-300 transform "
          />
        </Link>
      ))}
    </div>
  );
}
