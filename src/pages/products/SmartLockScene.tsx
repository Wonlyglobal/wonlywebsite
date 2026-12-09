import { BASE } from "@/lib/site-ui";
import { lockImage } from "@/lib/smart-lock-catalogue";

const INSTALLED_SCENES = new Set([
  "s80", "s60-max", "s80-lite", "s60-pro", "s50-pro", "s58-pro", "s922-pro", "p10-pro", "s936", "a01",
]);
const SCENE_ASSETS = `${BASE}images/catalog-2026/lock-entrance`;

export function SmartLockScene({ slug, name }: { slug: string; name: string }) {
  if (!INSTALLED_SCENES.has(slug)) {
    return (
      <div className="flex min-h-44 items-center justify-center bg-[#f4f0e9] p-4">
        <img src={lockImage(slug)} alt={`WONLY ${name}`} loading="lazy" decoding="async" className="h-full max-h-52 w-full object-contain" />
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full min-w-0 self-stretch overflow-hidden bg-[#f4f0e9]">
      <img
        src={`${SCENE_ASSETS}/${slug}-installed.webp`}
        alt={`WONLY ${name}`}
        width={1448}
        height={1086}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover"
      />
    </div>
  );
}
