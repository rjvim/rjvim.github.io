export interface FooterNavigationItem {
  name: string;
  href: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

export default function SimpleFooter({
  navigation,
}: {
  navigation: FooterNavigationItem[];
}) {
  return (
    <footer>
      <div className="mx-auto flex w-full max-w-[592px] items-center justify-between px-4 py-12">
        <p className="text-sm text-muted-foreground">
          &copy; 2025 rjv.im. All rights reserved.
        </p>
        <div className="flex gap-x-4">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="sr-only">{item.name}</span>
              <item.icon aria-hidden="true" className="size-5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}