/* ============================================================
   ✏️  AQUÍ CAMBIAS TODOS LOS TEXTOS (no hace falta tocar nada más)
   Consejo: mientras más específico y real sea cada texto
   (bromas internas, cosas que solo ustedes saben), mejor.
   ============================================================ */
const CONFIG = {
  paraQuien: "Isa",                     // su nombre o apodo
  fechaReencuentro: "2026-09-27",       // el día que volvieron a hablar (formato AAAA-MM-DD)
  deParte:   "tu cielo",                // tu nombre o cómo firmas (ella te dice «cielo»)

  /* Pruebas de que me gustas: salen de una en una, dentro de un sobre.
     Cada una tiene "titulo" (opcional) y "texto". Puedes poner las que quieras. */
  razones: [
    { titulo:"Cómo me cuidas",       texto:"Eres tan atenta conmigo que me haces sentir cuidado, y eso no es poca cosa. Gracias por hacerlo, mi vida." },
    { titulo:"Tu cariño",            texto:"Eres tan cariñosa que hasta los días pesados se vuelven suaves cuando hablo contigo." },
    { titulo:"Lo que me dices",      texto:"Cuando me dices cosas lindas me las quedo todas. Me acompañan el resto del día." },
    { titulo:"Tus ojos",             texto:"Me encantan tus ojos. Y más cuando me miras: ahí se me olvida casi todo lo demás." },
    { titulo:"Tu sonrisa",           texto:"Tu sonrisa me arregla el día entero. Es de las cosas que más quiero seguir viendo." },
    { titulo:"Tu voz",               texto:"Tu voz me gusta muchísimo. Podría escucharte hablar de cualquier cosa y ya valdría la pena." },
    { titulo:"Tú, todita",           texto:"Y tu forma de ser, y todo lo demás. Sí, todo. Jajaja. Todo tú me gusta mi vida 🧡." }
  ],

  /* Ramos de rosas: se muestran de uno en uno, a pantalla completa.
     Cada ramo se puede personalizar por separado:
       titulo      → encabezado de la pantalla
       texto       → frase grande que aparece al abrirlo
       nota        → mensajito extra en una tarjeta (puede quedar vacío "")
       rosas       → cuántas rosas lleva (de 3 a 8)
       rosa/oscura/clara → colores de las rosas (principal, borde, centro)
       lazo        → color del moño
       papel       → color del papel de envoltura
       paniculata  → true para añadir florecitas blancas */
  ramos: [
    { titulo:"Por tu sonrisa", texto:"Una rosa por tu sonrisa…",
      nota:"Es de lo que más me gusta de ti, y de lo que más quiero seguir viendo.",
      rosas:7, rosa:"#e0245e", oscura:"#8a0f38", clara:"#ff7da1", lazo:"#f5c542", papel:"#fdf1e3", paniculata:true },
    { titulo:"Por tus ojos", texto:"…otra por tus ojos y por cómo me miras…",
      nota:"Hay miradas que lo dicen todo sin decir nada. La tuya es una de ellas.",
      rosas:5, rosa:"#ff6f9f", oscura:"#b0306a", clara:"#ffc0d6", lazo:"#ffffff", papel:"#ffe4ee", paniculata:true },
    { titulo:"Por cómo me cuidas", texto:"…otra por cómo me cuidas…",
      nota:"Lo noto, lo valoro y me hace muy feliz. Gracias, mi vida.",
      rosas:6, rosa:"#f4876e", oscura:"#a8452f", clara:"#ffc7b5", lazo:"#e0245e", papel:"#fff8ee", paniculata:false },
    { titulo:"Por todo lo demás", texto:"…y un ramo entero por todo lo demás.",
      nota:"Porque todo tú me gusta. Sí, todo.",
      rosas:8, rosa:"#a8143f", oscura:"#560820", clara:"#e0587e", lazo:"#f5c542", papel:"#2f2a3d", paniculata:true }
  ],
  mensajeRamos: "Te mereces todas las flores del mundo 🌹",

  /* Retos de rasca: van de menos a más difícil.
       secreto   → mensaje del primer reto (rascar la tarjeta)
       foto      → ruta de una foto de ustedes (ej. "img/nosotros.jpg"). Si queda vacío "", ese reto se omite.
       boleto    → intentos (raspaditas), corazones (cuántos debe encontrar) y premio
       linterna  → palabras escondidas en la oscuridad (juntas forman una frase) */
  rasca: {
    secreto: "Spoiler: me gustas muchísisisisisimo mi vida, y no me importa decirlo.",
    secretoExtra: "Aunque ya lo sabes, siempre me gusta recordártelo 🧡",
    
    boleto: { intentos: 5, corazones: 3, premio: "🎉 ¡Premio! Vale por una cosa que tu quieras sin poder decir que no." },
    linterna: { palabras: ["Contigo","hasta","los","días","grises","brillan"], mensaje: "Contigo siempre encuentro lo mejor en cada día. 🧡" }
  },

  /* Frasco de mensajes: cada vez que lo toca, sale una nota al azar.
     "cuando" es opcional (aparece como "Para cuando…"). Puedes poner los mensajes que quieras. */
  frasco: {
    titulo: "El frasco de las cosas bonitas",
    subtitulo: "Cada vez que lo toques saldrá una nota. Saca las que quieras.",
    minimo: 6,        // cuántas notas debe sacar antes de poder continuar
    mensajes: [
      { cuando:"el día se ponga feo",         texto:"Respira, mi vida. Todo saldra bien y recuerda que siempre voy a estar para ti, igual que tú siempre estás para mí." },
      { cuando:"tengas algo que celebrar",    texto:"Siempre seré tu fan #1, celebrare cada momento contigo." },
      { cuando:"estés aburrida",              texto:"Escríbeme. No prometo ser interesante, pero tendras siempre mi compañia." },
      { cuando:"te acuerdes de mí",           texto:"Gracias por el pensamiento mi vida, yo tambien estoy pensando en ti, siempre, en todo momento." },
      { cuando:"no puedas dormir",            texto:"Cuenta ovejas, o mejor cuenta las cosas lindas que me has dicho. Dudo que llegues al final." },
      { cuando:"estés estresada",             texto:"Una cosa a la vez, mi vida. Tú puedes con esto, confio en ti, eres la mejor, y si no, siempre tendras mi apoyo." },
      { cuando:"dudes de ti",                 texto:"Eres mucho más de lo que crees. Lo digo yo, que veo lo atenta y cariñosa que eres con quien quieres." },
      { cuando:"necesites una sonrisa",       texto:"Quieres un chiste? — ¿Sabes cuál es el colmo de un astronauta? — Quejarse de que no tiene espacio. — ¿Y el colmo de una silla? — Tener patas y no poder irse cuando la conversación se pone aburrida.." },
      { cuando:"tengas frío",                 texto:"Te mando un abrazo virtual, calentito y sin costo adicional." },
      { cuando:"quieras que te escriba",      texto:"No necesitas pedir permiso. Escríbeme a la hora que sea." },
      { cuando:"no sepas qué hacer",          texto:"Plan sugerido: algo rico para tomar y contarme todo. Yo me apunto." },
      { cuando:"leas esto otra vez",          texto:"Hola de nuevo. Sigo pensando lo mismo: me gustas muchísimo." },
      { cuando:"tengas hambre",               texto:"Dime qué se te antoja. Compartir comida contigo ya sería un buen plan." },
      { cuando:"extrañes a alguien",          texto:"Está bien extrañar. Y si por casualidad soy yo, mejor todavía." },
      { cuando:"algo te salga mal",           texto:"Un mal resultado no define lo buena que eres. Hoy toca descansar, y mañana vuelves con todo." },
      { cuando:"te sientas sola",             texto:"No lo estás. Aunque no estemos juntos, estoy a un mensaje de distancia." },
      { cuando:"estés enojada",               texto:"Está bien enojarse. Desahógate, y luego te escucho con toda la calma del mundo." },
      { cuando:"te mires al espejo",          texto:"Mírate bien: eso que ves es lo que yo veo, y sobre todo me encantan tus ojos y tu sonrisa." },
      { cuando:"llueva",                      texto:"Día perfecto para una manta, algo calentito y hablar contigo. Es mi plan favorito." },
      { cuando:"tengas una decisión difícil", texto:"Confía en tu instinto, que casi siempre acierta. Y si quieres otra opinión, aquí tienes la mía, sin compromiso." },
      { cuando:"sea lunes",                   texto:"Los lunes son menos horribles si alguien te desea buen día. Buen día, mi vida." },
      { cuando:"quieras reírte",              texto:"¿Qué le dice un jardinero a otro? «Disfrutemos mientras podamos». Sí, es malísimo, y ya me estoy riendo." },
      { cuando:"estés cansada",               texto:"Descansar también es avanzar. Hoy tienes permiso total para no hacer nada." },
      { cuando:"hayas logrado algo",          texto:"Estoy orgulloso de ti. Y te lo digo ahora porque a veces se me olvida decirlo en voz alta." },
      { cuando:"pienses que exagero",         texto:"Quizá un poco, pero cada palabra la digo en serio." },
      { cuando:"llegue la noche",             texto:"Que descanses. Y que sueñes algo bonito, y que ese sueño me tenga cómo invitado." },
      { cuando:"te despiertes",               texto:"Buenos días, mi vida. Cómo amaneces? Te deseo un día maravilloso." },
      { cuando:"quieras un plan",             texto:"Te propongo un helado, una caminata y cero prisa. Tú eliges el día." },
      { cuando:"te preguntes si me importas", texto:"Muchísimo. Y este frasco entero es la prueba." },
      { cuando:"quieras otra nota más",       texto:"Siempre hay una más. Y si se acaban, las reescribo." }
    ]
  },

  /* La carta: un libro con hojas que se escriben solas.
     Dentro de cada "texto" puedes usar:
       {lo que escribe y tacha|lo que pone en su lugar}   → tachón y corrección
       [palabra|recuerdo]                                  → palabra subrayada que abre un recuerdo al tocarla
       [palabra|recuerdo|img/foto.jpg]                     → lo mismo, con una foto (opcional)
     Tip: cambia los 3 recuerdos de ejemplo por momentos reales de ustedes: ahí está lo más especial de la carta.
     cierre.pista → frase pequeña y tenue al final del libro que insinúa el secreto (la P.D. escondida en el bolsillo de la contracubierta).
     musica: ruta de un mp3 (ej. "audio/cancion.mp3"). Si queda vacío "", no aparece el botón de música. */
  carta: {
    saludo: "Hola, mi vida 🧡",
    paginas: [
      { titulo: "Lo que pienso",
        texto:
`Ya sé lo que estás pensando: «¿y esto a qué viene?». A nada en especial: No siempre es necesario algo especial para recordarte lo importante que te has vuelto para mi.

Nos conocíamos de antes, coincidíamos, y luego pasamos mucho tiempo sin hablarnos. Hasta que el [27 de septiembre|Después de tanto tiempo sin hablarnos, ese día te escribí. Un solo mensaje, y mira todo lo que cambió desde entonces. Hoy hace {{dias}} días.] te escribí, y desde entonces pienso en ti {un poco|bastante más de lo que admitiría}.

Aunque apenas empezamos nuestra historia, espero que siga siendo tan especial como lo ha sido hasta ahora. Cosas cómo [tu sonrisa|Tu sonrisa me arregla el día entero. Es de las cosas que más quiero seguir viendo.] se me queda dando vueltas en la cabeza.` },
      { titulo: "Lo que siento",
        texto:
`Hoy puedo decirlo sin rodeos: {me gustas bastante|me gustas muchísimo}. Me gusta lo atenta que eres conmigo, cómo me cuidas y lo cariñosa que eres. Y cuando me dices cosas lindas, me las quedo todas.

Me encantan [tus ojos|Me encantan tus ojos. Y más cuando me miras: ahí se me olvida casi todo lo demás.], tu sonrisa, tu voz y la forma en que me miras. Podría seguir, pero ya sabes cómo termina la lista: todo tú, mi vida.` },
      { titulo: "Lo que quiero",
        texto:
`No quiero apurarte ni ponerte en una situación incómoda. Solo quiero {pedirte algo|que sepas lo que hay, sin vueltas}, y que todo siga a tu ritmo.

Lo único que quiero ahora es [quererte bien|Sin prisa y sin presión. Tú marcas el ritmo; yo solo quiero hacerlo bien.]: cuidarte como tú me cuidas a mí, escucharte y hacerte reír. Lo demás lo vamos viendo, poquito a poco.` }
    ],
    cierre: {
      titulo: "Fin… o casi",
      texto: "Esa es toda la carta. Gracias por leerla hasta el final, Isa 🧡",
      pista: "Dicen que los libros buenos guardan algo detrás de la última página…"
    },
    firma: "Con todo mi cariño",
    ps: { texto: "P.D.: si encontraste este bolsillo, es que eres de las que no se rinden. Eso también me gusta de ti." },
    musica: ""
  },

  /* El anillo de papel: una cajita de anillo cerrada con un mensaje encima; al abrirla el anillo queda dentro y sale cuando ella lo toca.
       mensajeCaja → lo que está escrito en la tapa
       textoAnillo → texto pequeño que va escrito sobre el anillo (ej. sus iniciales o una frase corta)
       textoAbierto → lo que aparece al abrirla (cuenta aquí la historia del anillo)
       alTocar → lo que aparece cuando ella toca el anillo */
  anillo: {
    paso: "Algo que ya es nuestro",
    titulo: "Nuestro anillo de papel",
    mensajeCaja: "Aqui esta nuestro anillo de papel, como prometi aunque por supuesto que no se quedara solo en la pantalla.",
    pista: "Toca la cajita para abrirla 💍",
    pistaAnillo: "Toca el anillo para sacarlo ✨",
    textoAnillo: "Isa ✦ Mi vida ✦ cielo",
    textoAbierto: "Un anillo de papel, todo lo que somos y seremos va a estar aquí para siempre.",
    alTocar: "Te queda perfecto, mi vida 🧡",
    boton: "Ir al calendario de adviento 🎄"
  },

  pregunta: "Si voy por buen camino… ¿me sigues dejando quererte? Es lo único que quiero ahora 🧡",
  textoSi: "Sí, sigue 🧡",
  textoNo: "Todavía no",
  respuestaSi: "Gracias por dejarme, mi vida. Prometo cuidar de esto, y de ti, con todo mi cariño 🧡",

  /* Calendario de adviento: del 1 al 24 de diciembre.
     Cada puerta se abre sola el día que corresponde. El orden de las líneas es el orden de los días.
       \n dentro de un texto = salto de línea.
       imagen (opcional) → ruta de un dibujo o foto, ej. "img/foto.jpg"
       audio  (opcional) → ruta de un audio, ej. "audio/mensaje.mp3". Si queda "", no aparece el reproductor. */
  adviento: [
    { emoji:"💌", titulo:"Una carta", texto:"Isa, mi vida:\n\nQuise hacerte este calendario para que cada día de diciembre tengas un detalle mío esperándote. No se me ocurrió una forma más bonita de recordarte, poquito a poco, lo importante que te has vuelto para mí.\n\nBienvenida. Vuelve mañana, que esto apenas empieza." },
    { emoji:"🧡", titulo:"10 razones", texto:"Diez razones por las que me gustas:\n\n1. Lo atenta que eres conmigo.\n2. Cómo me cuidas.\n3. Lo cariñosa que eres.\n4. Las cosas lindas que me dices.\n5. Tus ojos.\n6. La forma en que me miras.\n7. Tu sonrisa.\n8. Tu voz.\n9. Tu forma de ser.\n10. Todo lo demás. Sí, todo, jajaja." },
    { emoji:"🎶", titulo:"Una canción", texto:"Hoy te dedico «Ojos color sol», de Calle 13 y Silvio Rodríguez.\n\nCuando la escuches, acuérdate de lo mucho que me gustan tus ojos y de cómo me miras con ellos." },
    { emoji:"🎟️", titulo:"Un cupón", texto:"VALE POR: un abrazo, un beso o un masaje.\n\nTú eliges cuál. Sin fecha de vencimiento: solo muéstrame esta tarjeta." },
    { emoji:"✨", titulo:"Un cumplido especial", texto:"Me encanta esa forma tuya de estar pendiente. Eres atenta y cariñosa sin hacer ruido, y consigues que quien está contigo se sienta importante. Conmigo lo logras." },
    { emoji:"🧩", titulo:"Dos acertijos", texto:"Los dos hablan de nosotros.\n\nI.\nNo soy de oro ni de plata,\nme doblo con facilidad,\nnací de una canción\ny de una promesa de verdad.\n¿Qué soy?\n\nII.\nPeso menos que un suspiro\ny tardé mucho en llegar,\nun veintisiete de septiembre\nnos volvió a juntar.\n¿Qué soy?\n\nMándame tus dos respuestas." },
    { emoji:"🌧️", titulo:"Para un mal día", texto:"Si hoy estás triste o desanimada, no tienes que poder con todo. Respira, ve a tu ritmo y acuérdate de que aquí estoy para escucharte.\n\nLos días grises pasan. Mi cariño se queda." },
    { emoji:"🎯", titulo:"Un reto", texto:"Tu reto de hoy: dime tres cosas que te gusten de mí.\n\nNo vale decir «todo», que esa ya me la pedí yo." },
    { emoji:"🙏", titulo:"Gracias", texto:"Gracias por responder aquel mensaje. Gracias por estar pendiente de mí, por cuidarme y por decirme esas cosas lindas que me acompañan todo el día.\n\nNo sé si te lo digo suficiente, así que hoy te lo dejo por escrito: gracias, mi vida." },
    { emoji:"📜", titulo:"Nuestra lista", texto:"Todavía tenemos pocos recuerdos juntos, y eso me ilusiona: casi todos están por hacer.\n\nEmpiezo la lista de lo que quiero vivir contigo:\n\n1. Ver un atardecer sin mirar el teléfono.\n2. Una conversación de esas que acaban muy tarde.\n3. Una foto de los dos que queramos guardar siempre.\n\nAhora te toca: dime tus tres." },
    { emoji:"🌍", titulo:"Una pregunta inesperada", texto:"Si mañana pudiéramos escaparnos los dos a cualquier lugar, ¿a dónde me llevarías?" },
    { emoji:"📝", titulo:"Un mini test", texto:"Cinco cosas que de verdad quiero saber de ti. Responde a tu ritmo, y yo también te contesto:\n\n1. ¿Qué es lo que más necesitas de alguien cuando estás mal?\n2. ¿Qué te hace sentir querida de verdad?\n3. ¿Qué miedo te cuesta contar?\n4. ¿Qué has superado que te haga sentir orgullosa?\n5. ¿Cómo te imaginas siendo feliz dentro de unos años?" },
    { emoji:"🗺️", titulo:"Un vale especial", texto:"VALE POR: una salida donde tú elijas el lugar.\n\nSin discusiones. Tú mandas y yo te acompaño." },
    { emoji:"🙈", titulo:"Una confesión", texto:"Me da miedo no hacerlo bien contigo.\n\nMe importas tanto que a veces le doy mil vueltas a lo que quiero decirte, porque no quiero estropear esto que estamos empezando." },
    { emoji:"🤔", titulo:"¿Qué prefieres?", texto:"Elige y cuéntame por qué:\n\n1. Cuando estés mal, ¿que me quede en silencio contigo o que te haga reír?\n2. ¿Un detalle pequeño cada día o una gran sorpresa de vez en cuando?\n3. ¿Que te demuestre lo que siento con palabras o con hechos?\n4. ¿Hablar hasta la madrugada o pasar un día entero juntos sin mirar la hora?\n5. ¿Revivir aquel 27 de septiembre o asomarte a ver dónde estaremos en un año?" },
    { emoji:"🪶", titulo:"Un poema", texto:"No sé en qué momento exacto\nte volviste mi lugar,\nsolo sé que si me escribes\nse me olvida lo demás.\n\nHubo un tiempo de silencio,\nde caminos sin cruzar,\ny aun así bastó un saludo\npara volver a empezar.\n\nMe gusta cómo me cuidas,\ncómo sabes escuchar,\ncómo haces que un día gris\ntenga ganas de brillar.\n\nNo prometo ser perfecto,\nsí quedarme y ser real,\ny elegirte en los días buenos\ny en los que cuesten más." },
    { emoji:"🫶", titulo:"Para que nunca se te olvide", texto:"Que vales muchísimo, también los días en que no lo sientes.\n\nQue no tienes que ser perfecta para que te quieran.\n\nQue puedes contarme lo que sea, sin miedo a que te juzgue.\n\nQue tu forma de cuidar es preciosa, y tú también mereces que te cuiden." },
    { emoji:"🕯️", titulo:"Un desafío", texto:"Descríbeme tu cita ideal conmigo: dónde, qué haríamos, qué comeríamos y cómo terminaría.\n\nCon todos los detalles. Estoy tomando nota." },
    { emoji:"🤝", titulo:"Una promesa", texto:"Te prometo que no voy a jugar con lo que sientes.\n\nVoy a ser sincero contigo, incluso cuando me cueste. No voy a desaparecer cuando estés mal. Voy a respetar tus tiempos.\n\nY mientras me dejes, voy a cuidarte como tú me cuidas a mí." },
    { emoji:"🎲", titulo:"Adivina qué pienso", texto:"Tres cosas sobre mí contigo: dos son verdad y una es mentira.\n\n1. He releído nuestros mensajes solo para volver a sonreír.\n\n2. Me he quedado pensando qué responderte para que no se acabe la conversación.\n\n3. Siempre te respondo apenas veo tu mensaje, sin pensar nada..\n\nDescubre la mentira." },
    { emoji:"🌠", titulo:"Una pregunta profunda", texto:"¿Qué sientes cuando estás conmigo, o cuando hablamos?\n\n¿Ha cambiado algo en ti desde que hablamos?\n\nY dime algo que necesites de mí y todavía no me hayas pedido." },
    { emoji:"⏳", titulo:"Cápsula del tiempo", texto:"Escribamos cada uno una carta para el otro: lo que sentimos hoy y lo que deseamos para los dos.\n\nLas guardamos sin leerlas y las abrimos juntos en la fecha que decidamos." },
    { emoji:"🎰", titulo:"Una sorpresa especial", texto:"Elige un número del 1 al 6. Ese es tu premio, y yo lo cumplo.\n\n.\n.\n.Yo tengo los números, según lo que elijas te lo digo y lo cumplo.\n\n\n\n¿Qué número escoges?" },
    { emoji:"🎄", titulo:"Una carta final", texto:"Feliz Nochebuena, mi vida.\n\nQué bonito ha sido empezar a conocerte. Desde aquel 27 de septiembre me has dado atención, cuidado, cariño y muchas razones para sonreír.\n\nLo que espero compartir contigo es sencillo: escucharte, cuidarte, hacerte reír y seguir queriéndote, si me dejas.\n\nCon todo mi cariño,\ntu cielo 🧡" }
  ]
};
