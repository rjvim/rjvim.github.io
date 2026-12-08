"use client";

import Link, { type LinkProps } from "fumadocs-core/link";
import { cn } from "@repo/shadverse/lib/utils";
import {
  NavigationMenu,
  NavigationMenuLink,
  NavigationMenuViewport,
} from "fumadocs-ui/components/ui/navigation-menu";
import { type HTMLAttributes, useState } from "react";

export const Navbar = (props: HTMLAttributes<HTMLElement>) => {
  const [value, setValue] = useState("");

  return (
    <NavigationMenu value={value} onValueChange={setValue} asChild>
      <header
        id="nd-nav"
        {...props}
        className={cn(
          "sticky top-[var(--fd-banner-height,0px)] z-30 box-content w-full bg-background/80 backdrop-blur-lg transition-colors",
          // value.length > 0 ? 'shadow-lg' : 'shadow-xs',
          props.className
        )}
      >
        <div className="relative mx-auto flex size-full h-14 max-w-[592px] flex-row items-center">
          <div className="flex flex-row size-full items-center gap-1.5 px-4">
            {props.children}
          </div>
        </div>
        <NavigationMenuViewport />
      </header>
    </NavigationMenu>
  );
};

export const NavbarMenuLink = (props: LinkProps) => {
  return (
    <NavigationMenuLink asChild>
      <Link
        {...props}
        className={cn(
          "flex flex-col gap-2 rounded-lg border bg-fd-card p-3 transition-colors hover:bg-fd-accent/80 hover:text-fd-accent-foreground",
          props.className
        )}
      >
        {props.children}
      </Link>
    </NavigationMenuLink>
  );
};
