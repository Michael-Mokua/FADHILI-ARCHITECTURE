"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const followerRef = useRef<HTMLDivElement>(null);
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const cursor = cursorRef.current;
        const follower = followerRef.current;

        const onMouseMove = (e: MouseEvent) => {
            const { clientX: x, clientY: y } = e;

            gsap.to(cursor, {
                x,
                y,
                duration: 0.1,
                ease: "power2.out",
            });

            gsap.to(follower, {
                x,
                y,
                duration: 0.4,
                ease: "power3.out",
            });
        };

        const onMouseDown = () => {
            gsap.to([cursor, follower], { scale: 0.8, duration: 0.3 });
        };

        const onMouseUp = () => {
            gsap.to([cursor, follower], { scale: 1, duration: 0.3 });
        };

        const onMouseEnterLink = () => {
            setIsHovering(true);
            gsap.to(follower, {
                scale: 3,
                backgroundColor: "rgba(0, 31, 63, 0.1)", // architectural-blue with opacity
                border: "1px solid rgba(0, 31, 63, 0.5)",
                duration: 0.3,
            });
            gsap.to(cursor, { opacity: 0, duration: 0.3 });
        };

        const onMouseLeaveLink = () => {
            setIsHovering(false);
            gsap.to(follower, {
                scale: 1,
                backgroundColor: "transparent",
                border: "1px solid rgba(128, 128, 128, 0.5)", // architectural-gray
                duration: 0.3,
            });
            gsap.to(cursor, { opacity: 1, duration: 0.3 });
        };

        window.addEventListener("mousemove", onMouseMove);
        window.addEventListener("mousedown", onMouseDown);
        window.addEventListener("mouseup", onMouseUp);

        const links = document.querySelectorAll("a, button, .interactive-element");
        links.forEach((link) => {
            link.addEventListener("mouseenter", onMouseEnterLink);
            link.addEventListener("mouseleave", onMouseLeaveLink);
        });

        return () => {
            window.removeEventListener("mousemove", onMouseMove);
            window.removeEventListener("mousedown", onMouseDown);
            window.removeEventListener("mouseup", onMouseUp);
            links.forEach((link) => {
                link.removeEventListener("mouseenter", onMouseEnterLink);
                link.removeEventListener("mouseleave", onMouseLeaveLink);
            });
        };
    }, []);

    return (
        <>
            <div
                ref={cursorRef}
                className="fixed top-0 left-0 w-2 h-2 bg-architectural-blue rounded-full z-[10000] pointer-events-none -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
            />
            <div
                ref={followerRef}
                className="fixed top-0 left-0 w-10 h-10 border border-architectural-gray/50 rounded-full z-[9999] pointer-events-none -translate-x-1/2 -translate-y-1/2"
            />
        </>
    );
}
