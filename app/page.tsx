import { Suspense } from "react";
import { connection } from "next/server";
import TodayDate from "./_components/today-date";
import Header from "./_components/header";
import Search from "./_components/search";
import BarbershopSection, { BarbershopSectionSkeleton } from "./_components/barbershop-section";
import { prisma } from "./_lib/prisma";
import BookingItem from "./_components/booking-item";

// Only the fields the card renders: smaller query, and no Date/Decimal objects to serialize.
const barbershopFields = { id: true, name: true, address: true, imageUrl: true } as const;

async function Barbershops() {
  // Read at request time, so new barbershops show up without a rebuild.
  await connection();
  // Promise.all runs both queries at once instead of one after the other.
  const [recommended, popular] = await Promise.all([
    prisma.barbershop.findMany({ select: barbershopFields }),
    prisma.barbershop.findMany({ select: barbershopFields, orderBy: { name: "desc" } }),
  ]);

  return (
    <>
      <BarbershopSection title="Recomendados" barbershops={recommended} />
      <BarbershopSection title="Populares" barbershops={popular} />
    </>
  );
}

export default function Home() {
  return (
    <div>
      <Header />
      <div className="px-5 pt-5">
        {/* TodayDate is dynamic (today's date); the rest of the page is a static shell.
           Fallback = one line of text-sm (20px), so the search bar doesn't shift when the date streams in.*/}
        <h1 className="text-xl font-bold">Olá! Vamos agendar um corte hoje?</h1>

        <Suspense fallback={<div className="h-5" />}>
          <TodayDate />
        </Suspense>

        <div className="mt-6">
          <Search />
        </div>
      </div>

      {/* Same title style and spacing as BarbershopSection, so every section lines up */}
      <div className="mt-6 px-5">
        <h2 className="mb-3 text-sm font-bold text-muted-foreground uppercase">Agendamentos</h2>
        <BookingItem />
      </div>

      {/* Outside the px-5 wrapper: the rows scroll edge to edge and carry their own padding. */}
      <Suspense
        fallback={
          <>
            <BarbershopSectionSkeleton />
            <BarbershopSectionSkeleton />
          </>
        }
      >
        <Barbershops />
      </Suspense>
    </div>
  );
}
