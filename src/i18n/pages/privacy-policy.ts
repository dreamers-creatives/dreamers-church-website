/**
 * Copy for /privacy-policy and /es/privacy-policy
 * (src/components/pages/privacy-policy/PrivacyPolicyPage.astro).
 * English is the live wording exactly; Spanish is a translation of it.
 */
import type { Lang } from '../index';
import type { Widen } from '../en';

const en = {
  title: 'Privacy Policy',
  updated: 'Last updated: November 10, 2026',
  intro:
    'Dreamer’s Church (“we,” “us”) is a church at 10700 Anderson Mill Rd, Austin, TX 78750. This policy explains what information we collect when you visit dreamerschurch.com or contact us through it, how we use it, and the choices you have. By using our website, you agree to this policy.',
  giveH: 'Information you give us',
  give: [
    'We collect what you choose to send us through forms and sign-ups on our site. Depending on the form, that can include your name, email address, phone number, the service or event you plan to attend, your message, and any prayer request or notes you write.',
    'Information you submit through our website sign-up forms is stored in Planning Center, the church management system we use to follow up with visitors and manage events. Messages you send through our "Send us a message" contact form, and answers you submit through our "Plan your visit" form, are collected and stored by Typeform, which we use to receive them.',
    'If you ask a leader to follow up about visiting, we may contact you by phone, text message, or email at the contact details you provided. You may also share your contact details through lead forms on our Meta (Facebook and Instagram) and Google ads. If you give us your phone number there and agree to be contacted, we may text you about the visit or event you asked about. When you submit our "Plan your visit" form with your phone number, you agree that we may follow up with you by text message about your visit. Standard message and data rates may apply, and you can tell us to stop at any time.',
    'Online giving and event registrations are handled through Planning Center on its own pages, and stock gifts are handled through DonateStock. Their privacy policies apply there, and we do not see or store your full card number.',
  ],
  cookiesH: 'Cookies and website tools',
  cookiesIntro:
    'Our site uses cookies and similar technologies, and four third-party tools that collect information automatically when you visit:',
  cookiesList: [
    'Google Analytics shows us how people use the site, such as pages viewed, device type, and the general area visitors come from.',
    'Meta Pixel (Facebook and Instagram) tells us when someone who saw our ads visits the site, so we can measure and improve our outreach.',
    'TikTok Pixel does the same for our TikTok ads.',
    'OpenAI Pixel measures visits and actions, such as clicking a sign-up link, that come from our ads on OpenAI products such as ChatGPT.',
  ],
  cookiesAfter:
    'These tools may collect your IP address, browser and device details, and the pages you view. They may share that data with Google, Meta, TikTok, and OpenAI under those companies’ own policies. We do not use these tools to collect sensitive details like what you type into our forms.',
  useH: 'How we use and share information',
  use: 'We use your information to respond to you, follow up about visits and events, pray for you when you ask, run and improve our website, and measure our outreach. We do not sell your personal information. We share it only with service providers who help us run the site and communications, when the law requires it, or with your permission.',
  childrenH: 'Children',
  children:
    'Our site is meant for adults and families. We do not knowingly collect personal information from children under 13. If a child has sent us information, contact us and we will delete it.',
  choicesH: 'Your choices',
  choices: [
    'Turn off or limit cookies in your browser settings.',
    'Opt out of Google Analytics with Google’s browser add-on.',
    'Control ad personalization in your Facebook, Instagram, and TikTok account settings.',
    'Ask us to see, correct, or delete the information you sent us, or to stop contacting you, using the details below.',
  ],
  securityH: 'Security and changes',
  security:
    'We take reasonable steps to protect your information, but no website is completely secure. We may update this policy and will change the date at the top when we do.',
  contactH: 'Contact us',
  contact: 'Dreamer’s Church, 10700 Anderson Mill Rd, Austin, TX 78750. Phone (512) 537-5871. Email admin@dreamers.church.',
} as const;

