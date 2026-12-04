"use client";

import Link from "next/link";
import { signIn, signOut, useSession } from "next-auth/react";
import { CalendarIcon, HomeIcon, LogInIcon, LogOutIcon, UserIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { SheetHeader, SheetTitle } from "@/components/ui/sheet";

// Client Component: useSession() reads the session from AuthProvider, and the buttons need onClick.
// Rendered inside <SheetContent> so the menu's content is the only client part of the header.
const SideMenu = () => {
  const { data } = useSession();

  return (
    <>
      <SheetHeader className="border-b border-solid border-secondary p-5 text-left">
        <SheetTitle className="text-lg font-semibold">Menu</SheetTitle>
      </SheetHeader>

      {data?.user ? (
        <div className="flex items-center justify-between px-5 py-6">
          <div className="flex items-center gap-3">
            <Avatar size="lg">
              {/* undefined, not "": an empty src makes some browsers request the current page as an image */}
              <AvatarImage src={data.user.image ?? undefined} alt={data.user.name ?? ""} />
              <AvatarFallback>{data.user.name?.[0]}</AvatarFallback>
            </Avatar>
            <h2 className="font-bold">{data.user.name}</h2>
          </div>

          <Button
            variant="secondary"
            size="icon"
            className="size-10"
            aria-label="Sair"
            onClick={() => signOut()}
          >
            <LogOutIcon />
          </Button>
        </div>
      ) : (
        <div className="flex flex-col gap-3 px-5 py-6">
          <div className="flex items-center gap-2">
            <UserIcon className="size-8" />
            <h2 className="font-bold">Olá, faça seu login!</h2>
          </div>

          {/* Sends the user to Google; NextAuth handles the callback and creates the DB session */}
          <Button
            variant="secondary"
            className="h-10 w-full justify-start gap-2 px-4"
            onClick={() => signIn("google")}
          >
            <LogInIcon className="size-[18px]" />
            Fazer Login
          </Button>
        </div>
      )}

      <div className="flex flex-col gap-3 px-5">
        {/* Base UI has no `asChild`: `render` swaps the <button> for a <Link> but keeps the Button styles.
            nativeButton={false} tells Base UI the element isn't a real <button>, so it adds the right a11y attributes. */}
        <Button
          variant="outline"
          className="h-10 justify-start gap-2 px-4"
          nativeButton={false}
          render={<Link href="/" />}
        >
          <HomeIcon className="size-[18px]" />
          Início
        </Button>

        {/* Only logged-in users have bookings. Hiding the link is UX, not security: /bookings must check the session itself. */}
        {data?.user && (
          <Button
            variant="outline"
            className="h-10 justify-start gap-2 px-4"
            nativeButton={false}
            render={<Link href="/bookings" />}
          >
            <CalendarIcon className="size-[18px]" />
            Agendamentos
          </Button>
        )}
      </div>
    </>
  );
};

export default SideMenu;
