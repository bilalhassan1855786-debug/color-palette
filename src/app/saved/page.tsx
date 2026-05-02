"use client";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function Saved() {
  const [palettes, setPalettes] = useState<string[][]>([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("palettes") || "[]");
    setPalettes(data);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <div className="p-10 grid gap-6">
        {palettes.map((p, i) => (
          <Link
            key={i}
            href={`/palette/${i}`}
            className="grid grid-cols-5 rounded-xl overflow-hidden"
          >
            {p.map((c) => (
              <div key={c} style={{ background: c }} className="h-20" />
            ))}
          </Link>
        ))}
      </div>
    </div>
  );
}