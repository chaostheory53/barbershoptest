"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { ChevronLeftIcon, MapPinIcon, MenuIcon, StarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
// `import type` is erased at compile time, so no Prisma code ends up in the browser bundle.
// Prisma 7 puts model types in the generated folder; `@prisma/client` doesn't export them.
import type { Barbershop } from "@/app/generated/prisma/browser";

interface BarbershopInfoProps {
  barbershop: Barbershop;
}

const BarbershopInfo = ({ barbershop }: BarbershopInfoProps) => {
  const router = useRouter();

  return (
    <div>
      <div className="relative h-[250px] w-full">
        {/* z-10: the buttons must sit on top of the image.
            dark:bg-background: the outline variant is 30% transparent in dark mode, which looks muddy over a photo. */}
        <Button
          variant="outline"
          size="icon"
          className="absolute top-4 left-4 z-10 size-10 dark:bg-background"
          aria-label="Voltar"
          onClick={() => router.back()}
        >
          <ChevronLeftIcon />
        </Button>
        {/* Visual only for now, same as the header menu */}
        <Button
          variant="outline"
          size="icon"
          className="absolute top-4 right-4 z-10 size-10 dark:bg-background"
          aria-label="Abrir menu"
        >
          <MenuIcon />
        </Button>

        {/* First thing on screen (the LCP image), so load it right away instead of lazily */}
        <Image
          src={barbershop.imageUrl}
          alt={barbershop.name}
          fill
          sizes="100vw"
          loading="eager"
          className="object-cover opacity-75"
        />
      </div>

      <div className="border-b border-solid border-secondary px-5 pt-3 pb-6">
        <h1 className="text-xl font-bold">{barbershop.name}</h1>
        <div className="mt-2 flex items-center gap-1">
          <MapPinIcon className="size-[18px] text-primary" />
          <p className="text-sm">{barbershop.address}</p>
        </div>
        <div className="mt-2 flex items-center gap-1">
          <StarIcon className="size-[18px] text-primary" />
          {/* Hard-coded like the home cards until we have real reviews */}
          <p className="text-sm">5,0 (899 avaliações)</p>
        </div>
      </div>
    </div>
  );
};

export default BarbershopInfo;
