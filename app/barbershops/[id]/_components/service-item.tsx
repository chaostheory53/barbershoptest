import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Service } from "@/app/generated/prisma/browser";

// Created once per module instead of on every render. pt-BR + BRL gives "R$ 60,00".
const priceFormatter = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

interface ServiceItemProps {
  service: Service;
}

// Server Component: it only displays data, so it can receive the Decimal price directly.
// When "Reservar" gets real behavior, only that button becomes a Client Component.
const ServiceItem = ({ service }: ServiceItemProps) => {
  return (
    <Card size="sm">
      <CardContent className="flex items-center gap-4">
        {/* shrink-0: a long description must not squeeze the image */}
        <div className="relative size-[110px] shrink-0">
          <Image
            src={service.imageUrl}
            alt={service.name}
            fill
            sizes="110px"
            className="rounded-lg object-cover"
          />
        </div>

        {/* min-w-0: lets this flex child shrink below its content width, so text wraps instead of overflowing */}
        <div className="flex min-w-0 flex-1 flex-col">
          <h2 className="font-bold">{service.name}</h2>
          <p className="text-sm text-muted-foreground">{service.description}</p>

          <div className="mt-3 flex items-center justify-between">
            {/* Decimal → number is safe for prices like 60.00; formatting happens on the server */}
            <p className="text-sm font-bold text-primary">
              {priceFormatter.format(Number(service.price))}
            </p>
            {/* Visual only for now, booking comes next */}
            <Button variant="secondary" className="h-10">
              Reservar
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ServiceItem;
