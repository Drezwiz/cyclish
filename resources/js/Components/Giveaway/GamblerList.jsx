import React, { useEffect, useRef } from 'react';
import GamblerItem from './GamblerItem';

export default function GamblerList({ gamblers }) {
    const scrollContainerRef = useRef(null);

    useEffect(() => {
        const scrollContainer = scrollContainerRef.current;
        let scrollAmount = 0;
        let scrollStep = 1; // Pixels to scroll each time

        const autoScroll = () => {
            if (scrollContainer) {
                scrollContainer.scrollLeft += scrollStep; // Scroll by a few pixels

                // If we've scrolled to the end, reset to the beginning
                // if (scrollContainer.scrollLeft + scrollContainer.clientWidth >= scrollContainer.scrollWidth) {
                //     scrollContainer.scrollLeft = 0;
                // }


                // If we've scrolled to the end, reverse direction
                if (scrollContainer.scrollLeft + scrollContainer.clientWidth >= scrollContainer.scrollWidth) {
                    scrollStep = -1;
                }
                // If we’ve scrolled to the beginning, reverse direction
                if (scrollContainer.scrollLeft === 0) {
                    scrollStep = 1;
                }

                // Continue scrolling
                scrollAmount = requestAnimationFrame(autoScroll);
            }
        };

        autoScroll(); // Start auto-scrolling

        // Clean up the animation when the component is unmounted
        return () => {
            cancelAnimationFrame(scrollAmount);
        };
    }, []);

    return (
        <div ref={scrollContainerRef} className='flex gap-4 mt-10 overflow-x-auto w-full px-10 flex-nowrap no-scrollbar'>
            {
                gamblers.map((item,index) => (
                    <GamblerItem item={item} index={index} key={item.id} />
                ))
            }
        </div>
    );
}
