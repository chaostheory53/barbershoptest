"use client";

import Image from "next/image";
import { StarIcon } from "lucide-react";
import type { Barbershop } from "@/app/generated/prisma/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useRouter } from "next/navigation";

interface BarbershopItemProps {
  // Pick = only the fields the card renders, so callers can `select` just these.
  barbershop: Pick<Barbershop, "id" | "name" | "address" | "imageUrl">;
}

export default function BarbershopItem({ barbershop }: BarbershopItemProps) {
  const router = useRouter();
  const handleBookingClick  = () => {
  router.push(`/barbershops/${barbershop.id}`);
  }
  return (
    // Fixed width: inside a horizontal scroll row, cards must not shrink to fit the screen.
    <Card className="w-[167px] shrink-0 rounded-2xl py-0">
      <CardContent className="p-1">
        {/* `fill` needs a positioned parent with a size; `sizes` tells the browser
            which srcset entry to download (167px wide, not the full viewport). */}
        <div className="relative h-[159px] w-full">
          <Image
            src={barbershop.imageUrl}
            alt={barbershop.name}
            fill
            sizes="167px"
            className="rounded-2xl object-cover"
          />
          {/* Slow fade on hover: transition only opacity, over 500ms, easing out.
              Tailwind v4's hover: only applies on devices that can hover, so touch screens never get stuck faded. */}
          <Badge
            variant="secondary"
            className="absolute top-2 left-2 gap-1 font-semibold opacity-90 transition-opacity duration-500 ease-out hover:opacity-50"
          >
            <StarIcon className="fill-primary text-primary" />
            5,0
          </Badge>
        </div>

        <div className="px-2 pb-3">
          <h3 className="mt-2 truncate font-bold">{barbershop.name}</h3>
          <p className="truncate text-sm text-muted-foreground">{barbershop.address}</p>
          <Button variant="secondary" className="mt-3 h-10 w-full" onClick={handleBookingClick}>
            Reservar
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