const es: Widen<typeof en> = {
  title: 'Política de privacidad',
  updated: 'Última actualización: 10 de noviembre de 2026',
  intro:
    'Dreamer’s Church (“nosotros”) es una iglesia ubicada en 10700 Anderson Mill Rd, Austin, TX 78750. Esta política explica qué información recopilamos cuando visitas dreamerschurch.com o te comunicas con nosotros a través del sitio, cómo la usamos y qué opciones tienes. Al usar nuestro sitio web, aceptas esta política.',
  giveH: 'Información que nos das',
  give: [
    'Recopilamos lo que decides enviarnos a través de los formularios e inscripciones de nuestro sitio. Según el formulario, puede incluir tu nombre, correo electrónico, número de teléfono, el servicio o evento al que piensas asistir, tu mensaje y cualquier petición de oración o nota que escribas.',
    'La información que envías por medio de los formularios de inscripción de nuestro sitio se guarda en Planning Center, el sistema de administración que usamos para dar seguimiento a quienes nos visitan y para organizar eventos. Los mensajes que envías con nuestro formulario de contacto "Envíanos un mensaje" y las respuestas que envías con nuestro formulario "Planifica tu visita" los recibe y guarda Typeform, el servicio que usamos para recibirlos.',
    'Si le pides a un líder que se comunique contigo acerca de tu visita, podemos contactarte por teléfono, mensaje de texto o correo electrónico con los datos que nos diste. También puedes compartir tus datos de contacto en los formularios de nuestros anuncios en Meta (Facebook e Instagram) y Google. Si allí nos das tu número de teléfono y aceptas que te contactemos, podemos enviarte mensajes de texto sobre la visita o el evento que te interesa. Cuando envías nuestro formulario "Planifica tu visita" con tu número de teléfono, aceptas que te demos seguimiento por mensaje de texto acerca de tu visita. Pueden aplicarse las tarifas normales de mensajes y datos, y puedes pedirnos que dejemos de escribirte en cualquier momento.',
    'Las donaciones en línea y las inscripciones a eventos se manejan a través de Planning Center en sus propias páginas, y las donaciones de acciones a través de DonateStock. Allí se aplican sus propias políticas de privacidad, y nosotros no vemos ni guardamos el número completo de tu tarjeta.',
  ],
  cookiesH: 'Cookies y herramientas del sitio',
  cookiesIntro:
    'Nuestro sitio usa cookies y tecnologías similares, y cuatro herramientas de terceros que recopilan información automáticamente cuando nos visitas:',
  cookiesList: [
    'Google Analytics nos muestra cómo se usa el sitio, por ejemplo las páginas vistas, el tipo de dispositivo y la zona general de donde vienen los visitantes.',
    'Meta Pixel (Facebook e Instagram) nos indica cuando alguien que vio nuestros anuncios visita el sitio, para que podamos medir y mejorar nuestro alcance.',
    'TikTok Pixel hace lo mismo con nuestros anuncios en TikTok.',
    'OpenAI Pixel mide las visitas y acciones, como hacer clic en un enlace de inscripción, que vienen de nuestros anuncios en productos de OpenAI como ChatGPT.',
  ],
  cookiesAfter:
    'Estas herramientas pueden recopilar tu dirección IP, los datos de tu navegador y dispositivo, y las páginas que visitas. Pueden compartir esos datos con Google, Meta, TikTok y OpenAI según las políticas de esas empresas. No usamos estas herramientas para recopilar datos sensibles, como lo que escribes en nuestros formularios.',
  useH: 'Cómo usamos y compartimos la información',
  use: 'Usamos tu información para responderte, darte seguimiento sobre visitas y eventos, orar por ti cuando nos lo pides, mantener y mejorar nuestro sitio web y medir nuestro alcance. No vendemos tu información personal. Solo la compartimos con proveedores de servicios que nos ayudan a operar el sitio y nuestras comunicaciones, cuando la ley lo exige o con tu permiso.',
  childrenH: 'Niños',
  children:
    'Nuestro sitio está pensado para adultos y familias. No recopilamos a sabiendas información personal de niños menores de 13 años. Si un niño nos ha enviado información, comunícate con nosotros y la borraremos.',
  choicesH: 'Tus opciones',
  choices: [
    'Desactiva o limita las cookies en la configuración de tu navegador.',
    'Excluye tus datos de Google Analytics con el complemento para navegadores de Google.',
    'Controla la personalización de anuncios en la configuración de tus cuentas de Facebook, Instagram y TikTok.',
    'Pídenos ver, corregir o borrar la información que nos enviaste, o que dejemos de contactarte, usando los datos de abajo.',
  ],
  securityH: 'Seguridad y cambios',
  security:
    'Tomamos medidas razonables para proteger tu información, pero ningún sitio web es completamente seguro. Podemos actualizar esta política y, cuando lo hagamos, cambiaremos la fecha que aparece arriba.',
  contactH: 'Contáctanos',
  contact:
    'Dreamer’s Church, 10700 Anderson Mill Rd, Austin, TX 78750. Teléfono (512) 537-5871. Correo electrónico admin@dreamers.church.',
};

export const privacyPolicyCopy: Record<Lang, Widen<typeof en>> = { en, es };
