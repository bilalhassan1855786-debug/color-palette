"use client";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import PaletteCard from "@/components/PaletteCard";
import { generatePalette } from "@/components/utils";
import { useRouter } from "next/navigation";

export default function Home() {
  const [palette, setPalette] = useState<string[] | null>(null);
  const router = useRouter();

  // ✅ generate AFTER hydration
  useEffect(() => {
    setPalette(generatePalette());
  }, []);

  const savePalette = () => {
    if (!palette) return;
    const saved = JSON.parse(localStorage.getItem("palettes") || "[]");
    saved.push(palette);
    localStorage.setItem("palettes", JSON.stringify(saved));
    alert("Palette Saved!");
  };

  if (!palette) return null; // wait until mounted

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-blue-900 text-white">
      <Navbar />

      <div className="flex flex-col items-center justify-center mt-20 gap-8">
        <h2 className="text-4xl font-bold">Neon Color Palette Generator</h2>

        <PaletteCard colors={palette} />

        <div className="flex gap-4">
          <button
            onClick={() => setPalette(generatePalette())}
            className="px-6 py-2 bg-purple-600 rounded-lg"
          >
            Generate
          </button>
          <button
            onClick={savePalette}
            className="px-6 py-2 bg-green-600 rounded-lg"
          >
            Save
          </button>
          <button
            onClick={() => router.push("/saved")}
            className="px-6 py-2 bg-blue-600 rounded-lg"
          >
            View Saved
          </button>
        </div>
      </div>
    </div>
  );
}