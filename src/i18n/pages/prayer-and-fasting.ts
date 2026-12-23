/**
 * Copy for /prayer-and-fasting and /es/prayer-and-fasting
 * (src/components/pages/prayer-and-fasting/PrayerAndFastingPage.astro).
 * English is the live wording exactly (dates and the "year year" typo
 * included); Spanish is a translation of it. The Spanish page quotes
 * Ephesians 3:16-19 in the Reina-Valera 1960 (the English quotes the NIV).
 */
import type { Lang } from '../index';
import type { Widen } from '../en';

const en = {
  heroA: 'PRAYER &',
  heroB: 'FASTING',
  heroAlt: 'Hands folded in prayer',
  /** heading: signA + orange signB + signC */
  signA: 'Join us for the ',
  signB: 'DANIEL FAST',
  signC: ', January\u00a04–17.',
  /** paragraph: aboutA <br /> aboutB */
  aboutA:
    'From Monday, January 4 to Sunday, January 17, we’re setting aside meats, sweets, and treats as a church family to press into prayer and the Word. Plan your time with God each day, and come ready to hear from Him.',
  aboutB:
    'Read through the Gospels with us in the pursueGod Bible app, one chapter a day. Not sure what to eat? Download our simple food guide.',
  /** heading: orange prayerA + white prayerB */
  prayerA: "DREAMER'S CHURCH",
  prayerB: ' PRAYER FOR YOU',
  /** italic quotation, then the reference */
  verse:
    '“I pray that out of his glorious riches he may strengthen you with power through his Spirit in your inner being, so that Christ may dwell in your hearts through faith. And I pray that you, being rooted and established in love, may have power, together with all the Lord’s holy people, to grasp how wide and long and high and deep is the love of Christ, and to know this love that surpasses knowledge—that you may be filled to the measure of all the fullness of God.”',
  verseRef: ' (Ephesians 3:16-19 NIV)',
  resTitle: 'Prayer Resources',
  resIntro:
    'If you sense God has more for your life, joining us for the Daniel Fast is a great place to start believing Him for all that He has for you. As you are intentional about seeking Him first, He will move on your behalf like never before. You will start to see the power of prayer impact your relationships, work, family, church, and every area of your life.',
  forYou: 'The Daniel Fast is For You!',
  resImgAlt: 'Hands clasped in prayer on a wooden pew',
  season:
    'At Dreamer’s Church, we encourage prayer and fasting to kick off each year. This is part of a season of focused prayer as a church family. This year, we’re doing a Daniel Fast together from January 4 to 17. If a Daniel Fast isn’t the right fit for you, choose another type of fast below. We would love for you to be part of prayer and fasting in some way.',
  typesTitle: 'TYPES OF FAST',
  types:
    'Your personal fast should present a level of challenge, but it is very important to know your body, and your options, and most importantly, to seek God in prayer and follow what the Holy Spirit leads you to do.',
  fasts: [
    { title: 'Complete Fast', body: 'In this fast, you drink only liquids, typically water with light juices as an option.' },
    { title: 'Selective Fast', body: 'This type of fast involves removing certain elements from your diet. One example of a selective fast is the Daniel Fast, during which you remove meat, sweets, and bread from your diet and consume water and juice for fluids and fruits and vegetables for food.' },
    { title: 'Partial Fast', body: 'This fast involves abstaining from eating any food in the morning and afternoon. This can either correlate to specific times of the day, such as 6:00 am to 6:00 pm, or from sunup to sundown.' },
    { title: 'Soul Fast', body: 'This fast is a great option if you do not have much experience fasting food, have health issues that prevent you from fasting food, or if you wish to refocus certain areas of your life that are out of balance. For example, you might choose to stop using social media, playing video games, or watching television for the duration of the fast and then increase your time in prayer and reading the word.' },
  ],
} as const;

