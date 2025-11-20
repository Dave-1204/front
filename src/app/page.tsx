"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export default function Home() {
  {/* fade transition */}
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      setTimeout(() => setShowContent(true), 300);
    }, 2000);

    const progressTimer = setInterval(() => {
      setProgress((prev) => (prev < 100 ? prev + 10 : 100));
    }, 200);

    return () => {
      clearTimeout(timer);
      clearInterval(progressTimer);
    };
  }, []);

  {/* progress bar */}
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-black space-y-6">
        {/* loading GIF */}
        <img
          src="https://i.gifer.com/JxVj.gif"
          alt="Loading..."
          className="w-32 h-32 object-contain"
        />

        {/* white color progress bar */}
        <Progress
          value={progress}
          className="w-[20%] bg-white/20 [&>div]:bg-white"
        />
      </div>
    );
  }

  return (
    // main
    <main
      className={`text-center p-75 space-y-6 transition-opacity duration-1000 ${
        showContent ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* welcome message */},
      <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-[0_0_10px_#00f0ff]">
        Welcome!
      </h1>

      {/* button section with link */},
      <div className="flex justify-center flex-wrap gap-4 mt-8">
        {[
          { label: "About", href: "/about" },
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
      </div>
    </main>
  );
}
