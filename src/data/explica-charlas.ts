/** Por qué suena bien o mal cada respuesta de las conversaciones, en el mismo orden que sus opciones. */
export const EX_TALKS: Record<string, string[][]> = {
  restaurante: [
    ["La pregunta empieza por **Do**, así que la respuesta corta usa el mismo verbo: **No, we don't**. Después dices lo que necesitas y lo cierras con **please**.", "**No have** traduce «no tenemos» tal cual, pero falta **do**: **We don't have one**. Y «personas» se dice **people**.", "Te preguntan si tienes reserva y contestas que posees dos mesas. Sería **Yes, for two**."],
    ["**I want** se entiende, pero en inglés suena a orden. Con **I'll have… please** pides lo mismo con educación.", "Decides ahora mismo qué pedir, y las decisiones del momento van con **will**: **I'll have**. Es la fórmula típica de los restaurantes.", "**I have** es «tengo»: parece que ya tienes el pescado en la mesa. Falta **will**."],
    ["**How would you like your steak?** pregunta el punto de la carne. **Medium** es «al punto», **rare** «poco hecha» y **well done** «muy hecha».", "Parece que preguntan si te gusta, pero **How would you like…?** pregunta cómo lo quieres.", "**Half** es «mitad»: pedirías medio filete. «Al punto» es **medium**."],
    ["Las palabras existen, pero juntas así no dicen nada. Di **Everything is fine, thanks**.", "Contestas que sí, das un detalle (**delicious**) y agradeces. Queda muy natural.", "**Good for eating** significa «bueno para comer». ¡Dirías que tú eres comestible!"],
    ["**Just** es «solo», y **bill** es la cuenta del restaurante (en EE. UU., **check**). Breve y educado.", "Falso amigo: **account** es una cuenta de banco o de usuario. La del restaurante es **bill**.", "**No more** y **nothing** niegan dos veces. En inglés basta con una: **Nothing else, thanks**."],
  ],
  hotel: [
    ["«Hay un problema con…» es **There's a problem with…** Presentas el tema con calma y sin acusar a nadie.", "«Hay» no se dice con **have**. Para decir que algo existe se usa **there is**.", "Dice «mi habitación es problema». Necesitas **There's a problem with** my room."],
    ["Cuando un aparato no funciona se usa **work**. La ducha es **it**: **doesn't work**.", "**No** suelto no niega un verbo en inglés. Hace falta **doesn't** + **work**.", "Sobra **me**. En español decimos «no me funciona», pero en inglés solo **It isn't working**."],
    ["**Yesterday** es ayer, y te hablan de dentro de un rato. Además, **go** tendría que ser **went**.", "Explicas tu plan con **I'm going out** y propones una solución con **Could I…?**, muy educado.", "Se entiende, pero suena a enfado. Con una propuesta consigues más."],
    ["Aquí **free** no es «gratis», sino «libre». La habitación está disponible, no es un regalo.", "**Thank you for** + lo que agradeces. Aquí **your help** es un nombre, así que va tal cual.", "Detrás de **for**, un verbo va en -ing: **for helping me**. O usa el nombre: **for your help**."],
  ],
  'nueva-amistad': [
    ["**Nice to meet you** es «encantado» la primera vez que ves a alguien. Y al decir de quién eres amigo, das tema para seguir.", "Conocer a alguien por primera vez es **meet**, no **know**. Y «me llamo» se dice **I'm…** o **My name is…**", "No te presentas ni preguntas nada: dejas a la otra persona sin saber cómo seguir."],
    ["**How long** pregunta cuánto tiempo. Tres años es una duración: **for three years**. Además, añades un dato que da conversación.", "**Since** necesita el momento de inicio: **since 2022**. Con una duración va **for**.", "**Ago** señala un momento terminado, pero la sigues conociendo. Di **I've known her for three years**."],
    ["**I'm fine** contesta a **How are you?** Aquí te preguntan a qué te dedicas.", "**What do you do?** pregunta por tu trabajo. Con las profesiones se pone **a**: **a designer**. Y devuelves la pregunta.", "Falta **a**. En español decimos «soy diseñador», pero en inglés es **I'm a designer**."],
    ["Contestas con humor y haces una pregunta. **Terrible at** = «fatal en». **Tips** son consejos.", "**Like** necesita decir qué te gusta: **I like it**. En inglés no se puede dejar en el aire.", "**Cooking** solo no funciona como verbo. Sería **I cook very well**."],
  ],
  medico: [
    ["La fiebre empezó el lunes y sigue: **I've had**. Como das el momento de inicio, va **since**.", "**I have** es solo ahora. Si empezó antes y continúa, hace falta **I've had**. Y se dice **a fever**.", "**I'm hot** es «tengo calor» y también puede sonar a «soy atractivo». La fiebre es **a fever**."],
    ["Es el orden del español. En inglés la parte que duele va primero: **My throat hurts**.", "**My throat hurts** va en presente. **I've been coughing** cuenta que llevas un tiempo tosiendo.", "Falso amigo: **constipated** es «estreñido». Estar resfriado es **have a cold**."],
    ["**Painkillers** son analgésicos: «pastillas que matan el dolor». **Just** aclara que nada más.", "**Drugs** puede sonar a drogas ilegales. Di **medication** o **medicine**.", "Te preguntan por medicamentos, y un médico no se «toma»."],
    ["**Have to** pregunta por la obligación: «¿tengo que quedarme en cama?». Con **do** delante, como cualquier pregunta.", "**Must** nunca lleva **to** detrás, y la pregunta sería **Must I rest?** Más natural: **Do I have to rest?**", "**Mustn't I…?** suena raro y antiguo. Para saber si puedes trabajar: **Can I work?**"],
  ],
  entrevista: [
    ["Resumes tu experiencia (**I've worked… for five years**, porque sigue) y añades algo de tu forma de ser. Justo lo que quieren oír.", "Si sigue hoy, es **I've worked**, no **I work**. Y cinco años es una duración: **for**.", "Está bien dicho, pero en una entrevista **Tell me about yourself** se refiere a tu perfil profesional."],
    ["La expresión es **good at**, no «good in». Además, «en todo» no demuestra nada: mejor algo concreto.", "**Good at** + -ing. Mantener la calma bajo presión es concreto y útil en cualquier puesto.", "**Strong** se entiende como fuerza física. Te preguntan por tu mejor cualidad."],
    ["Nadie es perfecto, y decirlo suena a esquivar la pregunta. Mejor algo real y qué haces para mejorar.", "Reconoces algo real y enseguida cuentas qué haces para mejorarlo. **Find… hard** = «se me hace difícil».", "**Lazy** es un adjetivo, así que va sin **a**. Y confesar que eres vago no te ayuda."],
    ["Parece falta de interés. Lleva siempre una o dos preguntas preparadas.", "**What does… look like?** pregunta cómo es algo. Muestra que te interesa el día a día.", "Falta **do**: **How many holidays do I have?** Y es mejor dejar las vacaciones para más adelante."],
  ],
  reunion: [
    ["Un «imposible» a secas cierra la puerta. Mejor explicar el problema y dejar margen.", "**I see your point** reconoce lo que piden. **Would be quite tight** avisa de que vas justo de tiempo sin decir un «no» rotundo.", "**Until** es para algo que dura. La fecha límite es **by**: **by Monday**. Y los días van sin **the**."],
    ["Negocias con una hipótesis: **If** + pasado (**removed**) + **could**. Suena a propuesta, no a exigencia.", "Detrás de **if** no va **would** en una condición como esta: **If you removed the video, we could…**", "La frase necesita sujeto: **It's OK**. Y conviene dejar claro a qué dices que sí."],
    ["**Don't** y **nothing** niegan dos veces: sería **I don't know anything**. Además, da poca confianza.", "**Get back to you** = «te digo algo». Y con **by tomorrow** das un plazo concreto.", "Si dices a quién, usa **tell**: **I'll tell you tomorrow**. **Say** no lleva la persona pegada."],
    ["**To sum up** = en resumen. Repites lo acordado para que nadie se confunda. **Wrap up** = ir terminando.", "Falso amigo: **to resume** es reanudar. Dirías que seguís, justo cuando queréis acabar.", "**Let's** va con el verbo sin **to**: **Yes, let's finish**."],
  ],
  debate: [
    ["**Agree** es un verbo, no un adjetivo. Se niega con **don't**: **I don't agree**.", "**To some extent** = «hasta cierto punto». Le das parte de razón y añades tu motivo: echarías de menos a la gente (**miss**).", "Es gramaticalmente correcto, pero tan seco que parece un ataque. Suaviza con **I see your point, but…**"],
    ["Reconoces que tiene razón y luego matizas con **Although** («aunque») y una frase completa.", "**Despite** va con un nombre o con -ing: **Despite reading…** Con frase completa se usa **although**.", "El tiempo se «malgasta» con **waste**, no con **lose**. Y «vida» es **life**; **live** es «vivir»."],
    ["**If I had slept** habla del pasado y **will** del futuro real: no encajan. Sería **If I slept more, I'd be happy**.", "Imaginas algo que no es real ahora: **If** + pasado (**worked**) + **would** (**I'd sleep**).", "«Preferiría» es **I'd rather** + verbo sin **to**: **I'd rather sleep**."],
    ["Ni sí ni no: **it depends on**. **Let's say** («digamos que») le da un toque simpático.", "En inglés se depende «sobre»: **depend on**. **Of** es la traducción directa del español.", "**Come round to an idea** es dejarse convencer, no ir a casa de nadie."],
  ],
}
