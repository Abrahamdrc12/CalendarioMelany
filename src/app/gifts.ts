export const CONFIG = {
  year: 2025,
  mes: 11,               // 0 = enero ... 11 = diciembre
  soloUnoPorDia: false,  // true = ademas, maximo un regalito abierto por dia natural
  modoPrueba: false,     // true = todo desbloqueado (solo para probar)
  fechaSimulada: ''      // ej: '2026-12-10' para simular otro dia
};

export type Tipo = 'vale' | 'adivinanza' | 'foto' | 'cancion' | 'reto' | 'carta' | 'pista';

export interface Gift {
  dia: number; tipo: Tipo; titulo: string; texto: string;
  respuesta?: string;  // adivinanza: se revela al tocar
  cancion?: string;    // ej: 'musica/dia05.mp3' (archivo en public/musica)
  imagen?: string;     // ej: 'fotos/dia07.jpg' (archivo en public/fotos)
}

// Cambia los textos por los tuyos. Los ___ son para completar.
export const GIFTS: Gift[] = [
  { dia: 1, tipo: 'carta', titulo: 'Bienvenida', texto: 'Durante 24 días vas a abrir un regalito por día, mi princesa. Solo uno. Hay frases, planes y un par de sorpresas. Me alegro haberte conocido y por eso quiero hacer las cosas bien desde el principio contigo, espero te guste.' },
  { dia: 2, tipo: 'carta', titulo: 'Promesa', texto: 'Aquí iba a ir una foto nuestra, pero todavía nos falta crear esos recuerdos. Así que te dejo esta promesa: el próximo diciembre este espacio va a estar lleno de fotos de los dos. Mientras tanto, mi primer pensamiento de hoy es para ti, y casi siempre tambien es el ultimo.' },
  { dia: 3, tipo: 'vale', titulo: 'Cupon', texto: 'Hoy nos vemos hermosa, y ya sé que va a ser un día hermoso. Para empezarlo bien, aquí va tu primer regalito: un antojo invitado por mí. Tú decides, me escribes al whatsapp tu antojito.💗' },
  { dia: 4, tipo: 'adivinanza', titulo: '¿Qué prefieres?', texto: '¿Pizza o hamburguesa? Toca para ver qué pienso yo.', respuesta: 'Yo elijo lo que elijas tú, princesa.' },
  { dia: 5, tipo: 'cancion', titulo: 'Canción del día', texto: 'Mi mente suena así cuando pienso en ti:', cancion: 'musica/dia05.mp3' },
  { dia: 6, tipo: 'carta', titulo: 'Recuerda', texto: 'Si algún día te preguntas por qué te trato tan bonito, recuerda que no todos los día uno encuentra a una persona que le transmite paz sin siquiera estar cerca. 💗' },
  { dia: 7, tipo: 'carta', titulo: 'Un recuerdo', texto: 'Hoy no hay un regalo, princesa. Hoy solo quiero decirte algo: si algún día necesitas ayuda, la que sea, voltea a verme. Siempre voy a hacer lo posible por escucharte y entenderte, porque si mil veces me necesitas, mil veces voy a estar para ti.' },
  { dia: 8, tipo: 'vale', titulo: 'Cupon para una peli', texto: 'Tú eliges la peli. Tu decides si en cine o en casa.' },
  { dia: 9, tipo: 'carta', titulo: 'Tres frases para mi contadora', texto: '1) Contigo mi balance siempre cuadra  2) Eres mi mejor activo y la inversión que nunca quiero cerrar  3) En mi debe y haber, tú siempre estás del lado del haber.' },
  { dia: 10, tipo: 'adivinanza', titulo: 'Piensa', texto: 'Cuál es mi comida favorita? Tienes una oportunidad', respuesta: '___. Y ahora ya sabes qué invitarme' },
  { dia: 11, tipo: 'cancion', titulo: 'Cancion de el dia', texto: 'Cuando me preguntan que es lo que mas me gusta de ti, pero la respuesta esta en esta cancion', cancion: 'musica/dia11.mp3' },
  { dia: 12, tipo: 'vale', titulo: 'Bono por un abrazo', texto: 'Para cobrar cuando quieras, sin fecha de vencimiento.' },
  { dia: 13, tipo: 'carta', titulo: 'Frase del dia', texto: 'No se si cada dia te pones mas hermosa o yo me vuelvo loco por ti.' },
  { dia: 14, tipo: 'carta', titulo: 'Me haces feliz', texto: 'Y lo mas lindo de mis dias es cuando suena una notificacion en el telefono y eres tu...' },
  { dia: 15, tipo: 'cancion', titulo: 'Hoy no hay sorpresa grande', texto: 'Me gustaría poder resolverte todos tus problemas, quitarte todas tus preocupaciones y hacer que nunca tengas un mal día. Pero sé que no puedo solucionar todo lo que te pasa, y aunque a veces quisiera tener ese poder, lo que sí puedo hacer es intentar que tus días sean un poquito más bonitos, sacarte una sonrisa cuando las cosas no van bien y recordarte que en tus días difíciles, tienes a alguien que quiere verte feliz.' , cancion: 'musica/dia19.mp3' },
  { dia: 16, tipo: 'vale', titulo: 'Bono por una salida', texto: 'Cada día que abres uno de estos regalitos me quedo con una sonrisa imaginando tu reaccion, y hoy no es la excepción. Hoy es diferente esta vez tu eliges el pan y yo te acompaño' },
  { dia: 17, tipo: 'carta', titulo: 'Buenos dias', texto: 'Que hoy te salga todo bien, que te rías mucho y que cada cosa pequeña te recuerde que eres importante. Que tengas un día hermoso. ☀️' },
  { dia: 18, tipo: 'carta', titulo: 'Recuerda', texto: 'Quiero que hoy recuerdes algo: eres la mejor, y eso no depende de lo que salga bien o mal. En todo lo que hagas, ve un paso a la vez. Lo importante es seguir avanzando, y tú ya vas por buen camino.' },
  { dia: 19, tipo: 'vale', titulo: 'Bono para tarde de juegos', texto: 'Vale por una tarde de juegos en mi PC. Tú eliges el juego, y yo te reto a ganarme. Aviso: no me voy a dejar.' },
  { dia: 20, tipo: 'vale', titulo: 'Bono por una cena especial', texto: 'Una cena pensada solo para ti. (Dia y hora lo hablamos por whatsapp)' },
  { dia: 21, tipo: 'carta', titulo: 'Algo viene en camino', texto: 'Hoy llegó una noticia: Papá Noel ya salió del Polo Norte y viene con tu regalito. 🎁 Dice que eres la primera a la que le va a entregar el regalo. (Aunque estoy seguro que para este dia ya habras recibido mi regalo)' },
  { dia: 22, tipo: 'carta', titulo: 'Especial', texto: 'Quería que este diciembre tuviera algo bonito para ti. Si estos regalitos te sacaron una sonrisa, aunque sea pequeña, entonces valió la pena todo el trabajo.' },
  { dia: 23, tipo: 'vale', titulo: 'Bono', texto: 'Bono por una salida en enero, a donde tú quieras. Será nuestro primer recuerdo del año nuevo.' },
  { dia: 24, tipo: 'cancion', titulo: 'Nochebuena', texto: 'Felizzzzzzzz navidaddd, si tuviera que hablar de mi parte favorita del año, sin duda hablaria de como tu y yo coincidimos. Quería que este fuera uno de los primeros mensajes que leas. Espero que pases el dia rodeada de gente que te quiere, que comas rico y que te rías mucho. Gracias por haber abierto cada regalito conmigo.', cancion: 'musica/dia24.mp3' },
];