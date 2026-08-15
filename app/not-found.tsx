import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-24 bg-bg">
      <div className="text-center max-w-lg">
        <svg
          viewBox="0 0 200 120"
          className="mx-auto h-32 w-auto text-muted/40"
          aria-hidden
          fill="none"
        >
          <defs>
            <linearGradient id="plane-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#4F46E5" />
              <stop offset="1" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
          <path
            d="M10 100 Q 60 30, 130 70 T 190 30"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <g transform="translate(160 18) rotate(20)">
            <path
              d="M0 0 L26 7 L10 12 L18 22 L8 18 L0 0 Z"
              fill="url(#plane-grad)"
            />
          </g>
        </svg>

        <p className="mt-6 eyebrow">404</p>
        <h1 className="mt-2 text-h2">This page took a different sprint.</h1>
        <p className="mt-3 text-muted">
          The URL is invalid or the page has moved. Let's get you back on track.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild size="lg">
            <Link href="/">Back to home</Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="/features">Explore features</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
