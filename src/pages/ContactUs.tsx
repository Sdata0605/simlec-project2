import { useState, useMemo } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BottomNav } from "@/components/mobile/BottomNav";
import { SEOHead } from "@/components/SEO/SEOHead";
import { Button } from "@/components/ui/button";
import { generateBreadcrumbSchema } from "@/lib/seo/structuredData";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Mail, Phone, MapPin, Clock, Send,
  MessageSquare, HelpCircle, FileText, Shield,
  BookOpen, Facebook, Twitter, Instagram, Linkedin, Youtube
} from "lucide-react";
import { toast } from "sonner";
import { InfoHero } from "@/components/redesign/info/InfoHero";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    toast.success("Thanks, your message is on its way. We'll reply by email.");
    setFormData({ name: "", email: "", subject: "", message: "" });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <>
      <SEOHead
        title="Contact Us"
        description="Contact Lumora for help, questions about courses, or feedback."
        keywords="contact, support, Lumora, help, customer service"
        canonicalUrl="https://lumora.example/contact"
        structuredData={{
          "@context": "https://schema.org",
          "@graph": [
            generateBreadcrumbSchema([
              { name: "Home", url: "https://lumora.example" },
              { name: "Contact Us", url: "https://lumora.example/contact" },
            ]),
            {
              "@type": "ContactPoint",
              "contactType": "Customer Service",
              "email": "contact@lumora.example",
              "availableLanguage": ["English", "Hindi", "Kannada"],
              "areaServed": "IN"
            }
          ]
        }}
      />
      <div className="min-h-screen bg-background text-foreground flex flex-col pb-20 md:pb-0">
        <Header />

        <InfoHero
          eyebrow="Contact"
          title="We'd love to hear from you"
          subtitle="Questions, feedback or something not working? Send us a message and we'll reply by email."
        />

        <main className="flex-1">
          <div className="container mx-auto max-w-6xl px-4 md:px-6 py-10 md:py-14">
            <div className="grid gap-5 md:gap-8 lg:grid-cols-[1.4fr_1fr]">
              {/* Contact Form */}
              <Card className="rounded-2xl border border-border bg-card shadow-soft">
                <CardHeader className="p-5 md:p-6 pb-0 md:pb-0">
                  <CardTitle className="text-xl md:text-2xl font-semibold text-foreground">Send a message</CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">
                    Fill in the form and we'll get back to you as soon as we can.
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-5 md:p-6">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Your name</Label>
                        <Input
                          id="name"
                          name="name"
                          className="rounded-xl bg-background"
                          placeholder="Full name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          className="rounded-xl bg-background"
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Input
                        id="subject"
                        name="subject"
                        className="rounded-xl bg-background"
                        placeholder="What is this about?"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        name="message"
                        className="rounded-xl bg-background"
                        placeholder="Tell us a little more…"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full rounded-full" disabled={isSubmitting}>
                      {isSubmitting ? (
                        "Sending…"
                      ) : (
                        <>
                          Send message
                          <Send className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Side column */}
              <div className="space-y-5">
                <div className="rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6 flex items-start gap-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-foreground">Email us</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mt-1">Prefer email? Write to us directly.</p>
                    <a
                      href="mailto:contact@lumora.example"
                      className="text-primary font-medium hover:underline break-all mt-2 inline-block"
                    >
                      contact@lumora.example
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-muted/50 p-5 md:p-6">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center">
                      <BookOpen className="h-5 w-5" />
                    </div>
                    <span className="text-lg font-semibold text-foreground">Lumora</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                    Learning that explains, practises and keeps up with you.
                  </p>
                </div>

                {/* Quick Links */}
                <div className="rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
                  <h3 className="text-base font-semibold text-foreground mb-3">Helpful links</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href="/support"
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                    >
                      <HelpCircle className="w-4 h-4" />
                      Help centre
                    </a>
                    <a
                      href="/support"
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      FAQs
                    </a>
                    <a
                      href="/terms"
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                    >
                      <FileText className="w-4 h-4" />
                      Terms & conditions
                    </a>
                    <a
                      href="/privacy"
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                    >
                      <Shield className="w-4 h-4" />
                      Privacy policy
                    </a>
                  </div>
                </div>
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

export default ContactUs;
