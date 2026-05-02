"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import PaletteCard from "@/components/PaletteCard";

export default function PaletteDetail() {
  const { id } = useParams();
  const [palette, setPalette] = useState<string[] | null>(null);

  useEffect(() => {
    const palettes: string[][] = JSON.parse(
      localStorage.getItem("palettes") || "[]"
    );
    setPalette(palettes[Number(id)]);
  }, [id]);

  if (!palette) return null;

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <div className="p-10">
        <PaletteCard colors={palette} />
      </div>
    </div>
  );
}