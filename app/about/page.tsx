import { RockCard } from "@/components/RockCard";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-100">
      <RockCard
        title="About 🤘"
        description="Homeと同じCardコンポーネントを使っている。UI設計が統一されている状態。"
        href="/"
      />
    </div>
  );
}