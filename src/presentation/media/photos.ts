/**
 * Fotografía propia del negocio (brand-assets/fotos/, WebP desde los originales).
 * Se importan de forma estática: `next/image` conoce sus medidas y las optimiza por tamaño.
 * Inventario completo en docs/brand/04-inventario-assets.md.
 *
 * `photos.en` y `photos.es` comparten la misma imagen; solo cambia el texto alternativo.
 */
import type { StaticImageData } from "next/image";

import type { Locale } from "@/core/domain/shared/locale";
import barbacoaPlate3 from "@brand/fotos/barbacoa-plate-3.webp";
import barbacoaTaco2 from "@brand/fotos/barbacoa-taco-2.webp";
import fajitaTaco from "@brand/fotos/fajita-taco.webp";
import rancheroPlate from "@brand/fotos/ranchero-plate.webp";
import comedorClientes from "@brand/fotos/dsc09002.webp";
import masaHoja from "@brand/fotos/dsc09053.webp";
import tamalesManos from "@brand/fotos/dsc09061.webp";
import cocineroGuiso from "@brand/fotos/dsc09078.webp";
import familiaNina from "@brand/fotos/dsc09256.webp";
import carneGuisada3 from "@brand/fotos/carne-guisada-3.webp";
import vistaAerea from "@brand/fotos/dji-0191.webp";
import interiorClientes from "@brand/fotos/dsc08996.webp";
import rellenoHojas from "@brand/fotos/dsc09064.webp";
import cocinaMasa from "@brand/fotos/dsc09097.webp";
import cocineraTortillas from "@brand/fotos/dsc09083.webp";
import cocineraAmasando from "@brand/fotos/dsc09102.webp";
import huevosSarten from "@brand/fotos/dsc09144.webp";
import platoDesayuno from "@brand/fotos/dsc09156.webp";
import comalTortilla from "@brand/fotos/dsc09201.webp";
import familiaMesa from "@brand/fotos/dsc09252.webp";
import clientasDesayuno from "@brand/fotos/dsc09257.webp";
import fachada from "@brand/fotos/dsc08990.webp";
import mesaCompartida from "@brand/fotos/dsc09266.webp";
import amigasMesa from "@brand/fotos/dsc09291.webp";
import flatlay from "@brand/fotos/flatlay.webp";
import tacoSalsa from "@brand/fotos/dsc09286.webp";
import familiaHuevosCarrito from "@brand/fotos/familia-huevos-carrito.webp";
import ninoBurrito from "@brand/fotos/nino-burrito.webp";
import interiorMostradorFamilia from "@brand/fotos/interior-mostrador-familia.webp";
import mostrador from "@brand/fotos/dsc09005.webp";
import frenteLocal from "@brand/fotos/dsc08978.webp";
import ritualBreakfast from "@brand/fotos/ritual-breakfast-crate-plate.webp";
import ritualLunch from "@brand/fotos/ritual-lunch-quesadilla-plate.webp";
import ritualDinner from "@brand/fotos/ritual-dinner-barbacoa-taco.webp";
import storyCook from "@brand/fotos/story-cook-red-crate.webp";
import faithFatherSon from "@brand/fotos/faith-father-son-red-crate.webp";

export interface Photo {
  readonly src: StaticImageData;
  readonly alt: string;
  /** `object-position` cuando la foto se recorta (`object-cover`): dónde está lo importante. */
  readonly position?: string;
}

const src = {
  tacos: tacoSalsa,
  breakfast: barbacoaPlate3,
  lunchTable: carneGuisada3,
  cateringTray: flatlay,
  sunrise: fachada,
  dough: cocinaMasa,
  familyDinner: familiaMesa,
  familyTable: cocineraTortillas,
  tortillas: comalTortilla,
  sharedTable: mesaCompartida,
  interior: interiorClientes,
  aerial: vistaAerea,
  kneading: cocineraAmasando,
  filling: rellenoHojas,
  eggs: huevosSarten,
  breakfastPlate: platoDesayuno,
  friends: amigasMesa,
  regulars: clientasDesayuno,
  barbacoaTaco: barbacoaTaco2,
  fajitaTaco: fajitaTaco,
  rancheroPlate: rancheroPlate,
  dining: comedorClientes,
  masaHusk: masaHoja,
  tamales: tamalesManos,
  cookStir: cocineroGuiso,
  familyKid: familiaNina,
  familyEggs: familiaHuevosCarrito,
  kidTaco: ninoBurrito,
  counterFamily: interiorMostradorFamilia,
  counter: mostrador,
  storefront: frenteLocal,
  ritualBreakfast,
  ritualLunch,
  ritualDinner,
  storyCook,
  faithFatherSon,
} satisfies Record<string, StaticImageData>;

