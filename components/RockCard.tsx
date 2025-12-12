import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type RockCardProps = {
  title: string;
  description: string;
  href?: string;
};

export function RockCard({ title, description, href }: RockCardProps) {
  return (
   <Card
  className="
    w-[320px]
    bg-white
    text-zinc-900
    shadow-sm
    border
    transition
    hover:-translate-y-1
    hover:shadow-lg
  "
>      <CardContent className="p-6">
        <h2 className="text-xl font-bold text-zinc-900">{title}</h2>
<p className="mt-2 text-zinc-600">{description}</p>

        {href && (
          <div className="mt-4">
            <Link href={href}>
              <Button size="sm">詳細を見る</Button>
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  );
}