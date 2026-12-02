import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const BookingItem = () => {
  return (
    <Card>
      <CardContent className="flex gap-2 justify-between pr-0">
        <div className="flex flex-col gap-2 py-0">
          <Badge className="bg-primary/10 text-primary">Confirmado</Badge>
          <h2 className="font-bold ">Corte de Cabelo</h2>
            <div className="flex" >
                <Avatar className="h-8 w-8">
                    <AvatarImage src="https://utfs.io/f/0ddfbd26-a424-43a0-aaf3-c3f1dc6be6d1-1kgxo7.png" alt="Avatar" />
                    <AvatarFallback>B</AvatarFallback>
                </Avatar>
                <h3 className="text-sm flex items-center pl-2 gap-2">Barbearia Vintage</h3>
            </div>
        </div>

        <div className="flex w-28 shrink-0 flex-col items-center justify-center border-l border-solid border-secondary">
            <p className="text-sm">Novembro</p>
            <p className="text-2xl">15</p>
            <p className="text-sm">09:45</p>
        </div>

      </CardContent>
    </Card>
  );
};

export default BookingItem;