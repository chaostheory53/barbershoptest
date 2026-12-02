import type { ComponentProps } from "react";
import BarbershopItem from "./barbershop-item";

interface BarbershopSectionProps {
  title: string;
  barbershops: ComponentProps<typeof BarbershopItem>["barbershop"][];
}

export default function BarbershopSection({ title, barbershops }: BarbershopSectionProps) {
  return (
    <section className="mt-6">
      <h2 className="mb-3 px-5 text-sm font-bold text-muted-foreground uppercase">{title}</h2>
      {/* Only this row scrolls sideways; the page itself must not. The scrollbar is
          hidden because touch users swipe and the cut-off card already hints "more". */}
      <div className="flex gap-4 overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {barbershops.map((barbershop) => (
          <BarbershopItem key={barbershop.id} barbershop={barbershop} />
        ))}
      </div>
    </section>
  );
}

// Same box sizes as the real section, so nothing jumps when the data arrives.
export function BarbershopSectionSkeleton() {
  return (
    <section className="mt-6">
      <div className="mx-5 mb-3 h-4 w-24 rounded-sm bg-muted" />
      <div className="flex gap-4 overflow-hidden px-5">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-[279px] w-[167px] shrink-0 animate-pulse rounded-2xl bg-card" />
        ))}
      </div>
    </section>
  );
}
