const storyLines = [
    "Fred is a red fox. Meg is a sheep.",
    "Fred has a bike. Meg has a red kite.",
    "Fred and Meg go to the lake.",
    "Meg has a big bag of food: a cake, meat and a peach.",
    "Fred has a book and a rope.",
    "Meg can see a big green tree.",
    "Oh, no! The kite is in the tree!",
    "Fred can jump, but the tree is big.",
    "Meg has a plan.",
    "Fred can stand on Meg.",
    "Fred gets the kite.",
    "Meg and Fred grin.",
    "It is dark. The moon is up.",
    "Fred and Meg sit on the grass and eat the cake.",
    "A bee lands on the cake!",
    "“Buzz, buzz!”",
    "“Run, Fred! Run!”"
];
const edition = {
    "title":  "Fred and Meg — The Red Kite",
    "translation":  {
                        "paragraphs":  [
                                           "Фред — рыжий лисёнок. Мэг — овечка.",
                                           "У Фреда есть велосипед. У Мэг есть красный воздушный змей.",
                                           "Фред и Мэг отправляются к озеру.",
                                           "У Мэг большая сумка с едой: пирог, мясо и персик.",
                                           "У Фреда есть книга и верёвка.",
                                           "Мэг видит большое зелёное дерево.",
                                           "О нет! Воздушный змей застрял на дереве!",
                                           "Фред умеет прыгать, но дерево большое.",
                                           "У Мэг есть план.",
                                           "Фред может встать на спину Мэг.",
                                           "Фред достаёт воздушного змея.",
                                           "Мэг и Фред улыбаются.",
                                           "Стемнело. На небе появилась луна.",
                                           "Фред и Мэг сидят на траве и едят пирог.",
                                           "На пирог садится пчела!",
                                           "«Ж-ж-ж!»",
                                           "«Беги, Фред! Беги!»"
                                       ],
                        "title":  "Фред и Мэг — Красный воздушный змей"
                    },
    "scenes":  [
                   {
                       "image":  "scene_01_meet_fred_and_meg",
                       "alt":  "Фред с велосипедом и Мэг с красным змеем у озера",
                       "width":  1672,
                       "height":  941,
                       "groups":  [
                                      [
                                          0,
                                          1
                                      ],
                                      [
                                          1,
                                          2
                                      ],
                                      [
                                          2,
                                          3
                                      ]
                                  ]
                   },
                   {
                       "image":  "scene_02_picnic",
                       "alt":  "Мэг и Фред разложили угощение на берегу",
                       "width":  1672,
                       "height":  941,
                       "groups":  [
                                      [
                                          3,
                                          4
                                      ],
                                      [
                                          4,
                                          5
                                      ]
                                  ]
                   },
                   {
                       "image":  "scene_03_kite_in_tree",
                       "alt":  "Красный змей застрял в ветвях дерева",
                       "width":  1671,
                       "height":  941,
                       "groups":  [
                                      [
                                          5,
                                          6
                                      ],
                                      [
                                          6,
                                          7
                                      ]
                                  ]
                   },
                   {
                       "image":  "scene_04_fred_can_jump",
                       "alt":  "Фред подпрыгивает к змею, а Мэг смотрит",
                       "width":  1670,
                       "height":  941,
                       "groups":  [
                                      [
                                          7,
                                          8
                                      ],
                                      [
                                          8,
                                          9
                                      ]
                                  ]
                   },
                   {
                       "image":  "scene_05_teamwork",
                       "alt":  "Фред стоит на спине Мэг и достаёт змея",
                       "width":  1671,
                       "height":  941,
                       "groups":  [
                                      [
                                          9,
                                          10
                                      ],
                                      [
                                          10,
                                          11
                                      ],
                                      [
                                          11,
                                          12
                                      ]
                                  ]
                   },
                   {
                       "image":  "scene_06_under_the_moon",
                       "alt":  "Фред и Мэг едят пирог под луной",
                       "width":  1670,
                       "height":  941,
                       "groups":  [
                                      [
                                          12,
                                          13
                                      ],
                                      [
                                          13,
                                          14
                                      ]
                                  ]
                   },
                   {
                       "image":  "scene_07_run_fred",
                       "alt":  "Пчела садится на пирог, и друзья разбегаются",
                       "width":  1671,
                       "height":  941,
                       "groups":  [
                                      [
                                          14,
                                          15
                                      ],
                                      [
                                          15,
                                          16
                                      ],
                                      [
                                          16,
                                          17
                                      ]
                                  ]
                   }
               ],
    "wordAudio":  {
                      "a":  "assets/audio/words/a.wav",
                      "and":  "assets/audio/words/and.mp3",
                      "bag":  "assets/audio/words/bag.mp3",
                      "bee":  "assets/audio/words/bee.mp3",
                      "big":  "assets/audio/words/big.mp3",
                      "bike":  "assets/audio/words/bike.mp3",
                      "book":  "assets/audio/words/book.mp3",
                      "but":  "assets/audio/words/but.mp3",
                      "buzz":  "assets/audio/words/buzz.wav",
                      "cake":  "assets/audio/words/cake.mp3",
                      "can":  "assets/audio/words/can.mp3",
                      "dark":  "assets/audio/words/dark.wav",
                      "eat":  "assets/audio/words/eat.mp3",
                      "food":  "assets/audio/words/food.mp3",
                      "fox":  "assets/audio/words/fox.mp3",
                      "fred":  "assets/audio/words/fred.wav",
                      "gets":  "assets/audio/words/gets.wav",
                      "go":  "assets/audio/words/go.mp3",
                      "grass":  "assets/audio/words/grass.mp3",
                      "green":  "assets/audio/words/green.mp3",
                      "grin":  "assets/audio/words/grin.mp3",
                      "has":  "assets/audio/words/has.mp3",
                      "in":  "assets/audio/words/in.mp3",
                      "is":  "assets/audio/words/is.mp3",
                      "it":  "assets/audio/words/it.mp3",
                      "jump":  "assets/audio/words/jump.mp3",
                      "kite":  "assets/audio/words/kite.mp3",
                      "lake":  "assets/audio/words/lake.mp3",
                      "lands":  "assets/audio/words/lands.wav",
                      "meat":  "assets/audio/words/meat.mp3",
                      "meg":  "assets/audio/words/meg.wav",
                      "moon":  "assets/audio/words/moon.mp3",
                      "no":  "assets/audio/words/no.mp3",
                      "of":  "assets/audio/words/of.wav",
                      "oh":  "assets/audio/words/oh.wav",
                      "on":  "assets/audio/words/on.mp3",
                      "peach":  "assets/audio/words/peach.mp3",
                      "plan":  "assets/audio/words/plan.wav",
                      "red":  "assets/audio/words/red.mp3",
                      "rope":  "assets/audio/words/rope.mp3",
                      "run":  "assets/audio/words/run.mp3",
                      "see":  "assets/audio/words/see.mp3",
                      "sheep":  "assets/audio/words/sheep.mp3",
                      "sit":  "assets/audio/words/sit.mp3",
                      "stand":  "assets/audio/words/stand.mp3",
                      "the":  "assets/audio/words/the.mp3",
                      "to":  "assets/audio/words/to.wav",
                      "tree":  "assets/audio/words/tree.mp3",
                      "up":  "assets/audio/words/up.wav"
                  },
    "rules":  {
                  "magic-a":  [
                                  "A_E /eɪ/",
                                  "Конечная E молчит, а A произносит своё имя.",
                                  [
                                      "cake",
                                      "lake"
                                  ],
                                  "magic-a"
                              ],
                  "magic-i":  [
                                  "I_E /aɪ/",
                                  "Конечная E молчит, а I произносит своё имя.",
                                  [
                                      "bike",
                                      "kite"
                                  ],
                                  "magic-i"
                              ],
                  "magic-o":  [
                                  "O_E /əʊ/",
                                  "Конечная E молчит, а O произносит своё имя.",
                                  [
                                      "rope"
                                  ],
                                  "magic-o"
                              ],
                  "oo-long":  [
                                  "OO /uː/",
                                  "В этих словах OO звучит долго.",
                                  [
                                      "food",
                                      "moon"
                                  ],
                                  "oo-long"
                              ],
                  "oo-short":  [
                                   "OO /ʊ/",
                                   "В слове book OO звучит коротко.",
                                   [
                                       "book"
                                   ],
                                   "oo-short"
                               ],
                  "ee":  [
                             "EE /iː/",
                             "Две буквы EE дают один долгий звук.",
                             [
                                 "sheep",
                                 "see",
                                 "green",
                                 "tree",
                                 "bee"
                             ],
                             "ee-ea"
                         ],
                  "ea":  [
                             "EA /iː/",
                             "В этих словах две буквы EA дают один долгий звук.",
                             [
                                 "meat",
                                 "peach",
                                 "eat"
                             ],
                             "ee-ea"
                         ],
                  "sh":  [
                             "SH /ʃ/",
                             "S и H вместе дают звук /ʃ/.",
                             [
                                 "sheep"
                             ],
                             "sh"
                         ],
                  "ch":  [
                             "CH /tʃ/",
                             "C и H вместе дают звук /tʃ/.",
                             [
                                 "peach"
                             ],
                             "ch"
                         ],
                  "th-voice":  [
                                   "TH /ð/",
                                   "Произнеси TH с голосом.",
                                   [
                                       "the"
                                   ],
                                   "th-voice"
                               ],
                  "open":  [
                               "Открытый слог",
                               "В конце открытого слога гласная произносит своё имя.",
                               [
                                   "go",
                                   "no"
                               ],
                               "long-o"
                           ],
                  "closed":  [
                                 "Закрытый слог",
                                 "Согласная закрывает слог. Гласная звучит коротко.",
                                 [
                                     "red",
                                     "sit"
                                 ],
                                 "short-e"
                             ]
              },
    "marks":  {
                  "peach":  [
                                [
                                    1,
                                    2,
                                    "ea"
                                ],
                                [
                                    3,
                                    2,
                                    "ch"
                                ]
                            ],
                  "tree":  [
                               [
                                   2,
                                   2,
                                   "ee"
                               ]
                           ],
                  "kite":  [
                               [
                                   1,
                                   1,
                                   "magic-i"
                               ]
                           ],
                  "green":  [
                                [
                                    2,
                                    2,
                                    "ee"
                                ]
                            ],
                  "book":  [
                               [
                                   1,
                                   2,
                                   "oo-short"
                               ]
                           ],
                  "red":  [
                              [
                                  1,
                                  1,
                                  "closed"
                              ]
                          ],
                  "cake":  [
                               [
                                   1,
                                   1,
                                   "magic-a"
                               ]
                           ],
                  "meat":  [
                               [
                                   1,
                                   2,
                                   "ea"
                               ]
                           ],
                  "moon":  [
                               [
                                   1,
                                   2,
                                   "oo-long"
                               ]
                           ],
                  "sheep":  [
                                [
                                    0,
                                    2,
                                    "sh"
                                ],
                                [
                                    2,
                                    2,
                                    "ee"
                                ]
                            ],
                  "bike":  [
                               [
                                   1,
                                   1,
                                   "magic-i"
                               ]
                           ],
                  "see":  [
                              [
                                  1,
                                  2,
                                  "ee"
                              ]
                          ],
                  "no":  [
                             [
                                 1,
                                 1,
                                 "open"
                             ]
                         ],
                  "sit":  [
                              [
                                  1,
                                  1,
                                  "closed"
                              ]
                          ],
                  "rope":  [
                               [
                                   1,
                                   1,
                                   "magic-o"
                               ]
                           ],
                  "eat":  [
                              [
                                  0,
                                  2,
                                  "ea"
                              ]
                          ],
                  "food":  [
                               [
                                   1,
                                   2,
                                   "oo-long"
                               ]
                           ],
                  "go":  [
                             [
                                 1,
                                 1,
                                 "open"
                             ]
                         ],
                  "the":  [
                              [
                                  0,
                                  2,
                                  "th-voice"
                              ]
                          ],
                  "bee":  [
                              [
                                  1,
                                  2,
                                  "ee"
                              ]
                          ],
                  "lake":  [
                               [
                                   1,
                                   1,
                                   "magic-a"
                               ]
                           ]
              },
    "narration":  {
                      "src":  "assets/audio/story/fred-and-meg.mp3",
                      "titleStart":  0,
                      "duration":  57.672,
                      "starts":  [
                                     3.2865,
                                     7.666792,
                                     11.996875,
                                     15.217458,
                                     20.601083,
                                     23.449542,
                                     26.324833,
                                     30.203583,
                                     33.869167,
                                     35.781792,
                                     38.815917,
                                     40.922208,
                                     43.492167,
                                     46.630125,
                                     50.475167,
                                     53.011667,
                                     54.947708
                                 ]
                  },
    "reward":  {
                   "win":  "assets/audio/reward/win.mp3",
                   "fantastic":  "assets/audio/reward/fantastic.mp3",
                   "well-done":  "assets/audio/reward/well-done.mp3",
                   "wow":  "assets/audio/reward/wow.mp3"
               }
};
