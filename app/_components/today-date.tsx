import { connection } from "next/server";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { tz } from "@date-fns/tz";

export default async function TodayDate() {
  // Render per request: otherwise cacheComponents would freeze the build-time date
  await connection();

  // Format in São Paulo time: the server clock is UTC, which is already
  // "tomorrow" from 21:00 in Brazil
  const today = format(new Date(), "EEEE, dd 'de' MMMM", {
    locale: ptBR,
    in: tz("America/Sao_Paulo"),
  });

  return (
    <p className=" text-sm first-letter:uppercase">{today}</p>
  );
}
