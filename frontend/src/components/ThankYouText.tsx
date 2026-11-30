/**
 * Tulisan "Thank you for joining with us! See you in 2027" versi teks asli
 * (bukan gambar SVG), supaya font, warna, dan efeknya bisa diatur lewat CSS.
 *
 * Gaya & animasinya ada di index.css (blok "Thank you text").
 * Display (flex/hidden) sengaja TIDAK diatur di CSS, tapi lewat className
 * dari pemanggil, supaya tidak bentrok dengan utility Tailwind.
 */
import type { CSSProperties } from "react";

const LINE_1 = ["THANK", "YOU", "FOR", "JOINING", "WITH", "US!"];

export default function ThankYouText({ className = "" }: { className?: string }) {
  return (
    // aria-hidden: teks aslinya sudah ada di <h1 className="sr-only"> untuk screen reader
    <div aria-hidden className={`thanks flex-col items-center ${className}`}>
      <p className="thanks-line1">
        {LINE_1.map((word, i) => (
          <span
            key={word}
            className="thanks-word"
            style={{ "--d": `${350 + i * 110}ms` } as CSSProperties}
          >
            {word}
          </span>
        ))}
      </p>

      <p className="thanks-line2">
        <span className="thanks-word" style={{ "--d": "1100ms" } as CSSProperties}>
          SEE
        </span>
        <span className="thanks-word" style={{ "--d": "1210ms" } as CSSProperties}>
          YOU
        </span>
        <span className="thanks-word" style={{ "--d": "1320ms" } as CSSProperties}>
          IN
        </span>
        <span
          className="thanks-word thanks-year"
          style={{ "--d": "1430ms" } as CSSProperties}
        >
          2027
        </span>
      </p>
    </div>
  );
}
