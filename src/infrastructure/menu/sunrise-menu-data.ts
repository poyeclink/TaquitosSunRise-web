import type { ItemVariant, Menu, MenuCategory, MenuItem, OptionGroup } from "@/core/domain/menu/menu";
import { createMoney } from "@/core/domain/shared/money";

/**
 * Menú general del cliente (PDF "Menú Pantallas", SEP 2024). Precios en centavos.
 * Es temporal: cuando exista `ToastMenuRepository`, el menú y los precios vienen de Toast POS.
 * Para un cambio de precios basta con editar los números de este archivo.
 */

type Spec = {
  id: string;
  name: string;
  cents?: number;
  variants?: readonly (readonly [label: string, cents: number])[];
  description?: string;
  notes?: string;
  weekendsOnly?: boolean;
  optionGroups?: readonly OptionGroup[];
};

const list = (specs: readonly Spec[]): MenuItem[] =>
  specs.map(({ cents, variants, ...spec }, sortOrder) => {
    const mapped: ItemVariant[] | undefined = variants?.map(([label, value]) => ({ label, price: createMoney(value) }));
    return {
      ...spec,
      price: mapped ? mapped[0].price : createMoney(cents ?? 0),
      ...(mapped && { variants: mapped }),
      isAvailable: true,
      sortOrder,
    };
  });

const category = (id: string, name: string, sortOrder: number, specs: readonly Spec[]): MenuCategory => ({
  id,
  name,
  sortOrder,
  items: list(specs),
});

const choices = (names: readonly string[]) => names.map((name) => ({ name }));
const EXTRA = createMoney(75);
const addOn = (name: string) => ({ name, price: EXTRA });

const baseGroup: OptionGroup = { id: "base", name: "Base", selection: "one", choices: choices(["Flour", "Corn", "Bowl"]) };

const breakfastTaco: OptionGroup[] = [
  baseGroup,
  {
    id: "fillings",
    name: "Fillings",
    selection: "many",
    included: 2,
    extraPrice: EXTRA,
    choices: choices(["Egg", "Sausage", "Bacon", "Ham", "Eggs Mex", "Potato", "Beans", "Chorizo", "Migas", "Sour Cream", "Rice", "Cheese"]),
  },
  {
    id: "toppings",
    name: "Toppings",
    selection: "many",
    choices: choices(["Pico de gallo", "Onions", "Cilantro", "Grilled Peppers", "Jalapeño", "Lettuce", "Grilled Onions"]),
  },
  { id: "addons", name: "Add-ons", selection: "many", choices: [addOn("Avocado")] },
];

const lunchTaco: OptionGroup[] = [
  baseGroup,
  {
    id: "fillings",
    name: "Fillings",
    selection: "many",
    included: 1,
    extraPrice: EXTRA,
    choices: choices(["Barbacoa", "Beef Fajita", "Chicken Fajita", "Carne Guisada", "Picadillo", "Chicharrón", "Chorizo", "Sausage", "Ham", "Beans", "Potato", "Eggs"]),
  },
  {
    id: "toppings",
    name: "Toppings",
    selection: "many",
    choices: choices(["Lettuce", "Grill Onions", "Pico de Gallo", "Jalapeño", "Onions", "Cilantro", "Grill Peppers"]),
  },
  { id: "addons", name: "Add-ons", selection: "many", choices: [addOn("Cheese"), addOn("Avocado"), addOn("Sour Cream")] },
];

const coffee = (id: string, name: string, regular: number, large: number, description?: string, notes?: string): Spec => ({
  id,
  name,
  variants: [["Regular", regular], ["Large", large]],
  description,
  notes,
});

const drink = (id: string, name: string, cents: number): Spec => ({ id, name, variants: [["Individual", cents]] });

