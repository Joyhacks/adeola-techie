import { AccordionBlockData } from "../types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface AccordionBlockProps {
  data: AccordionBlockData;
  isEditing?: boolean;
}

export const AccordionBlock = ({ data }: AccordionBlockProps) => {
  const { items } = data;

  if (!items || items.length === 0) {
    return <p className="text-muted-foreground text-sm">No accordion items yet.</p>;
  }

  return (
    <Accordion type="single" collapsible className="w-full">
      {items.map((item, index) => (
        <AccordionItem key={index} value={`item-${index}`}>
          <AccordionTrigger className="text-left">
            {item.title || `Item ${index + 1}`}
          </AccordionTrigger>
          <AccordionContent>
            <p className="text-muted-foreground">{item.content || "No content"}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};
