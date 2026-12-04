import Image from "next/image";
import Link from "next/link";
import { MenuIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import SideMenu from "./side-menu";

export default function Header() {
  return (
    <header>
      {/* Top corners sit against the screen edge, so only the bottom is rounded */}
      <Card className="rounded-t-none rounded-b-md py-0 outline-0">
        <CardContent className="flex items-center justify-between p-5">
          <Link href="/">
            {/* Intrinsic size keeps the aspect ratio; CSS sets the display size */}
            <Image
              loading="eager"
              src="/logo.png"
              alt="FSW Barber"
              width={260}
              height={45}
              className="h-auto w-[120px]"
            />
          </Link>
          <Sheet>
            {/* render: the trigger *is* our Button (no nested <button> inside <button>).
                aria-label gives the icon-only button a name for screen readers. */}
            <SheetTrigger
              render={<Button variant="outline" size="icon" className="size-10 rounded-sm" />}
              aria-label="Abrir menu"
            >
              <MenuIcon />
            </SheetTrigger>
            {/* gap-0 p-0: SideMenu's sections carry their own spacing, like the reference */}
            <SheetContent className="gap-0 p-0">
              <SideMenu />
            </SheetContent>
          </Sheet>
        </CardContent>
      </Card>
    </header>
  );
}
