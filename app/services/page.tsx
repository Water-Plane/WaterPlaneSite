'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import LineReveal from '@/components/ui/LineReveal';
import MagneticButton from '@/components/ui/MagneticButton';

const SERVICES = [
  {
    number: '01',
    title: 'Custom Web Applications',
    tagline: 'Scalable software tailored to your business logic.',
    stack: ['SaaS MVPs & Client Portals', 'Custom CRMs & ERP Systems', 'Complex E-commerce Platforms', 'Full-Stack MERN Architecture'],
  },
  {
    number: '02',
    title: 'AI Solutions & Automation',
    tagline: 'Intelligent systems that eliminate manual work.',
    stack: ['Custom Gen AI Chatbots', 'WhatsApp Business Bots', 'Autonomous Meta Ads Agents', 'Python Workflow Automation'],
  },
  {
    number: '03',
    title: 'Internal Tools & Utilities',
    tagline: 'Custom software to supercharge daily operations.',
    stack: ['Inventory & Data Dashboards', 'Desktop Productivity Apps', 'Cross-Platform Utilities', 'Custom Client Portals'],
  },
  {
    number: '04',
    title: 'API & Integrations',
    tagline: 'Connecting your digital ecosystem seamlessly.',
    stack: ['Custom API Development', 'Payment Gateways (Stripe/Razorpay)', 'Headless CMS Integration', 'Secure Data Pipelines'],
  },
  {
    number: '05',
    title: 'Tech Consulting & Audits',
    tagline: 'Blueprinting your technical roadmap before you build.',
    stack: ['System Architecture Design', 'Codebase & Speed Audits', 'Security Vulnerability Checks', 'Infrastructure Scaling'],
  },
];

function ServiceSection({ service, index }: { service: typeof SERVICES[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className="border-b"
      style={{ borderColor: 'rgba(240,237,230,0.1)', minHeight: '60vh' }}
    >
      <div className={`px-8 py-20 flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 md:gap-20 items-start`}>
        {/* Number */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="flex-shrink-0 font-heading text-[#f0ede6]/10"
          style={{ fontSize: 'clamp(4rem, 8vw, 10rem)', lineHeight: 1, fontWeight: 700 }}
        >
          {service.number}
        </motion.div>

        {/* Content */}
        <div className="flex-1">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading text-[#f0ede6] mb-4"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 3.5rem)', lineHeight: 1.1 }}
          >
            {service.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-[#f0ede6]/60 mb-10 text-base leading-relaxed"
          >
            {service.tagline}
          </motion.p>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="space-y-3 mb-10"
          >
            {service.stack.map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-[#f0ede6]/60 text-sm">
                <span className="w-1 h-1 rounded-full bg-[#f0ede6]/40 flex-shrink-0" />
                {item}
              </li>
            ))}
          </motion.ul>

          <MagneticButton>
            <a
              href="https://cal.com/waterplane"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="BOOK"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#f0ede6] border-b border-[#f0ede6]/40 pb-1 hover:border-[#f0ede6] transition-colors"
            >
              Learn More →
            </a>
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#080808', color: '#f0ede6' }}>

      {/* Hero */}
      <section className="py-40 px-8 border-b" ref={heroRef} style={{ borderColor: 'rgba(240,237,230,0.1)' }}>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={heroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-heading leading-[0.9] tracking-[-0.02em] mb-8"
          style={{ fontSize: 'clamp(3.5rem, 8vw, 10rem)' }}
        >
          ENGINEERED /<br />SOLUTIONS.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={heroInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="text-[#f0ede6]/60 text-base max-w-md leading-relaxed"
        >
          Scalable infrastructure for the new internet.
        </motion.p>
        <div className="mt-12 text-[#f0ede6]/20">
          <LineReveal delay={0.6} />
        </div>
      </section>

      {/* Services */}
      {SERVICES.map((s, i) => (
        <ServiceSection key={s.number} service={s} index={i} />
      ))}
    </div>
  );
}
