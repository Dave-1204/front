"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function Favorite() {
    {/* fade transition */}
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col bg-transparent">
      {/* linked navigation bar */}
      <nav className="flex justify-center gap-4 p-15 mb--50">
        {[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Education", href: "/education" },
          { label: "Hobbies", href: "/hobbies" },
          { label: "Contact", href: "/contact" },
        ].map(({ label, href }) => (
          <Link key={label} href={href}>
            <Button
              className="bg-[#0d0d0d] text-[#00f0ff] border-2 border-[#00f0ff] 
                         rounded-md px-6 py-3 font-mono 
                         shadow-[0_0_10px_#00f0ff] hover:bg-[#00f0ff] hover:text-black 
                         transition-transform hover:scale-105"
            >
              {label}
            </Button>
          </Link>
        ))}
      </nav>

      {/* main */}
      <main
        className={`flex flex-col items-center justify-center flex-grow text-center space-y-8 p-6 transition-opacity duration-1000 ${
          showContent ? "opacity-100" : "opacity-0"
        }`}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-[0_0_10px_#00f0ff]">
          Favorites
        </h1>

        {/* carousel section */}
        <Carousel className="w-full max-w-md">
          <CarouselContent>
            {[
              { name: "Pet", img: "Bubbly.jpg" },
              { name: "Color", img: "khaki.jpg" },
              { name: "Food", img: "kaldereta.webp" },
              { name: "Number", img: "12.jpg.crdownload" },
              { name: "Game", img: "kingdom.png" },
              { name: "Anime", img: "ANIME.webp" },
              { name: "Person", img: "blank.jpg" },
            ].map(({ name, img }, index) => (
              <CarouselItem key={index}>
                <div className="p-2">
                  <Card className="bg-transparent border-none shadow-none">
                    <CardContent className="flex flex-col items-center justify-center p-4 bg-transparent">
                      <img
                        src={img}
                        alt={name}
                        className="w-48 h-48 object-cover rounded-lg border-2 border-[#00f0ff] shadow-[0_0_10px_#00f0ff]"
                      />
                      <span className="mt-4 text-xl font-semibold text-white drop-shadow-[0_0_5px_#00f0ff]">
                        {name}
                      </span>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* styled carousel */}
          <CarouselPrevious
            className="bg-[#0d0d0d] text-[#00f0ff] border-2 border-[#00f0ff] 
                       rounded-md px-6 py-3 font-mono 
                       shadow-[0_0_10px_#00f0ff] hover:bg-[#00f0ff] hover:text-black 
                       transition-transform hover:scale-105"
          />
          <CarouselNext
            className="bg-[#0d0d0d] text-[#00f0ff] border-2 border-[#00f0ff] 
                       rounded-md px-6 py-3 font-mono 
                       shadow-[0_0_10px_#00f0ff] hover:bg-[#00f0ff] hover:text-black 
                       transition-transform hover:scale-105"
          />
        </Carousel>
      </main>
    </div>
  );
}