export const sunriseMenu: Menu = {
  categories: [
    category("build-your-own", "Build Your Own Tacos", 0, [
      { id: "breakfast-taco", name: "Breakfast Taco", cents: 355, description: "Incluye hasta 2 ingredientes.", optionGroups: breakfastTaco },
      { id: "lunch-tacos", name: "Lunch Tacos", cents: 425, description: "Incluye 1 carne.", optionGroups: lunchTaco },
      { id: "breakfast-kid-box", name: "Breakfast Kid Box", cents: 300, description: "1 taco bite (dos ingredientes) + jugo de manzana o naranja (Apple or Orange juice)." },
      { id: "lunch-kid-box", name: "Lunch Kid Box", cents: 350, description: "1 lunch taco bite + jugo de manzana o naranja (Apple or Orange juice)." },
    ]),
    category("boxes", "Taco & Fajita Boxes", 1, [
      {
        id: "breakfast-taco-box",
        name: "Breakfast Taco Box",
        variants: [["20 tacos", 6500], ["50 tacos", 16250], ["100 tacos", 32500]],
        description: "Elige dos ingredientes. Puedes cambiar los ingredientes cada 5 tacos.",
      },
      {
        id: "lunch-taco-box",
        name: "Lunch Taco Box",
        variants: [["20 tacos", 7990], ["50 tacos", 19950], ["100 tacos", 39900]],
        description: "Elige una opción de relleno.",
      },
      {
        id: "fajita-box",
        name: "Fajita Box",
        cents: 4800,
        notes: "Rinde de 2 a 4 personas",
        description: "1 lb de fajitas (beef o chicken), 1 pinta de frijoles (refried o charros), 1 pinta de arroz, 6 tortillas, pico de gallo y salsa.",
      },
      {
        id: "family-fajita-box",
        name: "Family Fajita Box",
        cents: 7200,
        notes: "Rinde de 4 a 6 personas",
        description: "2 lbs de fajitas (beef o chicken), 1 ½ pinta de frijoles (refried o charros), 1 ½ pinta de arroz, 1 docena de tortillas, pico de gallo y salsa.",
      },
    ]),
    category("breakfast-specials", "Breakfast Specials", 2, [
      { id: "rodeo-taco", name: "Rodeo Taco", cents: 698, description: "Brisket, huevo, papa y queso." },
      { id: "mamas-migas-taco", name: "Mamas Migas Taco", cents: 550, description: "Chorizo, tocino, huevos a la mexicana con totopos (tortilla chips) y queso." },
      { id: "el-jefe-taco", name: "El Jefe Taco", cents: 598, description: "Huevos a la mexicana, beef fajita y queso." },
      { id: "machacado-taco", name: "Machacado Taco", cents: 550, description: "Carne seca deshebrada (shredded beef jerky), huevo, tomate, cebolla y jalapeño." },
      { id: "mindful-taco", name: "Mindful Taco", cents: 325, description: "Frijoles, papa, pico de gallo asado y aguacate." },
      { id: "machacado-plate", name: "Machacado Plate", cents: 1269, description: "Dos huevos revueltos a la mexicana mezclados con carne seca deshebrada, acompañado de frijoles, papas y 2 tortillas." },
      { id: "ranchero-plate", name: "Ranchero Plate", cents: 1269, description: "Dos huevos estrellados (over easy) bañados en salsa ranchera, acompañado de beef fajita, frijoles, papa y 2 tortillas." },
      { id: "a-la-mexicana-plate", name: "A La Mexicana Plate", cents: 1164, description: "Dos huevos revueltos mezclados con cebolla, tomate y jalapeño, acompañado de frijoles, papas y 2 tortillas." },
      { id: "barbacoa-plate", name: "Barbacoa Plate", cents: 1269, description: "Dos huevos estrellados (over easy) bañados en salsa ranchera, acompañado de barbacoa, frijoles, papas y 2 tortillas." },
      { id: "migas-plate", name: "Migas Plate", cents: 1164, description: "Dos huevos revueltos mezclados con tortilla de maíz crujiente, cebolla, tomate y jalapeño, acompañado de frijoles, papas y 2 tortillas." },
    ]),
    category("lunch-specials", "Lunch Specials", 3, [
      { id: "stewy-taco", name: "Stewy Taco", cents: 750, description: "Carne guisada, frijoles refritos, arroz, aguacate y queso." },
      { id: "casita-taco", name: "Casita Taco", cents: 750, description: "Beef o chicken fajita, frijoles refritos, aguacate, queso y pico de gallo." },
      { id: "crispy-corn-tacos-plate", name: "Crispy Corn Tacos Plate (3)", cents: 1269, description: "3 tacos dorados rellenos de picadillo, lechuga, tomate, queso y crema agria, acompañados de arroz y frijoles." },
      { id: "flauta-plate", name: "Flauta Plate", cents: 1269, description: "3 taquitos rellenos de pollo, acompañados de arroz, frijoles y crema agria.", notes: "Agregar guacamole: +$0.75" },
      { id: "enchilada-plate", name: "Enchilada Plate (3)", cents: 1080, description: "3 enchiladas de queso con salsa gravy, acompañadas de arroz y frijoles." },
      { id: "carne-guisada-plate", name: "Carne Guisada Plate", cents: 1269, description: "Trozos de res guisada (beef tips), acompañados de arroz, frijoles, ensalada y 2 tortillas." },
      { id: "fajita-plate", name: "Fajita Plate", cents: 1269, description: "Beef o chicken fajita, acompañados de arroz, frijoles, ensalada y 2 tortillas." },
      { id: "quesadilla", name: "Quesadilla", cents: 1269, description: "Quesadilla de beef o chicken fajita, acompañada de arroz, frijoles y crema agria.", notes: "Agregar guacamole: +$0.75" },
      { id: "torta", name: "Torta", cents: 1080, description: "Pan de torta relleno de beef o chicken fajita, crema agria, frijoles, lechuga, tomate, aguacate y queso." },
    ]),
    category("sides-pint", "By the Pint", 4, [
      { id: "pint-charro-beans", name: "Charro Beans", cents: 420 },
      { id: "pint-refried-beans", name: "Refried Beans", cents: 420 },
      { id: "pint-pico-de-gallo", name: "Pico de Gallo", cents: 480 },
      { id: "pint-salsa", name: "Red or Green Salsa", cents: 600 },
      { id: "pint-shredded-cheese", name: "Shredded Cheese", cents: 660 },
    ]),
    category("sides-single", "Side Orders", 5, [
      { id: "side-rice", name: "Rice", cents: 300 },
      { id: "side-charro-beans", name: "Charro Beans", cents: 300 },
      { id: "side-refried-beans", name: "Refried Beans", cents: 300 },
      { id: "side-potatoes", name: "Potatoes", cents: 300 },
      { id: "side-sour-cream", name: "Sour Cream", cents: 300 },
      { id: "side-guacamole", name: "Guacamole", cents: 540 },
      { id: "side-single-tortilla", name: "Single Tortilla", cents: 66 },
      { id: "side-homemade-tortillas", name: "Homemade Tortillas (Dozen)", cents: 720 },
    ]),
    category("weekends", "Weekends Only", 6, [
      { id: "single-tamales", name: "Single Tamales", cents: 240, weekendsOnly: true },
      { id: "dozen-tamales", name: "Dozen Tamales", cents: 1440, weekendsOnly: true },
      { id: "menudo-large", name: "Menudo (Large)", cents: 1299, weekendsOnly: true },
    ]),
    category("coffee", "Hot or Iced Coffee", 7, [
      coffee("hand-roasted-coffee", "Hand-Roasted Coffee", 250, 300, undefined, "Incluye refill"),
      coffee("americano", "Americano", 299, 349),
      coffee("cappuccino", "Cappuccino", 399, 429),
      coffee("latte", "Latte", 449, 499),
      coffee("xocolatl-mocha", "Xocolatl Mocha", 499, 549, "Café negro mezclado con cacao puro y canela."),
      coffee("horchalatte", "Horchalatte", 499, 549),
      coffee("tres-leches-latte", "Tres Leches Latte", 499, 549, "Café negro mezclado con leche condensada."),
      { id: "espresso", name: "Espresso", variants: [["Small", 249]] },
      { id: "grandmas-hot-chocolate", name: "Grandmas Hot Chocolate", variants: [["Small", 295]] },
    ]),
    category("coffee-extras", "Extras", 8, [
      { id: "flavor-syrup", name: "Flavor syrup (Caramel or Vanilla)", cents: 75 },
      { id: "extra-espresso-shot", name: "Extra espresso shot", cents: 109 },
    ]),
    category("drinks", "Sunrise Bebidas", 9, [
      { id: "agua-fresca", name: "Agua Fresca del día", variants: [["Individual", 279], ["1/2 Gallon", 1299]] },
      { id: "home-ice-tea", name: "Home Ice Tea", variants: [["Individual", 295], ["1/2 Gallon", 899]] },
      drink("apple-juice", "Apple Juice", 249),
      drink("orange-juice", "Orange Juice", 325),
      drink("bottled-water", "Bottled Water", 199),
      drink("fountain-sodas", "Fountain Sodas", 295),
      drink("jarritos", "Jarritos", 249),
      drink("mexican-coke", "Mexican Coke", 399),
      drink("topo-chico", "Topo Chico", 299),
    ]),
  ],
};
