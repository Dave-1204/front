"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Hobbies() {
  // fade transition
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
          { label: "Favorite", href: "/favorite" },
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
          Hobbies
        </h1>

        {/* list of my hobbies */}
        <Card className="bg-transparent border-2 border-[#00f0ff] shadow-[0_0_15px_#00f0ff] max-w-sm w-full">
          <CardContent className="flex flex-col items-center space-y-4 p-6 text-center">
            <p className="text-lg text-white drop-shadow-[0_0_5px_#00f0ff]">Listening to music 🎵</p>
            <p className="text-lg text-white drop-shadow-[0_0_5px_#00f0ff]">Reading manga 📚</p>
            <p className="text-lg text-white drop-shadow-[0_0_5px_#00f0ff]">Playing games 🎮</p>
            <p className="text-lg text-white drop-shadow-[0_0_5px_#00f0ff]">Sleeping 😴</p>
            <p className="text-lg text-white drop-shadow-[0_0_5px_#00f0ff]">Exercise 🏋️</p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}