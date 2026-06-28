import { Metadata } from "next";
import { ServiceCard } from "@/components/ServiceCard";

export const metadata: Metadata = {
  title: "Therapy Services",
  description: "Explore our therapy services including individual therapy, couples counseling, anxiety treatment, and depression support.",
};

export default function ServicesPage() {
  return (
    <div className="container mx-auto px-4 py-24">
      <div className="text-center mb-16 max-w-2xl mx-auto">
        <h1 className="mb-6 font-serif text-4xl sm:text-5xl font-semibold text-brand-primary">
          Our Services
        </h1>
        <p className="text-foreground/80 text-lg">
          We offer specialized, evidence-based therapy tailored to your unique needs. Whether you are navigating a difficult life transition, struggling with anxiety, or wanting to improve your relationship, we are here to support you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <ServiceCard 
          title="Individual Therapy" 
          description="One-on-one sessions focused on your personal growth, healing, and overcoming obstacles. We'll explore your thoughts, feelings, and behaviors to help you build a more fulfilling life." 
          slug="individual-therapy"
          delay={0.1}
        />
        <ServiceCard 
          title="Couples Counseling" 
          description="Strengthen your relationship, improve communication, and rebuild trust together. We use evidence-based approaches to help couples navigate conflict and deepen their connection." 
          slug="couples-counseling"
          delay={0.2}
        />
        <ServiceCard 
          title="Anxiety & Stress Management" 
          description="Learn practical coping strategies and evidence-based techniques to manage overwhelming anxiety and stress. Regain a sense of calm and control in your daily life." 
          slug="anxiety-stress"
          delay={0.3}
        />
        <ServiceCard 
          title="Depression Support" 
          description="Find hope and build resilience in a compassionate, non-judgmental environment. Together, we will work to alleviate symptoms of depression and rediscover joy." 
          slug="depression-support"
          delay={0.4}
        />
      </div>
    </div>
  );
}
