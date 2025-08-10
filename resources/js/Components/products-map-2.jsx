import React, { useRef, useEffect, useState } from "react";
import Product from "./product";
import Product2 from "./product-2";

export default function ProductsMap2({ products, className, opt2 }) {
    const scrollRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const scrollSpeed = 2; // Adjust this for scroll speed
    const [direction, setDirection] = useState(1); // 1 for right, -1 for left
    const [startX, setStartX] = useState(0); // Store the start pointer X position
    const [startScrollLeft, setStartScrollLeft] = useState(0); // Store the scroll left at drag start
    const threshold = 10; // Dragging distance threshold to distinguish drag from click
    let animationFrameId;

    useEffect(() => {
        const scrollContainer = scrollRef.current;

        const autoScroll = () => {
            if (scrollContainer && !isDragging && !isHovered) {
                scrollContainer.scrollLeft += scrollSpeed * direction; // Scroll based on the direction
                if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth - scrollContainer.clientWidth) {
                    setDirection(-1); // Reverse direction when reaching the end
                } else if (scrollContainer.scrollLeft <= 0) {
                    setDirection(1); // Reverse direction when reaching the start
                }
            }
            animationFrameId = requestAnimationFrame(autoScroll); // Request the next frame
        };

        const startAutoScroll = () => {
            autoScroll(); // Start the scrolling animation
        };

        const stopAutoScroll = () => {
            cancelAnimationFrame(animationFrameId); // Stop the animation
        };

        startAutoScroll(); // Start scrolling when the component mounts
        return stopAutoScroll; // Cleanup on unmount
    }, [isDragging, isHovered, direction]);

    const handlePointerDown = (e) => {
        setIsDragging(true);
        setStartX(e.clientX); // Set the start X position of pointer
        setStartScrollLeft(scrollRef.current.scrollLeft); // Store the scroll position
        e.preventDefault(); // Prevent default behavior
    };

    const handlePointerMove = (e) => {
        if (!isDragging) return;

        const scrollContainer = scrollRef.current;
        const x = e.clientX - startX; // Calculate distance moved
        if (Math.abs(x) > threshold) {
            scrollContainer.scrollLeft = startScrollLeft - x; // Scroll based on movement
        }
    };

    const handlePointerUp = (e, item) => {
        setIsDragging(false);

        const x = e.clientX - startX; // Calculate distance moved on pointer up
        if (Math.abs(x) < threshold) {
            // Consider it a click if the pointer didn't move much
            handleClick(item); // Trigger click event
        }
    };

    const handleClick = (item) => {
    };

    const handleMouseEnter = () => {
        setIsHovered(true); // Stop scrolling on hover
    };

    const handleMouseLeaveItem = () => {
        setIsHovered(false); // Resume scrolling when no longer hovered
    };


    return (
        <div
            ref={scrollRef}
            className={`flex overflow-x-auto hide-scrollbar overflow-y-hidden w-full mt-4 lg:mt-10`}
            onPointerDown={handlePointerDown} // Start dragging
            onPointerMove={handlePointerMove} // Handle dragging
            onPointerUp={handlePointerUp} // Stop dragging
            onPointerLeave={() => setIsDragging(false)} // Stop dragging when pointer leaves
        >
            <div className={`flex gap-2 ${className}`}>
                {opt2
                    ? products.map((item, i) => (
                        <div
                            key={item.id}
                            className="product-item"
                            onPointerUp={(e) => handlePointerUp(e, item)} // Handle pointer up for each item
                            onMouseEnter={handleMouseEnter} // Stop scrolling on hover
                            onMouseLeave={handleMouseLeaveItem} // Resume scrolling when no longer hovered
                        >
                            <Product2
                                item={item}
                                index={i}
                            />
                        </div>
                    ))
                    : products.map((item, i) => (
                        <div
                            key={item.id}
                            className="product-item"
                            onPointerUp={(e) => handlePointerUp(e, item)} // Handle pointer up for each item
                            onMouseEnter={handleMouseEnter} // Stop scrolling on hover
                            onMouseLeave={handleMouseLeaveItem} // Resume scrolling when no longer hovered
                        >
                            <Product
                                className={"w-[250px]"}
                                item={item}
                                index={i}
                            />
                        </div>
                    ))}
            </div>
        </div>
    );
}
