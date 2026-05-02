"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <div className="w-full p-4 flex justify-between items-center bg-black/40 backdrop-blur-lg border-b border-white/10">
      <h1 className="text-xl font-bold text-white">PaletteGen</h1>
      <div className="flex gap-6 text-white">
        <Link href="/">Home</Link>
        <Link href="/saved">Saved</Link>
      </div>
    </div>
  );
}