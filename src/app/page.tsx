import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/ServiceCard";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Psychologist",
            "name": "Mind Magnificence Mental Health",
            "url": "https://mindmagnificence.com",
            "description": "Grow through what you go through. Compassionate, evidence-based therapy and counseling.",
          })
        }}
      />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-black py-24 sm:py-32 flex flex-col items-center text-center rounded-3xl mx-2 mt-2 sm:mx-4 sm:mt-4 shadow-xl">
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/hero-background.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10 max-w-3xl">
          <h1 className="mb-6 font-serif text-5xl sm:text-7xl font-semibold tracking-tight text-white drop-shadow-2xl">
            Grow through what you go through.
          </h1>
          <p className="mb-10 text-lg sm:text-xl text-white/90 drop-shadow-md leading-relaxed">
            Welcome to Mind Magnificence. We provide a calm, safe, and confidential space to explore your inner world, overcome challenges, and find your path to healing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="w-full sm:w-auto text-base">Book a Session</Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-base">Meet the Psychologist</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Summary Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="bg-brand-primary/10 rounded-3xl aspect-square relative max-w-md mx-auto w-full overflow-hidden shadow-xl shadow-brand-primary/10">
              <Image 
                src="/avatar.jpg"
                alt="Abhyudaya Dubey"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="mb-6 font-serif text-3xl sm:text-4xl text-brand-primary font-semibold">About the Practice</h2>
              <p className="mb-6 text-foreground/80 text-lg leading-relaxed">
                Therapy is a collaborative process. We specialize in helping individuals and couples navigate anxiety, stress, depression, and life transitions using evidence-based practices tailored to your unique needs.
              </p>
              <div className="space-y-2 text-foreground/70 mb-8">
                <p><strong>Therapist:</strong> Abhyudaya Dubey</p>
                <p><strong>License:</strong> Licensed Clinical Psychologist (PSY12345)</p>
                <p><strong>Specialties:</strong> Anxiety, Depression, Couples Counseling</p>
              </div>
              <Link href="/about">
                <Button variant="outline">Learn more about our approach</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-brand-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="mb-4 font-serif text-3xl sm:text-4xl text-brand-primary font-semibold">Our Services</h2>
            <p className="text-foreground/80 text-lg">
              We offer specialized support for individuals and couples. Each session is a step towards understanding and growth.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard 
              title="Individual Therapy" 
              description="One-on-one sessions focused on your personal growth, healing, and overcoming obstacles." 
              slug="individual-therapy"
              delay={0.1}
            />
            <ServiceCard 
              title="Couples Counseling" 
              description="Strengthen your relationship, improve communication, and rebuild trust together." 
              slug="couples-counseling"
              delay={0.2}
            />
            <ServiceCard 
              title="Anxiety & Stress" 
              description="Learn practical coping strategies and evidence-based techniques to manage overwhelming anxiety." 
              slug="anxiety-stress"
              delay={0.3}
            />
            <ServiceCard 
              title="Depression Support" 
              description="Find hope and build resilience in a compassionate, non-judgmental environment." 
              slug="depression-support"
              delay={0.4}
            />
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 bg-white text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="mb-16 font-serif text-3xl sm:text-4xl text-brand-primary font-semibold">Our Philosophy</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h3 className="mb-4 font-serif text-2xl font-medium">Evidence-Based</h3>
              <p className="text-foreground/70">We utilize proven therapeutic modalities like CBT and ACT to ensure our interventions are effective and grounded in science.</p>
            </div>
            <div>
              <h3 className="mb-4 font-serif text-2xl font-medium">Compassionate</h3>
              <p className="text-foreground/70">Your story matters. We listen with deep empathy, providing a warm and validating space where you can truly be yourself.</p>
            </div>
            <div>
              <h3 className="mb-4 font-serif text-2xl font-medium">Confidential</h3>
              <p className="text-foreground/70">Your privacy is our utmost priority. We maintain strict ethical and legal standards to protect your personal information.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-brand-primary text-white text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="mb-6 font-serif text-4xl sm:text-5xl font-semibold">Ready to begin?</h2>
          <p className="mb-10 text-white/90 text-xl">
            Take the first step towards feeling better. Schedule a free 15-minute consultation to see if we're a good fit.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-white text-brand-primary hover:bg-white/90 text-lg h-14 px-8">
              Book Your Free Consultation
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}
