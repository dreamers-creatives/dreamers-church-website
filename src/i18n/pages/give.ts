/**
 * Copy for /give and /es/give (src/components/pages/give/GivePage.astro).
 * English is the live wording exactly; Spanish reuses the live /es/give page
 * (it was already Spanish), with small fixes (e.g. "DEJANDO UN LEGADO").
 * Only wording lives here: the giving links stay in GivePage.astro and are
 * the same for both languages.
 */
import type { Lang } from '../index';
import type { Widen } from '../en';

const en = {
  hero: {
    line1: 'MAKING AN',
    line2: 'IMPACT.',
    line3: 'LEAVING A',
    line4: 'LEGACY.',
    imgAlt: 'Church members celebrating a baptism, praying, and volunteering.',
  },
  giveOnline: 'Give Online',
  why: {
    title1: 'Why we',
    title2: 'give.',
    textBefore: "Thank you for partnering with Dreamer's Church! ",
    textStrong: 'Your generosity enables us to help more and more people',
    textAfter:
      ' know God, find community, discover their purpose, and make a difference. We are truly grateful for your generosity and hope the convenience and simplicity of online giving is helpful to you.',
    imgAAlt: 'Adults and a child praying together on stage.',
    imgCAlt: 'Volunteer using a chainsaw to clear fallen branches.',
  },
  online: {
    phoneAlt: 'Phone displaying the Dreamer’s Church online giving form.',
    title: 'Online Giving',
    body: 'Donating online or in our mobile app is simple and secure. Give a single gift, or schedule recurring giving using your bank account, debit or credit card. Once you create your account you can give in just seconds.',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    amazon: 'Amazon App Store',
  },
  legacy: {
    title: 'Legacy Offering',
    introBefore:
      "As we launched Dreamer’s Church six years ago, God spoke to us about creating LEGACY by investing in things that outlast our lives, particularly through giving to expand God's Kingdom and helping others come to faith. Here are our six ",
    introStrong: 'Legacy Offering focuses this year:',
    /** Same order as the icons in GivePage.astro. */
    focuses: [
      { title: 'Legacy Location', body: 'Facility to house our church services, school, and outreach activities.' },
      { title: 'Outreach', body: 'Citywide outreach, believing for revival here in Austin and beyond.' },
      { title: 'Worship Music', body: 'Through songwriting and staffing, take worship to new heights in 2026.' },
      { title: 'Bible College', body: 'Dreamer’s Bible College and School of Worship/Music.' },
      { title: 'Spanish Ministry', body: 'Build more momentum in reaching our local Spanish Community.' },
      { title: 'Church Planting', body: 'Raise up and send out church planters and support missions work.' },
    ],
  },
  stock: {
    title: 'Stock Donations',
    textBefore:
      'Did you know that when you donate appreciated stock, you may avoid the tax on the gain while deducting 100% of the value of the contribution? That makes stock gifting one of the most tax-advantaged ways to give. ',
    /** Followed by a non-breaking space inside the <strong> (as live). */
    textStrong:
      'And when you donate stock, we get to keep the proceeds that would have gone to pay taxes - it’s a win-win for you and the church!',
    textAfter: 'And now it’s fast, safe, and free to donate stock to Dreamers Church Austin.',
    text2:
      'We have partnered with DonateStock.com to enable our church family to make stock donations in 10 minutes or less. By clicking on the DonateStock button below, you can initiate a stock gift from your brokerage through a secure portal in minutes at no cost to you.',
    videoTitle: 'DonateStock for Donors',
    button: 'Make a Stock Donation',
  },
} as const;

const es: Widen<typeof en> = {
  hero: {
    line1: 'HACIENDO UN',
    line2: 'IMPACTO.',
    line3: 'DEJANDO UN',
    line4: 'LEGADO.',
    imgAlt: 'Miembros de la iglesia celebrando un bautismo, orando y sirviendo como voluntarios.',
  },
  giveOnline: 'Dar en línea',
  why: {
    title1: 'Por qué',
    title2: 'damos.',
    textBefore: "¡Gracias por colaborar con Dreamer's Church! ",
    textStrong: 'Tu generosidad nos permite ayudar a más y más personas',
    textAfter:
      ' a conocer a Dios, encontrar comunidad, descubrir su propósito y marcar la diferencia. Estamos verdaderamente agradecidos por tu generosidad y esperamos que la comodidad y sencillez de dar en línea te sea de gran ayuda.',
    imgAAlt: 'Adultos y un niño orando juntos en el escenario.',
    imgCAlt: 'Un voluntario usando una motosierra para limpiar las ramas caídas.',
  },
  online: {
    phoneAlt: 'Teléfono que muestra el formulario de ofrendas en línea de Dreamer’s Church.',
    title: 'Dar en línea',
    body: 'Donar en línea o desde nuestra aplicación móvil es simple y seguro. Puedes dar una ofrenda única o programar donaciones recurrentes usando tu cuenta bancaria, tarjeta de débito o crédito. Una vez que crees tu cuenta, podrás ofrendar en solo segundos.',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    amazon: 'Amazon App Store',
  },
  legacy: {
    title: 'Ofrenda de Legado',
    introBefore:
      'Cuando iniciamos Dreamer’s Church hace seis años, Dios nos habló acerca de construir un LEGADO invirtiendo en cosas que trasciendan nuestras vidas, especialmente a través del dar para expandir el Reino de Dios y ayudar a otros a llegar a la fe. Aquí están nuestros seis ',
    introStrong: 'enfoques para la Ofrenda de Legado de este año:',
    focuses: [
      { title: 'Sede Legacy', body: 'Unas instalaciones para albergar los servicios de nuestra iglesia, la escuela y las actividades de alcance comunitario.' },
      { title: 'Alcance', body: 'Alcance para toda la ciudad, creyendo por un avivamiento aquí en Austin y más allá.' },
      { title: 'Música de alabanza', body: 'A través de la composición de canciones y el crecimiento del equipo, llevemos la alabanza a nuevas alturas en 2026.' },
      { title: 'Instituto bíblico', body: 'Dreamer’s Bible College y Escuela de Alabanza/Música.' },
      { title: 'Ministerio en español', body: 'Generar más impulso para alcanzar a nuestra comunidad hispana local.' },
      { title: 'Plantación de iglesias', body: 'Levantar y enviar plantadores de iglesias, y apoyar la obra misionera.' },
    ],
  },
  stock: {
    title: 'Donaciones en acciones',
    textBefore:
      '¿Sabías que cuando donas acciones apreciadas, puedes evitar el impuesto sobre las ganancias y al mismo tiempo deducir el 100% del valor de tu contribución? Esto hace que donar acciones sea una de las formas de dar con mayores ventajas fiscales. ',
    textStrong:
      'Y cuando donas acciones, nosotros podemos conservar los fondos que se habrían destinado al pago de impuestos; ¡es algo de beneficio mutuo para ti y para la iglesia!',
    textAfter: 'Y ahora es rápido, seguro y gratuito donar acciones a Dreamer’s Church Austin.',
    text2:
      'Nos hemos asociado con DonateStock.com para permitir que nuestra familia de la iglesia pueda hacer donaciones de acciones en 10 minutos o menos. Al hacer clic en el botón de DonateStock a continuación, puedes iniciar una donación de acciones desde tu cuenta de corretaje a través de un portal seguro en cuestión de minutos y sin costo alguno para ti.',
    videoTitle: 'DonateStock para donantes (video)',
    button: 'Haz una donación en acciones',
  },
};

export const giveCopy: Record<Lang, Widen<typeof en>> = { en, es };
