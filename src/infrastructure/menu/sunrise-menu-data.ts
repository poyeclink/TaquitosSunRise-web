import type { ItemVariant, Menu, MenuCategory, MenuItem, OptionGroup } from "@/core/domain/menu/menu";
import { createMoney } from "@/core/domain/shared/money";

/**
 * Menú general del cliente (PDF "Menú Pantallas", SEP 2024). Precios en centavos.
 * Es temporal: cuando exista `ToastMenuRepository`, el menú y los precios vienen de Toast POS.
 * Para un cambio de precios basta con editar los números de este archivo.
 * Los textos van en inglés (idioma por defecto, como en el tablero y en Toast); el español
 * vive en `sunrise-menu-translations.ts`.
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
      { id: "breakfast-taco", name: "Breakfast Taco", cents: 355, description: "Includes up to 2 fillings.", optionGroups: breakfastTaco },
      { id: "lunch-tacos", name: "Lunch Tacos", cents: 425, description: "Includes 1 protein.", optionGroups: lunchTaco },
      { id: "breakfast-kid-box", name: "Breakfast Kid Box", cents: 300, description: "1 taco bite (two fillings) + apple or orange juice." },
      { id: "lunch-kid-box", name: "Lunch Kid Box", cents: 350, description: "1 lunch taco bite + apple or orange juice." },
    ]),
    category("boxes", "Taco & Fajita Boxes", 1, [
      {
        id: "breakfast-taco-box",
        name: "Breakfast Taco Box",
        variants: [["20 tacos", 6500], ["50 tacos", 16250], ["100 tacos", 32500]],
        description: "Pick two fillings. You can change fillings every 5 tacos.",
      },
      {
        id: "lunch-taco-box",
        name: "Lunch Taco Box",
        variants: [["20 tacos", 7990], ["50 tacos", 19950], ["100 tacos", 39900]],
        description: "Pick one protein option.",
      },
      {
        id: "fajita-box",
        name: "Fajita Box",
        cents: 4800,
        notes: "Serves 2 to 4 people",
        description: "1 lb of fajitas (beef or chicken), 1 pint of beans (refried or charros), 1 pint of rice, 6 tortillas, pico de gallo, and salsa.",
      },
      {
        id: "family-fajita-box",
        name: "Family Fajita Box",
        cents: 7200,
        notes: "Serves 4 to 6 people",
        description: "2 lbs of fajitas (beef or chicken), 1½ pints of beans (refried or charros), 1½ pints of rice, 1 dozen tortillas, pico de gallo, and salsa.",
      },
    ]),
    category("breakfast-specials", "Breakfast Specials", 2, [
      { id: "rodeo-taco", name: "Rodeo Taco", cents: 698, description: "Brisket, egg, potato, and cheese." },
      { id: "mamas-migas-taco", name: "Mamas Migas Taco", cents: 550, description: "Chorizo, bacon, scrambled eggs with tortilla chips, and cheese." },
      { id: "el-jefe-taco", name: "El Jefe Taco", cents: 598, description: "Scrambled eggs, beef fajita, and cheese." },
      { id: "machacado-taco", name: "Machacado Taco", cents: 550, description: "Shredded beef jerky, egg, tomato, onion, and jalapeño." },
      { id: "mindful-taco", name: "Mindful Taco", cents: 325, description: "Beans, potato, charred pico de gallo, and avocado." },
      { id: "machacado-plate", name: "Machacado Plate", cents: 1269, description: "Two scrambled eggs mixed with shredded beef jerky, served with beans, potatoes, and 2 tortillas." },
      { id: "ranchero-plate", name: "Ranchero Plate", cents: 1269, description: "Two fried eggs covered in ranchero sauce, served with beef fajita, beans, potato, and 2 tortillas." },
      { id: "a-la-mexicana-plate", name: "A La Mexicana Plate", cents: 1164, description: "Two scrambled eggs mixed with onion, tomato, and jalapeño, served with beans, potatoes, and 2 tortillas." },
      { id: "barbacoa-plate", name: "Barbacoa Plate", cents: 1269, description: "Two fried eggs covered in ranchero sauce, served with barbacoa, beans, potatoes, and 2 tortillas." },
      { id: "migas-plate", name: "Migas Plate", cents: 1164, description: "Two scrambled eggs mixed with crispy corn tortilla, onion, tomato, and jalapeño, served with beans, potatoes, and 2 tortillas." },
    ]),
    category("lunch-specials", "Lunch Specials", 3, [
      { id: "stewy-taco", name: "Stewy Taco", cents: 750, description: "Carne guisada, refried beans, rice, avocado, and cheese." },
      { id: "casita-taco", name: "Casita Taco", cents: 750, description: "Beef or chicken fajita, refried beans, avocado, cheese, and pico de gallo." },
      { id: "crispy-corn-tacos-plate", name: "Crispy Corn Tacos Plate (3)", cents: 1269, description: "3 crispy tacos filled with picadillo, lettuce, tomato, cheese, and sour cream, served with rice and beans." },
      { id: "flauta-plate", name: "Flauta Plate", cents: 1269, description: "3 flautas filled with chicken, served with rice, beans, and sour cream.", notes: "Add guacamole: +$0.75" },
      { id: "enchilada-plate", name: "Enchilada Plate (3)", cents: 1080, description: "3 cheese enchiladas with gravy sauce, served with rice and beans." },
      { id: "carne-guisada-plate", name: "Carne Guisada Plate", cents: 1269, description: "Beef tips in stew, served with rice, beans, salad, and 2 tortillas." },
      { id: "fajita-plate", name: "Fajita Plate", cents: 1269, description: "Beef or chicken fajita, served with rice, beans, salad, and 2 tortillas." },
      { id: "quesadilla", name: "Quesadilla", cents: 1269, description: "Beef or chicken fajita quesadilla, served with rice, beans, and sour cream.", notes: "Add guacamole: +$0.75" },
      { id: "torta", name: "Torta", cents: 1080, description: "Torta bread filled with beef or chicken fajita, sour cream, beans, lettuce, tomato, avocado, and cheese." },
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
      coffee("hand-roasted-coffee", "Hand-Roasted Coffee", 250, 300, undefined, "Includes refill"),
      coffee("americano", "Americano", 299, 349),
      coffee("cappuccino", "Cappuccino", 399, 429),
      coffee("latte", "Latte", 449, 499),
      coffee("xocolatl-mocha", "Xocolatl Mocha", 499, 549, "Black coffee blended with pure cacao and cinnamon."),
      coffee("horchalatte", "Horchalatte", 499, 549),
      coffee("tres-leches-latte", "Tres Leches Latte", 499, 549, "Black coffee blended with sweetened condensed milk."),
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
