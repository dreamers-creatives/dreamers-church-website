/**
 * Events shown on the home page ("UPCOMING EVENTS") and /events (Upcoming and
 * Past tabs). Copied from the live site on 21 Dec 2026:
 *   upcoming: capture/content/events.json (+ the shorter home-page text in
 *             capture/content/index.json -> `summary`)
 *   past:     capture/content/events.interactions.json (Past tab)
 *
 * To add an event: copy a block, put the image in src/assets/images/ and set
 * `image` to its filename, set status 'upcoming'. Move finished events to
 * status 'past' (the live site does this by hand, so we do too).
 *
 * Text conventions: `description` keeps the live line breaks ("\n" = line
 * break, "\n\n" = new paragraph). `links` turns the given phrase inside the
 * description into a link. Render dates with formatEventDate().
 *
 * Spanish (/es): each event has an `es` block with the Spanish wording
 * (title, button label, image alt, description, summary, links). Links and
 * dates are shared. Use localizeEvent(event, lang) to get the event in a
 * language and formatEventDate(date, style, dateLocale(lang)) for its date.
 * When you add an event, add its `es` block too (anything missing falls back
 * to the English).
 *
 * THE CHURCH PHONE APP READS /events. Do not rename or remove these without
 * telling Pastor Poncho first: the ids panel-upcoming and panel-past, the
 * elist__empty message, one <article> per event, the classes ev-card__title
 * and ev-card__btn, <time datetime="YYYY-MM-DD"> (first day of the event), and
 * pictures served from /_astro/. Do not block automated reads of the page, and
 * tell him before redesigning it.
 */
import type { Lang } from '../i18n';

export interface ChurchEvent {
  id: string;
  status: 'upcoming' | 'past';
  title: string;
  /** ISO date (YYYY-MM-DD), local Austin date of the event */
  date: string;
  /** Last day (YYYY-MM-DD) of an event that runs several days; shown as "Jan 4 – 17, 2027" */
  endDate?: string;
  /** `href` is left out when the event has an `invite` */
  button?: { label: string; href?: string };
  /** Makes `button` open the device's share menu with this text and a link to `path` (InviteButton.astro) */
  invite?: { text: string; path: string };
  /** Optional second button, shown after `button` */
  button2?: { label: string; href: string };
  /** Filename in src/assets/images/ (use img() from src/lib/images.ts) */
  image?: string;
  imageAlt?: string;
  /** Full text as shown on /events */
  description?: string;
  /** Shorter text shown on the home page card (when it differs) */
  summary?: string;
  /** Phrases inside `description` that should be links */
  links?: { text: string; href: string }[];
  /** Spanish wording for /es (same meaning as the English fields above) */
  es?: EventTranslation;
}

export interface EventTranslation {
  title?: string;
  /** Spanish label for `button` (same link unless `buttonHref` is set) */
  buttonLabel?: string;
  /** Different link for `button` on the Spanish page (e.g. a Spanish PDF) */
  buttonHref?: string;
  /** Spanish text for `invite` (same page, in Spanish) */
  inviteText?: string;
  /** Spanish label for `button2` (same link) */
  button2Label?: string;
  imageAlt?: string;
  description?: string;
  summary?: string;
  /** Phrases inside the Spanish `description` that should be links */
  links?: { text: string; href: string }[];
}

