"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function About() {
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
          { label: "Education", href: "/education" },
          { label: "Favorite", href: "/favorite" },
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
        className={`flex flex-col items-center justify-center flex-grow text-center space-y-8 p-6 mt--50 transition-opacity duration-1000 ${
          showContent ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* my image */}
        <img
          src="me.jpg"
          alt="Dave"
          className="w-40 h-40 rounded-full border-4 border-[#00f0ff] shadow-[0_0_15px_#00f0ff]"
        />

        {/* badge section */}
        <div className="flex flex-wrap justify-center gap-4">
          <Badge className="bg-[#00f0ff] text-black">Gamer</Badge>
          <Badge className="bg-[#00f0ff] text-black">Friendly</Badge>
          <Badge className="bg-[#00f0ff] text-black">Single</Badge>
        </div>

        {/* description about me */}
        <p className="max-w-xl text-lg text-white drop-shadow-[0_0_5px_#00f0ff]">
          I’m an IT student from Naga College Foundation. I grew up as an only child, so I got used to figuring things out on my own, which helped me become more independent. I live with my family and our one dog who always keeps things lively at home. Little by little, I’m learning more about tech and building the skills I need for my future career.
        </p>
      </main>
    </div>
  );
}