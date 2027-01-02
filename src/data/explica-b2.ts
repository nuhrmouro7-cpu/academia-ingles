import type { Explica } from './explica'

export const EX_B2: Record<string, Explica> = {
  'tercer-condicional': {
    q: [
      ["Imaginas un pasado que no ocurrió. Con **if**: **had** + participio (**had had**). El resultado: **would have** + participio (**would have bought**). El doble **had** es normal: el primero es «haber» y el segundo, «tener».", "Está bien formada, pero significa «si tuviera dinero, lo compraría»: habla de ahora, no de un pasado que ya no se puede cambiar.", "Las piezas están cambiadas de sitio: **would have** va en el resultado, nunca detrás de **if**."],
      ["Detrás viene un participio (**known**), así que **'d** es **had**: «si lo hubiera sabido».", "Detrás de **would** iría **know**, no **known**. Además, **would** no va detrás de **if**.", "**Did** no se acorta así ni va con participio."],
      ["La condición es pasada (no te mudaste), pero el resultado es de ahora: **every day now**. Para el presente imaginario, **would** + verbo.", "**Would have spoken** hablaría del pasado, y aquí pone **now**.", "**Will** es para algo posible de verdad, y esto es imaginario."],
      ["«Habría ayudado» es **would have helped**. Detrás de **would**, siempre **have**, nunca **had**."],
    ],
    g: [
      "«Si hubiera estudiado más, habría aprobado.» Detrás de **if**: **had** + participio. **Would** va solo en el resultado.",
      "«Habríamos cogido el tren.» Detrás de **have** va el participio: **caught**. «Catched» no existe.",
      "«Si hubiera dormido bien, ahora no estaría cansado.» **Now** indica resultado presente: **wouldn't be**. **Won't** no encaja con algo imaginario.",
    ],
    o: [
      "«Si lo hubiera sabido, habría llamado.» **If** + **had** + participio; luego **would have** + participio.",
      "«¿Qué habrías hecho?» En la pregunta solo **would** pasa delante de la persona; **have done** va detrás.",
      "«Podría haber sido mucho peor.» **Could have been** + **much** + comparativo.",
    ],
  },
  wish: {
    q: [
      ["Después de **wish**, el verbo retrocede un tiempo para mostrar que no es real. «Ojalá supiera» habla de ahora, así que **can** pasa a **could**.", "**Can** es presente, y detrás de **wish** hay que dar un paso atrás: **could**.", "**Hope** es para cosas posibles y no lleva **could** así: **I hope I can cook**."],
      ["Te quejas de lo que hace otra persona y quieres que cambie: **wish** + persona + **would** + verbo.", "**Wish** no se usa así con **yesterday**. Para lamentar algo de ayer sería **I wish he had turned it down yesterday**.", "**Hope** expresa esperanza, no queja, y con **turned** la frase cambiaría de sentido."],
      ["El examen es mañana y puede salir bien: es posible. Para deseos posibles, **hope** + presente.", "**Wish** es para lo que no es real o es muy difícil, y no va con el presente **goes**.", "El examen es mañana, no ayer. Y **wish** hablaría de algo que no se cumplió."],
      ["Te arrepientes de algo del pasado: **wish** + **had** + participio. «Ojalá hubiera ido a la fiesta» (pero no fui)."],
    ],
    g: [
      "«Ojalá fuera más alto.» Deseo irreal sobre ahora: pasado. Con **to be** se prefiere **were**. Sobre uno mismo no se usa **would**.",
      "«Ojalá le hubiera dicho la verdad ayer.» Te lamentas del pasado: **had told**.",
      "«Espero que apruebes.» Es posible: **hope** + presente. **Wish** no va con **pass** en presente, y con **want** sería **I want you to pass**.",
    ],
    o: [
      "«Ojalá tuviera más tiempo libre.» **Wish** + pasado (**had**), aunque hables de ahora.",
      "«Ojalá hubiera estudiado más.» **Wish** + **had** + participio para lamentar el pasado.",
      "«Espero que tengas un buen viaje.» **Hope** + presente para buenos deseos posibles.",
    ],
  },
  deducciones: {
    q: [
      ["Con un abrigo en agosto, deduces que casi seguro tiene frío. **Must** expresa esa seguridad: «debe de tener frío».", "**Can't be** sería lo contrario: «es imposible que tenga frío».", "Detrás de **should** no va **to**, y además expresa consejo, no esta deducción."],
      ["«Puede que» es **might**. Como ya ha pasado, **might have** + participio (**lost**).", "Falta **have**: **lost** no puede ir justo detrás de **might**.", "**Must** indica casi seguridad y **lose** habla del presente. Aquí dudas sobre algo pasado."],
      ["**Should have** + participio es «deberías haber…»: reprocha algo que no ocurrió. No llamaste.", "Si hubieras llamado, no habría nada que reprochar.", "Para mañana sería **You should call tomorrow**."],
      ["Para decir «es imposible que», se usa **can't**, no «mustn't». **It can't be true** = «no puede ser verdad»."],
    ],
    g: [
      "«Las luces están apagadas. Deben de estar fuera.» La pista te da casi seguridad: **must**.",
      "«No puede haberlo hecho: estaba conmigo.» Tienes una prueba de que no: **can't have**. **Mustn't** significa prohibición.",
      "«Debería haber venido antes.» Detrás de **have** va el participio de **come**, que es **come**. **Came** es el pasado.",
    ],
    o: [
      "«Ya se deben de haber ido.» **Must have** + participio, y **already** al final.",
      "«Me lo deberías haber dicho antes.» **Should have** + participio. **Me** va detrás del verbo.",
      "«Puede que esté en un atasco.» **Might be** + situación. **Stuck in traffic** = en un atasco.",
    ],
  },
  'estilo-indirecto': {
    q: [
      ["Al contar lo que alguien dijo, el verbo retrocede: **will** pasa a **would**. También cambian las personas: **I** → **she**, **you** → **me**.", "Detrás de **will** no va **helped**. Y además **will** debía pasar a **would**.", "Falta la idea de futuro: ella dijo «te ayudaré», no «te ayudo»."],
      ["**Tell** necesita a quién se lo dices, justo detrás: **told me**. **Say** no.", "Con **say** la persona no va pegada: sería **said to me**. Y «decir la verdad» es siempre **tell the truth**.", "Falta la persona y sobra el **to** del final."],
      ["Una pregunta de sí o no se cuenta con **if** («si»). Después va el orden normal, persona y verbo, y el verbo retrocede: **are** → **was**.", "Falta **if**, y **was I** es orden de pregunta. Al contarla deja de ser pregunta.", "El **if** está bien, pero después va la persona antes del verbo: **I was**."],
      ["Para contar una petición: **ask** + persona + **to** + verbo. «Me pidió que esperara» = **She asked me to wait**."],
    ],
    g: [
      "«Me dijo que estaba enfermo.» Va la persona justo detrás (**me**), así que **told**. Con **said** haría falta **to me**.",
      "«Me preguntó qué hora era.» Al contarla ya no es pregunta: primero **it** y luego **was**.",
      "«Me dijo que no lo tocara.» La orden negativa se cuenta con **not to** + verbo.",
    ],
    o: [
      "«Me preguntó dónde trabajaba.» Después de **where**, orden normal: persona y verbo, sin **did**.",
      "«Me dijo que no me preocupara.» **Told** + persona + **not to** + verbo.",
      "«Dijeron que llegarían tarde.» **Will** pasa a **would** al contarlo.",
    ],
  },
  'phrasal-verbs': {
    q: [
      ["**Run out of** = quedarse sin algo. Las tres palabras funcionan como una sola. Aquí **run** es participio: **we have run**.", "La partícula es **out**, no «off». Cambiar esa palabrita cambia todo el significado.", "**Give up** es «rendirse» o «dejar de»: no sirve para decir que algo se acaba."],
      ["**Let down** es «fallar» o «decepcionar» a alguien. No se traduce palabra por palabra.", "Así suena palabra por palabra, pero en los phrasal verbs el significado suele ser otro.", "«Dejar pasar» sería **let me through** o **let me in**."],
      ["**Pick up** se puede separar. Cuando usas un pronombre (**it**, **them**), va obligatoriamente en medio: **Pick it up**.", "Con un nombre vale de las dos formas (**pick up the phone**), pero con **it** no puede ir al final.", "El pasado se marca en el verbo: **picked up**. La partícula no cambia nunca."],
      ["**Give up** = rendirse. **Never give up!** es «¡nunca te rindas!»."],
    ],
    g: [
      "«¿Puedes cuidar de mi gato?» **Look after** = cuidar. **Look into** = investigar y **look up** = buscar información.",
      "«Intento dejar el azúcar.» **Give up** = dejar un hábito. **Give away** = regalar y **give off** = desprender (olor, calor).",
      "«Tengo que averiguar el precio.» **Find out** = averiguar. Con **up** y **off** no existe con ese sentido.",
    ],
    o: [
      "«Me llevo bien con mis vecinos.» **Get on with** = llevarse con. **Well** va en medio.",
      "«Nos hemos quedado sin café.» **Run out of** + lo que se acaba.",
      "«Apágalo, por favor.» Con **it**, el pronombre va entre **turn** y **off**.",
    ],
  },
  'cambiar-chip': {
    q: [
      ["**Huge** es «enorme»: ya lleva el «muy» dentro. Usar estas palabras en vez de **very** te hace sonar con más nivel.", "**Bigger** es «más grande que otra cosa»: compara, no intensifica.", "**Huge** ya es el máximo, así que no va con **very**. Para reforzarlo, **absolutely huge**."],
      ["En inglés las decisiones «se hacen» con **make**: **make a decision**. Son parejas fijas que conviene aprender juntas.", "**Take** se oye en inglés británico (**take a decision**), pero ese **of** sobra. Lo habitual es **make**.", "**Do** va con tareas: **do homework**. Con **decision** no se usa."],
      ["Si siempre usas lo que ya dominas, no avanzas. Proponte colar una o dos expresiones nuevas en cada charla.", "Repetir da seguridad, pero te deja en el mismo sitio.", "Parar unos meses hace perder soltura. Mejor poco y seguido."],
      ["**Exhausted** es «agotado», ya incluye el «muy». También valen **shattered** y **knackered** (coloquiales, británicas) y **drained**."],
    ],
    g: [
      "«Tengo que tomar una decisión.» La pareja fija es **make a decision**.",
      "«Estoy completamente agotado.» Las palabras extremas se refuerzan con **absolutely**, no con **very**.",
      "«¡Estás progresando mucho!» Se dice **make progress**, y **progress** va sin **a**.",
    ],
    o: [
      "«Siento que estoy estancado.» **I feel like** + frase completa. **Stuck** = atascado.",
      "«He tomado una decisión importante.» **Make** en participio: **made**. El adjetivo va antes del nombre.",
      "«Por fin estoy avanzando.» **Finally** va entre **am** y el verbo en -ing.",
    ],
  },
  'pasados-narrativos': {
    q: [
      ["Hay dos momentos pasados. Lo que ocurrió primero (la película empezó) va en **had** + participio; lo segundo (llegaste), en pasado simple.", "**Has started** conecta con el presente, y aquí todo es pasado. Hace falta **had**.", "**Was start** no es una forma posible: **was** no va con un verbo en su forma normal."],
      ["Falso amigo: **eventually** es «al final», «después de un tiempo».", "«Eventualmente» (de vez en cuando) sería **occasionally**.", "«A veces» es **sometimes**."],
      ["Una acción larga estaba en marcha (ver la tele) y otra corta la interrumpe (el ruido). La larga va con **was** + -ing.", "El orden es imposible: primero **was** y después **watching**.", "Detrás de **had** iría **watched**. Y ese tiempo diría que ya habías terminado de ver la tele."],
      ["Primero olvidaste la cartera y después te diste cuenta. Lo anterior lleva **had** + participio: **had forgotten**."],
    ],
    g: [
      "«Estaba cocinando cuando sonó el teléfono.» Acción larga interrumpida: **was cooking**.",
      "«Cuando llegamos, el tren ya se había ido.» Se fue antes de llegar: **had left**.",
      "«Al final todo salió bien.» **In the end** = al final, después de todo. **At the end** se usa con algo detrás: **at the end of the film**.",
    ],
    o: [
      "«Estaba durmiendo cuando llamaste.» Lo largo con **was** + -ing; lo que interrumpe, en pasado simple.",
      "«La película había empezado cuando llegamos.» Lo anterior, con **had** + participio.",
      "«De repente empezó a llover.» **All of a sudden** abre la frase y da emoción al relato.",
    ],
  },
  'futuros-avanzados': {
    q: [
      ["**By** marca una fecha límite: puedes entregarlo antes, pero no más tarde del lunes.", "**Until** es «hasta» y va con algo que dura: **I'll work until Monday**. Entregar es un solo momento.", "No se combinan **for** y **until**."],
      ["A esa hora estarás en plena acción: **will be** + -ing = «estaré volando».", "**I'll have flown** significa «ya habré volado»: a las cinco habría terminado.", "Faltan piezas: el futuro en marcha es siempre **will be** + -ing."],
      ["**About to** + verbo = estar a punto de. El verbo va en su forma normal: **cry**.", "Es «a punto de» traducido palabra por palabra. En inglés se dice **about to**.", "El orden es **about** + **to** + verbo, y sin -ing."],
      ["«Habré terminado» es **will have** + participio. Dice que a las seis ya estará hecho."],
    ],
    g: [
      "«A las diez estaré durmiendo.» En marcha a esa hora: **will be** + -ing.",
      "«Para 2030 habrán construido el puente.» **By** + fecha pide **will have** + participio: ya estará terminado.",
      "«¡Date prisa! El tren está a punto de salir.» **About to** + verbo. **Near** y **almost** no llevan **to** así.",
    ],
    o: [
      "«Habré terminado para el viernes.» **Will have** + participio + **by** + fecha límite.",
      "«Mañana a estas horas estaré volando.» **This time tomorrow** abre la frase y luego **will be** + -ing.",
      "«Estamos a punto de empezar.» Persona + **are** + **about to** + verbo.",
    ],
  },
  conectores: {
    q: [
      ["**Despite** es «a pesar de», y le sigue un nombre o un verbo en -ing: **Despite feeling ill**.", "**Although** es «aunque» y necesita una frase completa: **Although she felt ill**.", "**However** es «sin embargo»: va al empezar una frase nueva, con coma, no delante de **feeling**."],
      ["«A causa de» + nombre es **because of**. **The snow** es un nombre, no una frase.", "**Because** solo va con una frase completa: **because it was snowing**.", "**Therefore** es «por lo tanto»: introduce la consecuencia, no la causa."],
      ["**Although** + frase completa, coma y la otra frase. Con una sola palabra ya queda clara la oposición.", "**Although** y **but** juntos repiten la misma idea. Se usa uno u otro.", "**Despite** no va con frase completa. Sería **Despite the cold, we swam**."],
      ["**However** es «sin embargo». Suele abrir la frase y lleva coma detrás: **However, I like it**."],
    ],
    g: [
      "«Aunque estaba cansado, salí.» **I was tired** es una frase completa: **Although**.",
      "«Nos quedamos en casa por la tormenta.» **The storm** es un nombre: **because of**.",
      "«Es pequeño. Sin embargo, es muy céntrico.» Frase nueva y coma: **However**.",
    ],
    o: [
      "«Salimos a pesar de la lluvia.» **Despite** + nombre, sin **of**.",
      "«Aunque era tarde, nos quedamos.» **Although** + frase + la otra frase.",
      "«Llegamos tarde por el tráfico.» **Because of** + nombre.",
    ],
  },
  reuniones: {
    q: [
      ["Significa «déjame que lo mire y te digo». Reconoces que no lo sabes ahora, pero te comprometes a contestar.", "Es sincero, pero en una reunión suena a que no te importa. Falta decir que lo mirarás.", "Dice «devuélveme la pregunta», que no tiene sentido en inglés."],
      ["Falso amigo: **agenda** es la lista de temas de una reunión.", "El cuaderno donde apuntas tus citas es **diary** (británico) o **planner** (americano).", "El libro de direcciones es **address book**."],
      ["**Sum up** = resumir. **To sum up** es la forma habitual de cerrar una presentación.", "Falso amigo: **resume** es «reanudar», continuar después de una pausa.", "No existe como expresión. Di **to sum up** o **in short**."],
      ["Con **explain**, la persona siempre lleva **to**: **explain it to you**. No se dice «explain you»."],
    ],
    g: [
      "«Pasamos a la siguiente diapositiva…» **Move on to** = pasar a lo siguiente.",
      "«En resumen, fue un buen año.» **Sum up** = resumir. **Resume** es reanudar.",
      "«Perdona que interrumpa, pero no hay tiempo.» **Sorry to** + verbo en su forma normal.",
    ],
    o: [
      "«Déjame que lo mire y te digo.» **Get back to** alguien **on** un tema: cada palabrita tiene su sitio.",
      "«¿Puedo añadir una cosa?» **Just** suaviza la interrupción y va delante del verbo.",
      "«Me gustaría hablar de tres cosas.» **I would like to** + verbo + **about** + tema.",
    ],
  },
  expresiones: {
    q: [
      ["Es una frase hecha: no habla del tiempo, sino de que te encuentras flojo o algo enfermo.", "Palabra por palabra dice «debajo del tiempo», pero las expresiones no se traducen así.", "Para el mal tiempo se dice **the weather is bad**."],
      ["**It's not my cup of tea** = «no es lo mío». Una forma amable de decir que algo no te gusta.", "La expresión es fija: siempre **cup**. Si cambias una palabra, deja de funcionar.", "«No es mi plato» es la versión española. En inglés se dice con el té."],
      ["En español dependemos «de», pero en inglés es **depend on**. Siempre.", "Es la traducción directa de «de», y es un error muy habitual.", "**From** es «desde» y no va con **depend**."],
      ["**It's up to you** = «tú decides», «como quieras». Siempre con **to** + persona."],
    ],
    g: [
      "«Tú decides.» La expresión completa es **It's up to you**.",
      "«El examen estuvo chupado.» **A piece of cake** = pan comido. Es fija: no vale **part** ni **bit**.",
      "«En resumidas cuentas, ganamos.» **Long story short** resume una historia larga. **History** es la Historia, la asignatura.",
    ],
    o: [
      "«No es lo mío.» **It is not my** + **cup of tea**.",
      "«No me extraña que estés tan cansado.» **No wonder** + frase normal.",
      "«El examen fue pan comido.» Sujeto + **was** + **a piece of cake**.",
    ],
  },
  debatir: {
    q: [
      ["Primero reconoces la idea («entiendo lo que dices») y después das la tuya con **but**. Así nadie se pone a la defensiva.", "«Te equivocas» es correcto, pero muy directo: suena a ataque.", "Llama «estupidez» a su idea. Cierra el debate y ofende."],
      ["**Extent** es «grado» o «medida». **To some extent** = «hasta cierto punto»: estás de acuerdo solo en parte.", "«Extender» es **extend**, con **d**. Se parecen, pero es un verbo.", "«En exceso» es **too much** o **to excess**."],
      ["**Put** aquí es «expresar»: «déjame decirlo de otra forma». Muy útil cuando ves cara de duda.", "**Road** es una carretera. «De otra manera» es **another way**.", "Faltan piezas y **other** necesita un nombre detrás. Sería **I'll say it another way**."],
      ["**For example** y **for instance** significan lo mismo. Alternarlas evita repetirte."],
    ],
    g: [
      "«Hasta cierto punto, estoy de acuerdo.» Es **extent**, con **t**. **Extend** es el verbo «extender».",
      "«Entiendo lo que dices, pero…» **See** también es «entender». **Look** y **watch** son solo mirar.",
      "«Es justo al revés.» La expresión británica es **the other way round** (en EE. UU., **around**).",
    ],
    o: [
      "«Entiendo tu punto, pero no estoy de acuerdo.» Reconoces y luego discrepas. **Disagree** es verbo: sin **am**.",
      "«Déjame decirlo de otra forma.» **Let me** + verbo sin **to** + **it** + **another way**.",
      "«Hasta cierto punto estoy de acuerdo contigo.» El matiz va primero y luego **I agree with you**.",
    ],
  },
}
