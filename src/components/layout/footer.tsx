import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-black/10 dark:border-white/10">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-6 text-sm text-zinc-600 dark:text-zinc-400">
        <p>
          &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
