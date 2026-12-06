"use client";

import { cn } from "@repo/shadverse/lib/utils";
import { cva } from "class-variance-authority";
import { Airplay, Moon, Sun } from "lucide-react";
import { motion } from "motion/react";
import { useTheme } from "next-themes";
import { type HTMLAttributes, useSyncExternalStore } from "react";

// Empty store for the hydration-safe "mounted" flag: nothing to subscribe to,
// the snapshot alone carries the server-vs-client difference.
const emptySubscribe = () => () => {};

const themes = [
  {
    key: "light",
    icon: Sun,
    label: "Light theme",
  },
  {
    key: "dark",
    icon: Moon,
    label: "Dark theme",
  },
  {
    key: "system",
    icon: Airplay,
    label: "System theme",
  },
];

const itemVariants = cva(
  "relative size-6.5 rounded-full p-1.5 text-fd-muted-foreground",
  {
    variants: {
      active: {
        true: "text-fd-accent-foreground",
        false: "text-fd-muted-foreground",
      },
    },
  }
);

type Theme = "light" | "dark" | "system";

export function ThemeToggle({
  className,
  mode = "light-dark",
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  mode?: "light-dark" | "light-dark-system";
}) {
  const { setTheme, theme: currentTheme, resolvedTheme } = useTheme();
  // "Mounted" without setState-in-effect: during hydration React renders with
  // the server snapshot (false -> no mismatch with the server HTML), then
  // re-renders once on the client with true (right icon after hydration).
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const container = cn(
    "relative inline-flex items-center rounded-full p-1 ring-1 ring-border",
    className
  );

  const handleChangeTheme = async (theme: Theme) => {
    function update() {
      setTheme(theme);
    }

    if (document.startViewTransition && theme !== resolvedTheme) {
      // Get the toggle button position for the ripple effect
      const toggleButton = document.querySelector("[data-theme-toggle]");
      if (toggleButton) {
        const rect = toggleButton.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;

        // Set the mask position for the ripple effect
        document.documentElement.style.setProperty(
          "--theme-toggle-x",
          `${x}px`
        );
        document.documentElement.style.setProperty(
          "--theme-toggle-y",
          `${y}px`
        );

        // Add a class to identify this is a theme toggle transition
        document.documentElement.classList.add("theme-toggle-transition");
        document.documentElement.style.setProperty(
          "view-transition-name",
          "root"
        );
        await document.startViewTransition(update).finished;
        document.documentElement.style.setProperty("view-transition-name", "");
        document.documentElement.classList.remove("theme-toggle-transition");
      }
    } else {
      update();
    }
  };

  const value = mounted
    ? mode === "light-dark"
      ? resolvedTheme
      : currentTheme
    : null;

  return (
    <div
      className={container}
      onClick={() => {
        if (mode !== "light-dark") return;
        handleChangeTheme(resolvedTheme === "dark" ? "light" : "dark");
      }}
      data-theme-toggle=""
      aria-label={mode === "light-dark" ? "Toggle Theme" : undefined}
      {...props}
    >
      {themes.map(({ key, icon: Icon, label }) => {
        const isActive = value === key;
        if (mode === "light-dark" && key === "system") return;

        return (
          <button
            type="button"
            key={key}
            className={itemVariants({ active: isActive })}
            onClick={() => {
              if (mode === "light-dark") return;
              handleChangeTheme(key as Theme);
            }}
            aria-label={label}
          >
            {isActive && (
              <motion.div
                layoutId="activeTheme"
                className="absolute inset-0 rounded-full bg-accent"
                transition={{
                  type: "spring",
                  duration: mode === "light-dark" ? 1.5 : 1,
                }}
              />
            )}
            <Icon
              className={"relative m-auto size-full"}
              fill={"currentColor"}
            />
          </button>
        );
      })}
    </div>
  );
}
