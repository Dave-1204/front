import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  // tab title and description
  title: "Dave Aberos",
  description: "Welcome to my site!",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="relative min-h-screen overflow-x-hidden font-mono">
        {/* background GIF */}
          <div className="fixed inset-0 -z-10 bg-[#4B6F44] bg-[url('https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3b2djdzhmbGZnemE5d3pnZmpiY3U5d3RsN3dhcHpoODdtbXJtdXFyaiZlcD12MV9naWZzX3JlbGF0ZWQmY3Q9Zw/RNPov8L5YhGBi52SO4/giphy.gif')] bg-cover bg-center [background-size:10px]"
            style={{
              backgroundImage:"https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3b2djdzhmbGZnemE5d3pnZmpiY3U5d3RsN3dhcHpoODdtbXJtdXFyaiZlcD12MV9naWZzX3JlbGF0ZWQmY3Q9Zw/RNPov8L5YhGBi52SO4/giphy.gif"}}>
            {/* para di masakit sa mata */}
          <div className="absolute inset-0 bg-black/30" />
          </div>


        {/* from page */}
        {children}

      </body>
    </html>
  );
}