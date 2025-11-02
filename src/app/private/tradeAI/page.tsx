"use client";

import { SiClaude } from "react-icons/si";
import AIReportControls from "@/components/tradeAI/AIReportControls";
import { useRef, useEffect } from "react";

export default function Page() {
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        // Force play
        const playVideo = () => {
            video.play().catch((error) => {
                console.log("Video autoplay failed:", error);
            });
        };

        // Play on mount
        playVideo();

        // Ensure looping by manually restarting
        const handleEnded = () => {
            video.currentTime = 0;
            playVideo();
        };

        video.addEventListener('ended', handleEnded);

        // Cleanup
        return () => {
            video.removeEventListener('ended', handleEnded);
        };
    }, []);

    return (
        <div className="relative flex flex-col items-center justify-between h-full overflow-hidden">
            {/* Full screen video background */}
            <div className="absolute inset-0 w-full h-full">
                <video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    className="w-full h-full object-cover">
                    <source src="/ai-video.webm" type="video/webm" />
                    Your browser does not support the video tag.
                </video>
                {/* Gradient overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 dark:from-black/70 dark:via-black/50 dark:to-black/70"></div>
            </div>

            {/* Content overlay */}
            <div className="relative z-10 flex flex-col items-center justify-center flex-1 px-8">
                <h1 className="text-4xl md:text-5xl text-center mb-12 mt-8 text-white font-bold drop-shadow-lg">
                    Get your AI report
                </h1>

                <h2 className="md:text-xl text-center text-white/90 px-8 md:px-0 drop-shadow-md">
                    Get a personalized report based on your trading activity.
                </h2>
                <h2 className="md:text-xl text-center mb-12 text-white/90 px-8 md:px-0 drop-shadow-md">
                    Use all power of AI to fix mistakes and improve your
                    results.
                </h2>
                <AIReportControls />
            </div>

            {/* Footer */}
            <div className="relative z-10 w-full flex gap-2 items-center justify-center pb-8 md:pb-12">
                <h2 className="md:text-xl text-white drop-shadow-md">Powered by Claude</h2>
                <SiClaude size={24} className="text-[#da7756] drop-shadow-md" />
            </div>
        </div>
    );
}
