const tonight = ["mai-tai", "margarita", "stormy", "sidecar"];

// Translations are in English, Russian and Portuguese. Measures are in ml.
const rum = ["Dark rum", "Тёмный ром", "Rum escuro"];
const tequila = ["Blanco tequila", "Текила Blanco", "Tequila blanco"];
const orange = ["Cointreau", "Cointreau", "Cointreau"];
const lime = ["Lime juice", "Сок лайма", "Sumo de lima"];
const shake = ["Shake", "В шейкере", "Na coqueteleira"];
const build = ["Build in the glass", "В бокале", "Diretamente no copo"];
const mix = [
  "Shake all ingredients with ice for 12 seconds.",
  "Встряхивайте все ингредиенты со льдом в шейкере 12 секунд.",
  "Agite todos os ingredientes com gelo durante 12 segundos.",
];
const salt = [
  "Rub a lime wedge around the rim and dip it in salt.",
  "Проведите долькой лайма по краю бокала и обмакните край в соль.",
  "Passe uma fatia de lima pelo bordo do copo e mergulhe o bordo em sal.",
];
const strain = [
  "Strain into the chilled glass without ice.",
  "Процедите в охлаждённый бокал без льда.",
  "Coe para o copo bem frio, sem gelo.",
];
const plainRum = ["Rum", "Ром", "Rum"];
const vodka = ["Vodka", "Водка", "Vodka"];
const gin = ["Gin", "Джин", "Gin"];
const pineapple = ["Pineapple juice", "Ананасовый сок", "Sumo de ananás"];
const lemon = ["Lemon juice", "Сок лимона", "Sumo de limão"];
const syrup = ["Simple syrup", "Сахарный сироп", "Xarope de açúcar"];
const blue = ["Blue curaçao", "Блю кюрасао", "Curaçau azul"];
const blend = ["Blend", "В блендере", "No liquidificador"];
const chill = ["Chill the glass.", "Охладите бокал.", "Arrefeça o copo."];
const slush = [
  "Blend until smooth and slushy.",
  "Взбейте до однородной ледяной крошки.",
  "Triture até obter uma textura uniforme de granizado.",
];
const serveFrozen = [
  "Pour into a chilled glass and serve immediately.",
  "Перелейте в охлаждённый бокал и сразу подавайте.",
  "Verta para um copo frio e sirva de imediato.",
];
const iceGlass = [
  "Fill the glass with ice cubes.",
  "Наполните бокал кубиками льда.",
  "Encha o copo com cubos de gelo.",
];
const overIce = [
  "Strain into the glass over the ice.",
  "Процедите в бокал поверх льда.",
  "Coe para o copo sobre o gelo.",
];
// A null measure uses the translated quantity in column three.

