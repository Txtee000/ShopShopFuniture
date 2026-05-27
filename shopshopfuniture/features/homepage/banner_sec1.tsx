"use client"
import { useState, useEffect } from "react";


const slides = [
  {
    title: "Slide 1",
    className: "bg-gray-300",
  },
  {
    title: "Slide 2",
    className: "bg-gray-400",
  },
  {
    title: "Slide 3",
    className: "bg-gray-500",
  },
  {
    title: "Slide 4",
    className: "bg-gray-600",
  },
  {
    title: "Slide 5",
    className: "bg-gray-700",
  },
]

export function Banner() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) =>
            prevIndex === slides.length - 1 ? 0 : prevIndex + 1
            );
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    

    return (
        <div className="relative w-full overflow-hidden">
            <div
                className="flex h-158 transition-transform duration-700"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
                {slides.map((src, index) => (
                    <div key={index} className={`relative min-w-full h-full ${src.className}`}>
                        <h2 className="text-white text-5xl font-bold flex items-center justify-center h-full">
                            {src.title}
                        </h2>
                    </div>
                ))}
            </div>

            {/* dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-10">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`
                        w-3.5 h-3.5 rounded-full  transition-all duration-300 shadow-[1px_2px_1px_oklch(44%_0.028_261.692)]
                        ${
                            index === currentIndex
                            ? "bg-[#ff8a7a] scale-110"
                            : "bg-white"
                        }
                        `}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
}