import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SEOHead } from "@/components/SEO/SEOHead";
import { BottomNav } from "@/components/mobile/BottomNav";
import { InfoHero } from "@/components/redesign/info/InfoHero";
import { Shield, Database, Eye, Share2, Lock, Cookie, Users, Clock, UserCheck, RefreshCw, Mail } from "lucide-react";

const PrivacyPolicy = () => {
  const sections = [
    { id: "information-collect", title: "1. Information We Collect", icon: Database },
    { id: "how-we-use", title: "2. How We Use Your Information", icon: Eye },
    { id: "information-sharing", title: "3. Information Sharing", icon: Share2 },
    { id: "data-security", title: "4. Data Security", icon: Lock },
    { id: "cookies", title: "5. Cookies & Tracking", icon: Cookie },
    { id: "third-party", title: "6. Third-Party Services", icon: Users },
    { id: "children", title: "7. Children's Privacy", icon: UserCheck },
    { id: "data-retention", title: "8. Data Retention", icon: Clock },
    { id: "your-rights", title: "9. Your Rights", icon: Shield },
    { id: "changes", title: "10. Changes to Policy", icon: RefreshCw },
    { id: "contact", title: "11. Contact Information", icon: Mail },
  ];

  return (
    <>
      <SEOHead
        title="Privacy Policy"
        description="Privacy policy for Lumora: what we collect, how we use it and the choices you have."
        keywords="privacy, policy, data protection, Lumora"
        canonicalUrl="https://lumora.example/privacy"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://lumora.example" },
            { "@type": "ListItem", "position": 2, "name": "Privacy Policy", "item": "https://lumora.example/privacy" }
          ]
        }}
      />
      <div className="min-h-screen bg-background text-foreground flex flex-col pb-20 md:pb-0">
        <Header />

        <InfoHero
          align="left"
          eyebrow="Legal"
          title="Privacy Policy"
          subtitle="How Lumora handles your personal information."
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

              {/* Privacy Content */}
              <div className="max-w-3xl space-y-8">
                <p className="text-base leading-relaxed text-muted-foreground">
                  This Privacy Policy describes how <strong className="text-foreground font-semibold">Lumora</strong>
                  ("Company", "we", "us", or "our") collects, uses, and protects
                  your personal information when you use our platform, website, mobile applications, and services
                  (collectively, the "Services").
                </p>
                <p className="text-base leading-relaxed text-muted-foreground">
                  We are committed to protecting your privacy and ensuring compliance with applicable Indian data
                  protection laws and regulations.
                </p>

                <section id="information-collect" className="scroll-mt-24 rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground flex items-center gap-3 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Database className="h-5 w-5" />
                    </span>
                    1. Information We Collect
                  </h2>
                  <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                    <p><strong className="text-foreground font-semibold">Information You Provide:</strong></p>
                    <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                      <li>Account information (name, email address, phone number, password)</li>
                      <li>Profile information (profile picture, educational background)</li>
                      <li>Payment information (processed securely through payment gateways)</li>
                      <li>Communication preferences and support inquiries</li>
                      <li>Course progress, quiz answers, and learning data</li>
                      <li>Forum posts, comments, and other user-generated content</li>
                    </ul>
                    <p><strong className="text-foreground font-semibold">Information Collected Automatically:</strong></p>
                    <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                      <li>Device information (device type, operating system, browser type)</li>
                      <li>Usage data (pages visited, time spent, features used)</li>
                      <li>IP address and approximate location</li>
                      <li>Cookies and similar tracking technologies</li>
                      <li>Log data and error reports</li>
                    </ul>
                  </div>
                </section>

                <section id="how-we-use" className="scroll-mt-24 rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground flex items-center gap-3 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Eye className="h-5 w-5" />
                    </span>
                    2. How We Use Your Information
                  </h2>
                  <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                    <p>We use your information to:</p>
                    <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                      <li>Provide, maintain, and improve our Services</li>
                      <li>Process transactions and send related information</li>
                      <li>Personalize your learning experience</li>
                      <li>Track your course progress and provide recommendations</li>
                      <li>Send notifications, updates, and promotional communications</li>
                      <li>Respond to your inquiries and provide customer support</li>
                      <li>Detect, prevent, and address technical issues and fraud</li>
                      <li>Comply with legal obligations</li>
                      <li>Analyze usage patterns to improve our platform</li>
                    </ul>
                  </div>
                </section>

                <section id="information-sharing" className="scroll-mt-24 rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground flex items-center gap-3 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Share2 className="h-5 w-5" />
                    </span>
                    3. Information Sharing
                  </h2>
                  <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                    <p>We may share your information with:</p>
                    <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                      <li><strong className="text-foreground font-semibold">Service Providers:</strong> Third-party companies that help us operate our Services (payment processors, cloud hosting, analytics)</li>
                      <li><strong className="text-foreground font-semibold">Instructors:</strong> Course instructors may see your progress and engagement data for their courses</li>
                      <li><strong className="text-foreground font-semibold">Legal Requirements:</strong> When required by law, court order, or government request</li>
                      <li><strong className="text-foreground font-semibold">Business Transfers:</strong> In connection with any merger, acquisition, or sale of company assets</li>
                      <li><strong className="text-foreground font-semibold">With Your Consent:</strong> When you give us explicit permission</li>
                    </ul>
                    <p>
                      We do not sell your personal information to third parties for marketing purposes.
                    </p>
                  </div>
                </section>

                <section id="data-security" className="scroll-mt-24 rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground flex items-center gap-3 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Lock className="h-5 w-5" />
                    </span>
                    4. Data Security
                  </h2>
                  <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                    <p>
                      We implement appropriate technical and organizational security measures to protect your
                      personal information, including:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                      <li>Encryption of data in transit and at rest</li>
                      <li>Secure authentication mechanisms</li>
                      <li>Regular security assessments and audits</li>
                      <li>Access controls and employee training</li>
                      <li>Secure data centers and infrastructure</li>
                    </ul>
                    <p>
                      While we strive to protect your information, no method of transmission over the Internet
                      or electronic storage is 100% secure. We cannot guarantee absolute security.
                    </p>
                  </div>
                </section>

                <section id="cookies" className="scroll-mt-24 rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground flex items-center gap-3 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Cookie className="h-5 w-5" />
                    </span>
                    5. Cookies & Tracking
                  </h2>
                  <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                    <p>We use cookies and similar technologies to:</p>
                    <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                      <li>Keep you logged in and remember your preferences</li>
                      <li>Understand how you use our Services</li>
                      <li>Personalize your experience</li>
                      <li>Analyze traffic and improve our platform</li>
                      <li>Deliver relevant advertisements</li>
                    </ul>
                    <p>
                      You can control cookies through your browser settings. However, disabling cookies may
                      affect the functionality of our Services.
                    </p>
                  </div>
                </section>

                <section id="third-party" className="scroll-mt-24 rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground flex items-center gap-3 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Users className="h-5 w-5" />
                    </span>
                    6. Third-Party Services
                  </h2>
                  <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                    <p>
                      Our Services may contain links to third-party websites or integrate with third-party services.
                      We are not responsible for the privacy practices of these third parties. We encourage you to
                      review their privacy policies.
                    </p>
                    <p>Third-party services we use include:</p>
                    <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                      <li>Payment processors (Razorpay, PhonePe)</li>
                      <li>Analytics services (Google Analytics)</li>
                      <li>Cloud infrastructure providers</li>
                      <li>Communication services (email, SMS)</li>
                    </ul>
                  </div>
                </section>

                <section id="children" className="scroll-mt-24 rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground flex items-center gap-3 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <UserCheck className="h-5 w-5" />
                    </span>
                    7. Children's Privacy
                  </h2>
                  <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                    <p>
                      Our Services are intended for users aged 13 and above. Users under 18 must have parental
                      or guardian consent. We do not knowingly collect personal information from children under
                      13 without parental consent.
                    </p>
                    <p>
                      If you believe we have collected information from a child under 13 without proper consent,
                      please contact us immediately, and we will take steps to delete such information.
                    </p>
                  </div>
                </section>

                <section id="data-retention" className="scroll-mt-24 rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground flex items-center gap-3 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Clock className="h-5 w-5" />
                    </span>
                    8. Data Retention
                  </h2>
                  <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                    <p>
                      We retain your personal information for as long as necessary to fulfill the purposes
                      outlined in this Privacy Policy, unless a longer retention period is required or permitted
                      by law.
                    </p>
                    <p>
                      When you delete your account, we will delete or anonymize your personal information within
                      a reasonable timeframe, except where we are required to retain it for legal, regulatory,
                      or legitimate business purposes.
                    </p>
                  </div>
                </section>

                <section id="your-rights" className="scroll-mt-24 rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground flex items-center gap-3 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Shield className="h-5 w-5" />
                    </span>
                    9. Your Rights
                  </h2>
                  <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                    <p>You have the right to:</p>
                    <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                      <li><strong className="text-foreground font-semibold">Access:</strong> Request a copy of your personal information</li>
                      <li><strong className="text-foreground font-semibold">Correction:</strong> Request correction of inaccurate information</li>
                      <li><strong className="text-foreground font-semibold">Deletion:</strong> Request deletion of your personal information</li>
                      <li><strong className="text-foreground font-semibold">Portability:</strong> Request your data in a portable format</li>
                      <li><strong className="text-foreground font-semibold">Opt-out:</strong> Unsubscribe from marketing communications</li>
                      <li><strong className="text-foreground font-semibold">Withdraw Consent:</strong> Where processing is based on consent</li>
                    </ul>
                    <p>
                      To exercise these rights, please contact us using the information provided below. We will
                      respond to your request within a reasonable timeframe.
                    </p>
                  </div>
                </section>

                <section id="changes" className="scroll-mt-24 rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground flex items-center gap-3 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <RefreshCw className="h-5 w-5" />
                    </span>
                    10. Changes to Policy
                  </h2>
                  <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                    <p>
                      We may update this Privacy Policy from time to time. We will notify you of any changes by
                      posting the new Privacy Policy on this page and updating the "Last Updated" date.
                    </p>
                    <p>
                      For significant changes, we may also send you a notification via email or through our
                      platform. Your continued use of our Services after any changes constitutes your acceptance
                      of the new Privacy Policy.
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
                      If you have any questions about this Privacy Policy or our data practices, please contact us:
                    </p>
                    <div className="rounded-2xl border border-border bg-muted/50 p-5">
                      <p className="font-semibold text-foreground">Lumora</p>
                      <p className="mt-4">
                        <strong className="text-foreground font-semibold">Email:</strong> contact@lumora.example
                      </p>
                    </div>
                    <p className="mt-4">
                      For more information about how we handle your data, please also review our{" "}
                      <a href="/terms" className="text-primary underline-offset-4 hover:underline">Terms & Conditions</a>.
                    </p>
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

export default PrivacyPolicy;
