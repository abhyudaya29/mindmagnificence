import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-primary/10 bg-background/80 backdrop-blur">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <Image 
            src="/logo.png" 
            alt="Mind Magnificence Logo" 
            width={64} 
            height={64} 
            className="rounded-full object-cover"
          />
          <span className="font-serif text-2xl font-semibold text-brand-primary hidden sm:inline-block">Mind Magnificence</span>
        </Link>
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <Link href="/about" className="transition-colors hover:text-brand-primary">About</Link>
          <Link href="/services" className="transition-colors hover:text-brand-primary">Services</Link>
          <Link href="/faq" className="transition-colors hover:text-brand-primary">FAQ</Link>
          <Link href="/blog" className="transition-colors hover:text-brand-primary">Blog</Link>
        </nav>
        <div className="flex items-center space-x-4">
          <Link href="/contact" className="hidden md:block">
            <Button>Book a Session</Button>
          </Link>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle menu</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
