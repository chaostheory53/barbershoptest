import { prisma } from "@/app/_lib/prisma";
import { notFound } from "next/navigation";


const BarbershopDetailsPage = async ({ params }: PageProps<"/barbershops/[id]">) => {
  const { id } = await params;   // unwrap the Promise first
  const barbershop = await prisma.barbershop.findUnique({
    where: { id },
  });
    if (!barbershop) {
        notFound();
    }
    return ( <h1>{barbershop.name}</h1>
    )
}

export default BarbershopDetailsPage;