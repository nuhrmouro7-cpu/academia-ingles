import type { Level } from './types'

/* ---------- Inglés de hoy ---------- */
export const DAILY: { en: string; es: string; use: string; ex: string; exEs: string }[] = [
  { en: 'Take your time.', es: 'Tómate tu tiempo.', use: 'Para que alguien no se agobie.', ex: 'Take your time, we\'re not in a hurry.', exEs: 'Tómate tu tiempo, no tenemos prisa.' },
  { en: 'It\'s worth it.', es: 'Merece la pena.', use: 'Cuando algo cuesta, pero compensa.', ex: 'The course is hard, but it\'s worth it.', exEs: 'El curso es difícil, pero merece la pena.' },
  { en: 'I\'m looking forward to it.', es: 'Tengo muchas ganas.', use: 'De algo que va a pasar.', ex: 'The trip is on Friday. I\'m looking forward to it!', exEs: 'El viaje es el viernes. ¡Qué ganas!' },
  { en: 'Never mind.', es: 'Da igual, déjalo.', use: 'Para quitarle importancia.', ex: 'Never mind, I found it.', exEs: 'Déjalo, ya lo he encontrado.' },
  { en: 'Help yourself!', es: '¡Sírvete!', use: 'Al ofrecer comida o bebida.', ex: 'There\'s cake. Help yourself!', exEs: 'Hay tarta. ¡Sírvete!' },
  { en: 'I can\'t be bothered.', es: 'Me da pereza.', use: 'Informal y muy británico.', ex: 'I can\'t be bothered to cook tonight.', exEs: 'Esta noche me da pereza cocinar.' },
  { en: 'That makes sense.', es: 'Tiene sentido.', use: 'Cuando entiendes una explicación.', ex: 'Oh, that makes sense now.', exEs: 'Ah, ahora tiene sentido.' },
  { en: 'Keep me posted.', es: 'Mantenme al tanto.', use: 'Para pedir noticias.', ex: 'Good luck with the interview. Keep me posted!', exEs: 'Suerte en la entrevista. ¡Ya me contarás!' },
  { en: 'I\'m on my way.', es: 'Voy de camino.', use: 'El mensaje de quien aún no ha salido de casa.', ex: 'I\'m on my way, five minutes!', exEs: 'Voy de camino, ¡cinco minutos!' },
  { en: 'Good for you!', es: '¡Bien por ti!', use: 'Para alegrarte por alguien.', ex: 'You passed? Good for you!', exEs: '¿Has aprobado? ¡Bien por ti!' },
  { en: 'It slipped my mind.', es: 'Se me pasó.', use: 'Cuando olvidas algo sin querer.', ex: 'Sorry I didn\'t call. It slipped my mind.', exEs: 'Perdona que no llamara. Se me pasó.' },
  { en: 'Let\'s call it a day.', es: 'Lo dejamos por hoy.', use: 'Al terminar de trabajar.', ex: 'It\'s late. Let\'s call it a day.', exEs: 'Es tarde. Lo dejamos por hoy.' },
  { en: 'I\'m fed up with it.', es: 'Estoy harto de esto.', use: 'Cuando ya no puedes más.', ex: 'I\'m fed up with the rain.', exEs: 'Estoy harta de la lluvia.' },
  { en: 'What a shame!', es: '¡Qué pena!', use: 'Ojo: shame aquí no es «vergüenza».', ex: 'You can\'t come? What a shame!', exEs: '¿No puedes venir? ¡Qué pena!' },
]
export const FRIENDS: { en: string; looks: string; means: string; real: string }[] = [
  { en: 'embarrassed', looks: 'embarazada', means: 'avergonzado', real: 'pregnant' }, { en: 'library', looks: 'librería', means: 'biblioteca', real: 'bookshop' },
  { en: 'carpet', looks: 'carpeta', means: 'alfombra, moqueta', real: 'folder' }, { en: 'actually', looks: 'actualmente', means: 'en realidad', real: 'currently' },
  { en: 'sensible', looks: 'sensible', means: 'sensato', real: 'sensitive' }, { en: 'to assist', looks: 'asistir', means: 'ayudar', real: 'to attend' },
  { en: 'exit', looks: 'éxito', means: 'salida', real: 'success' }, { en: 'large', looks: 'largo', means: 'grande', real: 'long' },
  { en: 'to realise', looks: 'realizar', means: 'darse cuenta', real: 'to carry out' }, { en: 'soap', looks: 'sopa', means: 'jabón', real: 'soup' },
  { en: 'to support', looks: 'soportar', means: 'apoyar', real: 'to put up with' }, { en: 'fabric', looks: 'fábrica', means: 'tela', real: 'factory' },
  { en: 'to pretend', looks: 'pretender', means: 'fingir', real: 'to intend' }, { en: 'rope', looks: 'ropa', means: 'cuerda', real: 'clothes' },
]

