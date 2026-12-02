import { SearchIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Visual only for now: no state or handlers, so it stays a Server Component
export default function Search() {
  return (
    <div className="flex items-center gap-2">
      <Input
        placeholder="Busque por uma barbearia..."
        // dark:bg-background must also carry `dark:` to beat the input's own dark:bg-input/30.
        // Focus: solid border + blurred glow (a ring has no blur, so box-shadow instead).
        className="text-sm h-11 flex-1 rounded-md px-3 dark:bg-background
          focus-visible:border-foreground focus-visible:ring-0
          focus-visible:shadow-[0_0_8px_var(--foreground)] focus-visible:shadow-foreground/40"
      />
      <Button className="h-11 shrink-0 rounded-md px-4" aria-label="Buscar">
        <SearchIcon className="size-5" />
      </Button>
    </div>
  );
}
