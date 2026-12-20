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
const drinks = {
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
};
