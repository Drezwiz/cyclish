import { Link } from '@inertiajs/react';
import React, { useRef, useEffect, useState } from 'react';

export default function CategoriesMap({ product_types }) {
    const scrollRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const scrollSpeed = 1; // Adjust scroll speed
    const direction = useRef(1); // 1 for right, -1 for left
    let animationFrameId;

    // Auto-scroll function
    const autoScroll = () => {
        if (scrollRef.current && !isDragging && !isHovered) {
            scrollRef.current.scrollLeft += scrollSpeed * direction.current;
            // Check bounds and reverse direction if needed
            if (scrollRef.current.scrollLeft >= scrollRef.current.scrollWidth - scrollRef.current.clientWidth) {
                direction.current = -1; // Reverse direction
            } else if (scrollRef.current.scrollLeft <= 0) {
                direction.current = 1; // Reverse direction
            }
        }
        animationFrameId = requestAnimationFrame(autoScroll); // Request the next frame
    };

    useEffect(() => {
        autoScroll(); // Start the auto-scroll when component mounts
        return () => cancelAnimationFrame(animationFrameId); // Cleanup on unmount
    }, []);

    // Mouse events to handle dragging
    const handlePointerDown = (e) => {
        setIsDragging(true);
        setStartX(e.clientX - scrollRef.current.offsetLeft);
        setScrollLeft(scrollRef.current.scrollLeft);
        e.preventDefault(); // Prevent default to avoid text selection
    };

    const handlePointerUp = () => {
        setIsDragging(false);
    };

    const handlePointerMove = (e) => {
        if (!isDragging) return; // Only proceed if dragging
        e.preventDefault(); // Prevent default behavior
        const x = e.clientX - scrollRef.current.offsetLeft; // Current X position
        const walk = (x - startX) * 2; // Calculate how far to scroll (2x speed)
        scrollRef.current.scrollLeft = scrollLeft - walk; // Update scroll position
    };

    return (
        <div
            // ref={scrollRef}
            className='flex overflow-x-auto hide-scrollbar mt-4 lg:mt-10 lg:overflow-x-hidden lg:overflow-y-hidden'
        // onPointerDown={handlePointerDown} // Start dragging
        // onPointerUp={handlePointerUp} // Stop dragging
        // onPointerMove={handlePointerMove} // Handle dragging
        // onPointerLeave={handlePointerUp} // Stop dragging when leaving
        // onMouseEnter={() => setIsHovered(true)} // Stop scrolling on hover
        // onMouseLeave={() => setIsHovered(false)} // Resume scrolling when no longer hovered
        >
            <div className='flex gap-4'>
                {product_types.map((item) => (
                    <Link
                        href={`/products/${item.slug}`}
                        key={item.id}
                        className='flex w-[180px] lg:w-[100%] flex-col justify-center text-[12px] lg:text-[20px] gap-2 lg:gap-4 p-4 rounded-lg hover:scale-[1.03] duration-300 transition-transform'
                    >
                        <img className='w-full object-contain' src={item.image} alt={`${item.name}-Cyclish`} />

                        <span className='flex items-center gap-2 font-bold'>
                            {item.name}
                            <svg fill="none" viewBox="0 0 24 24" height="1em" width="1em">
                                <path
                                    fill="currentColor"
                                    d="M13 5V3h8v8h-2V6.414l-5.364 5.364a1 1 0 01-1.414-1.414L17.586 5H13z"
                                />
                                <path
                                    fill="currentColor"
                                    fillRule="evenodd"
                                    d="M5 13a2 2 0 00-2 2v4a2 2 0 002 2h4a2 2 0 002-2v-4a2 2 0 00-2-2H5zm0 2v4h4v-4H5z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        </span>

                        <p className='text-gray-800 text-[10px] lg:text-sm'>{item.description}</p>
                    </Link>
                ))}
            </div>
        </div>
    );
}
