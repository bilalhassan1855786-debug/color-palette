"use client";
import { copyToClipboard } from "./utils";


export default function PaletteCard({ colors }: { colors: string[] }) {
  return (
    <div className="grid grid-cols-5 rounded-xl overflow-hidden shadow-lg">
      {colors.map((c) => (
        <div
          key={c}
          onClick={() => copyToClipboard(c)}
          className="h-28 flex items-end justify-center cursor-pointer"
          style={{ background: c }}
        >
          <span className="bg-black/40 text-white text-xs mb-2 px-2 py-1 rounded">
            {c}
          </span>
        </div>
      ))}
    </div>
  );
}