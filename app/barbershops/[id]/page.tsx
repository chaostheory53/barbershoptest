import { db } from "@/app/_lib/prisma";
import BarbershopInfo from "./_components/barbershop-info";
import ServiceItem from "./_components/service-item";

const BarbershopDetailsPage = async ({ params }: PageProps<"/barbershops/[id]">) => {
  // Next 15+: params is a Promise. `id` is always a string here, since the route
  // can't match /barbershops/[id] without one, so no `if (!id)` check like the course's.
  //TODO redirect to home page if not found.
  const { id } = await params;

  const barbershop = await db.barbershop.findUnique({
    where: { id },
    include: { services: true },
  });

  // An id that doesn't exist in the DB → the 404 page (the course's "TODO: redirect").
  if (!barbershop) {
    //TODO redirect to home page if not found.
    return null;
  }

  // Split services off before passing to the Client Component: price is a Prisma Decimal,
  // which can't be serialized to the browser. TypeScript wouldn't warn (extra fields are allowed).
  const { services, ...barbershopInfo } = barbershop;

  
  return (
    <div>
      <BarbershopInfo barbershop={barbershopInfo} />

      <div className="flex flex-col gap-4 px-5 py-6">
        {services.map((service) => (
          <ServiceItem key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
};

export default BarbershopDetailsPage;
