import { TestimonialBlockData } from "../types";
import { Quote } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface TestimonialBlockProps {
  data: TestimonialBlockData;
  isEditing?: boolean;
}

export const TestimonialBlock = ({ data, isEditing }: TestimonialBlockProps) => {
  const { quote, author, role, avatar } = data;

  return (
    <div className="flex flex-col items-center text-center p-8 bg-card border border-border rounded-lg w-full">
      <Quote className="w-8 h-8 text-primary mb-4" />
      <p className="text-lg italic mb-6 max-w-2xl">
        "{quote || (isEditing ? "Add your testimonial quote here..." : "")}"
      </p>
      <div className="flex items-center gap-3">
        <Avatar>
          <AvatarImage src={avatar} />
          <AvatarFallback>{author?.[0] || 'U'}</AvatarFallback>
        </Avatar>
        <div className="text-left">
          <p className="font-semibold">{author || (isEditing ? "Author Name" : "")}</p>
          {(role || isEditing) && (
            <p className="text-sm text-muted-foreground">{role || "Role/Company"}</p>
          )}
        </div>
      </div>
    </div>
  );
};