export const events: ChurchEvent[] = [
  {
    id: "candlelight-service-2026",
    status: 'past',
    title: "Candlelight Service",
    date: "2026-12-20",
    button: { label: "Invite a Friend", href: "https://vreach.co/aboutdreamerschurch" },
    image: "cOVs9YU1ECry5EY1BDftd97aY.png",
    imageAlt: "candlelight services",
    description: "Join us at Dreamer’s Church for a Candlelight Service as we experience the wonder of Christmas together. There’s something beautiful about slowing down, gathering together, and remembering the hope we have in Jesus.\n\nBring your family, invite a friend, and make room for a meaningful moment in the middle of a busy season.\n\nSunday, December 20\n9:30 or 11:30 AM\n10700 Anderson Mill Rd, Austin, TX 78750\n\nWe saved you a seat!",
    summary: "There’s something beautiful about slowing down, gathering together, and remembering the hope we have in Jesus. Join us at Dreamer’s Church for a Candlelight Service as we experience the wonder of Christmas together. Bring your family, invite a friend, and make room for a meaningful moment in the middle of a busy season. Sunday, December 20 9:30 or 11:30 AM 10700 Anderson Mill Rd, Austin, TX 78750 We saved you a seat!",
    es: {
      title: "Servicio a la luz de las velas",
      buttonLabel: "Invita a un amigo",
      imageAlt: "Servicio a la luz de las velas",
      description: "Acompáñanos en Dreamer’s Church para un Servicio a la luz de las velas, mientras vivimos juntos la maravilla de la Navidad. Hay algo hermoso en bajar el ritmo, reunirnos y recordar la esperanza que tenemos en Jesús.\n\nTrae a tu familia, invita a un amigo y haz espacio para un momento significativo en medio de una temporada tan ocupada.\n\nDomingo 20 de diciembre\n9:30 u 11:30 AM\n10700 Anderson Mill Rd, Austin, TX 78750\n\n¡Te guardamos un lugar!",
      summary: "Hay algo hermoso en bajar el ritmo, reunirnos y recordar la esperanza que tenemos en Jesús. Acompáñanos en Dreamer’s Church para un Servicio a la luz de las velas, mientras vivimos juntos la maravilla de la Navidad. Trae a tu familia, invita a un amigo y haz espacio para un momento significativo en medio de una temporada tan ocupada. Domingo 20 de diciembre, 9:30 u 11:30 AM, 10700 Anderson Mill Rd, Austin, TX 78750. ¡Te guardamos un lugar!",
    },
  },
  {
    id: "water-baptism-2026-12",
    status: 'upcoming',
    title: "Water Baptism Sunday",
    // Monthly: after each baptism (1 PM that day) change this to the next date: 2027-02-28, then 2027-03-28.
    date: "2027-02-01",
    button: { label: "SIGN UP", href: "https://dreamerschurch.churchcenter.com/people/forms/1167070" },
    image: "GSoZziVx7PQWUoDsgXL5ZDIyXE8.png",
    imageAlt: "Water Baptism Sunday",
    description: "We're seeing so many people take the next step in their faith Journey! Have you been water baptized? Sign up today and our team will reach out and answer all your questions.\n\nWater baptism symbolizes your public declaration of faith. It's a transformative step in your spiritual journey, marking a new chapter in your life journey, surrounded by a community that supports and uplifts you.",
    summary: "Water baptism symbolizes your public declaration of faith.",
    es: {
      title: "Domingo de bautismos en agua",
      buttonLabel: "INSCRÍBETE",
      imageAlt: "Domingo de bautismos en agua",
      description: "¡Estamos viendo a tantas personas dar el siguiente paso en su camino de fe! ¿Ya te bautizaste en agua? Inscríbete hoy y nuestro equipo se comunicará contigo para responder todas tus preguntas.\n\nEl bautismo en agua simboliza tu declaración pública de fe. Es un paso transformador en tu camino espiritual, que marca un nuevo capítulo en tu vida, rodeado de una comunidad que te apoya y te levanta.",
      summary: "El bautismo en agua simboliza tu declaración pública de fe.",
    },
  },
  {
    id: "daniel-fast-2027-01",
    status: 'upcoming',
    title: "All-Church Daniel Fast",
    date: "2027-01-04",
    endDate: "2027-01-17",
    button: { label: "Download Food Guide", href: "/files/Daniel-Fast-Food-Guide.pdf" },
    button2: { label: "Get the pursueGod App", href: "https://www.pursuegod.com" },
    image: "daniel-fast-2027.webp",
    imageAlt: "All-Church Daniel Fast, January 4 to 17: prayer, the Word, together",
    description: "Let’s seek God together as a church family! From January 4 to 17, we’re setting aside meats, sweets, and treats for a Daniel Fast, and making more room for prayer and the Word.\n\nPlan your time with God each day, and come ready to hear from Him.\n\nRead along with us in the pursueGod Bible app, too! We’re going through the Gospels together, one chapter a day.\n\nNot sure what to eat? Download our simple food guide.",
    summary: "We’re setting aside meats, sweets, and treats to seek God together in prayer and the Word. Read through the Gospels with us, one chapter a day, and come ready to hear from Him.",
    es: {
      title: "Ayuno de Daniel de toda la iglesia",
      buttonLabel: "Descarga la guía",
      buttonHref: "/files/Guia-de-alimentos-Ayuno-de-Daniel.pdf",
      button2Label: "Descarga pursueGod",
      imageAlt: "Ayuno de Daniel de toda la iglesia, del 4 al 17 de enero: oración, la Palabra, juntos",
      description: "¡Busquemos a Dios juntos como familia de la iglesia! Del 4 al 17 de enero dejaremos a un lado las carnes, los dulces y las golosinas en un ayuno de Daniel, para dar más espacio a la oración y a la Palabra.\n\nPlanea tu tiempo con Dios cada día y ven con el corazón listo para escuchar su voz.\n\n¡Lee con nosotros también en la app bíblica pursueGod! Recorreremos juntos los Evangelios, un capítulo al día.\n\n¿No sabes qué comer? Descarga nuestra sencilla guía de alimentos.",
      summary: "Dejaremos a un lado las carnes, los dulces y las golosinas para buscar a Dios juntos en oración y en la Palabra. Lee los Evangelios con nosotros, un capítulo al día, con el corazón listo para escuchar su voz.",
    },
  },
  {
    id: "worship-prophetic-night-2027-01",
    status: 'upcoming',
    title: "Worship & Prophetic Night",
    date: "2027-01-17",
    button: { label: "Invite a Friend" },
    invite: {
      text: "I wanted to invite you to join me for our Worship and Prophetic Night, January 17, at 5 PM. Any chance you can make it?",
      path: "/prayer-and-fasting",
    },
    image: "worship-prophetic-night-2027.webp",
    imageAlt: "Worship and Prophetic Night with guest speakers Jerushah Tanner and Patrick Kiteley, Sunday, January 17, 5 to 7 PM",
    description: "Join us for a night of worship and prophetic ministry as we seek God together and make room to hear His voice.\n\nWe’re excited to welcome guest speakers Jerushah Tanner and Patrick Kiteley. Come expectant, and bring your family and friends!\n\nSunday, January 17\n5:00 - 7:00 PM\n10700 Anderson Mill Rd, Austin, TX 78750",
    summary: "Join us from 5:00 to 7:00 PM for a night of worship and prophetic ministry with guest speakers Jerushah Tanner and Patrick Kiteley. Come expectant, and bring your family and friends!",
    es: {
      title: "Noche de adoración y ministerio profético",
      buttonLabel: "Invita a un amigo",
      inviteText: "Quería invitarte a acompañarme a nuestra Noche de adoración y ministerio profético, el 17 de enero a las 5 PM. ¿Crees que puedas venir?",
      imageAlt: "Noche de adoración y ministerio profético con los invitados Jerushah Tanner y Patrick Kiteley, domingo 17 de enero, de 5 a 7 PM",
      description: "Acompáñanos en una noche de adoración y ministerio profético, mientras buscamos a Dios juntos y hacemos espacio para escuchar su voz.\n\nNos alegra recibir como predicadores invitados a Jerushah Tanner y Patrick Kiteley. ¡Ven con expectativa y trae a tu familia y amigos!\n\nDomingo 17 de enero\n5:00 - 7:00 PM\n10700 Anderson Mill Rd, Austin, TX 78750",
      summary: "Acompáñanos de 5:00 a 7:00 PM en una noche de adoración y ministerio profético con los predicadores invitados Jerushah Tanner y Patrick Kiteley. ¡Ven con expectativa y trae a tu familia y amigos!",
    },
  },
  {
    id: "small-groups-sign-up-2027",
    status: 'upcoming',
    title: "Small Groups Sign Up",
    date: "2027-01-24",
    button: { label: "Learn More", href: "https://dreamerschurch.churchcenter.com/groups/small-group-categories?enrollment=open_signup%2Crequest_to_join&filter=enrollment" },
    image: "2fL62Uouyr4iWAk8S51Ju7Z14Ug.png",
    imageAlt: "Small Groups Sign Up",
    description: "Small Groups are kicking off! We weren’t meant to do life alone. Whether you're new to the church or have been here for years, this is your opportunity to gather with others, build genuine relationships, and deepen your walk with God.\n\nSmall Groups are going and they will run through December—and this is your invitation to jump in. Groups meet throughout the week at various times and locations.\n\nSign up today and be part of what God is doing in this season. There’s a place for you.",
    summary: "Small Groups are kicking off! We weren’t meant to do life alone. Whether you're new to the church or have been here for years, this is your opportunity to gather with others, build genuine relationships, and deepen your walk with God.",
    es: {
      title: "Inscripciones a grupos pequeños",
      buttonLabel: "Más información",
      imageAlt: "Inscripciones a grupos pequeños",
      description: "¡Comienzan los grupos pequeños! No fuimos hechos para vivir la vida solos. Ya sea que seas nuevo en la iglesia o que lleves años aquí, esta es tu oportunidad de reunirte con otros, construir relaciones genuinas y profundizar tu caminar con Dios.\n\nLos grupos pequeños ya están en marcha y continuarán hasta diciembre, y esta es tu invitación a unirte. Los grupos se reúnen durante la semana en distintos horarios y lugares.\n\nInscríbete hoy y sé parte de lo que Dios está haciendo en esta temporada. Hay un lugar para ti.",
      summary: "¡Comienzan los grupos pequeños! No fuimos hechos para vivir la vida solos. Ya sea que seas nuevo en la iglesia o que lleves años aquí, esta es tu oportunidad de reunirte con otros, construir relaciones genuinas y profundizar tu caminar con Dios.",
    },
  },
  {
    id: "youth-summer-camp-2027",
    status: 'upcoming',
    title: "Youth Summer Camp 2027",
    date: "2027-06-07",
    endDate: "2027-06-11",
    button: { label: "LEARN MORE AND/OR REGISTER", href: "https://dreamerschurch.churchcenter.com/registrations/events/3897539" },
    image: "SRNnTWNnjSV8keAEiN0bxZvFt8.png",
    imageAlt: "Youth Summer Camp 2027",
    description: "Dreamer's Youth Camp 2027 is going to be Amazing! \nThis year our youth camp date is June 7th-11th. It will be both fun and powerful as we encounter God with all our Middle School and High School students.\n\nIn 2026, Dreamer’s Church Youth Camp was filled with lives being changed in the presence of God. Click here to watch the video recap of last years camp.",
    summary: "Dreamer's Youth Camp 2027 is going to be Amazing!  This year our youth camp date is June 7th-11th.",
    links: [{ text: "Click here", href: "https://www.facebook.com/share/v/1DcGJFGbT3/" }],
    es: {
      title: "Campamento de verano de jóvenes 2027",
      buttonLabel: "MÁS INFORMACIÓN E INSCRIPCIÓN",
      imageAlt: "Campamento de verano de jóvenes 2027",
      description: "¡El campamento de jóvenes 2027 de Dreamer's va a estar increíble! \nEste año, las fechas del campamento son del 7 al 11 de junio. Será divertido y poderoso a la vez, mientras nos encontramos con Dios junto con todos nuestros estudiantes de secundaria y preparatoria.\n\nEn 2026, el campamento de jóvenes de Dreamer’s Church estuvo lleno de vidas transformadas en la presencia de Dios. Haz clic aquí para ver el video resumen del campamento del año pasado.",
      summary: "¡El campamento de jóvenes 2027 de Dreamer's va a estar increíble! Este año, las fechas del campamento son del 7 al 11 de junio.",
      links: [{ text: "Haz clic aquí", href: "https://www.facebook.com/share/v/1DcGJFGbT3/" }],
    },
  },
  {
    id: "kids-christmas-program-2026-12",
    status: 'past',
    title: "Kids Christmas Program",
    date: "2026-12-13",
    button: { label: "Invite A Friend", href: "https://vreach.co/aboutdreamerschurch" },
    // Image not captured (the Past tab's images were not in the saved HTML).
    description: "Join us at Dreamer’s Church for our Kids Christmas Program on Sunday, December 13, at 9:30 or 11:30 AM. There’s something special about seeing the wonder of Christmas through the eyes of our kids. Come cheer on our kids as they help us celebrate the birth of Jesus and the hope He brings.\n\nBring your friends, gather your family, and invite a coworker to sit with you. Whether you’ve been part of Dreamer’s for years or this will be your first Sunday, we would love to celebrate with you.\n\nWe saved you a seat!",
    es: {
      title: "Programa navideño de niños",
      buttonLabel: "Invita a un amigo",
      description: "Acompáñanos en Dreamer’s Church para nuestro Programa navideño de niños el domingo 13 de diciembre, a las 9:30 u 11:30 AM. Hay algo especial en ver la maravilla de la Navidad a través de los ojos de nuestros niños. Ven a animar a nuestros niños mientras nos ayudan a celebrar el nacimiento de Jesús y la esperanza que Él trae.\n\nTrae a tus amigos, reúne a tu familia e invita a un compañero de trabajo a sentarse contigo. Ya sea que formes parte de Dreamer’s desde hace años o que este sea tu primer domingo, nos encantaría celebrar contigo.\n\n¡Te guardamos un lugar!",
    },
  },
  {
    id: "encounter-day-2026-11",
    status: 'past',
    title: "Encounter Day",
    date: "2026-11-21",
    button: { label: "REGISTER", href: "https://dreamerschurch.churchcenter.com/registrations/events/3876270" },
    // Image not captured (the Past tab's images were not in the saved HTML).
    description: "Our upcoming Encounter Day is an intentional space to slow down, lean in, and make room for God to meet us in a personal and powerful way.\n\nThis is part of our Discipleship pathway and is an all-church event for those in Small Groups. This day is about creating margin to know Him more deeply, to hear His voice more clearly, and to allow the Holy Spirit to do the kind of work that only He can do.\n\nRegister for November 21st, from 9:00 am to 2:00 pm. Snacks and lunch will be provided, and the cost to attend is $10. Childcare is available for $10 per child.",
    es: {
      title: "Encounter Day",
      buttonLabel: "REGÍSTRATE",
      description: "Nuestro próximo Encounter Day es un espacio intencional para bajar el ritmo, acercarnos a Dios y hacerle lugar para que se encuentre con nosotros de una manera personal y poderosa.\n\nEs parte de nuestra ruta de discipulado y es un evento para toda la iglesia, para quienes están en grupos pequeños. Este día se trata de hacer espacio para conocerlo más profundamente, escuchar su voz con más claridad y permitir que el Espíritu Santo haga la obra que solo Él puede hacer.\n\nRegístrate para el 21 de noviembre, de 9:00 AM a 2:00 PM. Habrá refrigerios y almuerzo, y el costo es de $10. Hay cuidado de niños disponible por $10 por niño.",
    },
  },
  {
    id: "worship-night-2026-10",
    status: 'past',
    title: "Worship Night",
    date: "2026-10-30",
    button: { label: "RSVP Free Tickets", href: "https://vreach.co/worship" },
    // Image not captured (the Past tab's images were not in the saved HTML).
    description: "Some nights are more than just another gathering, they become sacred moments we carry with us. On Friday, October 30, we’re setting aside the evening to simply seek God together, lift up the name of Jesus, and make room for the Holy Spirit to move in our hearts and in our church. \n\nWe believe this will be a significant night for the Dreamers Church family! A night of worship, prayer, surrender, healing, and fresh faith for what God is doing among us. Come expectant, bring your family and friends, and don’t miss this special night in the presence of God.",
    es: {
      title: "Noche de adoración",
      buttonLabel: "Reserva tus boletos gratis",
      description: "Algunas noches son más que una reunión más: se convierten en momentos sagrados que llevamos con nosotros. El viernes 30 de octubre apartaremos la noche para simplemente buscar a Dios juntos, exaltar el nombre de Jesús y dar lugar a que el Espíritu Santo se mueva en nuestros corazones y en nuestra iglesia.\n\n¡Creemos que será una noche muy significativa para la familia de Dreamers Church! Una noche de adoración, oración, entrega, sanidad y fe renovada por lo que Dios está haciendo entre nosotros. Ven con expectativa, trae a tu familia y amigos, y no te pierdas esta noche especial en la presencia de Dios.",
    },
  },
  {
    id: "legacy-night-2026-2026-10",
    status: 'past',
    title: "Legacy Night 2026",
    date: "2026-10-16",
    button: { label: "Register", href: "https://dreamerschurch.churchcenter.com/registrations/events/3875928" },
    // Image not captured (the Past tab's images were not in the saved HTML).
    description: "Celebrate 8 amazing years with us on Friday, October 16th at our Red Carpet Legacy Night with dinner at The Oasis on Lake Travis (in the Starlight Terrace). This will be a powerful and fun evening for our whole church as we celebrate all that God has done and look ahead with faith to the future He is calling us into.\n\nArrive between 6:00 and 7:00 PM to enjoy hors d'oeuvres and capture beautiful red-carpet photos. Dinner will begin promptly at 7:00 PM. Cost is $25 per person.\n\nCome ready to celebrate stories of God’s faithfulness, hear a special update from our Leadership Team, and catch a heartfelt glimpse of the Legacy doors God is opening for Dreamer’s Church.\n\nThis event is for all adults (middle school age and above). Tickets are required for all who attend. \n\nPlease note that childcare will not be provided.",
    es: {
      title: "Legacy Night 2026",
      buttonLabel: "Regístrate",
      description: "Celebra con nosotros 8 años increíbles el viernes 16 de octubre en nuestra Legacy Night de alfombra roja, con cena en The Oasis on Lake Travis (en la Starlight Terrace). Será una noche poderosa y divertida para toda nuestra iglesia, mientras celebramos todo lo que Dios ha hecho y miramos con fe hacia el futuro al que Él nos está llamando.\n\nLlega entre las 6:00 y las 7:00 PM para disfrutar de bocadillos y tomarte hermosas fotos en la alfombra roja. La cena comenzará puntualmente a las 7:00 PM. El costo es de $25 por persona.\n\nVen listo para celebrar historias de la fidelidad de Dios, escuchar una actualización especial de nuestro equipo de liderazgo y ver de cerca las puertas de legado que Dios está abriendo para Dreamer’s Church.\n\nEste evento es para todos los adultos (a partir de la edad de secundaria). Se requiere boleto para todos los asistentes.\n\nTen en cuenta que no habrá cuidado de niños.",
    },
  },
  {
    id: "small-group-leaders-training-2026-08",
    status: 'past',
    title: "Small Group Leaders Training",
    date: "2026-08-19",
    // The live Past tab links this event without a visible button label.
    button: { label: "Register", href: "http://dreamerschurch.churchcenter.com/registrations/events/3791935" },
    // Image not captured (the Past tab's images were not in the saved HTML).
    description: "Join us Wednesday August 19th and 26th, at Dreamers Church for our Fall Small Group Leaders Training.\n\nSmall Groups change lives, and you can help create a place where people find community, grow in their faith, and build meaningful relationships.\n\nWhether you are ready to lead a group, support a leader as an Assistant Leader, or open your home as a Host Home, there training is for you. Come with a heart for people and a willingness to help create a welcoming environment where everyone can belong.",
    es: {
      title: "Capacitación para líderes de grupos pequeños",
      buttonLabel: "Regístrate",
      description: "Acompáñanos los miércoles 19 y 26 de agosto en Dreamers Church para nuestra capacitación de otoño para líderes de grupos pequeños.\n\nLos grupos pequeños cambian vidas, y tú puedes ayudar a crear un lugar donde las personas encuentren comunidad, crezcan en su fe y construyan relaciones significativas.\n\nYa sea que estés listo para dirigir un grupo, apoyar a un líder como líder asistente o abrir tu casa como hogar anfitrión, esta capacitación es para ti. Ven con un corazón para las personas y la disposición de ayudar a crear un ambiente acogedor donde todos puedan pertenecer.",
    },
  },
  {
    id: "serve-day-2026-2026-07",
    status: 'past',
    title: "Serve Day 2026",
    date: "2026-07-18",
    button: { label: "Sign Up", href: "https://dreamerschurch.churchcenter.com/registrations/events/3694627" },
    // Image not captured (the Past tab's images were not in the saved HTML).
    description: "Let's serve our city together! On Saturday, July 18th, from 9:00 AM to 2:00 PM, we will gather as a church family for Serve Day. Sign up today!\n\nThis is more than just a project day. It is an opportunity to be the hands and feet of Jesus, love our neighbors, and make a practical difference in our church and community. When we serve together, we reflect the heart of God and remind people that they are seen, valued, and loved.\n\nWe would love for you, your family, your friends, and your Dream Team to be part of this special day. Everyone who signs up will receive a Serve Day shirt, so register today and let us know your shirt size.",
    es: {
      title: "Serve Day 2026",
      buttonLabel: "Inscríbete",
      description: "¡Sirvamos juntos a nuestra ciudad! El sábado 18 de julio, de 9:00 AM a 2:00 PM, nos reuniremos como familia de la iglesia para el Serve Day (Día de servicio). ¡Inscríbete hoy!\n\nEsto es más que un día de proyectos. Es una oportunidad de ser las manos y los pies de Jesús, amar a nuestro prójimo y marcar una diferencia práctica en nuestra iglesia y en nuestra comunidad. Cuando servimos juntos, reflejamos el corazón de Dios y les recordamos a las personas que son vistas, valoradas y amadas.\n\nNos encantaría que tú, tu familia, tus amigos y tu Dream Team formen parte de este día especial. Todos los que se inscriban recibirán una camiseta del Serve Day, así que regístrate hoy y dinos tu talla de camiseta.",
    },
  },
  {
    id: "learning-to-lead-2026-07",
    status: 'past',
    title: "Learning To Lead",
    date: "2026-07-08",
    button: { label: "REGISTER", href: "https://dreamerschurch.churchcenter.com/registrations/events/3683682" },
    // Image not captured (the Past tab's images were not in the saved HTML).
    description: "This year’s Learning to Lead series will carry a special emphasis on how the Holy Spirit shapes, strengthens, and empowers our leadership.\n\nThis six-week class is designed to help develop the leadership potential inside every person, whether you are currently serving in a high-capacity leadership role or simply have a desire to grow and step into leadership one day.\n\nTogether, we will learn how to grow in our leadership gifting, build our faith, and take the next step God is calling us to take.\n\nThe cost is $10, which covers the leadership manual and materials. Childcare will not be provided.\n\nSpace is limited, so register today to reserve your spot  and help us make sure your leadership manual is printed and ready for you.",
    es: {
      title: "Learning To Lead",
      buttonLabel: "REGÍSTRATE",
      description: "La serie Learning to Lead (Aprendiendo a liderar) de este año tendrá un énfasis especial en cómo el Espíritu Santo forma, fortalece y capacita nuestro liderazgo.\n\nEsta clase de seis semanas está diseñada para ayudar a desarrollar el potencial de liderazgo que hay dentro de cada persona, ya sea que actualmente sirvas en un rol de liderazgo de gran responsabilidad o que simplemente tengas el deseo de crecer y asumir el liderazgo algún día.\n\nJuntos aprenderemos a crecer en nuestro don de liderazgo, edificar nuestra fe y dar el siguiente paso al que Dios nos está llamando.\n\nEl costo es de $10, que cubre el manual de liderazgo y los materiales. No habrá cuidado de niños.\n\nEl cupo es limitado, así que regístrate hoy para reservar tu lugar y ayudarnos a tener tu manual de liderazgo impreso y listo para ti.",
    },
  },
  {
    id: "prime-high-school-summer-opportunity-2026-06",
    status: 'past',
    title: "PRIME - High School Summer Opportunity",
    date: "2026-06-10",
    button: { label: "LEARN MORE & REGISTER", href: "https://dreamerschurch.churchcenter.com/registrations/events/3658346" },
    // Image not captured (the Past tab's images were not in the saved HTML).
    description: "Dreamer's Youth Ministry + Dreamer's Bible College, is launching the PRIME Internship Bible Courses this summer—designed specifically for high school students hungry to grow in faith and leadership.\n\nThrough this 10-week experience, students will learn to integrate a Biblical worldview into everyday life, deepen their understanding of God’s Word, and step confidently into their calling. This course also serves as a foundational step in leadership development and the discipleship pathway.\n\nClasses begin Wednesday, June 10th, and will meet weekly from 1:00–5:00 PM, then students will have dinner together and will stay through until the end of youth ministry at 8:30pm.\nEach student will earn 1 Dreamer's Bible College credit upon completion of all class lectures.\n\nCost: $100 per student. DBC Credit and dinners are included in the cost.",
    es: {
      title: "PRIME: oportunidad de verano para estudiantes de preparatoria",
      buttonLabel: "MÁS INFORMACIÓN E INSCRIPCIÓN",
      description: "Dreamer's Youth (nuestro ministerio de jóvenes) y Dreamer's Bible College lanzan este verano los cursos bíblicos de la pasantía PRIME, diseñados especialmente para estudiantes de preparatoria con hambre de crecer en la fe y en el liderazgo.\n\nA lo largo de esta experiencia de 10 semanas, los estudiantes aprenderán a integrar una cosmovisión bíblica en su vida diaria, profundizarán su comprensión de la Palabra de Dios y darán pasos con confianza hacia su llamado. Este curso también es un paso fundamental en el desarrollo de liderazgo y en la ruta de discipulado.\n\nLas clases comienzan el miércoles 10 de junio y se reunirán cada semana de 1:00 a 5:00 PM; después, los estudiantes cenarán juntos y se quedarán hasta el final del ministerio de jóvenes a las 8:30 PM.\nCada estudiante obtendrá 1 crédito de Dreamer's Bible College al completar todas las clases.\n\nCosto: $100 por estudiante. El crédito de DBC y las cenas están incluidos en el costo.",
    },
  },
  {
    id: "easter-sunday-additional-services-2026-04",
    status: 'past',
    title: "Easter Sunday Additional Services",
    date: "2026-04-05",
    // Live linked "RSVP" to /easter, which no longer exists; past event, so no button.
    // Image not captured (the Past tab's images were not in the saved HTML).
    description: "There's something special for the whole family! RSVP today to save your spots for the service you plan to attend.\n\nWe have 3 services to choose from; 9:30 AM & 11:30 AM English and 1:30 PM Español. We'll have a family photo booth, an animal petting zoo for the kids, an egg hunt, and our cafe will be open before and after service. We’ve have an exciting Kids program, powerful worship, and a message that’ll stir your faith and gratitude.",
    es: {
      title: "Servicios adicionales del Domingo de Resurrección",
      description: "¡Hay algo especial para toda la familia! Reserva hoy tus lugares para el servicio al que planeas asistir.\n\nTenemos 3 servicios para elegir: 9:30 AM y 11:30 AM en inglés, y 1:30 PM en español. Tendremos una cabina de fotos familiar, un mini zoológico para que los niños acaricien a los animales, una búsqueda de huevos, y nuestro café estará abierto antes y después del servicio. Tendremos un emocionante programa para niños, adoración poderosa y un mensaje que avivará tu fe y tu gratitud.",
    },
  },
  {
    id: "mariage-night-2026-02",
    status: 'past',
    title: "Mariage Night",
    date: "2026-02-20",
    button: { label: "Register", href: "https://dreamerschurch.churchcenter.com/registrations/events/3392444" },
    // Image not captured (the Past tab's images were not in the saved HTML).
    description: "Marriage is one of God’s greatest gifts, and it deserves time, intention, and investment. This evening is designed to help couples reconnect, communicate, and grow stronger together. Whether you're married, engaged, or heading that way, this night will encourage your relationship and help you grow stronger together.\n\nWe will have Pastors Bob & Cara Grimm joining us for this uplifting, practical, and faith-filled experience that will leave you refreshed and inspired.\n\nLimited space, so please sign up today:\n\n6:30 hors d’oeuvres; 7:00 - 9:30 PM\n\nCost: $25 per person | Childcare: Available for $10 per child",
    es: {
      title: "Noche de matrimonios",
      buttonLabel: "Regístrate",
      description: "El matrimonio es uno de los regalos más grandes de Dios, y merece tiempo, intención e inversión. Esta noche está diseñada para ayudar a las parejas a reconectarse, comunicarse y fortalecerse juntas. Ya sea que estén casados, comprometidos o en camino a estarlo, esta noche animará su relación y les ayudará a crecer y fortalecerse juntos.\n\nNos acompañarán los pastores Bob y Cara Grimm en esta experiencia edificante, práctica y llena de fe que los dejará renovados e inspirados.\n\nEl cupo es limitado, así que inscríbanse hoy:\n\n6:30 bocadillos; 7:00 - 9:30 PM\n\nCosto: $25 por persona | Cuidado de niños: disponible por $10 por niño",
    },
  },
  {
    id: "parenting-workshop-2026-02",
    status: 'past',
    title: "Parenting Workshop",
    date: "2026-02-17",
    button: { label: "Register", href: "https://dreamerschurch.churchcenter.com/registrations/events/3392494" },
    // Image not captured (the Past tab's images were not in the saved HTML).
    description: "Parenting is one of the most important callings we will ever have, and none of us were meant to do it alone! Pastors Bob & Cara Grimm will share principles and tools to equip, encourage, and empower parents of kids of all ages. You will walk away with practical tools, a fresh perspective, and renewed confidence for raising your children in today’s world.\nThis is a hands-on, hope-filled workshop that meets you right where you are. Whether you are parenting toddlers, teens, or somewhere in between, you will gain insight that helps you lead your home with wisdom, grace, and strength.\n11:00 AM - 2:00 PM\nCost: $10 per person | Childcare: Available for $10 per child",
    es: {
      title: "Taller para padres",
      buttonLabel: "Regístrate",
      description: "¡Criar a los hijos es uno de los llamados más importantes que tendremos, y ninguno de nosotros fue hecho para hacerlo solo! Los pastores Bob y Cara Grimm compartirán principios y herramientas para equipar, animar y fortalecer a padres con hijos de todas las edades. Te llevarás herramientas prácticas, una perspectiva fresca y una confianza renovada para criar a tus hijos en el mundo de hoy.\nEste es un taller práctico y lleno de esperanza que te encuentra justo donde estás. Ya sea que estés criando niños pequeños, adolescentes o algo intermedio, obtendrás ideas que te ayudarán a guiar tu hogar con sabiduría, gracia y fortaleza.\n11:00 AM - 2:00 PM\nCosto: $10 por persona | Cuidado de niños: disponible por $10 por niño",
    },
  },
  {
    id: "21-days-of-prayer-and-fasting-2026-01",
    status: 'past',
    title: "21 Days of Prayer and Fasting",
    date: "2026-01-05",
    // Image not captured (the Past tab's images were not in the saved HTML).
    es: {
      title: "21 días de oración y ayuno",
    },
  },
  {
    id: "backpack-outreaches-2025-08",
    status: 'past',
    title: "Backpack Outreaches",
    date: "2025-08-25",
    // Image not captured (the Past tab's images were not in the saved HTML).
    description: "Thanks to everyone who participated in our Dreamer's Church Back to School Backpack outreach. We assembled 150 backpacks for elementary and middle school students in our city who are walking through tough financial situations.\n\nThis was more than just handing out school supplies — it was a chance to be the hands and feet of Jesus to families who need to know they’re seen, loved, and not alone. Every backpack was filled with school essentials and prayed over. We believe that each one is a seed of hope in a young person's life.",
    es: {
      title: "Alcance de mochilas escolares",
      description: "Gracias a todos los que participaron en el alcance de mochilas de regreso a clases de Dreamer's Church. Armamos 150 mochilas para estudiantes de primaria y secundaria de nuestra ciudad que están pasando por situaciones económicas difíciles.\n\nEsto fue mucho más que repartir útiles escolares: fue una oportunidad de ser las manos y los pies de Jesús para familias que necesitan saber que son vistas, amadas y que no están solas. Cada mochila se llenó de útiles esenciales y se oró por ella. Creemos que cada una es una semilla de esperanza en la vida de un joven.",
    },
  },
];

