import type { Explica } from './explica'

/** q: [por qué es la correcta, por qué no la 2.ª opción, por qué no la 3.ª] · g: huecos · o: frases para ordenar */
export const EX_A2: Record<string, Explica> = {
  'do-does': {
    q: [
      ["Con he, she o it, la pregunta empieza por **Does**. Ese **does** ya lleva la «s» de tercera persona, así que el verbo se queda en su forma normal: **work**. Orden: Does + persona + verbo.", "La «s» está dos veces: en **does** y en **works**. Solo se pone una, y se la queda **does**.", "**Do** es para I, you, we y they. Con **he** (él) hace falta **does**."],
      ["**Tired** (cansado) es un adjetivo, y los adjetivos van con **to be**. Para preguntar con **to be** basta con darle la vuelta: **You are tired** → **Are you tired?**", "**Do** se usa cuando hay un verbo de acción (**Do you work?**). Aquí no lo hay: «cansado» no es una acción, es cómo estás.", "**Does** acompaña a verbos de acción y además solo va con he, she o it. Aquí hay un adjetivo y la persona es **you**."],
      ["Palabra por palabra es «¿qué haces?», pero en presente simple habla de lo habitual: lo que haces en la vida, o sea, tu trabajo. Se contesta **I'm a teacher** o **I work in a shop**.", "Para lo que haces en este momento se usa la forma en -ing: **What are you doing?**", "«¿Cómo estás?» es **How are you?** Empieza por **how** (cómo), no por **what** (qué)."],
      ["Para decir que no en presente ponemos **don't** delante del verbo: **I don't know**. En inglés no se traduce el «lo»: se queda en «no sé». **Don't** es la forma corta de **do not**."],
      ["El orden es: palabra interrogativa (**Where**) + **do** + persona (**you**) + verbo (**live**). Sin **do** la pregunta está coja: «Where you live?» es un error muy típico."],
    ],
    g: [
      "«¿Juega él al fútbol?» Con **he** se pregunta con **Does**. **Do** es para I, you, we y they. **Is** no sirve porque **play** es una acción, y las acciones preguntan con do o does.",
      "«No entiendo.» Con **I** se niega con **don't** + verbo. **Doesn't** es para he, she e it. Y **not** solo no basta: necesita **do** delante.",
      "«¿Le gusta el té?» Como ya está **Does**, el verbo va sin «s»: **like**. **Likes** repetiría la «s», y **liking** no puede ir detrás de does.",
    ],
    o: [
      "«¿Dónde vives?» Primero la palabra interrogativa, luego **do**, después la persona y al final el verbo.",
      "«No le gusta el pescado.» Persona + **does not** + verbo sin «s» + lo demás.",
      "«¿Hablan español?» En las preguntas, **Do** va el primero, antes de la persona.",
    ],
  },
  'present-continuous': {
    q: [
      ["Lo que pasa en este mismo momento se dice con **to be** + verbo en -ing: **I'm eating** = «estoy comiendo». Hacen falta las dos piezas.", "**I eat** habla de costumbres («como fruta todos los días»), no de lo que haces ahora.", "Falta **to be**. El -ing solo no funciona: tiene que ser **I am eating** o **I'm eating**."],
      ["**Usually** (normalmente) indica costumbre, y las costumbres van en presente simple: **I work**. Además, **usually** se coloca justo antes del verbo.", "**I'm working** es «estoy trabajando ahora», y aquí hablamos de una costumbre. Además, **usually** está mal colocado.", "**Working** necesita **am** delante. Y aunque lo llevara, para una costumbre se usa **I work**."],
      ["«Esperar a alguien» es **wait for** + persona. Ese **for** va siempre, aunque en español digamos «a». Y como ocurre ahora, **I'm waiting**.", "Falta **for**. Después de **wait**, la persona siempre necesita esa palabrita.", "Traduce nuestro «a» por **to**, pero **wait** va con **for**."],
      ["En inglés la frase siempre necesita un sujeto. Para el tiempo se usa **it**, que aquí no se traduce. Después, **is** + **raining**, porque está pasando ahora."],
    ],
    g: [
      "«Está viendo la tele ahora.» **Now** (ahora) pide **is** + -ing. **Watches** sería una costumbre, y a **watching** le falta **is**.",
      "«¡Mira! Está nevando.» **Look!** avisa de que pasa delante de ti, así que **is snowing**. **Snows** sería «suele nevar», y **snowing** solo se queda sin **is**.",
      "«Quiero un móvil nuevo.» **Want** expresa un deseo, no una acción, y esos verbos (**want**, **like**, **know**) normalmente no se usan en -ing, aunque hables de ahora.",
    ],
    o: [
      "«¿Qué estás haciendo ahora?» En la pregunta, **are** se coloca antes de **you**. El momento (**now**) va al final.",
      "«Están jugando en el parque.» Persona + **are** + -ing + lugar.",
      "«Hoy no trabajo.» **Not** va justo detrás de **am**, y el momento (**today**) al final.",
    ],
  },
  salvavidas: {
    q: [
      ["**Slowly** es «despacio» y dice cómo se hace la acción de hablar. **More slowly** = «más despacio». Con **Can you…?** y **please** suena amable.", "**Late** significa «tarde», no «lento». Le estarías pidiendo que hablase «más tarde».", "Dice «eres rápido»: no pide nada y puede sonar a crítica."],
      ["Es una pregunta en presente sobre una cosa (it), así que necesita **does**: **What does** + palabra + **mean?** Y **mean** va sin «s», porque ya la lleva does.", "Falta **does**. Es la traducción directa del español («¿qué significa…?»), pero en inglés esa pregunta no se puede hacer sin él.", "**How is…?** pregunta cómo es o cómo está algo, no qué significa."],
      ["Pedir que lo repitan es lo más normal del mundo, también entre nativos. Así respondes a lo que de verdad te han preguntado y la charla sigue.", "Decir **yes** sin entender es arriesgado: puedes estar aceptando algo que no quieres.", "Cambiar al español corta la práctica, y la otra persona quizá no lo hable."],
      ["**Can you** + verbo sirve para pedir algo: «¿puedes…?». El verbo va sin **to**: **repeat**. **That** es «eso», lo que acaba de decir. Con **could** suena aún más educado."],
    ],
    g: [
      "«¿Puedes hablar más despacio?» Para decir cómo se hace algo se usa la forma en -ly: **slowly**. **Slow** describe cosas (**a slow car**), y **late** es «tarde».",
      "«¿Qué significa?» Con **does** en la pregunta, el verbo va sin «s»: **mean**. **Say to** es «decir a», que no encaja.",
      "«¿Cómo se dice cuchara?» Las palabras se dicen con **say**. **Tell** es contar algo a alguien, y **speak** es hablar un idioma.",
    ],
    o: [
      "«¿Puedes repetirlo, por favor?» **Can** + **you** + verbo + lo que pides. **Please** cierra la frase.",
      "«¿Qué significa?» Palabra interrogativa + **does** + **it** + verbo sin «s».",
      "«¿Puedes hablar más despacio?» Primero el verbo (**speak**) y después cómo (**more slowly**).",
    ],
  },
  'was-were': {
    q: [
      ["Con **they** (ellos), el pasado de **to be** es **were**. Regla rápida: **was** para I, he, she, it; **were** para you, we, they.", "**Was** es para una sola persona o cosa: I, he, she, it. **They** son varios.", "**Been** nunca va solo: necesita **have** delante (**they have been**)."],
      ["«Había» es **there was** si es una cosa y **there were** si son varias. Dos coches son varios: **there were two cars**.", "**Was** es para una sola cosa. Con **two cars** hay que usar **were**.", "«Haber» no se traduce con **had**. Para decir que algo existe o está se usa **there was** o **there were**."],
      ["**Ago** es «hace» y se pone detrás del tiempo, al revés que en español: **two days ago** = «dos días hace». Siempre mira al pasado.", "«Dentro de dos días» mira al futuro y se dice **in two days**.", "«Durante dos días» es una duración y se dice **for two days**."],
      ["**To be** pregunta sin **did**: basta con ponerlo antes de la persona. **You were** → **Where were you?** Con **you** siempre es **were**."],
    ],
    g: [
      "«Estábamos juntos en el colegio.» Con **we** (nosotros) va **were**. **Was** es para una sola persona, y **did** acompaña a otros verbos, no hace de «estar».",
      "«¿Estaba ella en la fiesta?» Con **she** va **was**, y al preguntar se pone delante. **To be** nunca usa **did**.",
      "«Había un problema.» Un problema es una sola cosa: **there was**. **Were** sería para varios, y «there had» no se usa para decir «había».",
    ],
    o: [
      "«¿Dónde estabas anoche?» **Where** + **were** + **you**, y el momento al final.",
      "«El hotel era muy barato.» Sujeto + **was** + **very** + adjetivo.",
      "«Había mucha gente allí.» **There were** abre la frase porque **people** es plural en inglés.",
    ],
  },
  'past-regular': {
    q: [
      ["Cuando el verbo acaba en consonante + **y**, la **y** cambia a **i** y se añade **-ed**: **study** → **studied**.", "Falta cambiar la **y** por **i**. La **y** solo se queda si delante hay vocal: **play** → **played**.", "Se ha perdido la **i**. La **y** no desaparece: se convierte en **i**."],
      ["El final -ed solo suena «-id» cuando el verbo acaba en **t** o **d**. **Want** acaba en **t**: «uóntid».", "**Work** acaba en «k», así que la «e» no suena: se dice «uerkt», en una sola sílaba.", "**Play** acaba en vocal, así que se dice «pleid», en una sola sílaba."],
      ["**Yesterday** (ayer) pide pasado. **Arrive** ya acaba en **e**, así que solo se le añade una **d**: **arrived**. Y es igual para todas las personas.", "**Arrives** es presente («llega»), y **yesterday** habla del pasado.", "La «s» de she solo existe en presente. En pasado no se añade nada más."],
      ["**Work** es regular: se le añade **-ed** y ya es pasado. El momento (**yesterday**) puede ir al final o al principio, pero nunca entre el verbo y lo demás."],
    ],
    g: [
      "«Tocó el piano una hora.» **Play** acaba en vocal + **y**, así que la **y** no cambia: **played**. **Play** sería presente, y además con **he** llevaría «s».",
      "«Estudié para el examen.» Consonante + **y** → **-ied**: **studied**. Las otras dos no existen: o no cambian la **y** o la pierden.",
      "«El autobús paró en la esquina.» Los verbos cortos que acaban en consonante + vocal + consonante doblan la última letra: **stop** → **stopped**.",
    ],
    o: [
      "«Llamé a mi madre ayer.» Persona + verbo + a quién + cuándo. El «a» de «a mi madre» no se traduce.",
      "«Vimos una película anoche.» Primero la acción y lo que vimos; el momento (**last night**) al final.",
      "«Estudió inglés en el colegio.» Persona + verbo + qué + dónde.",
    ],
  },
  'past-irregular': {
    q: [
      ["En las preguntas en pasado, **did** ya marca el pasado. Por eso el verbo vuelve a su forma normal: **eat**. Orden: **Did** + persona + verbo.", "El pasado aparece dos veces: en **did** y en **ate**. Con **did**, el verbo no cambia.", "Falta **did**, y «eated» no existe: **eat** es irregular y su pasado es **ate**."],
      ["**Buy** es irregular: **buy** → **bought**. Acaba en «-ought», que suena «ot».", "**Buy** no sigue la regla del -ed. «Buyed» no existe.", "**Brought** es el pasado de **bring** (traer). Truco: **bring** y **brought** llevan **r**; **buy** y **bought** no."],
      ["Para negar en pasado: **didn't** + verbo en su forma normal. El pasado ya está en **didn't**, así que va **see**, no **saw**.", "El pasado está repetido: en **didn't** y en **saw**. Solo se marca una vez.", "Falta **did**. En inglés **not** no puede negar solo a un verbo como **see**."],
      ["El pasado de **go** es **went**. Con **home** no se pone **to**: se dice **go home**, aunque sí **go to work** o **go to the beach**."],
      ["**Have** es irregular: su pasado es **had**, y sirve para todos: I had, she had, they had."],
    ],
    g: [
      "«¿Viste mi mensaje?» Después de **did**, el verbo va en su forma normal: **see**. **Saw** repetiría el pasado, y **seen** necesita **have**.",
      "«Se compró un coche nuevo el mes pasado.» El pasado de **buy** es **bought**. «Buyed» no existe, y **buy** es presente.",
      "«No salimos.» En pasado se niega con **didn't** + verbo: **didn't go**. No se dice «don't went» ni se usa **not** solo.",
    ],
    o: [
      "«¿Qué hiciste ayer?» El primer **did** marca la pregunta en pasado; el **do** del final es «hacer».",
      "«No vi el mensaje.» Persona + **did not** + verbo normal (**see**, no **saw**).",
      "«Fueron a la playa en coche.» Primero a dónde (**to the beach**) y luego cómo (**by car**).",
    ],
  },
  'going-to': {
    q: [
      ["Un plan decidido se dice con **to be** + **going to** + verbo. Son tres piezas y no puede faltar ninguna: **I'm** + **going to** + **study**.", "**I go to study** es presente: suena a «voy a estudiar» como costumbre, por ejemplo cada tarde a la biblioteca. Para un plan hace falta **I'm going to**.", "Faltan dos piezas: **am** delante y **to** detrás. Lo completo es **I'm going to study**."],
      ["Cuando ves señales claras de que algo va a pasar, se usa **going to**. El vaso ya se está inclinando: **It's going to fall!**", "El presente simple es para costumbres o verdades generales, no para avisar de algo que está a punto de pasar.", "**Fell** es pasado: «se cayó». Todavía no se ha caído."],
      ["**Gonna** es como suena **going to** cuando se habla rápido. En una charla o un mensaje a un amigo va bien, pero en un correo de trabajo queda descuidado.", "En un correo de trabajo conviene escribir la forma completa. **Gonna** es para hablar o para mensajes informales.", "No depende de la persona: se puede decir con todas. Depende de si la situación es formal o no."],
      ["En la pregunta, **are** pasa delante de **you**: **What are you going to do?** El último **do** es «hacer»."],
    ],
    g: [
      "«Va a viajar.» Con **she**, **to be** es **is**. **Are** es para you, we, they, y **does** no acompaña a going to.",
      "«Voy a darme una ducha.» Detrás de **going to** el verbo va siempre en su forma normal: **have**. Ni -ing ni pasado.",
      "«¿Van a venir?» La pista es **going to**: necesita **to be**, y con **they** es **are**. **Do** y **will** no se combinan con going to.",
    ],
    o: [
      "«Vamos a mudarnos de casa.» Persona + **are** + **going to** + verbo. **Move house** = mudarse.",
      "«¿Qué vas a hacer?» En la pregunta, **are** se adelanta a **you**.",
      "«Va a llover esta noche.» Para el tiempo se usa **it** como sujeto, y el momento va al final.",
    ],
  },
  will: {
    q: [
      ["Lo decides en este momento, al verla cargada. Las decisiones y ofrecimientos sobre la marcha van con **will**: **I'll help you** = «te ayudo».", "En español usamos el presente («te ayudo»), pero en inglés **I help you** sonaría a costumbre: «te ayudo normalmente».", "**Helped** es pasado: «te ayudé». Y todavía no lo has hecho."],
      ["Ya tienes los billetes, así que es un plan decidido de antes: **going to**. **Will** se reserva para lo que decides en el momento.", "Falta **am**: es **I'm going to fly**.", "Detrás de **will** el verbo va sin **to**. Y además, para un plan ya cerrado es mejor **going to**."],
      ["**Will not** se acorta de forma irregular: **won't**. Se pronuncia «uóunt».", "**Want** es «querer» y se parece mucho, pero es otra palabra: «no quiero» es **I don't want**.", "**Was not** se acorta **wasn't** y es pasado. **Won't** es futuro."],
      ["Es una promesa, así que va con **will**: **I will call you** o **I'll call you**. Fíjate en que **you** (te) va detrás del verbo, no delante como en español."],
    ],
    g: [
      "«La bolsa pesa. — Te ayudo.» Te ofreces en el momento: **I'll** (I will). Ni **I'm help** ni «I am help» son posibles: **to be** no va con un verbo en su forma normal.",
      "«No vendrá, está enfermo.» Es futuro: **won't** (will not). Con **he** nunca va **don't**, y «willn't» no existe.",
      "«Creo que hará sol.» Detrás de **will** el verbo va en su forma normal, y la de is, am y are es **be**.",
    ],
    o: [
      "«Te llamaré luego.» Persona + **will** + verbo + a quién + cuándo.",
      "«No llegará tarde.» **Not** va entre **will** y **be**. «Llegar tarde» es **be late**.",
      "«Creo que irá bien.» **I think** abre la frase y lo demás sigue el orden normal: **it** + **will** + **be**.",
    ],
  },
  quedar: {
    q: [
      ["**Sounds good** es «suena bien», la forma más natural de aceptar un plan. Es la versión corta de **That sounds good**.", "Se queda a medias: dice «¡suena!», pero no cómo. Falta **good** o **great**.", "Dice algo como «soy buen sonido». Lo que suena bien es el plan, no tú."],
      ["**How about** termina en una preposición (**about**), y detrás de una preposición el verbo va siempre en -ing: **ordering**.", "Detrás de **about** no puede ir el verbo en su forma normal.", "Tampoco va **to**. El truco es: **How about** + -ing, siempre."],
      ["Así dices que te gusta la idea (**I'd love to**) y das un motivo (**but I'm busy**). Dices que no sin que nadie se sienta mal.", "**No** a secas suena muy cortante en inglés, más que en español.", "**I don't want** («no quiero») resulta brusco para rechazar una invitación."],
      ["**Let's** (**let us**) + verbo es «vamos a…»: sirve para proponer algo en grupo. El verbo va sin **to**: **Let's go**."],
    ],
    g: [
      "«¿Qué tal si vemos una peli?» Detrás de **about**, verbo en -ing: **watching**.",
      "«¡Vamos a la playa!» Para proponer algo a todos: **Let's** + verbo. **We're go** no es posible, y **Do go** sonaría a «ve, por favor».",
      "«¿Te gustaría venir?» **Would you like** siempre lleva **to** antes de un verbo: **to come**.",
    ],
    o: [
      "«¿A qué hora quedamos?» **What time** abre la pregunta, y **shall** va antes de **we**. **Shall we** sirve para proponer.",
      "«¿Quieres cenar?» **Do you want** + **to** + verbo. «Cenar» es **have dinner**.",
      "«Me encantaría, pero no puedo.» El **to** se queda solo porque el verbo ya se entiende por lo anterior.",
    ],
  },
  verguenza: {
    q: [
      ["No sabes la palabra, pero sí para qué sirve: «es una cosa para la lluvia». Te entienden y la conversación sigue. Quienes hablan bien idiomas lo hacen a diario.", "Si te quedas en silencio, la otra persona no puede ayudarte. Con una pista ya te entiende.", "Decirlo más alto no lo traduce. Es mejor describir la cosa con palabras que ya sabes."],
      ["**Let me think** es «déjame pensar». Llena el silencio y avisa de que vas a contestar.", "Mezcla **I am** con **stop** y no significa nada. Detrás de **I'm** no va un verbo en su forma normal.", "Lo correcto sería **Wait** o **Wait a second**. «Wait you» es una traducción palabra por palabra."],
      ["Con frases cortas hay menos sitio para equivocarse, y quien te escucha te sigue sin esfuerzo.", "En una frase larguísima es fácil perder el hilo y que no te entiendan.", "La frase perfecta no suele llegar, y mientras tanto la conversación avanza sin ti."],
      ["Está pasando en esta época de tu vida, así que va **I am** + -ing: **I'm learning**. Y los idiomas en inglés se escriben siempre con mayúscula: **English**."],
    ],
    g: [
      "«Déjame pensar.» Detrás de **let me** el verbo va en su forma normal, sin **to** y sin -ing: **think**.",
      "«Es una cosa para abrir botellas.» Para decir la finalidad con un verbo se usa **to**: **to open**. **For** iría con -ing: **for opening**.",
      "«¿Sabes lo que quiero decir?» Con **I** el verbo no lleva «s»: **mean**. Es una frase hecha muy útil.",
    ],
    o: [
      "«No sé la palabra.» Persona + **do not** + verbo + lo que no sabes.",
      "«Es una cosa para cortar papel.» **It is a thing** + **to** + verbo: la fórmula para describir lo que no sabes nombrar.",
      "«Déjame pensar un segundo.» **Let me** + verbo + **for** + tiempo.",
    ],
  },
  comparativos: {
    q: [
      ["Los adjetivos cortos se comparan con **-er**. Si acaban en **y**, esa **y** pasa a **i**: **easy** → **easier**.", "**More** es para los adjetivos largos (**more interesting**). **Easy** es corto: se usa -er.", "Falta cambiar la **y** por **i**."],
      ["«Mejor» es **better**, que es irregular, y el «que» de comparar es siempre **than**.", "«Más bueno» no se traduce así: **good** tiene su propia forma, **better**.", "El «que» de las comparaciones es **than**. **That** es otro «que» («creo que…»)."],
      ["**Interesting** es largo, y los adjetivos largos se comparan con **more** delante, sin cambiar la palabra.", "Los adjetivos largos no admiten -er.", "**Most** es «el más de todos». Para «más que otro» se usa **more**."],
      ["**Cheap** es corto: **cheaper** = «más barato». Y el «que» de comparar es **than**."],
    ],
    g: [
      "«Es mayor que su hermana.» **Old** es corto: **older**. «More old» no se usa, y **oldest** es «la mayor de todos».",
      "«Este ejercicio es más difícil que el anterior.» **Difficult** es largo: **more difficult**. **Most** sería «el más difícil de todos».",
      "«Hace más frío que ayer.» Después de **colder**, el «que» es **than**. **As** se usa en **as… as** (tan… como).",
    ],
    o: [
      "«Este hotel es más barato que aquel.» **That one** evita repetir «hotel».",
      "«Mi hermano es más alto que yo.» Detrás de **than** se dice **me**.",
      "«No hace tanto frío como ayer.» **Not as** + adjetivo + **as** = «no tan… como».",
    ],
  },
  superlativos: {
    q: [
      ["**Expensive** es largo, así que «el más» se forma con **the most** delante.", "El final **-est** es solo para adjetivos cortos: **the cheapest**.", "**More** compara dos cosas. Para «el más de todos» hace falta **most**."],
      ["Después de un superlativo, los lugares van con **in**: **in the world**, **in Spain**. En español decimos «del mundo», pero en inglés es **in**.", "«Mejor que» sería **better than**. Aquí está **the best**, que es «el mejor».", "**Best** no es «bueno»: es «el mejor», el grado más alto de **good**."],
      ["Comparas dos cosas entre sí y aparece **than**: eso pide el comparativo **better**. **The best** es para tres o más.", "**Best** es «el mejor de todos» y no puede ir con **than**.", "**The best** destaca a uno de un grupo. Aquí solo hay dos y los comparas con **than**."],
      ["**Bad** es irregular: **bad** (malo), **worse** (peor), **the worst** (el peor). El superlativo lleva **the** delante."],
    ],
    g: [
      "«Es el mejor restaurante de aquí.» Con **the** y un grupo entero: **best**. **Better** compara solo dos, y «most good» no existe.",
      "«La ciudad más grande de España.» Con lugares, el superlativo va con **in**, no con **of**.",
      "«El hotel más caro.» **The** + **most** + adjetivo largo. **More** sería solo «más caro que otro».",
    ],
    o: [
      "«Es el edificio más antiguo de la ciudad.» **The** + **oldest** + cosa + **in** + lugar.",
      "«¿Cuál es la opción más barata?» En la pregunta, **is** va detrás de **What**.",
      "«Es la mejor alumna de la clase.» **The best** + persona + **in the class**.",
    ],
  },
  cantidades: {
    q: [
      ["El tiempo en general no se puede contar («un tiempo, dos tiempos» no), así que va con **how much**. Lo que se cuenta de uno en uno va con **how many**.", "**How many** es para cosas contables: **how many hours** sí, **how many time** no.", "«How long of» no existe. Para la duración se dice **How long do we have?**, sin **time**."],
      ["Con **would you like** ofreces de forma amable, y al ofrecer se usa **some** (algo de), aunque sea una pregunta.", "**A few** es para cosas que se cuentan: **a few biscuits**. El café, como bebida, no se cuenta.", "Falta **do**, **many** no va con café y **want** suena directo para ofrecer algo."],
      ["En frases negativas, «nada de» es **any**: **I don't have any money**.", "**Some** es para frases afirmativas y ofrecimientos. En las negativas cambia a **any**.", "Son dos negaciones juntas: **don't** y **no**. En inglés solo se niega una vez."],
      ["**People** parece singular, pero es plural («personas»), y las personas se cuentan: **how many**."],
    ],
    g: [
      "«¿Cuánto azúcar quieres?» El azúcar no se cuenta por unidades: **how much**. «How lot» no existe.",
      "«No tengo amigos aquí.» La frase ya es negativa por **don't**, así que va **any**. **No** la negaría dos veces.",
      "«¿Me das un poco de agua?» Al pedir algo se usa **some**. **Many** y **a few** son para cosas que se cuentan, y el agua no.",
    ],
    o: [
      "«¿Cuánto dinero tienes?» **How much** y la cosa van juntos al principio; luego, la pregunta normal: **do you have**.",
      "«No hay muchas tiendas aquí.» **There are not** + **many** + cosas que se cuentan.",
      "«¿Quieres un poco de agua?» **Would you like** + **some** + lo que ofreces.",
    ],
  },
  'aeropuerto-hotel': {
    q: [
      ["Cuando un transporte se va sin ti, el verbo es **miss**. Su pasado es **missed**.", "**Lost** es perder un objeto porque no sabes dónde está: **I lost my keys**. El tren no lo has extraviado.", "**Forgot** es «olvidé». Dirías que te olvidaste del tren, no que se fue sin ti."],
      ["Cuando un aparato no funciona, se usa **work**: **doesn't work**. El aire acondicionado es **it**, por eso **doesn't** y no **don't**.", "En inglés, un **no** suelto no niega el verbo. Hace falta **doesn't**.", "**Isn't** no puede ir con **work** en su forma normal. O **doesn't work** o **isn't working**."],
      ["**Board** es «subir a bordo» y **pass**, el pase: el papel o código que enseñas para subir al avión.", "«Pasaporte» es **passport**. Se parece, pero es tu documento de identidad.", "Un billete de autobús es un **bus ticket**."],
      ["Lo más sencillo es **I have a reservation**. También vale **booking**, muy usado en el Reino Unido. No olvides **a**: en inglés hace falta."],
    ],
    g: [
      "«El vuelo lleva dos horas de retraso.» El tiempo va delante de **late**: **two hours late**. **Retarded** no significa «retrasado» en este sentido y es un insulto: evítala.",
      "«La tele no funciona.» Después de **doesn't**, el verbo va en su forma normal: **work**.",
      "«Estoy aquí de vacaciones.» Es una expresión fija: **on holiday**, siempre con **on**.",
    ],
    o: [
      "«Tengo una reserva para dos noches.» Lo que tienes y, después, **for** + tiempo.",
      "«¿A qué hora es el desayuno?» **What time** + **is** + lo que preguntas. No se traduce el «a».",
      "«Mi maleta no está aquí.» **Not** va detrás de **is**.",
    ],
  },
  medico: {
    q: [
      ["En inglés el resfriado «se tiene»: **have a cold**. Aquí **cold** es un nombre, por eso lleva **a**.", "**I'm cold** es «tengo frío». Sin **a** y con **to be**, habla de la temperatura.", "Falso amigo: **constipated** es «estreñido», no «constipado»."],
      ["**Should** es «deberías» y va seguido del verbo en su forma normal: **rest**.", "Después de **should** nunca va **to**.", "Después de **must** tampoco va **to**. Además, **must** es una obligación fuerte, no un consejo."],
      ["Lo que duele es el sujeto: **My feet hurt** = «mis pies duelen». **Feet** es plural, así que el verbo no lleva «s».", "La «s» es para una sola cosa: **my foot hurts**. **Feet** son dos.", "Es el orden español. En inglés empieza la parte que duele: **My feet**…"],
      ["Hay dos formas igual de buenas. **I have a headache**: dolor de cabeza en una palabra, con **a**. **My head hurts**: la cabeza es el sujeto y el verbo lleva «s»."],
    ],
    g: [
      "«Deberías descansar.» **Should** no cambia nunca: ni lleva **to** detrás ni «s».",
      "«Me duelen los pies.» **Feet** es plural de **foot**, así que **hurt** va sin «s».",
      "«Me duele la cabeza.» **Headache** es algo que se cuenta: necesita **a**. La palabra ya incluye el dolor, así que **pain** sobra.",
    ],
    o: [
      "«Deberías beber más agua.» **Should** + verbo sin **to** + lo demás.",
      "«Me duele mucho la garganta.» Empieza lo que duele, y **a lot** va al final.",
      "«No me encuentro muy bien.» Persona + **do not** + **feel** + cómo.",
    ],
  },
  escuchar: {
    q: [
      ["Al hablar rápido, **going to** se junta y suena «góna». Es lo mismo: **I'm gonna go** = **I'm going to go**.", "**Gone** es el participio de **go** («ido») y suena «gon», sin la «a» final.", "**Want to** dicho rápido es **wanna**, no gonna."],
      ["**Catch** es «atrapar» y también «pillar» lo que alguien dice. **I didn't catch that** = «no lo he pillado». Suena natural y educado.", "**Take** es «tomar» o «llevar»: no se usa para «entender lo que han dicho».", "Falta **didn't** o **can't**: **I no hear** no es correcto en inglés."],
      ["En inglés se pronuncian más fuerte las palabras con significado (nombres, verbos). Si cazas esas, entiendes el mensaje aunque pierdas el resto.", "Mientras traduces una palabra, te pierdes las cinco siguientes.", "Con subtítulos en español lees en vez de escuchar. Mejor en inglés, y luego sin ellos."],
      ["**Want to** dicho rápido suena «uóna» y a veces se escribe **wanna**. En textos serios, escribe **want to**."],
    ],
    g: [
      "**Wanna** es la forma hablada de **want to**: «querer» + verbo. También puede ser **want a**, pero lo más habitual es **want to**.",
      "«No he pillado eso.» Tras **didn't**, el verbo en su forma normal: **catch**. **Caught** ya es pasado, y **listened** además necesita **to**.",
      "«¿Has dicho quince?» Tras **did**, el verbo normal: **say**. **Tell** necesita decir a quién: **tell me**.",
    ],
    o: [
      "«Perdona, no lo he pillado.» **Sorry** abre, y luego persona + **did not** + verbo.",
      "«¿Quieres venir a casa?» **Want** + **to** + verbo. **Come over** = pasarse por casa de alguien.",
      "«Me tengo que ir ya.» **Have got to** = tener que. Dicho rápido es **I gotta go**.",
    ],
  },
}
