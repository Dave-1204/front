"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Contact() {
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
          { label: "Favorite", href: "/favorite" },
          { label: "Hobbies", href: "/hobbies" },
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
          Contact
        </h1>

        <Card className="bg-transparent border-2 border-[#00f0ff] shadow-[0_0_10px_#00f0ff] max-w-lg w-full overflow-x-auto">
          <CardContent className="flex flex-col  items-start space-y-5 p-10 text-left">
            {/*  phone number */}
            <p className="text-lg text-white drop-shadow-[0_0_5px_#00f0ff]">
               Phone: <span className="font-mono">09566019485</span>
            </p>

            {/*  gmail */}
            <p className="text-lg text-white drop-shadow-[0_0_5px_#00f0ff]">
               Email:{" "}
              <a
                href="mailto:dgaberos@gbox.ncf.edu.ph"
                className="text-[#00f0ff] hover:underline"
              >
                dgaberos@gbox.ncf.edu.ph
              </a>
            </p>

            {/*  facebook account */}
            <p className="text-lg text-white drop-shadow-[0_0_5px_#00f0ff]">
               Facebook:{" "}
              <a
                href="https://www.facebook.com/dave.aberos"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#00f0ff] hover:underline whitespace-nowrap"
              >
                https://www.facebook.com/dave.aberos
              </a>
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}