/* ---------- Conversaciones ---------- */
export interface Turn { them: string; es: string; options: [text: string, good: boolean, why: string][] }
export interface Talk { id: string; level: Level; title: string; place: string; who: string; icon: string; turns: Turn[] }
export const TALKS: Talk[] = [
  { id: 'restaurante', level: 'A2', title: 'Cenar fuera', place: 'Llegas a un restaurante en Londres.', who: 'Camarera', icon: 'cup', turns: [
    { them: 'Good evening! Do you have a reservation?', es: '¡Buenas noches! ¿Tienen reserva?', options: [['No, we don\'t. A table for two, please.', true, 'Claro y educado.'], ['No have. Two persons.', false, 'Falta el verbo do y se dice people: «No, we don\'t. Two people».'], ['Yes, I have two tables.', false, 'Eso dice que tienes dos mesas.']] },
    { them: 'Of course. Are you ready to order?', es: 'Claro. ¿Ya saben qué van a pedir?', options: [['I want fish.', false, 'Se entiende, pero suena brusco. Mejor «I\'ll have the fish, please».'], ['I\'ll have the fish, please.', true, 'Decides en el momento: will.'], ['I have the fish.', false, 'Parece que ya tienes el pescado.']] },
    { them: 'How would you like your steak? For the lady.', es: '¿Cómo quiere la carne? Para la señora.', options: [['Medium, please.', true, 'Medium = al punto.'], ['Yes, I like it.', false, 'Pregunta por el punto de la carne, no si te gusta.'], ['Half, please.', false, 'Al punto es medium.']] },
    { them: 'Is everything all right?', es: '¿Está todo bien?', options: [['All is well right.', false, 'No existe esa combinación.'], ['Yes, it\'s delicious, thank you.', true, 'La respuesta perfecta.'], ['Yes, I\'m good for eating.', false, 'Hablarías de ti como comida.']] },
    { them: 'Would you like anything else?', es: '¿Desean algo más?', options: [['Just the bill, please.', true, 'Corto y natural.'], ['The account, please.', false, 'Account es una cuenta de banco.'], ['No more nothing.', false, 'Doble negación. «Nothing else, thanks».']] },
  ] },
  { id: 'hotel', level: 'A2', title: 'Un problema en el hotel', place: 'La ducha de tu habitación no funciona.', who: 'Recepción', icon: 'bag', turns: [
    { them: 'Good morning. How can I help you?', es: 'Buenos días. ¿En qué puedo ayudarle?', options: [['There\'s a problem with my room.', true, 'Presentas el tema sin acusar.'], ['Have a problem my room.', false, '«Hay» es there is.'], ['My room is problem.', false, 'Falta there\'s a… with.']] },
    { them: 'Oh, I\'m sorry. What\'s wrong?', es: 'Vaya, lo siento. ¿Qué ocurre?', options: [['The shower doesn\'t work.', true, 'Las cosas «no trabajan».'], ['The shower no function.', false, 'No funciona = doesn\'t work.'], ['The shower isn\'t working me.', false, 'Sobra me.']] },
    { them: 'I can send someone at eleven. Is that OK?', es: 'Puedo enviar a alguien a las once. ¿Le va bien?', options: [['I go out at eleven yesterday.', false, 'Yesterday es ayer.'], ['I\'m going out at ten. Could I change rooms?', true, 'Explicas y propones una solución.'], ['It is not OK. Bad hotel.', false, 'Se entiende, pero cierra puertas.']] },
    { them: 'Let me check… Yes, room 305 is free.', es: 'Déjeme ver… Sí, la 305 está libre.', options: [['Free? I don\'t pay?', false, 'Aquí free es «disponible», no «gratis».'], ['Great, thank you for your help.', true, 'Cierras con amabilidad.'], ['Great, thank you for help me.', false, 'Tras for, -ing: «for helping me».']] },
  ] },
  { id: 'nueva-amistad', level: 'A2', title: 'Conocer a alguien', place: 'Una fiesta en casa de una amiga.', who: 'Chris', icon: 'users', turns: [
    { them: 'Hi! I don\'t think we\'ve met. I\'m Chris.', es: '¡Hola! Creo que no nos conocemos. Soy Chris.', options: [['Nice to meet you! I\'m a friend of Ana\'s.', true, 'Saludas y das un hilo para seguir.'], ['Nice to know you, I call me…', false, 'Al presentarse es meet, y «me llamo» es I\'m.'], ['Yes.', false, 'La conversación se muere aquí.']] },
    { them: 'Oh, cool! How long have you known her?', es: '¡Qué bien! ¿Cuánto hace que la conoces?', options: [['For three years. We work together.', true, 'For + duración, y añades un dato.'], ['Since three years.', false, 'Con duración, for.'], ['I know her three years ago.', false, 'Ago es para un momento terminado.']] },
    { them: 'Nice. So, what do you do?', es: 'Genial. ¿Y a qué te dedicas?', options: [['I\'m fine, thanks.', false, 'Eso responde a How are you?'], ['I\'m a designer. What about you?', true, 'Respondes y devuelves la pregunta.'], ['I\'m designer.', false, 'Las profesiones llevan a.']] },
    { them: 'I\'m a chef. Do you like cooking?', es: 'Soy chef. ¿Te gusta cocinar?', options: [['Yes, but I\'m terrible at it! Any tips?', true, 'Humor y pregunta: conversación viva.'], ['Yes, I like.', false, 'Falta it: «I like it».'], ['I cooking very well.', false, 'Falta el verbo: «I cook very well».']] },
  ] },
  { id: 'medico', level: 'B1', title: 'En el médico', place: 'Llevas varios días con fiebre.', who: 'Doctora', icon: 'heart', turns: [
    { them: 'Come in. What seems to be the problem?', es: 'Pase. ¿Qué le ocurre?', options: [['I\'ve had a fever since Monday.', true, 'Sigue ahora: perfecto + since.'], ['I have fever since Monday.', false, 'Pide perfecto: I\'ve had a fever.'], ['I\'m hot since Monday.', false, 'I\'m hot tiene otros significados…']] },
    { them: 'Do you have any other symptoms?', es: '¿Tiene algún otro síntoma?', options: [['Me hurts the throat.', false, 'La garganta es el sujeto: my throat hurts.'], ['My throat hurts and I\'ve been coughing.', true, 'Muy completo.'], ['I\'m constipated.', false, 'Eso es «estreñido». Resfriado: I have a cold.']] },
    { them: 'Are you taking any medication?', es: '¿Toma alguna medicación?', options: [['Just painkillers.', true, 'Painkillers = analgésicos.'], ['I take drugs.', false, 'Drugs puede sonar a otra cosa.'], ['Yes, I take a doctor.', false, 'No tiene sentido aquí.']] },
    { them: 'You should rest for a few days.', es: 'Debería descansar unos días.', options: [['Do I have to stay in bed?', true, 'Preguntas por la obligación.'], ['I must to rest?', false, 'Must va sin to.'], ['Mustn\'t I work?', false, 'Se entiende, pero lo natural es «Can I work?».']] },
  ] },
  { id: 'entrevista', level: 'B1', title: 'Entrevista de trabajo', place: 'Una videollamada con una empresa irlandesa.', who: 'Entrevistador', icon: 'work', turns: [
    { them: 'Thanks for joining. Tell me about yourself.', es: 'Gracias por conectarte. Háblame de ti.', options: [['I\'ve worked in sales for five years, and I love dealing with people.', true, 'Experiencia y personalidad en una frase.'], ['I work in sales since five years.', false, 'I\'ve worked… for five years.'], ['I was born in 1995, I have one brother…', false, 'Ve a lo profesional.']] },
    { them: 'What would you say is your greatest strength?', es: '¿Cuál dirías que es tu mayor fortaleza?', options: [['I\'m good in all.', false, 'Good at, y mejor concretar.'], ['I\'m good at staying calm under pressure.', true, 'Good at + -ing, y concreto.'], ['I\'m very strong.', false, 'Eso es fuerza física.']] },
    { them: 'And a weakness?', es: '¿Y un punto débil?', options: [['I don\'t have any.', false, 'Nadie se lo cree.'], ['I find public speaking hard, so I\'m taking a course.', true, 'Sincero y con solución.'], ['I\'m a lazy.', false, 'Lazy no lleva a… y no ayuda mucho.']] },
    { them: 'Do you have any questions for us?', es: '¿Tienes alguna pregunta?', options: [['No.', false, 'Oportunidad perdida.'], ['Yes. What does a typical day look like?', true, 'Demuestra interés.'], ['How many holidays I have?', false, 'Falta do, y es pronto para esa pregunta.']] },
  ] },
  { id: 'reunion', level: 'B2', title: 'Reunión con un cliente', place: 'El cliente quiere adelantar la fecha de entrega.', who: 'Cliente', icon: 'work', turns: [
    { them: 'We were hoping you could deliver a week earlier.', es: 'Esperábamos que pudierais entregar una semana antes.', options: [['Impossible.', false, 'Cierra la negociación de golpe.'], ['I see your point, but that would be quite tight for us.', true, 'Reconoces y matizas.'], ['We will deliver until the Monday.', false, 'Until no marca límite: by Monday.']] },
    { them: 'What if we reduced the scope?', es: '¿Y si redujéramos el alcance?', options: [['If you removed the video, we could make it.', true, 'Segundo condicional para negociar.'], ['If you would remove the video, we can.', false, 'Tras if no va would.'], ['Is OK.', false, 'Falta it, y conviene concretar.']] },
    { them: 'And what would the final cost be?', es: '¿Y cuál sería el coste final?', options: [['I don\'t know nothing about it.', false, 'Doble negación y poca seguridad.'], ['Let me get back to you on that by tomorrow.', true, 'Ganas tiempo y das un plazo.'], ['I will say you tomorrow.', false, 'I\'ll tell you, con tell.']] },
    { them: 'Perfect. Shall we wrap up?', es: 'Perfecto. ¿Cerramos?', options: [['To sum up, we remove the video and deliver on the 12th.', true, 'Resumen claro de lo acordado.'], ['To resume, we finish.', false, 'To resume es «reanudar».'], ['Yes, let\'s to finish.', false, 'Let\'s va sin to.']] },
  ] },
  { id: 'debate', level: 'B2', title: 'Debate entre amigos', place: '¿Trabajar desde casa o en la oficina?', who: 'Megan', icon: 'chat', turns: [
    { them: 'I honestly think offices are a thing of the past.', es: 'Sinceramente, creo que las oficinas son cosa del pasado.', options: [['I\'m not agree.', false, 'Agree es verbo: I don\'t agree.'], ['To some extent, but I\'d miss the people.', true, 'Matizas y das un motivo.'], ['You\'re wrong.', false, 'Correcto, pero muy seco.']] },
    { them: 'But you waste two hours a day commuting!', es: '¡Pero pierdes dos horas al día en ir y volver!', options: [['That\'s true. Although I usually read on the train.', true, 'Aceptas y le das la vuelta.'], ['Despite I read on the train.', false, 'Despite no va con frase completa.'], ['Yes, I lose two hours of my live.', false, 'El tiempo se waste, y es life.']] },
    { them: 'Wouldn\'t you rather sleep more?', es: '¿No preferirías dormir más?', options: [['If I had slept more, I will be happy.', false, 'Mezcla de tiempos que no encaja.'], ['Good point! If I worked from home, I\'d sleep until nine.', true, 'Segundo condicional impecable.'], ['I rather to sleep.', false, 'I\'d rather sleep, sin to.']] },
    { them: 'See? You\'re coming round to my idea!', es: '¿Ves? ¡Te estoy convenciendo!', options: [['Let\'s say it depends on the day.', true, 'Cierre con humor.'], ['It depends of the day.', false, 'Depend on.'], ['I\'m coming to your house?', false, 'Come round to an idea = dejarse convencer.']] },
  ] },
]

