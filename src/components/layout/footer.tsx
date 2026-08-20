import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-background border-t border-black/10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-sm">
          <p className="text-primary text-sm font-semibold">
            {siteConfig.name}
          </p>
          <p className="mt-2 text-sm text-zinc-600">{siteConfig.description}</p>
        </div>
        <p className="text-sm text-zinc-600">{siteConfig.location}</p>
      </div>
      <div className="border-t border-black/10">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center px-6 text-sm text-zinc-500">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
