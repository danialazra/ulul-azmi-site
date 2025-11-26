'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { BookOpenCheck, CalendarDays, Home, Info, Menu, Users, X } from 'lucide-react';

import { MosqueIcon } from '@/components/icons/mosque-icon';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/kajian', label: 'Kajian', icon: BookOpenCheck },
  { href: '/activities', label: 'Activities', icon: CalendarDays },
  { href: '/organization', label: 'Organization', icon: Users },
  { href: '/about', label: 'About', icon: Info },
];

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const NavLink = ({ href, label, icon: Icon }: typeof navItems[0]) => {
    const isActive = (pathname.startsWith(href) && href !== '/') || pathname === href;
    return (
      <Link href={href} passHref>
        <Button
          variant="ghost"
          className={cn(
            'justify-start gap-2',
            isActive && 'bg-accent text-accent-foreground'
          )}
          onClick={() => setMobileMenuOpen(false)}
        >
          <Icon className="h-4 w-4" />
          {label}
        </Button>
      </Link>
    );
  };
  
  const DesktopNavLink = ({ href, label, icon: Icon }: typeof navItems[0]) => {
    const isActive = (pathname.startsWith(href) && href !== '/') || pathname === href;
    return (
      <Link
        href={href}
        className={cn(
          "transition-colors hover:text-primary text-sm font-medium",
          isActive ? "text-primary" : "text-muted-foreground"
        )}
      >
        {label}
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <MosqueIcon className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block font-headline">
              Ulul Azmi Hub
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navItems.map((item) => <DesktopNavLink key={item.href} {...item} />)}
          </nav>
        </div>

        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <div className="flex flex-col space-y-4">
                <Link href="/" className="flex items-center space-x-2" onClick={() => setMobileMenuOpen(false)}>
                  <MosqueIcon className="h-6 w-6 text-primary" />
                  <span className="font-bold font-headline">Ulul Azmi Hub</span>
                </Link>
                <nav className="flex flex-col space-y-1">
                  {navItems.map((item) => (
                    <NavLink key={item.href} {...item} />
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
             {/* Future search bar can go here */}
          </div>
          <Link href="/" className="flex items-center space-x-2 md:hidden">
            <MosqueIcon className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline">
              Ulul Azmi Hub
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
