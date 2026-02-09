import { PricingTableBlockData } from "../types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface PricingTableBlockProps {
  data: PricingTableBlockData;
  isEditing?: boolean;
}

export const PricingTableBlock = ({ data }: PricingTableBlockProps) => {
  const { plans } = data;

  if (!plans || plans.length === 0) {
    return <p className="text-muted-foreground text-sm">No pricing plans yet.</p>;
  }

  return (
    <div className={cn("grid gap-6 w-full", {
      "grid-cols-1": plans.length === 1,
      "grid-cols-1 md:grid-cols-2": plans.length === 2,
      "grid-cols-1 md:grid-cols-3": plans.length >= 3,
    })}>
      {plans.map((plan, index) => (
        <Card key={index} className={cn("flex flex-col", plan.highlighted && "border-primary shadow-lg ring-2 ring-primary/20")}>
          <CardHeader>
            <CardTitle className="text-lg">{plan.name || "Plan"}</CardTitle>
            <div className="mt-2">
              <span className="text-3xl font-bold">{plan.price}</span>
              {plan.period && <span className="text-muted-foreground ml-1">/{plan.period}</span>}
            </div>
          </CardHeader>
          <CardContent className="flex-1">
            <ul className="space-y-2">
              {(plan.features || []).map((feature, fi) => (
                <li key={fi} className="flex items-center gap-2 text-sm">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter>
            <Button
              className="w-full"
              variant={plan.highlighted ? "default" : "outline"}
              asChild={!!plan.buttonUrl}
            >
              {plan.buttonUrl ? (
                <a href={plan.buttonUrl}>{plan.buttonText || "Get Started"}</a>
              ) : (
                <span>{plan.buttonText || "Get Started"}</span>
              )}
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
};
