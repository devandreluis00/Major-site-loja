"use client";

import { Gamepad2 } from "lucide-react";

function PlatformIcon({ name }: { name: string }) {
  const lower = name.toLowerCase();

  if (lower.includes("steam")) {
    return (
      <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
        <path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658a3.387 3.387 0 0 1 1.912-.59c.064 0 .127.003.19.008l2.861-4.142V8.91a4.528 4.528 0 0 1 4.524-4.524 4.528 4.528 0 0 1 4.524 4.524 4.528 4.528 0 0 1-4.524 4.524h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396a3.406 3.406 0 0 1-3.362-2.898L.453 15.107A11.98 11.98 0 0 0 11.979 24c6.627 0 12-5.373 12-12s-5.372-12-12-12z" />
      </svg>
    );
  }

  if (lower.includes("xbox")) {
    return (
      <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
        <path d="M4.102 21.033C6.211 22.881 8.977 24 12 24c3.026 0 5.789-1.119 7.902-2.967 1.877-1.912-4.316-8.709-7.902-11.417-3.582 2.708-9.779 9.505-7.898 11.417zm11.16-14.406c2.5 2.961 7.484 10.313 6.076 12.912A11.942 11.942 0 0 0 24 12.004a11.95 11.95 0 0 0-3.57-8.536c-.027-.022-.402-.168-1.129-.168-.934 0-2.426.405-4.039 3.327zM12 0C9.711 0 7.571.644 5.752 1.758c1.117-.22 3.457.213 6.248 2.404 2.793-2.191 5.133-2.624 6.25-2.404A11.947 11.947 0 0 0 12 0zM3.57 3.468A11.95 11.95 0 0 0 0 12.004a11.94 11.94 0 0 0 2.662 7.535c-1.408-2.599 3.576-9.951 6.076-12.912C7.125 3.705 5.633 3.3 4.699 3.3c-.727 0-1.102.146-1.129.168z" />
      </svg>
    );
  }

  if (lower.includes("playstation") || lower.includes("ps5") || lower.includes("psn")) {
    return (
      <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
        <path d="M8.985 2.596v17.548l3.915 1.261V6.688c0-.69.304-1.151.794-.991.636.181.76.814.76 1.505v5.876c2.441 1.193 4.362-.002 4.362-3.153 0-3.237-1.126-4.675-4.438-5.827-1.307-.448-3.728-1.186-5.393-1.502zm4.656 16.242l6.296-2.275c.715-.258.826-.625.246-.818-.586-.192-1.637-.139-2.357.123l-4.205 1.5V14.98l.24-.085s1.201-.42 2.913-.615c1.696-.18 3.785.03 5.437.661 1.848.601 2.04 1.44 1.576 1.972-.465.532-1.622.902-1.622.902l-8.524 3.063v-2.04zm-11.21-1.35c-1.88-.531-2.192-1.635-1.335-2.277.798-.597 2.155-1.044 2.155-1.044l5.605-1.997v2.283l-4.034 1.44c-.714.258-.825.625-.245.818.585.192 1.636.139 2.356-.123l1.923-.69v2.04c-.118.021-.247.04-.372.059-1.825.297-3.775.174-6.053-.509z" />
      </svg>
    );
  }

  if (lower.includes("epic")) {
    return (
      <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
        <path d="M3.537 0C2.165 0 1.66.506 1.66 1.879V18.44c0 .935.475 1.484 1.24 1.8l8.42 3.553c.445.188.915.207 1.36 0l8.42-3.553c.765-.316 1.24-.865 1.24-1.8V1.879C22.34.506 21.835 0 20.463 0H3.537zm2.83 4.35h4.345v1.635H8.21v2.66h2.25v1.62H8.21v3.02h2.57v1.635H6.367V4.35zm5.85 0h2.06c1.55 0 2.52.87 2.52 2.41v1.34c0 1.54-.97 2.41-2.52 2.41h-.49v4.41h-1.57V4.35zm1.57 1.6v2.96h.44c.64 0 .97-.32.97-.97v-1.02c0-.65-.33-.97-.97-.97h-.44z" />
      </svg>
    );
  }

  if (lower.includes("nintendo") || lower.includes("switch")) {
    return (
      <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
        <path d="M14.176 24h3.674c3.376 0 6.15-2.774 6.15-6.15V6.15C24 2.774 21.226 0 17.85 0h-3.674c-.15 0-.225.075-.225.225v23.55c0 .15.075.225.225.225zm4.575-11.025c1.275 0 2.325 1.05 2.325 2.325s-1.05 2.325-2.325 2.325-2.325-1.05-2.325-2.325 1.05-2.325 2.325-2.325zM6.15 0C2.774 0 0 2.774 0 6.15v11.7C0 21.226 2.774 24 6.15 24h5.175c.15 0 .225-.075.225-.225V.225c0-.15-.075-.225-.225-.225H6.15zm3.3 21.975H6.15c-2.25 0-4.125-1.875-4.125-4.125V6.15c0-2.25 1.875-4.125 4.125-4.125h3.3v19.95zM5.7 5.475c-1.125 0-2.025.9-2.025 2.025s.9 2.025 2.025 2.025 2.025-.9 2.025-2.025-.9-2.025-2.025-2.025z" />
      </svg>
    );
  }

  return <Gamepad2 size={18} />;
}

function getPlatformColor(name: string) {
  const lower = name.toLowerCase();
  if (lower.includes("steam")) return "bg-[#171a21] text-white";
  if (lower.includes("xbox")) return "bg-[#107c10] text-white";
  if (lower.includes("playstation") || lower.includes("ps5") || lower.includes("psn"))
    return "bg-[#003791] text-white";
  if (lower.includes("epic")) return "bg-[#2a2a2a] text-white";
  if (lower.includes("nintendo") || lower.includes("switch"))
    return "bg-[#e60012] text-white";
  return "bg-white text-[#002c2b]";
}

export function PlatformBadges({ platform }: { platform: string }) {
  const list = platform
    .split(/[•,]/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
      {list.map((plat) => (
        <div
          key={plat}
          className="flex items-center gap-2.5 rounded-md border border-white/30 bg-gradient-to-r from-[#076461] via-[#2b7454] to-[#b59c2e] px-3.5 py-2 shadow"
        >
          <span
            className={`grid size-8 place-items-center rounded-full shadow ${getPlatformColor(
              plat
            )}`}
          >
            <PlatformIcon name={plat} />
          </span>
          <span className="text-xs font-extrabold text-white">{plat}</span>
        </div>
      ))}
    </div>
  );
}