export const upcomingEvents = events
  .filter((e) => e.status === 'upcoming')
  .sort((a, b) => a.date.localeCompare(b.date));

export const pastEvents = events
  .filter((e) => e.status === 'past')
  .sort((a, b) => b.date.localeCompare(a.date));

/**
 * Format an ISO date the two ways the live site does:
 *   'short' -> "Dec 20, 2026"            (/events date tag)
 *   'long'  -> "Sunday, December 20, 2026" (home page cards)
 * With `endIso` (an event's `endDate`) both give a range without weekdays:
 * "Jan 4 – 17, 2027" / "January 4 – 17, 2027".
 */
export function formatEventDate(iso: string, style: 'short' | 'long' = 'short', locale = 'en-US', endIso?: string): string {
  const toDate = (s: string) => {
    const [y, m, d] = s.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, d, 12));
  };
  const date = toDate(iso);
  if (endIso) {
    return new Intl.DateTimeFormat(locale, {
      month: style === 'long' ? 'long' : 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    }).formatRange(date, toDate(endIso));
  }
  return new Intl.DateTimeFormat(
    locale,
    style === 'long'
      ? { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }
      : { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' },
  ).format(date);
}

/**
 * The event with its wording in `lang` (English as is; Spanish from `es`,
 * falling back to the English field when a Spanish one is missing).
 */
export function localizeEvent(e: ChurchEvent, lang: Lang = 'en'): ChurchEvent {
  if (lang === 'en' || !e.es) return e;
  const t = e.es;
  return {
    ...e,
    title: t.title ?? e.title,
    button: e.button && { label: t.buttonLabel ?? e.button.label, href: t.buttonHref ?? e.button.href },
    invite: e.invite && { ...e.invite, text: t.inviteText ?? e.invite.text },
    button2: e.button2 && { ...e.button2, label: t.button2Label ?? e.button2.label },
    imageAlt: t.imageAlt ?? e.imageAlt,
    description: t.description ?? e.description,
    summary: t.summary ?? e.summary,
    links: t.links ?? e.links,
  };
}

/** Locale for formatEventDate(): 'es-US' gives "20 dic 2026" / "domingo, 20 de diciembre de 2026". */
export function dateLocale(lang: Lang = 'en'): string {
  return lang === 'es' ? 'es-US' : 'en-US';
}