type PhotoKey = keyof typeof src;

/** Encuadre de las fotos que se recortan mucho en el home (por defecto, al centro). */
const position: Partial<Record<PhotoKey, string>> = {
  ritualBreakfast: "50% 40%",
  ritualLunch: "50% 50%",
  storyCook: "42% 50%",
  faithFatherSon: "50% 35%",
};

const es: Record<PhotoKey, string> = {
  tacos: "Salsa verde cayendo sobre un taco de carne, huevo y queso envuelto en papel aluminio",
  breakfast: "Plato de desayuno con huevo, salsa, barbacoa, papas, frijoles y tortilla de harina",
  lunchTable: "Plato de carne guisada con arroz, frijoles y ensalada",
  cateringTray: "Mesa vista desde arriba con tacos, platos y salsas para compartir",
  sunrise: "Fachada de Sunrise Taquitos con su letrero bajo el cielo azul",
  dough: "Manos con guantes formando bolitas de masa para tortillas",
  familyDinner: "Familia con una niña pequeña compartiendo la comida en una mesa del restaurante",
  familyTable: "Cocinera sonriendo mientras prepara la masa de las tortillas",
  tortillas: "Tortillas de harina cociéndose en el comal",
  sharedTable: "Clientas comiendo y conversando alrededor de una mesa con platos y bebidas",
  interior: "Interior de Sunrise Taquitos con paredes naranjas, mesas y clientes comiendo",
  aerial: "Vista aérea del local de Sunrise Taquitos y su estacionamiento",
  kneading: "Cocinera amasando en un bowl grande junto a una charola con bolitas de masa",
  filling: "Cucharón sirviendo guiso rojo sobre masa extendida en hojas de maíz",
  eggs: "Huevos estrellados cocinándose en un sartén sobre la estufa",
  breakfastPlate: "Plato de desayuno con huevos estrellados, frijoles y papas sobre una charola",
  friends: "Dos clientas sonriendo en una mesa con tacos, salsas y refrescos",
  regulars: "Clientas compartiendo platos de desayuno en una mesa del restaurante",
  barbacoaTaco: "Taco de barbacoa con cilantro y cebolla sobre una tortilla de harina",
  fajitaTaco: "Tacos de fajita en canasta con papel a cuadros, junto a salsas y un refresco",
  rancheroPlate: "Plato ranchero con huevos, salsa, carne, papas, frijoles y tortilla de harina",
  dining: "Clientes comiendo en el comedor de Sunrise Taquitos, de paredes naranjas con cuadros",
  masaHusk: "Mano con guante sosteniendo una hoja de maíz con masa, junto a un bowl de masa",
  tamales: "Manos con guantes extendiendo masa sobre hojas de maíz para preparar tamales",
  cookStir: "Cocinero revolviendo un guiso en la estufa de la cocina",
  familyKid: "Familia con una niña pequeña comiendo en una mesa del restaurante",
  familyEggs:
    "Una niña pequeña con dos coletas, de pie en un carrito del súper cargado de cartones de huevo, levanta los brazos de alegría.",
  kidTaco:
    "Un niño le da una gran mordida a un taco de tortilla de harina con huevo y queso, envuelto en papel aluminio.",
  counterFamily:
    "Dentro de Sunrise Taquitos: un mostrador con azulejos Talavera coloridos bajo un gran menú, con dos jóvenes sonrientes y un niño jugando entre las sillas.",
  counter: "Mostrador de Sunrise Taquitos con el equipo atendiendo bajo el menú iluminado",
  storefront: "Frente de Sunrise Taquitos con su letrero, la entrada y autos en el estacionamiento",
  ritualBreakfast: "Una mano come con tenedor un plato de barbacoa, papas, huevo con salsa y frijoles, apoyado sobre una caja roja",
  ritualLunch: "Plato de quesadillas de pollo con arroz, frijoles, aguacate y crema, con una canasta de tacos al fondo",
  ritualDinner: "Taco de carne deshebrada con cebolla y cilantro sobre una tortilla de harina y papel a cuadros rojos",
  storyCook: "Una cocinera sentada en una caja roja extiende masa con un rodillo en la cocina, junto a una pila de tortillas",
  faithFatherSon: "Un hombre con sombrero y un niño desayunan burritos en una mesa de cocina; el niño se sienta en una caja roja",
};