const es: Widen<typeof en> = {
  heroA: 'ORACIÓN Y',
  heroB: 'AYUNO',
  heroAlt: 'Manos juntas en oración',
  signA: 'Únete al ',
  signB: 'AYUNO DE DANIEL',
  signC: ', del 4 al 17 de enero.',
  aboutA:
    'Del lunes 4 al domingo 17 de enero dejaremos a un lado las carnes, los dulces y las golosinas como familia de la iglesia, para profundizar en la oración y en la Palabra. Planea tu tiempo con Dios cada día y ven con el corazón listo para escuchar su voz.',
  aboutB:
    'Lee los Evangelios con nosotros en la app bíblica pursueGod, un capítulo al día. ¿No sabes qué comer? Descarga nuestra sencilla guía de alimentos.',
  prayerA: "DREAMER'S CHURCH",
  prayerB: ' ORA POR TI',
  verse:
    '“Para que os dé, conforme a las riquezas de su gloria, el ser fortalecidos con poder en el hombre interior por su Espíritu; para que habite Cristo por la fe en vuestros corazones, a fin de que, arraigados y cimentados en amor, seáis plenamente capaces de comprender con todos los santos cuál sea la anchura, la longitud, la profundidad y la altura, y de conocer el amor de Cristo, que excede a todo conocimiento, para que seáis llenos de toda la plenitud de Dios.”',
  verseRef: ' (Efesios 3:16-19 RVR1960)',
  resTitle: 'Recursos de oración',
  resIntro:
    'Si sientes que Dios tiene más para tu vida, acompañarnos en el ayuno de Daniel es un gran lugar para comenzar a creerle por todo lo que Él tiene para ti. Al buscarle primero de manera intencional, Él se moverá a tu favor como nunca antes. Comenzarás a ver el poder de la oración impactar tus relaciones, tu trabajo, tu familia, tu iglesia y cada área de tu vida.',
  forYou: '¡El ayuno de Daniel es para ti!',
  resImgAlt: 'Manos entrelazadas en oración sobre una banca de madera',
  season:
    'En Dreamer’s Church animamos a orar y ayunar para comenzar cada año. Es parte de una temporada de oración enfocada como familia de la iglesia. Este año haremos juntos un ayuno de Daniel del 4 al 17 de enero. Si el ayuno de Daniel no es lo más adecuado para ti, elige otro de los tipos de ayuno que aparecen abajo. Nos encantaría que fueras parte de la oración y el ayuno de alguna manera.',
  typesTitle: 'TIPOS DE AYUNO',
  types:
    'Tu ayuno personal debe representar un reto, pero es muy importante que conozcas tu cuerpo y tus opciones y, sobre todo, que busques a Dios en oración y sigas lo que el Espíritu Santo te guíe a hacer.',
  fasts: [
    { title: 'Ayuno completo', body: 'En este ayuno solo tomas líquidos, normalmente agua, con jugos ligeros como opción.' },
    { title: 'Ayuno selectivo', body: 'Este tipo de ayuno consiste en quitar ciertos alimentos de tu dieta. Un ejemplo de ayuno selectivo es el ayuno de Daniel, en el que dejas la carne, los dulces y el pan, y tomas agua y jugo como líquidos, y comes frutas y verduras como alimento.' },
    { title: 'Ayuno parcial', body: 'Este ayuno consiste en no comer ningún alimento durante la mañana y la tarde. Puede corresponder a horarios específicos del día, como de 6:00 AM a 6:00 PM, o desde que sale el sol hasta que se pone.' },
    { title: 'Ayuno del alma', body: 'Este ayuno es una gran opción si no tienes mucha experiencia ayunando alimentos, si tienes problemas de salud que te impiden ayunar alimentos o si deseas reenfocar ciertas áreas de tu vida que están fuera de balance. Por ejemplo, podrías dejar de usar las redes sociales, de jugar videojuegos o de ver televisión durante el ayuno y, en su lugar, dedicar más tiempo a la oración y a la lectura de la Palabra.' },
  ],
};

export const prayerAndFastingCopy: Record<Lang, Widen<typeof en>> = { en, es };
