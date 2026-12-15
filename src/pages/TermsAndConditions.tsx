import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SEOHead } from "@/components/SEO/SEOHead";
import { BottomNav } from "@/components/mobile/BottomNav";
import { ScrollArea } from "@/components/ui/scroll-area";
import { InfoHero } from "@/components/redesign/info/InfoHero";
import { FileText, Scale, Users, CreditCard, Shield, BookOpen, AlertTriangle, XCircle, Gavel, Mail } from "lucide-react";

const TermsAndConditions = () => {
  const sections = [
    { id: "acceptance", title: "1. Acceptance of Terms", icon: FileText },
    { id: "accounts", title: "2. User Accounts & Registration", icon: Users },
    { id: "course-access", title: "3. Course Access & Usage", icon: BookOpen },
    { id: "payment", title: "4. Payment Terms", icon: CreditCard },
    { id: "intellectual-property", title: "5. Intellectual Property", icon: Shield },
    { id: "user-conduct", title: "6. User Conduct", icon: Scale },
    { id: "privacy", title: "7. Privacy", icon: Shield },
    { id: "disclaimers", title: "8. Disclaimers & Limitations", icon: AlertTriangle },
    { id: "termination", title: "9. Termination", icon: XCircle },
    { id: "governing-law", title: "10. Governing Law", icon: Gavel },
    { id: "contact", title: "11. Contact Information", icon: Mail },
  ];

  return (
    <>
      <SEOHead
        title="Terms & Conditions"
        description="Terms and conditions for using Lumora."
        keywords="terms, conditions, legal, Lumora"
        canonicalUrl="https://lumora.example/terms"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://lumora.example" },
            { "@type": "ListItem", "position": 2, "name": "Terms & Conditions", "item": "https://lumora.example/terms" }
          ]
        }}
      />
      <div className="min-h-screen bg-background text-foreground flex flex-col pb-20 md:pb-0">
        <Header />

        <InfoHero
          align="left"
          eyebrow="Legal"
          title="Terms & Conditions"
          subtitle="Please read these terms before using Lumora."
        >
          <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
            Last updated: February 6, 2025
          </span>
        </InfoHero>

        <main className="flex-1">
          <div className="container mx-auto max-w-6xl px-4 md:px-6 py-10 md:py-14">
            <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
              {/* Table of Contents */}
              <div className="rounded-2xl border border-border bg-card shadow-soft p-5 lg:sticky lg:top-24 self-start">
                <h2 className="text-base font-semibold text-foreground mb-3">Contents</h2>
                <nav className="grid gap-1 md:grid-cols-2 lg:grid-cols-1">
                  {sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="flex items-center gap-2 rounded-xl px-2 py-1.5 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                    >
                      <section.icon className="h-4 w-4 text-accent" />
                      {section.title}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Terms Content */}
              <div className="max-w-3xl space-y-8">
                <p className="text-base leading-relaxed text-muted-foreground">
                  Welcome to Lumora. These Terms and Conditions ("Terms") govern your use of the Lumora
                  platform, website, mobile applications, and services (collectively, the "Services") provided by
                  <strong> Lumora</strong> ("Company", "we", "us", or "our").
                </p>

                <section id="acceptance" className="scroll-mt-24 rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground flex items-center gap-3 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <FileText className="h-5 w-5" />
                    </span>
                    1. Acceptance of Terms
                  </h2>
                  <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                    <p>
                      By accessing or using our Services, you agree to be bound by these Terms. If you do not agree
                      to these Terms, please do not use our Services.
                    </p>
                    <p>
                      We reserve the right to modify these Terms at any time. We will notify you of any changes by
                      posting the new Terms on this page and updating the "Last Updated" date. Your continued use
                      of the Services after any changes constitutes your acceptance of the new Terms.
                    </p>
                  </div>
                </section>

                <section id="accounts" className="scroll-mt-24 rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground flex items-center gap-3 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Users className="h-5 w-5" />
                    </span>
                    2. User Accounts & Registration
                  </h2>
                  <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                    <p>To access certain features of our Services, you must create an account. You agree to:</p>
                    <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                      <li>Provide accurate, current, and complete information during registration</li>
                      <li>Maintain and promptly update your account information</li>
                      <li>Keep your password secure and confidential</li>
                      <li>Notify us immediately of any unauthorized access to your account</li>
                      <li>Be responsible for all activities that occur under your account</li>
                    </ul>
                    <p>
                      You must be at least 13 years old to create an account. If you are under 18, you must have
                      parental or guardian consent to use our Services.
                    </p>
                  </div>
                </section>

                <section id="course-access" className="scroll-mt-24 rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground flex items-center gap-3 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <BookOpen className="h-5 w-5" />
                    </span>
                    3. Course Access & Usage
                  </h2>
                  <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                    <p>When you purchase a course, you receive a limited, non-exclusive, non-transferable license to:</p>
                    <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                      <li>Access and view the course content for personal, non-commercial purposes</li>
                      <li>Use course materials for your own learning and education</li>
                      <li>Access the course for the duration specified at the time of purchase</li>
                    </ul>
                    <p>You may not:</p>
                    <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                      <li>Share your account credentials with others</li>
                      <li>Copy, reproduce, distribute, or publicly display course content</li>
                      <li>Download course videos unless explicitly permitted</li>
                      <li>Use course content for commercial purposes</li>
                      <li>Attempt to circumvent any access controls or security measures</li>
                    </ul>
                  </div>
                </section>

                <section id="payment" className="scroll-mt-24 rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground flex items-center gap-3 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <CreditCard className="h-5 w-5" />
                    </span>
                    4. Payment Terms
                  </h2>
                  <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                    <p>
                      All prices are displayed in Indian Rupees (INR) unless otherwise specified. Payment must be
                      made at the time of purchase through our approved payment methods.
                    </p>
                    <p>
                      We reserve the right to modify pricing at any time. Existing purchases will not be affected
                      by price changes.
                    </p>
                  </div>
                </section>

                <section id="intellectual-property" className="scroll-mt-24 rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground flex items-center gap-3 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Shield className="h-5 w-5" />
                    </span>
                    5. Intellectual Property
                  </h2>
                  <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                    <p>
                      All content on Lumora, including but not limited to courses, videos, text, graphics,
                      logos, images, audio, and software, is the property of Lumora
                      or its content suppliers and is protected by Indian and international copyright, trademark,
                      and other intellectual property laws.
                    </p>
                    <p>
                      The Lumora name, logo, and all related names, logos, product and service names, designs,
                      and slogans are trademarks of Lumora. You may not use
                      these marks without our prior written permission.
                    </p>
                  </div>
                </section>

                <section id="user-conduct" className="scroll-mt-24 rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground flex items-center gap-3 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Scale className="h-5 w-5" />
                    </span>
                    6. User Conduct
                  </h2>
                  <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                    <p>You agree not to:</p>
                    <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                      <li>Use the Services for any unlawful purpose</li>
                      <li>Harass, abuse, or harm other users</li>
                      <li>Post or transmit harmful, offensive, or inappropriate content</li>
                      <li>Impersonate any person or entity</li>
                      <li>Interfere with or disrupt the Services or servers</li>
                      <li>Attempt to gain unauthorized access to any part of the Services</li>
                      <li>Use automated systems or software to extract data from the Services</li>
                      <li>Engage in academic dishonesty or cheating</li>
                    </ul>
                  </div>
                </section>

                <section id="privacy" className="scroll-mt-24 rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground flex items-center gap-3 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Shield className="h-5 w-5" />
                    </span>
                    7. Privacy
                  </h2>
                  <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                    <p>
                      Your privacy is important to us. Our collection, use, and protection of your personal
                      information is governed by our{" "}
                      <a href="/privacy" className="text-primary underline-offset-4 hover:underline">Privacy Policy</a>,
                      which is incorporated into these Terms by reference.
                    </p>
                    <p>
                      By using our Services, you consent to the collection and use of your information as
                      described in our Privacy Policy.
                    </p>
                  </div>
                </section>

                <section id="disclaimers" className="scroll-mt-24 rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground flex items-center gap-3 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <AlertTriangle className="h-5 w-5" />
                    </span>
                    8. Disclaimers & Limitations
                  </h2>
                  <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                    <p className="text-xs md:text-sm tracking-wide">
                      THE SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND,
                      EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY,
                      FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
                    </p>
                    <p>
                      We do not guarantee that the Services will be uninterrupted, secure, or error-free. We do not
                      guarantee any specific learning outcomes or results from using our courses.
                    </p>
                    <p className="text-xs md:text-sm tracking-wide">
                      TO THE MAXIMUM EXTENT PERMITTED BY LAW, LUMORA SHALL NOT
                      BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING
                      OUT OF OR RELATED TO YOUR USE OF THE SERVICES.
                    </p>
                  </div>
                </section>

                <section id="termination" className="scroll-mt-24 rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground flex items-center gap-3 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <XCircle className="h-5 w-5" />
                    </span>
                    9. Termination
                  </h2>
                  <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                    <p>
                      We may terminate or suspend your account and access to the Services immediately, without
                      prior notice or liability, for any reason, including if you breach these Terms.
                    </p>
                    <p>
                      Upon termination, your right to use the Services will immediately cease. All provisions of
                      these Terms which by their nature should survive termination shall survive, including
                      intellectual property provisions, warranty disclaimers, and limitations of liability.
                    </p>
                  </div>
                </section>

                <section id="governing-law" className="scroll-mt-24 rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground flex items-center gap-3 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Gavel className="h-5 w-5" />
                    </span>
                    10. Governing Law
                  </h2>
                  <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                    <p>
                      These Terms shall be governed by and construed in accordance with the laws of India, without
                      regard to its conflict of law provisions.
                    </p>
                    <p>
                      Any disputes arising out of or relating to these Terms or the Services shall be subject to
                      the exclusive jurisdiction of the competent courts in India.
                    </p>
                  </div>
                </section>

                <section id="contact" className="scroll-mt-24 rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground flex items-center gap-3 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Mail className="h-5 w-5" />
                    </span>
                    11. Contact Information
                  </h2>
                  <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                    <p>
                      If you have any questions about these Terms, please contact us:
                    </p>
                    <div className="rounded-2xl border border-border bg-muted/50 p-5">
                      <p className="font-semibold text-foreground">Lumora</p>
                      <p className="mt-4">
                        <strong className="text-foreground font-semibold">Email:</strong> contact@lumora.example
                      </p>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </main>

        <Footer />
        <BottomNav />
      </div>
    </>
  );
};

export default TermsAndConditions;