/* ---------- Pronunciación ---------- */
export const SOUNDS: { id: string; title: string; tip: string; pairs: [string, string, string, string][] }[] = [
  { id: 'i', title: 'ship o sheep', tip: 'La primera es corta y relajada, entre la «i» y la «e». La segunda es larga, con sonrisa.', pairs: [['ship', 'barco', 'sheep', 'oveja'], ['live', 'vivir', 'leave', 'irse'], ['sit', 'sentarse', 'seat', 'asiento'], ['fill', 'llenar', 'feel', 'sentir']] },
  { id: 'v', title: 'berry o very', tip: 'Para la v, apoya los dientes de arriba en el labio de abajo y haz que vibre.', pairs: [['berry', 'baya', 'very', 'muy'], ['boat', 'barco', 'vote', 'voto'], ['ban', 'prohibir', 'van', 'furgoneta'], ['best', 'mejor', 'vest', 'chaleco']] },
  { id: 'th', title: 'think o sink', tip: 'La th de think es como la «z» de España, con la lengua entre los dientes.', pairs: [['think', 'pensar', 'sink', 'hundirse'], ['thick', 'grueso', 'sick', 'enfermo'], ['mouth', 'boca', 'mouse', 'ratón'], ['path', 'camino', 'pass', 'pasar']] },
  { id: 'ae', title: 'cat o cut', tip: 'Cat: boca muy abierta, entre «a» y «e». Cut: una «a» corta y seca.', pairs: [['cat', 'gato', 'cut', 'cortar'], ['ran', 'corrió', 'run', 'correr'], ['cap', 'gorra', 'cup', 'taza'], ['hat', 'sombrero', 'hut', 'cabaña']] },
  { id: 'j', title: 'yet o jet', tip: 'La y es suave, como una «i» rápida. La j empieza con un golpe, como «dch».', pairs: [['yet', 'todavía', 'jet', 'avión'], ['yam', 'batata', 'jam', 'mermelada'], ['yell', 'gritar', 'gel', 'gel'], ['yolk', 'yema', 'joke', 'chiste']] },
  { id: 'sh', title: 'chair o share', tip: 'Sh es el sonido de pedir silencio: «shhh». Ch es como en «chico».', pairs: [['chair', 'silla', 'share', 'compartir'], ['cheap', 'barato', 'sheep', 'oveja'], ['watch', 'reloj', 'wash', 'lavar'], ['choose', 'elegir', 'shoes', 'zapatos']] },
]

