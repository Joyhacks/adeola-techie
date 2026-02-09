import { ContactFormBlockData } from "../types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface ContactFormBlockProps {
  data: ContactFormBlockData;
  isEditing?: boolean;
}

export const ContactFormBlock = ({ data, isEditing }: ContactFormBlockProps) => {
  const { title, description, fields = ['name', 'email', 'message'], submitText = 'Send Message' } = data;

  return (
    <div className="w-full max-w-lg mx-auto space-y-6">
      {title && <h3 className="text-2xl font-bold text-center">{title}</h3>}
      {description && <p className="text-muted-foreground text-center">{description}</p>}
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (!isEditing) {
            // In production this would submit
          }
        }}
      >
        {fields.includes('name') && (
          <div className="space-y-2">
            <Label>Name</Label>
            <Input placeholder="Your name" disabled={isEditing} />
          </div>
        )}
        {fields.includes('email') && (
          <div className="space-y-2">
            <Label>Email</Label>
            <Input type="email" placeholder="your@email.com" disabled={isEditing} />
          </div>
        )}
        {fields.includes('phone') && (
          <div className="space-y-2">
            <Label>Phone</Label>
            <Input type="tel" placeholder="+1 (555) 000-0000" disabled={isEditing} />
          </div>
        )}
        {fields.includes('subject') && (
          <div className="space-y-2">
            <Label>Subject</Label>
            <Input placeholder="Subject" disabled={isEditing} />
          </div>
        )}
        {fields.includes('message') && (
          <div className="space-y-2">
            <Label>Message</Label>
            <Textarea placeholder="Your message..." rows={4} disabled={isEditing} />
          </div>
        )}
        <Button type="submit" className="w-full" disabled={isEditing}>
          {submitText}
        </Button>
      </form>
    </div>
  );
};