const alt: Record<Locale, Record<PhotoKey, string>> = {
  es,
  en: {
    tacos: "Green salsa pouring over a taco of meat, egg, and cheese wrapped in foil",
    breakfast: "Breakfast plate with egg, sauce, barbacoa, potatoes, beans, and flour tortilla",
    lunchTable: "Plate of carne guisada with rice, beans, and salad",
    cateringTray: "Overhead view of a table with tacos, plates, and salsas ready to share",
    sunrise: "Sunrise Taquitos storefront with sign under a blue sky",
    dough: "Gloved hands forming masa balls for tortillas",
    familyDinner: "Family with a small child sharing a meal at a restaurant table",
    familyTable: "Cook smiling while preparing tortilla dough",
    tortillas: "Flour tortillas cooking on the comal",
    sharedTable: "Customers eating and talking around a table with plates and drinks",
    interior: "Inside Sunrise Taquitos with orange walls, tables, and customers eating",
    aerial: "Aerial view of Sunrise Taquitos location and parking lot",
    kneading: "Cook kneading in a large bowl next to a tray of masa balls",
    filling: "Ladle serving red stew over masa spread on corn husks",
    eggs: "Fried eggs cooking in a pan on the stove",
    breakfastPlate: "Breakfast plate with fried eggs, beans, and potatoes on a tray",
    friends: "Two customers smiling at a table with tacos, salsas, and drinks",
    regulars: "Customers sharing breakfast plates at a restaurant table",
    barbacoaTaco: "Barbacoa taco with cilantro and onion on a flour tortilla",
    fajitaTaco: "Fajita tacos in a basket with checkered paper, next to salsas and a drink",
    rancheroPlate: "Ranchero plate with eggs, sauce, meat, potatoes, beans, and flour tortilla",
    dining: "Customers eating in the dining room of Sunrise Taquitos with orange walls and pictures",
    masaHusk: "Gloved hand holding a corn husk with masa, next to a bowl of masa",
    tamales: "Gloved hands spreading masa on corn husks to prepare tamales",
    cookStir: "Cook stirring a stew on the stove in the kitchen",
    familyKid: "Family with a small child eating at a restaurant table",
    familyEggs:
      "A young child with pigtails stands in a shopping cart loaded with egg cartons, arms raised in joy.",
    kidTaco: "A little boy takes a big bite of a foil-wrapped flour tortilla taco with egg and cheese.",
    counterFamily:
      "Inside Sunrise Taquitos: a counter with colorful Talavera tiles beneath a large menu board, with two smiling young men and a child playing among the chairs.",
    counter: "Sunrise Taquitos counter with the team serving beneath the lit menu board",
    storefront: "Sunrise Taquitos storefront with its sign, the entrance, and cars in the parking lot",
    ritualBreakfast: "A hand eats with a fork from a plate of barbacoa, potatoes, eggs with salsa, and beans resting on a red crate",
    ritualLunch: "Plate of chicken quesadillas with rice, beans, avocado, and sour cream, with a basket of tacos behind it",
    ritualDinner: "Shredded beef taco with onion and cilantro on a flour tortilla over red checkered paper",
    storyCook: "A cook sitting on a red crate rolls out dough in the kitchen, beside a stack of tortillas",
    faithFatherSon: "A man in a hat and a boy eat breakfast burritos at a kitchen table; the boy sits on a red crate",
  },
};

const build = (locale: Locale) =>
  Object.fromEntries(
    (Object.keys(src) as PhotoKey[]).map((key) => [key, { src: src[key], alt: alt[locale][key], position: position[key] }]),
  ) as Record<PhotoKey, Photo>;

export const photos: Record<Locale, Record<PhotoKey, Photo>> = { en: build("en"), es: build("es") };
