import type { MenuTranslation } from "@/core/domain/menu/menu-translation";
import type { Locale } from "@/core/domain/shared/locale";

/**
 * Traducciones del menú (`sunrise-menu-data.ts`, en inglés) a otros idiomas.
 * Los platillos de la casa conservan su nombre del tablero (Rodeo Taco, Barbacoa Plate…);
 * se traducen descripciones, notas, categorías, opciones y los nombres genéricos (Rice → Arroz).
 * Lo que no esté aquí se muestra en inglés: un platillo nuevo nunca rompe la página.
 * Cuando exista el panel de administración, esto puede vivir en una base de datos.
 */
const es: MenuTranslation = {
  categories: {
    "build-your-own": { name: "Arma tus tacos" },
    boxes: { name: "Boxes de tacos y fajitas" },
    "breakfast-specials": { name: "Especiales de desayuno" },
    "lunch-specials": { name: "Especiales de almuerzo" },
    "sides-pint": { name: "Por pinta" },
    "sides-single": { name: "Acompañantes" },
    weekends: { name: "Solo fines de semana" },
    coffee: { name: "Café caliente o frío" },
    "coffee-extras": { name: "Extras" },
  },
  items: {
    "breakfast-taco": { description: "Incluye hasta 2 ingredientes." },
    "lunch-tacos": { description: "Incluye 1 carne." },
    "breakfast-kid-box": { description: "1 taco bite (dos ingredientes) + jugo de manzana o naranja." },
    "lunch-kid-box": { description: "1 lunch taco bite + jugo de manzana o naranja." },
    "breakfast-taco-box": { description: "Elige dos ingredientes. Puedes cambiar los ingredientes cada 5 tacos." },
    "lunch-taco-box": { description: "Elige una opción de relleno." },
    "fajita-box": {
      notes: "Rinde de 2 a 4 personas",
      description: "1 lb de fajitas (beef o chicken), 1 pinta de frijoles (refried o charros), 1 pinta de arroz, 6 tortillas, pico de gallo y salsa.",
    },
    "family-fajita-box": {
      notes: "Rinde de 4 a 6 personas",
      description:
        "2 lbs de fajitas (beef o chicken), 1 ½ pinta de frijoles (refried o charros), 1 ½ pinta de arroz, 1 docena de tortillas, pico de gallo y salsa.",
    },
    "rodeo-taco": { description: "Brisket, huevo, papa y queso." },
    "mamas-migas-taco": { description: "Chorizo, tocino, huevos a la mexicana con totopos (tortilla chips) y queso." },
    "el-jefe-taco": { description: "Huevos a la mexicana, beef fajita y queso." },
    "machacado-taco": { description: "Carne seca deshebrada (shredded beef jerky), huevo, tomate, cebolla y jalapeño." },
    "mindful-taco": { description: "Frijoles, papa, pico de gallo asado y aguacate." },
    "machacado-plate": {
      description: "Dos huevos revueltos a la mexicana mezclados con carne seca deshebrada, acompañado de frijoles, papas y 2 tortillas.",
    },
    "ranchero-plate": {
      description: "Dos huevos estrellados (over easy) bañados en salsa ranchera, acompañado de beef fajita, frijoles, papa y 2 tortillas.",
    },
    "a-la-mexicana-plate": {
      description: "Dos huevos revueltos mezclados con cebolla, tomate y jalapeño, acompañado de frijoles, papas y 2 tortillas.",
    },
    "barbacoa-plate": {
      description: "Dos huevos estrellados (over easy) bañados en salsa ranchera, acompañado de barbacoa, frijoles, papas y 2 tortillas.",
    },
    "migas-plate": {
      description:
        "Dos huevos revueltos mezclados con tortilla de maíz crujiente, cebolla, tomate y jalapeño, acompañado de frijoles, papas y 2 tortillas.",
    },
    "stewy-taco": { description: "Carne guisada, frijoles refritos, arroz, aguacate y queso." },
    "casita-taco": { description: "Beef o chicken fajita, frijoles refritos, aguacate, queso y pico de gallo." },
    "crispy-corn-tacos-plate": {
      description: "3 tacos dorados rellenos de picadillo, lechuga, tomate, queso y crema agria, acompañados de arroz y frijoles.",
    },
    "flauta-plate": {
      description: "3 taquitos rellenos de pollo, acompañados de arroz, frijoles y crema agria.",
      notes: "Agregar guacamole: +$0.75",
    },
    "enchilada-plate": { description: "3 enchiladas de queso con salsa gravy, acompañadas de arroz y frijoles." },
    "carne-guisada-plate": { description: "Trozos de res guisada (beef tips), acompañados de arroz, frijoles, ensalada y 2 tortillas." },
    "fajita-plate": { description: "Beef o chicken fajita, acompañados de arroz, frijoles, ensalada y 2 tortillas." },
    quesadilla: {
      description: "Quesadilla de beef o chicken fajita, acompañada de arroz, frijoles y crema agria.",
      notes: "Agregar guacamole: +$0.75",
    },
    torta: { description: "Pan de torta relleno de beef o chicken fajita, crema agria, frijoles, lechuga, tomate, aguacate y queso." },
    "pint-charro-beans": { name: "Frijoles charros" },
    "pint-refried-beans": { name: "Frijoles refritos" },
    "pint-salsa": { name: "Salsa roja o verde" },
    "pint-shredded-cheese": { name: "Queso rallado" },
    "side-rice": { name: "Arroz" },
    "side-charro-beans": { name: "Frijoles charros" },
    "side-refried-beans": { name: "Frijoles refritos" },
    "side-potatoes": { name: "Papas" },
    "side-sour-cream": { name: "Crema agria" },
    "side-single-tortilla": { name: "Tortilla individual" },
    "side-homemade-tortillas": { name: "Tortillas caseras (docena)" },
    "single-tamales": { name: "Tamal individual" },
    "dozen-tamales": { name: "Docena de tamales" },
    "menudo-large": { name: "Menudo (grande)" },
    "hand-roasted-coffee": { notes: "Incluye refill" },
    "xocolatl-mocha": { description: "Café negro mezclado con cacao puro y canela." },
    "tres-leches-latte": { description: "Café negro mezclado con leche condensada." },
    "grandmas-hot-chocolate": { name: "Chocolate caliente de la abuela" },
    "flavor-syrup": { name: "Jarabe de sabor (caramelo o vainilla)" },
    "extra-espresso-shot": { name: "Shot extra de espresso" },
    "home-ice-tea": { name: "Té helado de la casa" },
    "apple-juice": { name: "Jugo de manzana" },
    "orange-juice": { name: "Jugo de naranja" },
    "bottled-water": { name: "Agua embotellada" },
    "fountain-sodas": { name: "Refrescos de máquina" },
  },
  optionGroups: { base: "Base", fillings: "Rellenos", toppings: "Toppings", addons: "Extras" },
  choices: {
    Flour: "Harina",
    Corn: "Maíz",
    Bowl: "Bowl",
    Egg: "Huevo",
    Eggs: "Huevo",
    Sausage: "Salchicha",
    Bacon: "Tocino",
    Ham: "Jamón",
    "Eggs Mex": "Huevo a la mexicana",
    Potato: "Papa",
    Beans: "Frijoles",
    "Sour Cream": "Crema agria",
    Rice: "Arroz",
    Cheese: "Queso",
    Onions: "Cebolla",
    "Grilled Peppers": "Chiles asados",
    "Grill Peppers": "Chiles asados",
    "Grilled Onions": "Cebolla asada",
    "Grill Onions": "Cebolla asada",
    Lettuce: "Lechuga",
    Avocado: "Aguacate",
    "Beef Fajita": "Fajita de res",
    "Chicken Fajita": "Fajita de pollo",
  },
  variants: { Large: "Grande", Small: "Chico", "1/2 Gallon": "Medio galón" },
};

export const sunriseMenuTranslations: Partial<Record<Locale, MenuTranslation>> = { es };
