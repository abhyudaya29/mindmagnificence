import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-brand-primary/5 py-12 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center space-x-3 mb-4">
              <Image 
                src="/logo.png" 
                alt="Mind Magnificence Logo" 
                width={48} 
                height={48} 
                className="rounded-full object-cover"
              />
              <span className="font-serif text-2xl font-semibold text-brand-primary">Mind Magnificence</span>
            </Link>
            <p className="text-foreground/70 max-w-sm mb-6 mt-4">
              Grow through what you go through. Compassionate, evidence-based therapy and counseling.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/mindmagnificence/" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-brand-primary transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
                <span className="sr-only">Instagram</span>
              </a>
            </div>
          </div>
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4 text-foreground">Explore</h3>
            <ul className="space-y-3 text-sm text-foreground/70">
              <li><Link href="/about" className="hover:text-brand-primary transition-colors">About</Link></li>
              <li><Link href="/services" className="hover:text-brand-primary transition-colors">Services</Link></li>
              <li><Link href="/faq" className="hover:text-brand-primary transition-colors">FAQ</Link></li>
              <li><Link href="/blog" className="hover:text-brand-primary transition-colors">Blog</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4 text-foreground">Connect</h3>
            <ul className="space-y-3 text-sm text-foreground/70">
              <li><Link href="/contact" className="hover:text-brand-primary transition-colors">Book a Session</Link></li>
              <li><a href="mailto:hello@mindmagnificence.com" className="hover:text-brand-primary transition-colors">hello@mindmagnificence.com</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-brand-primary/10 text-center md:text-left text-sm text-foreground/60 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} Mind Magnificence Mental Health. All rights reserved.</p>
          <p className="max-w-xl text-xs font-medium">
            <span className="font-bold text-red-800/70">Disclaimer:</span> This is not a crisis service. If you are experiencing a medical or mental health emergency, please call 911 or go to your nearest emergency room. You can also call or text 988 for the Suicide & Crisis Lifeline.
          </p>
        </div>
      </div>
    </footer>
  );
}
