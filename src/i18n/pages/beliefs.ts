/**
 * Copy for /beliefs and /es/beliefs
 * (src/components/pages/beliefs/BeliefsPage.astro).
 * English is the live wording exactly (the twelve cards stay in
 * src/data/pages/beliefs.ts); Spanish is a translation of it. Bible
 * references use Spanish book names; the Spanish cards keep the same
 * column layout and icons as the English ones.
 */
import type { Lang } from '../index';
import type { Widen } from '../en';
import { beliefColumns, type Belief } from '../../data/pages/beliefs';

const en = {
  heroWhat: 'WHAT',
  heroBelieve: 'WE BELIEVE',
  /** quote: quoteA + orange quoteB + quoteC */
  quoteA: '"WE ARE CALLED TO SEEK FIRST ',
  quoteB: 'THE KINGDOM OF GOD',
  quoteC: '"',
  heroAlt: "Collage of Dreamer's Church members greeting each other and worshipping",
  coreA: 'Core ',
  coreB: 'Beliefs',
  bannerAlt: "Collage of photos from Dreamer's Church gatherings, youth events and worship nights",
  columns: beliefColumns,
};

/** Spanish card text, in the same columns and order as beliefColumns. */
const esText: Omit<Belief, 'icon'>[][] = [
  [
    {
      alt: '',
      title: 'LA BIBLIA - El libro de Dios',
      body: 'Las Escrituras fueron escritas por hombres bajo la guía sobrenatural del Espíritu Santo. Son relevantes para todas las personas, en todo lugar. Por ser inspirada por Dios, la Biblia no tiene error y es pertinente para la vida diaria del creyente.   (1 Corintios 2:13; 2 Timoteo 3:16)',
    },
    {
      alt: '',
      title: 'JESUCRISTO - Dios se hizo hombre',
      body: 'Jesús nació de una virgen, María, y vivió en la tierra siendo plenamente hombre y plenamente Dios. Al vivir una vida perfecta, cumplió los requisitos de Dios en cuanto a la justicia. Por medio del sacrificio de su vida en una cruz romana, hizo posible el perdón de los pecados. Resucitó de entre los muertos después de tres días y, al hacerlo, nos da la capacidad de seguirle y vivir en victoria sobre el pecado y la muerte.   (Hechos 1:20; Romanos 4:25; 1 Corintios 15:1-8, Mateo 24; Marcos 16:19; Juan 14:2-3; Hechos 1:9-11; Filipenses 2:5-11; 1 Tesalonicenses 4:13-18; Hebreos 9:28)',
    },
    {
      alt: '',
      title: 'BAUTISMO - Una nueva identidad',
      body: 'Dios instruye a los creyentes a identificarse con Cristo por medio del bautismo en agua. Es un acto simbólico y espiritual que representa la muerte al pecado y la resurrección a una nueva identidad en Cristo.   (Mateo 28:19; Hechos 2:38,39; 19:1-6)',
    },
  ],
  [
    {
      alt: '',
      title: 'LA IGLESIA - La comunidad de Dios',
      body: 'La iglesia es el plan de Dios para que los creyentes aprendan y crezcan en su relación con Él. Unida por la fe y por el deseo de glorificar a Dios, la iglesia es la comunidad de Dios: un pueblo comprometido a parecerse cada vez más a Él.   (Hechos 2; 1 Corintios 11; Hebreos 10:25)',
    },
    {
      alt: '',
      title: 'ESPÍRITU SANTO - Dios está presente',
      body: 'Cuando Jesús ascendió al cielo después de resucitar de entre los muertos, envió al Espíritu Santo para capacitar a los creyentes a vivir una vida victoriosa sobre el pecado. El Espíritu Santo bautiza al creyente interiormente y le da dones espirituales que fortalecen y animan a la iglesia.   (Romanos 12:6-8; Efesios 4:8-12)',
    },
    {
      alt: '',
      title: 'ETERNIDAD - Por siempre y para siempre',
      body: 'El ser humano fue creado para existir para siempre. La salvación nos da acceso a la eternidad en el cielo con Dios. En cambio, el rechazo de Dios y de su regalo de salvación resulta en una eternidad separados de Él.   (Juan 3:16; 5:24, Marcos 9:43-48; 2 Tesalonicenses 1:9; Apocalipsis 20:10-15)',
    },
  ],
  [
    {
      alt: '',
      title: 'LA TRINIDAD - Dios; tres en uno',
      body: 'Dios se ha revelado como un solo Dios que existe en tres personas: el Padre, el Hijo y el Espíritu Santo. Cada una de ellas es única y distinta de las demás pero, al mismo tiempo, no pueden separarse la una de la otra.   (Mateo 28:19; 2 Corintios 13:14)',
    },
    {
      alt: '',
      title: 'LA HUMANIDAD - Creada a imagen de Dios',
      body: 'Dios diseñó al hombre y a la mujer a su propia imagen. Cuando el primer hombre y la primera mujer desobedecieron a Dios, introdujeron el pecado, lo que provocó la caída de la humanidad: perdió su relación con Dios y la posición de autoridad en la que Dios quería que ellos y sus descendientes caminaran.   (Romanos 5:12,18, Romanos 3:10,23; 6:23; 14:23; Santiago 4:17; 1 Juan 5:17)',
    },
    {
      alt: '',
      title: 'MATRIMONIO BÍBLICO - Definido por Dios',
      body: 'El matrimonio bíblico tiene un solo significado y está claramente definido en las Escrituras como un pacto, un vínculo sagrado que une a un hombre (nacido hombre) y a una mujer (nacida mujer) en una unión única y exclusiva para toda la vida, instituida por Dios y contraída públicamente delante de Él (Mateo 19:4-6). Dios dispuso que la intimidad sexual ocurra únicamente entre un hombre y una mujer que están casados entre sí. El pacto es con Dios y no debe tomarse a la ligera ni modificarse para ajustarse a preferencias personales. (Génesis 2:22-24; Efesios 5:22-33; Marcos 10:6-9; Gálatas 5:24-25)',
    },
  ],
  [
    {
      alt: '',
      title: 'EL PADRE - Dios es bueno',
      body: 'A lo largo de las Escrituras, Dios se revela como un padre fiel y amoroso. A pesar de la continua desobediencia y rebeldía del ser humano hacia Dios, Él actúa una y otra vez con gracia hacia nosotros. Su historia, que se desarrolla a lo largo de la eternidad, es una historia de amor incondicional.  (Lucas 15:20-24, Santiago 1:16-18, Juan 14:1-6, Efesios 2:17-19, Mateo 6:6-13)',
    },
    {
      alt: '',
      title: 'SALVACIÓN - El único plan de Dios',
      body: 'La salvación es un regalo gratuito que no se puede ganar; se recibe solamente por la fe y el arrepentimiento de los pecados. Por la gracia de Dios somos restaurados a una relación con Él y a la posición de autoridad para la cual fuimos diseñados.   (Romanos 5:11; Efesios 2:8-9; Hebreos 9:12,22)',
    },
    {
      alt: '',
      title: 'MUJERES EN EL LIDERAZGO  – El plan de Dios',
      body: 'Creemos que Dios llama y capacita tanto a hombres como a mujeres para liderar y servir en todas las áreas de la iglesia, según sus dones y la guía del Espíritu Santo. En el cuerpo de Cristo no hay varón ni mujer, porque todos son uno en Jesús. A lo largo de las Escrituras vemos ejemplos de mujeres a quienes Dios levantó para guiar a su pueblo, profetizar y proclamar su verdad. Los dones y el llamado al liderazgo no están limitados por el género, sino que se extienden a todos los que siguen a Cristo y buscan hacer avanzar su Reino. Afirmamos que Dios capacita a las mujeres para liderar, enseñar y servir en todos los niveles de la iglesia, y honramos sus contribuciones únicas a la misión del evangelio. (Génesis 1:27-28; Joel 2:28-29; Mateo 28:1-10; Lucas 8:1-3; Hechos 2:17-18; Romanos 16:1-7; Gálatas 3:28)',
    },
  ],
];

const es: Widen<typeof en> = {
  heroWhat: 'LO QUE',
  heroBelieve: 'CREEMOS',
  quoteA: '"ESTAMOS LLAMADOS A BUSCAR PRIMERO ',
  quoteB: 'EL REINO DE DIOS',
  quoteC: '"',
  heroAlt: "Collage de miembros de Dreamer's Church saludándose y adorando",
  coreA: 'Creencias ',
  coreB: 'fundamentales',
  bannerAlt: "Collage de fotos de reuniones, eventos de jóvenes y noches de adoración de Dreamer's Church",
  columns: beliefColumns.map((col, c) => col.map((b, r) => ({ ...b, ...esText[c][r] }))),
};

export const beliefsCopy: Record<Lang, Widen<typeof en>> = { en, es };
