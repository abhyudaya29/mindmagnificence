import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const servicesData = {
  "individual-therapy": {
    title: "Individual Therapy",
    description: "One-on-one sessions focused on your personal growth and healing.",
    content: "Individual therapy is a collaborative process between you and your therapist. Our goal is to provide an open, supportive, and confidential environment for you to address the issues that are concerning you. Whether you're dealing with anxiety, depression, life transitions, or just feeling stuck, we are here to help you navigate these challenges and create a more meaningful life."
  },
  "couples-counseling": {
    title: "Couples Counseling",
    description: "Strengthen your relationship, improve communication, and rebuild trust.",
    content: "Every relationship has its ups and downs. Couples counseling provides a safe space to discuss issues, improve communication, and resolve conflicts. We use evidence-based approaches like the Gottman Method to help partners understand each other better, rebuild intimacy, and foster a stronger, more resilient connection."
  },
  "anxiety-stress": {
    title: "Anxiety & Stress Management",
    description: "Learn practical coping strategies to manage overwhelming anxiety.",
    content: "Anxiety can feel paralyzing, but it is highly treatable. In our sessions, we will explore the root causes of your anxiety and teach you practical, evidence-based tools (like CBT and mindfulness) to manage symptoms. Our goal is to help you regain control, reduce stress, and live a more peaceful life."
  },
  "depression-support": {
    title: "Depression Support",
    description: "Find hope and build resilience in a compassionate environment.",
    content: "Depression can make everything feel heavy and hopeless. You don't have to go through it alone. We provide a warm, non-judgmental space to explore your feelings. Together, we'll work on identifying negative thought patterns, building coping strategies, and taking small, manageable steps toward feeling like yourself again."
  }
};

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData[slug as keyof typeof servicesData];
  if (!service) return {};
  
  return {
    title: service.title,
    description: service.description,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = servicesData[slug as keyof typeof servicesData];
  
  if (!service) {
    notFound();
  }

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": service.title,
    "provider": {
      "@type": "MedicalBusiness",
      "name": "Mind Magnificence Mental Health"
    },
    "description": service.description
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <div className="container mx-auto px-4 py-24 max-w-4xl">
        <Link href="/services" className="text-brand-primary text-sm font-medium hover:underline mb-8 inline-block">
          &larr; Back to all services
        </Link>
        <h1 className="mb-6 font-serif text-4xl sm:text-5xl font-semibold text-brand-primary">
          {service.title}
        </h1>
        <p className="text-xl text-foreground/80 mb-12 font-medium">
          {service.description}
        </p>
        
        <div className="prose prose-lg prose-p:text-foreground/80 prose-p:leading-relaxed max-w-none">
          <p>{service.content}</p>
        </div>

        <div className="mt-16 bg-brand-primary/5 p-8 rounded-3xl text-center">
          <h2 className="font-serif text-2xl font-semibold text-brand-primary mb-4">Ready to start?</h2>
          <p className="text-foreground/80 mb-6">Schedule a free 15-minute consultation to see how {service.title.toLowerCase()} can help you.</p>
          <Link href="/contact">
            <Button size="lg">Book a Consultation</Button>
          </Link>
        </div>
      </div>
    </>
  );
}
