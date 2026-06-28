import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About the Psychologist",
  description: "Meet the founder of Mind Magnificence. We provide compassionate, evidence-based therapy and counseling.",
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Jane Doe, Psy.D.",
            "jobTitle": "Licensed Clinical Psychologist",
            "worksFor": {
              "@type": "MedicalBusiness",
              "name": "Mind Magnificence Mental Health"
            }
          })
        }}
      />
      <div className="container mx-auto px-4 py-24 max-w-5xl">
        <h1 className="mb-12 font-serif text-4xl sm:text-5xl font-semibold text-brand-primary text-center">
          About the Psychologist
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div className="bg-brand-primary/10 rounded-3xl aspect-[4/5] relative w-full overflow-hidden shadow-xl shadow-brand-primary/10">
            <Image 
              src="/avatar.jpg"
              alt="Abhyudaya Dubey"
              fill
              className="object-cover"
            />
          </div>
          
          <div className="space-y-6 text-foreground/80 leading-relaxed text-lg">
            <h2 className="font-serif text-3xl text-brand-primary font-semibold mb-4">Abhyudaya Dubey, Psy.D.</h2>
            <p>
              Hi, I'm Dr. Abhyudaya Dubey. I founded Mind Magnificence with a simple belief: everyone has the capacity to heal, grow, and live a fulfilling life. 
            </p>
            <p>
              With over 10 years of experience in clinical psychology, I specialize in treating anxiety, depression, and relationship challenges. My approach is warm, non-judgmental, and deeply collaborative. We will work together to uncover the root causes of your distress and develop practical tools for lasting change.
            </p>
            <div className="bg-brand-primary/5 p-6 rounded-2xl mt-8">
              <h3 className="font-serif text-xl font-semibold text-brand-primary mb-4">Credentials & Training</h3>
              <ul className="space-y-2 text-base">
                <li><strong>License:</strong> Licensed Clinical Psychologist (PSY12345)</li>
                <li><strong>Education:</strong> Psy.D. in Clinical Psychology, XYZ University</li>
                <li><strong>Specialized Training:</strong> Cognitive Behavioral Therapy (CBT), Acceptance and Commitment Therapy (ACT), Gottman Method Couples Therapy (Level 2)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
