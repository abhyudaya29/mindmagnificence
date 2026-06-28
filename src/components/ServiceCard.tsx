"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Leaf } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  slug: string;
  delay?: number;
}

export function ServiceCard({ title, description, slug, delay = 0 }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
    >
      <Link href={`/services/${slug}`} className="block h-full group">
        <div className="h-full rounded-2xl bg-white border border-brand-primary/10 p-8 transition-all duration-300 hover:shadow-xl hover:shadow-brand-primary/5 hover:-translate-y-1">
          <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary transition-colors group-hover:bg-brand-primary group-hover:text-white">
            <Leaf className="h-6 w-6" />
          </div>
          <h3 className="mb-3 font-serif text-2xl font-semibold text-foreground group-hover:text-brand-primary transition-colors">{title}</h3>
          <p className="text-foreground/70 mb-6">{description}</p>
          <div className="flex items-center text-sm font-medium text-brand-primary mt-auto">
            Learn more
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
