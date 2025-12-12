import { RockCard } from "@/components/RockCard";

export default function Page() {
  return (
   <div className="flex min-h-screen flex-col items-center justify-center gap-10 bg-zinc-100">
     <h1 className="text-4xl font-bold text-zinc-900">
  Hello Tailwind!!🔥
</h1>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        <RockCard
          title="Rock Card 🤘"
          description="Cardをコンポーネント化すると一気に実務感出る。"
          href="/about"
        />

        <RockCard
          title="Design 🎨"
          description="Tailwindで余白と文字をコントロール。"
        />

        <RockCard
          title="Next.js ⚡️"
          description="ページ構成とルーティングがシンプル。"
        />
      </div>
    </div>
  );
}