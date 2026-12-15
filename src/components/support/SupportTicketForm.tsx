import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MessageSquarePlus } from "lucide-react";

interface SupportTicketFormProps {
  onSubmit: (category: string, subject: string, message: string) => Promise<void>;
  isLoading: boolean;
}

const TICKET_CATEGORIES = [
  { value: 'technical', label: 'Technical Issue' },
  { value: 'payment', label: 'Payment / Billing' },
  { value: 'account', label: 'Account / Login' },
  { value: 'course_access', label: 'Course Access' },
  { value: 'certificate', label: 'Certificate' },
  { value: 'feature_request', label: 'Feature Request' },
  { value: 'other', label: 'Other' },
];

export const SupportTicketForm = ({ onSubmit, isLoading }: SupportTicketFormProps) => {
  const [category, setCategory] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!category || !subject.trim() || !message.trim()) return;
    await onSubmit(category, subject.trim(), message.trim());
  };

  return (
    <Card className="rounded-2xl border border-border bg-card shadow-soft">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquarePlus className="h-5 w-5 text-primary" />
          Start a conversation
        </CardTitle>
        <CardDescription>
          Can't find the answer? Tell us what's wrong and our assistant will pick it up.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category">Topic *</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger id="category" className="rounded-xl">
                  <SelectValue placeholder="Choose a topic" />
                </SelectTrigger>
                <SelectContent>
                  {TICKET_CATEGORIES.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      {cat.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject">Subject *</Label>
              <Input
                id="subject"
                placeholder="A short summary"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="rounded-xl"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">What happened? *</Label>
            <Textarea
              id="message"
              placeholder="Share the details, the steps you tried and any error you saw…"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              className="rounded-xl"
            />
          </div>
          <Button 
            type="submit" 
            disabled={isLoading || !category || !subject.trim() || !message.trim()}
            className="w-full md:w-auto rounded-full"
          >
            {isLoading ? "Starting…" : "Start chat"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
