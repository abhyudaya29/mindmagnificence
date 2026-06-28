"use client";

import { useEffect, useState } from "react";
import { InlineWidget } from "react-calendly";

export default function ContactPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="container mx-auto px-4 py-24 max-w-5xl">
      <h1 className="mb-6 font-serif text-4xl sm:text-5xl font-semibold text-brand-primary text-center">
        Book a Session
      </h1>
      <p className="text-center text-foreground/80 text-lg mb-12 max-w-2xl mx-auto">
        Take the first step towards healing. Use the scheduler below to easily book a free consultation or your next appointment at a time that works for you.
      </p>

      <div className="bg-white border border-brand-primary/10 rounded-3xl p-4 sm:p-8 shadow-xl shadow-brand-primary/5 min-h-[700px]">
        {mounted ? (
          <InlineWidget 
            url="https://calendly.com/abhyudayadev29/mindmagnificence"
            styles={{
              height: '700px',
              width: '100%'
            }}
            pageSettings={{
              backgroundColor: 'ffffff',
              hideEventTypeDetails: false,
              hideLandingPageDetails: false,
              primaryColor: '9B8EC4',
              textColor: '4b5563'
            }}
          />
        ) : (
          <div className="flex items-center justify-center h-[700px]">
            <div className="animate-pulse flex flex-col items-center">
              <div className="h-12 w-12 rounded-full border-4 border-brand-primary/30 border-t-brand-primary animate-spin mb-4"></div>
              <p className="text-brand-primary font-medium">Loading scheduler...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
