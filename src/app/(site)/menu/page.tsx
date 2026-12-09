import type { Metadata } from "next";
import { getPublicMenu } from "@/di/container";
import { MenuClosing } from "@/presentation/components/menu/menu-closing";
import { MenuHero } from "@/presentation/components/menu/menu-hero";
import { MenuView } from "@/presentation/components/menu-view";
import { ReadProgress } from "@/presentation/components/motion/read-progress";

export const metadata: Metadata = {
  title: "Menú",
  description: "Desayunos y almuerzos Tex-Mex hechos en casa. Arma tu taco, boxes para compartir, café y bebidas. Home of the breakfast taco.",
};

export default async function MenuPage() {
  const menu = await getPublicMenu.execute();

  return (
    <>
      <ReadProgress />
      <MenuHero menu={menu} />
      <MenuView menu={menu} />
      <MenuClosing />
    </>
  );
}
