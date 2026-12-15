import { navigation } from "@/data/homepage";
import { cn } from "@/lib/utils";
import Link from "next/link";

type NavigationProps = {
  scrolled?: boolean;
};

export function Navigation({ scrolled = true }: NavigationProps) {
  return (
    <nav aria-label="Primary" className="w-full min-w-0">
      <ul className="flex flex-nowrap items-center justify-center gap-0.5 2xl:gap-1.5">
        {navigation.map((item) => (
          <li key={item.href} className="shrink-0">
            <Link
              href={item.href}
              className={cn(
                "group relative inline-flex items-center whitespace-nowrap rounded-full px-3 py-2 text-[14px] font-medium leading-none transition-[color,background-color] duration-500 ease-premium 2xl:px-3 2xl:text-body",
                scrolled
                  ? "text-white/85 hover:bg-white/10 hover:text-white"
                  : "text-foreground/90 hover:bg-primary/8 hover:text-primary"
              )}
            >
              {item.shortLabel ? (
                <>
                  <span className="min-[1536px]:hidden">{item.shortLabel}</span>
                  <span className="hidden min-[1536px]:inline">
                    {item.label}
                  </span>
                </>
              ) : (
                item.label
              )}
              <span
                className={cn(
                  "absolute inset-x-3 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full transition-transform duration-300 ease-premium group-hover:scale-x-100",
                  scrolled ? "bg-accent" : "bg-primary"
                )}
                aria-hidden
              />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}