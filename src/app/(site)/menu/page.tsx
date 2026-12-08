import type { Metadata } from "next";
import { getPublicMenu } from "@/di/container";
import { MenuView } from "@/presentation/components/menu-view";

export const metadata: Metadata = {
  title: "Menú",
  description: "Desayunos y almuerzos Tex-Mex hechos en casa. Arma tu taco, boxes para compartir, café y bebidas. Home of the breakfast taco.",
};

export default async function MenuPage() {
  const menu = await getPublicMenu.execute();

  return (
    <div className="mx-auto max-w-5xl px-4 pt-16">
      <h1 className="text-crimson">Menú</h1>
      <p className="mt-3 mb-8 text-xl">Home of the breakfast taco.</p>
      <MenuView menu={menu} />
    </div>
  );
}
