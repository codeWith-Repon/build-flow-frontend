import * as React from "react";
import type { ContentBlock } from "@/content/blog";

export function RenderBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="space-y-5">
      {blocks.map((b, i) => {
        if (b.type === "h2") {
          return (
            <h2 key={i} className="text-h3 mt-12 first:mt-0">
              {b.text}
            </h2>
          );
        }
        if (b.type === "h3") {
          return (
            <h3 key={i} className="text-h4 mt-8">
              {b.text}
            </h3>
          );
        }
        if (b.type === "p") {
          return (
            <p key={i} className="text-[16px] leading-[1.75] text-text/90">
              {b.text}
            </p>
          );
        }
        if (b.type === "ul") {
          return (
            <ul key={i} className="space-y-2 list-disc pl-5 marker:text-muted">
              {b.items.map((item, j) => (
                <li key={j} className="text-[16px] leading-relaxed text-text/90">
                  {item}
                </li>
              ))}
            </ul>
          );
        }
        if (b.type === "quote") {
          return (
            <blockquote
              key={i}
              className="my-8 border-l-2 border-primary pl-5 italic text-text/95"
            >
              “{b.text}”
            </blockquote>
          );
        }
        return null;
      })}
    </div>
  );
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