const drinks = {
  "aperol-spritz": {
    name: "Aperol Spritz",
    art: "aperol-spritz.webp",
    glass: ["Large wine glass", "Большой винный бокал", "Copo de vinho grande"],
    method: build,
    ingredients: [
      [90, "Prosecco DOC"],
      [60, "Aperol"],
      [30, ["Soda water", "Содовая", "Água com gás"]],
      [
        null,
        ["Orange", "Апельсин", "Laranja"],
        ["1 slice", "1 ломтик", "1 rodela"],
      ],
    ],
    description: [
      "A sparkling Italian aperitif with bittersweet orange and a hint of herbs.",
      "Игристый итальянский аперитив с апельсиновой горчинкой и тонкими нотами трав.",
      "Um aperitivo italiano efervescente com notas de laranja amarga e um toque de ervas.",
    ],
    steps: [
      iceGlass,
      [
        "Pour in the chilled Prosecco, then add the Aperol.",
        "Влейте охлаждённое просекко, затем добавьте апероль.",
        "Deite o prosecco fresco e, em seguida, o Aperol.",
      ],
      [
        "Top with soda water and stir gently.",
        "Долейте содовую и осторожно перемешайте.",
        "Complete com água com gás e mexa suavemente.",
      ],
      [
        "Garnish with a slice of orange.",
        "Украсьте ломтиком апельсина.",
        "Decore com uma rodela de laranja.",
      ],
    ],
  },
  "mai-tai": {
    name: "Mai Tai",
    art: "mai-tai.webp",
    glass: "Old Fashioned",
    method: shake,
    ingredients: [
      [40, rum],
      [10, orange],
      [20, lime],
      [
        10,
        [
          "Almond syrup (orgeat)",
          "Миндальный сироп (оршад)",
          "Xarope de amêndoa (orgeat)",
        ],
      ],
    ],
    description: [
      "Rich dark rum and bright lime with a soft almond finish.",
      "Насыщенный ром, свежий лайм и мягкое миндальное послевкусие.",
      "Rum intenso e lima fresca com um final suave de amêndoa.",
    ],
    steps: [
      mix,
      [
        "Fill the glass with crushed ice and strain the drink over it.",
        "Наполните бокал дроблёным льдом и процедите в него коктейль.",
        "Encha o copo com gelo picado e coe a mistura sobre o gelo.",
      ],
      [
        "Garnish with a fresh mint sprig and a lime wheel.",
        "Украсьте веточкой мяты и кружком лайма.",
        "Decore com um ramo de hortelã e uma rodela de lima.",
      ],
    ],
  },
  margarita: {
    name: "Margarita",
    art: "margarita.webp",
    glass: "Margarita / Coupe",
    method: shake,
    ingredients: [
      [50, tequila],
      [25, orange],
      [25, lime],
    ],
    description: [
      "Sharp lime and a hint of orange, balanced by a salty rim.",
      "Яркий лайм и лёгкая нота апельсина в обрамлении соляной каёмки.",
      "Lima ácida e um toque de laranja em equilíbrio com o bordo de sal.",
    ],
    steps: [salt, mix, strain],
  },
  stormy: {
    name: "Dark ’n’ Stormy",
    art: "stormy.webp",
    glass: "Highball",
    method: build,
    ingredients: [
      [40, rum],
      [80, ["Ginger beer", "Имбирное пиво", "Cerveja de gengibre"]],
      [10, lime],
    ],
    description: [
      "Fiery ginger and a squeeze of lime beneath a float of dark rum.",
      "Пряный имбирь и свежий лайм под слоем тёмного рома.",
      "Gengibre picante e um toque de lima sob uma camada de rum escuro.",
    ],
    steps: [
      [
        "Fill the glass with ice cubes.",
        "Наполните бокал кубиками льда.",
        "Encha o copo com cubos de gelo.",
      ],
      [
        "Add lime juice and ginger beer. Stir gently.",
        "Добавьте сок лайма и имбирное пиво. Осторожно перемешайте.",
        "Junte o sumo de lima e a cerveja de gengibre. Mexa devagar.",
      ],
      [
        "Pour the rum last, slowly over the back of a spoon to keep it on top.",
        "Последним медленно влейте ром по тыльной стороне ложки, чтобы он остался сверху.",
        "Por fim, verta o rum sobre as costas de uma colher para formar a camada superior.",
      ],
    ],
  },
  sidecar: {
    name: "Rum Sidecar",
    art: "sidecar.webp",
    glass: "Coupe / Martini",
    method: shake,
    ingredients: [
      [50, rum],
      [25, orange],
      [25, ["Lemon juice", "Сок лимона", "Sumo de limão"]],
    ],
    description: [
      "Smooth and warming, with sweet orange and a crisp lemon bite.",
      "Мягкий, согревающий вкус со сладким апельсином и кислинкой лимона.",
      "Suave e reconfortante, com laranja doce e a acidez do limão.",
    ],
    steps: [
      [
        "Chill the glass. For a sugar rim, moisten the edge with lemon and dip in sugar.",
        "Охладите бокал. По желанию смочите край лимоном и обмакните в сахар.",
        "Arrefeça o copo. Se quiser, humedeça o bordo com limão e passe por açúcar.",
      ],
      mix,
      strain,
    ],
  },
  colada: {
    name: "Dark Piña Colada",
    art: "colada.webp",
    glass: "Hurricane",
    method: [
      "Blend or shake",
      "В блендере или шейкере",
      "No liquidificador ou na coqueteleira",
    ],
    ingredients: [
      [50, rum],
      [90, ["Pineapple juice", "Ананасовый сок", "Sumo de ananás"]],
      [
        30,
        [
          "Sweetened cream of coconut",
          "Сладкие кокосовые сливки",
          "Creme de coco adoçado",
        ],
      ],
      [10, lime],
    ],
    description: [
      "Velvety coconut and pineapple with a dark rum finish.",
      "Бархатистый кокос и ананас с послевкусием тёмного рома.",
      "Coco cremoso e ananás com um final de rum escuro.",
    ],
    steps: [
      [
        "Combine rum, pineapple and coconut. Add lime if you like.",
        "Соедините ром, ананасовый сок и сливки. Лайм добавьте по желанию.",
        "Misture o rum, o sumo de ananás e o creme de coco. A lima é opcional.",
      ],
      [
        "Blend with crushed ice until creamy, or shake vigorously with ice.",
        "Взбейте с дроблёным льдом в блендере или энергично встряхните со льдом в шейкере.",
        "Triture com gelo picado até ficar cremoso ou agite bem com gelo na coqueteleira.",
      ],
      [
        "Pour into the glass. If shaken, strain over crushed ice.",
        "Перелейте в бокал. Если использовали шейкер, процедите на дроблёный лёд.",
        "Sirva no copo. Se usou a coqueteleira, coe sobre gelo picado.",
      ],
    ],
  },
  paloma: {
    name: "Paloma",
    art: "paloma.webp",
    glass: "Highball",
    method: build,
    ingredients: [
      [40, tequila],
      [
        80,
        [
          "Grapefruit soda",
          "Грейпфрутовая газировка",
          "Refrigerante de toranja",
        ],
      ],
      [10, lime],
    ],
    description: [
      "Bubbly and bittersweet with a splash of lime.",
      "Освежающий коктейль с горчинкой грейпфрута и ноткой лайма.",
      "Fresca e ligeiramente amarga, com gás e um toque de lima.",
    ],
    steps: [
      salt,
      [
        "Add ice cubes, tequila and lime juice.",
        "Добавьте кубики льда, текилу и сок лайма.",
        "Junte cubos de gelo, tequila e sumo de lima.",
      ],
      [
        "Top with grapefruit soda and stir gently.",
        "Долейте газировку и аккуратно перемешайте.",
        "Complete com o refrigerante e mexa devagar.",
      ],
    ],
  },
  daiquiri: {
    name: "Dark Rum Daiquiri",
    art: "daiquiri.webp",
    glass: "Coupe",
    method: shake,
    ingredients: [
      [60, rum],
      [30, lime],
      [
        15,
        [
          "Simple syrup (1:1)",
          "Сахарный сироп (1:1)",
          "Xarope de açúcar (1:1)",
        ],
      ],
    ],
    description: [
      "A clean, tart sour that puts dark rum first.",
      "Лаконичный кисло-сладкий коктейль с акцентом на ром.",
      "Um equilíbrio entre doce e ácido que realça o rum escuro.",
    ],
    steps: [
      [
        "Chill the glass. Use a cooled syrup made with equal parts sugar and water.",
        "Охладите бокал. Для сиропа растворите сахар в равной части воды и остудите.",
        "Arrefeça o copo. Use xarope frio feito com partes iguais de água e açúcar.",
      ],
      mix,
      strain,
    ],
  },
  "alpine-swift": {
    name: "Alpine Swift",
    art: "alpine-swift.webp",
    glass: "Coupe",
    method: shake,
    ingredients: [
      [40, plainRum],
      [20, "Aperol"],
      [20, pineapple],
      [20, lime],
      [20, syrup],
    ],
    description: [
      "Aperol gives the pineapple and lime a bittersweet orange edge.",
      "Апероль оттеняет ананас и лайм апельсиновой горчинкой.",
      "O Aperol dá ao ananás e à lima um toque agridoce de laranja.",
    ],
    steps: [chill, mix, strain],
  },
  "frozen-jagerita": {
    name: "Frozen Jagerita",
    art: "frozen-jagerita.webp",
    glass: "Margarita",
    method: blend,
    ingredients: [
      [50, "Jägermeister"],
      [25, orange],
      [25, lime],
      [25, syrup],
    ],
    description: [
      "A frosty blend of alpine herbs, orange and tart lime.",
      "Ледяной коктейль с нотами трав, апельсина и кислого лайма.",
      "Um cocktail gelado com notas de ervas, laranja e lima ácida.",
    ],
    steps: [
      [
        "Pour the liquids into a blender and add a handful of ice.",
        "Влейте жидкие ингредиенты в блендер и добавьте горсть льда.",
        "Deite os líquidos no liquidificador e junte uma mão-cheia de gelo.",
      ],
      slush,
      serveFrozen,
    ],
  },
  "pink-lady": {
    name: "Pink Lady",
    art: "pink-lady.webp",
    glass: "Coupe",
    method: shake,
    ingredients: [
      [60, gin],
      [20, ["Calvados", "Кальвадос", "Calvados"]],
      [30, lemon],
      [
        [15, 20],
        ["Grenadine", "Гренадин", "Granadina"],
      ],
      [
        null,
        [
          "Pasteurized egg white",
          "Пастеризованный яичный белок",
          "Clara de ovo pasteurizada",
        ],
        ["1 white", "1 белок", "1 clara"],
      ],
    ],
    description: [
      "Apple and juniper beneath a silky pink foam.",
      "Яблоко и можжевельник под шелковистой розовой пеной.",
      "Maçã e zimbro sob uma espuma rosada e sedosa.",
    ],
    steps: [
      [
        "Combine all ingredients in a shaker. Use the higher measure of grenadine for a sweeter drink.",
        "Соберите все ингредиенты в шейкере. Для более сладкой версии возьмите верхнюю границу дозировки гренадина.",
        "Junte tudo na coqueteleira. Para um cocktail mais doce, use a dose maior de granadina.",
      ],
      [
        "Shake without ice for 15 seconds to build the foam.",
        "Встряхивайте без льда 15 секунд, чтобы взбить пену.",
        "Agite sem gelo durante 15 segundos para formar espuma.",
      ],
      [
        "Add ice and shake again until cold.",
        "Добавьте лёд и снова встряхните до охлаждения.",
        "Junte gelo e volte a agitar até arrefecer.",
      ],
      strain,
    ],
  },
  "blue-hawaii": {
    name: "Blue Hawaii",
    art: "blue-hawaii.webp",
    glass: "Hurricane",
    method: shake,
    ingredients: [
      [30, plainRum],
      [30, vodka],
      [20, blue],
      [20, syrup],
      [20, lemon],
      [120, pineapple],
    ],
    description: [
      "A bright blue tropical drink with pineapple, lemon and orange liqueur.",
      "Ярко-синий тропический коктейль с ананасом, лимоном и апельсиновым ликёром.",
      "Um cocktail tropical azul com ananás, limão e licor de laranja.",
    ],
    steps: [iceGlass, mix, overIce],
  },
  "strawberry-daiquiri": {
    name: "Strawberry Daiquiri",
    art: "strawberry-daiquiri.webp",
    glass: "Margarita",
    method: blend,
    ingredients: [
      [60, ["White rum", "Светлый ром", "Rum branco"]],
      [30, lime],
      [40, syrup],
      [
        null,
        ["Fresh strawberries", "Свежая клубника", "Morangos frescos"],
        ["100 g", "100 г", "100 g"],
      ],
      [
        null,
        ["Ice", "Лёд", "Gelo"],
        ["A few cubes", "Несколько кубиков", "Alguns cubos"],
      ],
    ],
    description: [
      "Fresh strawberries and lime blended into a smooth frozen daiquiri.",
      "Густой ледяной дайкири со свежей клубникой и лаймом.",
      "Um daiquiri gelado e aveludado com morangos frescos e lima.",
    ],
    steps: [
      [
        "Hull the strawberries and add them to the blender with the rum, lime juice and syrup.",
        "Удалите хвостики у клубники. Положите ягоды в блендер, влейте ром, сок лайма и сироп.",
        "Retire os pés dos morangos e coloque os frutos no liquidificador com o rum, o sumo de lima e o xarope.",
      ],
      [
        "Add a few ice cubes.",
        "Добавьте несколько кубиков льда.",
        "Junte alguns cubos de gelo.",
      ],
      slush,
      serveFrozen,
    ],
  },
  "electric-lemonade": {
    name: "Electric Lemonade",
    art: "electric-lemonade.webp",
    glass: "Highball",
    method: shake,
    ingredients: [
      [12, plainRum],
      [12, vodka],
      [12, gin],
      [12, ["Tequila", "Текила", "Tequila"]],
      [12, blue],
      [20, lemon],
      [null, "Sprite", ["To top up", "Долить", "A gosto"]],
    ],
    description: [
      "A sparkling blue lemonade with a punchy mix of spirits.",
      "Газированный лимонад насыщенного синего цвета с крепкой основой.",
      "Uma limonada azul com gás e uma mistura intensa de destilados.",
    ],
    steps: [
      iceGlass,
      [
        "Shake the spirits, blue curaçao and lemon juice with ice. Leave the Sprite out of the shaker.",
        "Встряхните крепкий алкоголь, блю кюрасао и лимонный сок со льдом. Спрайт в шейкер не добавляйте.",
        "Agite os destilados, o curaçau azul e o sumo de limão com gelo, sem o Sprite.",
      ],
      overIce,
      [
        "Top up with Sprite and stir gently.",
        "Долейте спрайт и аккуратно перемешайте.",
        "Complete com Sprite e mexa devagar.",
      ],
    ],
  },
  "grizzly-bear": {
    name: "Grizzly Bear",
    art: "grizzly-bear.webp",
    glass: "Old Fashioned",
    method: shake,
    ingredients: [
      [20, ["Amaretto", "Амаретто", "Amaretto"]],
      [20, ["Coffee liqueur", "Кофейный ликёр", "Licor de café"]],
      [20, "Jägermeister"],
      [50, ["Milk", "Молоко", "Leite"]],
    ],
    description: [
      "A creamy mix of coffee and almond with a herbal finish.",
      "Нежный молочный коктейль с кофе, миндалём и травяным послевкусием.",
      "Uma mistura cremosa de café e amêndoa com um final de ervas.",
    ],
    steps: [iceGlass, mix, overIce],
  },
  "pina-colada": {
    name: "Piña Colada",
    art: "pina-colada.webp",
    glass: "Hurricane",
    method: blend,
    ingredients: [
      [40, plainRum],
      [40, ["Coconut cream", "Кокосовые сливки", "Creme de coco"]],
      [120, pineapple],
      [
        20,
        [
          "Simple syrup (optional)",
          "Сахарный сироп (по желанию)",
          "Xarope de açúcar (opcional)",
        ],
      ],
    ],
    description: [
      "Creamy coconut and ripe pineapple blended with rum and ice.",
      "Нежные кокосовые сливки, спелый ананас и ром, взбитые со льдом.",
      "Creme de coco e ananás maduro batidos com rum e gelo.",
    ],
    steps: [
      [
        "Combine the rum, coconut cream and pineapple juice in a blender.",
        "Влейте ром, кокосовые сливки и ананасовый сок в блендер.",
        "Junte o rum, o creme de coco e o sumo de ananás no liquidificador.",
      ],
      [
        "Add syrup only if the pineapple isn’t sweet enough.",
        "Добавьте сироп, только если ананас недостаточно сладкий.",
        "Adicione o xarope apenas se o ananás não for suficientemente doce.",
      ],
      [
        "Add crushed ice and blend until creamy.",
        "Добавьте дроблёный лёд и взбейте до кремовой текстуры.",
        "Junte gelo picado e triture até ficar cremoso.",
      ],
      serveFrozen,
    ],
  },
};
