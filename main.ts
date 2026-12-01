import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `MISO-SESAME CHILI BOWL (1 PACK)
1 pack noodles + its seasoning.
Broth: 400ml water, 1tsp miso 6g, 2tsp tahini 10g, 1tsp soy sauce 5ml, 1tsp rice vinegar 5ml, 1/2tsp sugar 2g.
Protein: 80g minced chicken. Veg: 60g mushrooms sliced, 30g spinach, 1 spring onion 15g. Egg: 1 large 55g. Topping: 2tsp chili crisp oil 10ml, 1tsp sesame 3g, 10g crispy shallots.
Steps:
1 High: boil 500ml water, egg in 6min30s, chill cold, peel.
2 Med-high: fry chicken+mushroom in 1tsp oil 3min till golden.
3 High: add 400ml water+seasoning+miso+tahini+soy+sugar, boil 1min.
4 Medium: noodles in, cook 2min (30s under pack time); spinach last 20s.
5 Off heat: stir vinegar in, bowl, top: halved egg, chili oil, sesame, shallots, onion.
Variations: A 80g tuna+1tsp mayo, no chicken. B Veggie: 80g tofu+1tsp peanut butter.
Tips: 1 Vinegar last: bright+balanced. 2 Strict 2min, serve <1min: springy, not soggy. 3 Chili oil on top, unboiled: rich, layered, not greasy.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
