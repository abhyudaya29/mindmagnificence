import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers to common questions about therapy, insurance, and what to expect at Mind Magnificence Mental Health.",
};

const faqs = [
  {
    question: "Is online therapy as effective as in-person?",
    answer: "Yes, research consistently shows that online therapy is just as effective as in-person therapy for many mental health conditions. It offers the same level of care with added convenience and comfort from your own home."
  },
  {
    question: "Do you accept insurance?",
    answer: "We are an out-of-network provider. This means we do not bill insurance directly, but we provide superbills that you can submit to your insurance company for potential reimbursement depending on your out-of-network benefits."
  },
  {
    question: "How do I know if I need therapy?",
    answer: "If you are feeling overwhelmed, struggling to cope with daily life, experiencing persistent sadness or anxiety, or if your relationships are suffering, therapy can be a valuable tool. There is no issue too small to explore in therapy."
  },
  {
    question: "What is your cancellation policy?",
    answer: "We require a 24-hour notice for any cancellations or rescheduled appointments. Appointments cancelled with less than 24 hours notice may be subject to a cancellation fee."
  }
];

export default function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container mx-auto px-4 py-24 max-w-4xl">
        <h1 className="mb-6 font-serif text-4xl sm:text-5xl font-semibold text-brand-primary text-center">
          Frequently Asked Questions
        </h1>
        <p className="text-center text-foreground/80 text-lg mb-16">
          Find answers to common questions about our practice, therapy approach, and logistics.
        </p>

        <div className="space-y-8">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-brand-primary/5 rounded-2xl p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-brand-primary mb-3">
                {faq.question}
              </h2>
              <p className="text-foreground/80 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-foreground/80 mb-6">Still have questions? We're happy to help.</p>
          <Link href="/contact">
            <Button size="lg">Contact Us</Button>
          </Link>
        </div>
      </div>
    </>
  );
}
