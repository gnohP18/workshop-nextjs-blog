"use client";

import { Post } from "@/services/posts";
import Link from "next/link";
import { useEffect, useState } from "react";

interface HeroSliderProps {
  posts: Post[];
}

export default function HeroSlider({ posts }: HeroSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (!posts || posts.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % Math.min(posts.length, 3));
    }, 5000);
    return () => clearInterval(timer);
  }, [posts]);

  if (!posts || posts.length === 0) return null;

  const slides = posts.slice(0, 3);

  return (
    <div className="relative w-full h-[500px] md:h-[600px] overflow-hidden bg-black">
      {slides.map((post, index) => (
        <div
          key={post.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* Using local images cyclically as placeholders */}
           <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ 
                backgroundImage: `url(/images/thumbs/featured/featured-${(index % 3) + 1}.jpg)` 
            }}
          />
          <div className="absolute inset-0 bg-black/40" />
          
          <div className="absolute inset-0 flex items-center justify-center text-center px-4">
            <div className="max-w-3xl text-white">
              <ul className="flex justify-center space-x-3 text-xs md:text-sm font-bold uppercase tracking-[2px] mb-4 text-[rgba(255,255,255,0.7)]">
                <li>{new Date().toLocaleDateString()}</li>
                <li>•</li>
                <li>
                    <span className="text-white hover:text-[#cc005f] transition-colors">User {post.userId}</span>
                </li>
              </ul>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-2">
                <Link href={`/blog/${post.id}`} className="hover:text-[#cc005f] transition-colors">
                  {post.title}
                </Link>
              </h1>
            </div>
          </div>
        </div>
      ))}

      <div className="absolute bottom-8 left-0 w-full z-20 flex justify-center space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full border border-white transition-colors ${
              index === currentSlide ? "bg-white" : "bg-transparent hover:bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