/* ---------- Diario ---------- */
export const PROMPTS: [string, string][] = [
  ['What did you do yesterday?', '¿Qué hiciste ayer?'], ['Describe your perfect weekend.', 'Describe tu fin de semana perfecto.'], ['Write about a person you admire.', 'Escribe sobre alguien a quien admiras.'],
  ['What are you going to do next week?', '¿Qué vas a hacer la semana que viene?'], ['What was the best trip of your life?', '¿Cuál fue el mejor viaje de tu vida?'], ['If you could live anywhere, where would you live?', 'Si pudieras vivir en cualquier sitio, ¿dónde vivirías?'],
  ['What have you learnt this month?', '¿Qué has aprendido este mes?'], ['Describe your home.', 'Describe tu casa.'], ['Do you prefer the city or the countryside? Why?', '¿Prefieres la ciudad o el campo? ¿Por qué?'], ['What did you use to do as a child?', '¿Qué solías hacer de pequeño?'],
]

/* ---------- Ánimo ---------- */
export const CHEERS = ['Hoy un poquito más que ayer. Con eso basta.', 'Equivocarse en voz alta es la forma más rápida de aprender.', 'No hace falta hacerlo perfecto, hace falta hacerlo.', 'Cada frase que dices hoy te costará la mitad mañana.', 'Diez minutos cuentan. Vamos.', 'Lo que hoy piensas, pronto te saldrá solo.', 'Tu acento cuenta de dónde vienes. No lo escondas.', 'Poco y seguido gana a mucho y nunca.']
export const DONE = ['¡Lección completada! Una menos y un paso más.', '¡Hecho! Cada día suena mejor.', '¡Well done! Sigue así.', '¡Completada! Tu yo de dentro de un mes te lo agradece.']
