import Link from "fumadocs-core/link";
import { cva } from "class-variance-authority";
import type { ReactNode } from "react";
import { buttonVariants } from "fumadocs-ui/components/ui/button";
import {
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuLink,
} from "fumadocs-ui/components/ui/navigation-menu";
import {
  LanguageSelect,
  LanguageSelectText,
} from "fumadocs-ui/layouts/shared/slots/language-select";
import {
  FullSearchTrigger,
  SearchTrigger,
} from "fumadocs-ui/layouts/shared/slots/search-trigger";
import type { HomeLayoutProps } from "fumadocs-ui/layouts/home";
import { LinkItem, type LinkItemType } from "fumadocs-ui/layouts/shared";
import { SearchOnly } from "fumadocs-ui/contexts/search";
import { ChevronDown, Languages } from "lucide-react";
import { ThemeToggle } from "../theme-toggle";
import { Menu, MenuContent, MenuLinkItem, MenuTrigger } from "./menu";
import { Navbar } from "./navbar";
import { cn } from "@repo/shadverse/lib/utils";

// fumadocs-ui 16 removed NavbarLink from layouts/home/navbar; recreated
// locally with the same variants fumadocs-ui 15 used (linkVariants).
const navItemVariants = cva(
  "inline-flex items-center gap-1 p-2 text-fd-muted-foreground transition-colors hover:text-fd-accent-foreground data-[active=true]:text-fd-primary [&_svg]:size-4",
);
const navbarLinkVariants = cva("", {
  variants: {
    variant: {
      main: navItemVariants(),
      button: buttonVariants({
        color: "secondary",
        className: "gap-1.5 [&_svg]:size-4",
      }),
      icon: buttonVariants({
        color: "ghost",
        size: "icon",
      }),
    },
  },
  defaultVariants: {
    variant: "main",
  },
});

const NavbarLink = ({
  item,
  variant,
  ...props
}: {
  item: LinkItemType;
  variant?: "main" | "icon" | "button";
  className?: string;
  "aria-label"?: string;
  children?: ReactNode;
}) => (
  <NavigationMenuItem>
    <NavigationMenuLink asChild>
      <LinkItem
        {...props}
        item={item as Extract<LinkItemType, { url: string }>}
        className={cn(navbarLinkVariants({ variant }), props.className)}
      />
    </NavigationMenuLink>
  </NavigationMenuItem>
);

export const Header = ({
  nav: { enableSearch = true, ...nav } = {},
  i18n = false,
  finalLinks,
}: Omit<HomeLayoutProps, "nav"> & {
  nav?: NonNullable<HomeLayoutProps["nav"]> & { enableSearch?: boolean };
  finalLinks: LinkItemType[];
}) => {
  const navItems = finalLinks.filter((item) =>
    ["nav", "all"].includes(item.on ?? "all")
  );
  const menuItems = finalLinks.filter((item) =>
    ["menu", "all"].includes(item.on ?? "all")
  );

  return (
    <Navbar>
      <Link
        href={nav.url ?? "/"}
        className="inline-flex items-center gap-2.5 font-semibold"
      >
        {typeof nav.title === "function" ? <nav.title /> : nav.title}
      </Link>
      {nav.children}
      <NavigationMenuList className="ml-2 flex flex-row items-center gap-2 max-sm:hidden">
        {navItems
          .filter((item) => !isSecondary(item))
          .map((item, i) => (
            <NavbarLinkItem
              key={i.toString()}
              item={item}
              className="text-sm"
            />
          ))}
      </NavigationMenuList>
      <div className="flex flex-1 flex-row items-center justify-end lg:gap-1.5">
        {enableSearch ? (
          <SearchOnly>
            <SearchTrigger className="lg:hidden" />
            <FullSearchTrigger className="w-full max-w-[240px] max-lg:hidden" />
          </SearchOnly>
        ) : null}
        {/* <ThemeToggle className='max-lg:hidden' /> */}
        <ThemeToggle className="max-lg:hidden" />
        {navItems.filter(isSecondary).map((item, i) => (
          <NavbarLinkItem
            key={i.toString()}
            item={item}
            className="-me-1.5 max-lg:hidden"
          />
        ))}
        <Menu className="lg:hidden">
          <MenuTrigger className="group -me-2">
            <ChevronDown className="size-3 transition-transform duration-300 group-data-[state=open]:rotate-180" />
          </MenuTrigger>
          <MenuContent className="sm:flex-row sm:items-center sm:justify-end">
            {menuItems
              .filter((item) => !isSecondary(item))
              .map((item, i) => (
                <MenuLinkItem
                  key={i.toString()}
                  item={item}
                  className="sm:hidden"
                />
              ))}
            <div className="-ms-1.5 flex flex-row items-center gap-1.5 max-sm:mt-2">
              {menuItems.filter(isSecondary).map((item, i) => (
                <MenuLinkItem
                  key={i.toString()}
                  item={item}
                  className="-me-1.5"
                />
              ))}
              <div className="flex-1" />
              {i18n ? (
                <LanguageSelect>
                  <Languages className="size-5" />
                  <LanguageSelectText />
                  <ChevronDown className="size-3 text-fd-muted-foreground" />
                </LanguageSelect>
              ) : null}
              <ThemeToggle />
            </div>
          </MenuContent>
        </Menu>
      </div>
    </Navbar>
  );
};

const NavbarLinkItem = ({
  item,
  ...props
}: {
  item: LinkItemType;
  className?: string;
}) => {
  if (item.type === "custom") return <div {...props}>{item.children}</div>;

  return (
    <NavbarLink
      {...props}
      item={item}
      // This header has no dropdown-menu support; a menu-type item would
      // degrade to a plain link. (The app's link items are all icon-type.)
      variant={item.type === "menu" ? "main" : item.type}
      aria-label={item.type === "icon" ? item.label : undefined}
    >
      {item.type === "icon" ? item.icon : item.text}
    </NavbarLink>
  );
};

const isSecondary = (item: LinkItemType): boolean => {
  return (
    ("secondary" in item && item.secondary === true) || item.type === "icon"
  );
};
