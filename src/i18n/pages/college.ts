/**
 * Copy for /college and /es/college
 * (src/components/pages/college/CollegePage.astro).
 * English is the live wording exactly; Spanish is a translation of it.
 * "Dreamer's Bible College" stays as the name in both languages.
 *
 * Rich text (`Rich`) is a list of pieces rendered in CollegePage.astro:
 *   'text'       plain text (may hold entities such as &nbsp;, rendered raw)
 *   { b: '…' }   bold text (<strong>)
 *   { br: 1 }    line break (<br />)
 * The REQUEST INFO PACKET card has its own copy in
 * src/components/pages/college/InfoPacketForm.astro.
 */
import type { Lang } from '../index';
import type { Widen } from '../en';

export type RichPiece = string | { b: string } | { br: 1 };
export type Rich = readonly RichPiece[];

const en = {
  hero: {
    title: ["DREAMER'S", 'BIBLE', 'COLLEGE'],
    taglineStart: 'BUILDING LEADERS, ',
    taglineAccent: 'CHANGING LIVES',
    button: "There's Still Time to Apply!",
    imageAlt: 'Bible college students learning, celebrating graduation, and greeting friends.',
  },
  adventure: {
    titleAccent: 'Start the Adventure',
    titleRest: ' of a Lifetime this Next Semester',
    previewAlt: "Dreamer's Bible College students in class learning the Bible in Austin, Texas",
    previewPill: 'Sign Up for Our Preview Day',
    paragraphs: [
      ['START THE ADVENTURE! What if the next season of your life was more than just college credits? What if it was a life-changing adventure with God?'],
      ['Dreamer’s Bible College is designed to help you grow deeper in your faith, learn the Bible, discover your calling, and become the leader God created you to be. Whether you feel called to ministry, leadership, or simply want to build your life on a stronger foundation, this is a place where your faith can come alive.'],
      [
        'You will study Scripture, serve in the local church, build lifelong friendships, and experience two unforgettable trips within the United States, all while earning your Bible college degree.',
        { br: 1 },
        'This is more than a program. It is a launchpad for your purpose. Come grow with us, serve with us, and take a bold step into the future God has for you.',
      ],
    ] as readonly Rich[],
  },
  applyScholarship: 'Apply For Scholarship To Bible College',
  applyCollege: "Apply For Dreamer's Bible College",
  next: {
    videoTitle: "Take a Gap Year at Dreamer's Bible College (YouTube)",
    title: 'Ready to take your faith to the next level?',
    body: [
      'Dreamer’s Bible College in Austin, Texas is more than a school—it’s a launchpad for your calling.',
      { br: 1 },
      { b: 'This is your moment to go ALL IN.' },
      ' Whether you feel called to ministry, leadership, or simply want to deepen your walk with God, Dreamer’s Bible College will equip you to live with purpose and spiritual strength.',
      { br: 1 },
      'We’re here to help you dive into God’s Word, discover your identity in Christ, and step boldly into the future He’s designed for you.',
      { br: 1 },
      { b: 'Let’s grow. Let’s lead. Let’s build the Kingdom—together.' },
    ] as Rich,
  },
  overview: {
    title: "Dreamer's Bible College Overview",
    intro: [
      "Dreamer's Bible College is a unique 1, 2 and 4&nbsp; year program committed to raising up and empowering people to develop their God given destiny and expand their scriptural knowledge while getting hands-on experience serving in the church.",
    ] as Rich,
    photoAlt: 'Two women talking with a man and a woman using her phone outdoors.',
    sideText1: [
      'Don’t let anything hold you back from saying “YES” to this opportunity. ',
      { b: 'If you’re serious about learning, growing, and becoming who God created you to be, we want to partner with you to make it happen.' },
    ] as Rich,
    sideText2: [
      { b: 'If finances are a challenge, we have partial scholarships available to apply for.' },
      ' &nbsp; Apply today and let’s get ready to chase those God-sized dreams together!',
    ] as Rich,
  },
  focus: {
    title: '4 Primary Ministry Focuses',
    items: [
      {
        title: 'Creative',
        text: 'Go beyond the screen and the stage to master the art of visual storytelling. This focus provides hands-on experience in production, design, and media, empowering you to use your technical and artistic talents to communicate the Gospel in innovative ways.',
      },
      {
        title: 'Youth',
        text: "Step into the world of middle and high school ministry to help shape the next generation. You’ll gain practical experience in mentorship, event programming, and small-group leadership, learning how to effectively engage and disciple students in today's culture.",
      },
      {
        title: 'Worship',
        text: 'Develop your musical craft and leadership heart in a live ministry environment. This focus bridges the gap between musical skill and spiritual leadership, giving you the platform to lead congregations and understand the mechanics of a thriving worship department.',
      },
      {
        title: 'Kids',
        text: 'Discover the joy and strategy of building a foundation of faith for children. You’ll get direct experience in classroom management, creative teaching, and family ministry, equipping you to create safe, high-energy environments where the youngest members of the church can meet Jesus.',
      },
    ],
    collageAlt: 'Bible college students studying Scripture, attending class, and gathering with friends.',
    ctaText:
      "We would love to meet you and answer any questions you have about Dreamer's Bible College. Take the next step and fill out our inquiry form and one of our team members will reach out to you personally.",
    buttons: {
      nextSteps: 'TAKE THE NEXT STEPS',
      aboutOurCity: 'ABOUT OUR CITY',
      faqs: 'FAQS',
      handbook: 'HANDBOOK',
      fallSchedule: 'FALL SCHEDULE',
    },
  },
  testimony: {
    text: 'Don’t just take our word for it, see how our past students were transformed by the program!',
    videoTitle: "Dreamer's Bible College student stories (YouTube)",
  },
} as const;

const es: Widen<typeof en> = {
  hero: {
    title: ["DREAMER'S", 'BIBLE', 'COLLEGE'],
    taglineStart: 'FORMANDO LÍDERES, ',
    taglineAccent: 'CAMBIANDO VIDAS',
    button: '¡Aún estás a tiempo de inscribirte!',
    imageAlt: 'Estudiantes del instituto bíblico aprendiendo, celebrando su graduación y saludando a sus amigos.',
  },
  adventure: {
    titleAccent: 'Comienza la aventura',
    titleRest: ' de tu vida este próximo semestre',
    previewAlt: "Estudiantes de Dreamer's Bible College en clase, aprendiendo la Biblia en Austin, Texas",
    previewPill: 'Inscríbete a nuestro Preview Day',
    paragraphs: [
      ['¡COMIENZA LA AVENTURA! ¿Y si la próxima etapa de tu vida fuera mucho más que créditos universitarios? ¿Y si fuera una aventura con Dios que cambiara tu vida?'],
      ['Dreamer’s Bible College está diseñado para ayudarte a crecer en tu fe, aprender la Biblia, descubrir tu llamado y convertirte en el líder que Dios te creó para ser. Ya sea que sientas el llamado al ministerio o al liderazgo, o simplemente quieras construir tu vida sobre un fundamento más firme, este es un lugar donde tu fe puede cobrar vida.'],
      [
        'Estudiarás las Escrituras, servirás en la iglesia local, harás amistades para toda la vida y vivirás dos viajes inolvidables dentro de los Estados Unidos, todo mientras obtienes tu título del instituto bíblico.',
        { br: 1 },
        'Esto es más que un programa. Es una plataforma de lanzamiento para tu propósito. Ven a crecer con nosotros, a servir con nosotros, y da un paso valiente hacia el futuro que Dios tiene para ti.',
      ],
    ],
  },
  applyScholarship: 'Solicita una beca para el instituto bíblico',
  applyCollege: "Inscríbete en Dreamer's Bible College",
  next: {
    videoTitle: "Toma un año sabático en Dreamer's Bible College (YouTube)",
    title: '¿Listo para llevar tu fe al siguiente nivel?',
    body: [
      'Dreamer’s Bible College, en Austin, Texas, es más que una escuela: es una plataforma de lanzamiento para tu llamado.',
      { br: 1 },
      { b: 'Este es tu momento de darlo TODO.' },
      ' Ya sea que sientas el llamado al ministerio o al liderazgo, o simplemente quieras profundizar tu caminar con Dios, Dreamer’s Bible College te equipará para vivir con propósito y fortaleza espiritual.',
      { br: 1 },
      'Estamos aquí para ayudarte a sumergirte en la Palabra de Dios, descubrir tu identidad en Cristo y avanzar con valentía hacia el futuro que Él ha diseñado para ti.',
      { br: 1 },
      { b: 'Crezcamos. Lideremos. Construyamos el Reino, juntos.' },
    ],
  },
  overview: {
    title: "Conoce Dreamer's Bible College",
    intro: [
      "Dreamer's Bible College es un programa único de 1, 2 y 4&nbsp; años, comprometido a levantar y empoderar a las personas para que desarrollen el destino que Dios les dio y amplíen su conocimiento de las Escrituras, mientras adquieren experiencia práctica sirviendo en la iglesia.",
    ],
    photoAlt: 'Dos mujeres conversando al aire libre con un hombre y una mujer que usa su teléfono.',
    sideText1: [
      'Que nada te detenga de decir “SÍ” a esta oportunidad. ',
      { b: 'Si de verdad quieres aprender, crecer y llegar a ser quien Dios te creó para ser, queremos acompañarte para que lo hagas realidad.' },
    ],
    sideText2: [
      { b: 'Si las finanzas son un desafío, tenemos becas parciales que puedes solicitar.' },
      ' &nbsp; ¡Inscríbete hoy y preparémonos para perseguir juntos esos sueños del tamaño de Dios!',
    ],
  },
  focus: {
    title: '4 enfoques ministeriales principales',
    items: [
      {
        title: 'Creativo',
        text: 'Ve más allá de la pantalla y la plataforma para dominar el arte de contar historias de forma visual. Este enfoque te da experiencia práctica en producción, diseño y medios, y te capacita para usar tus talentos técnicos y artísticos para comunicar el Evangelio de maneras innovadoras.',
      },
      {
        title: 'Jóvenes',
        text: 'Adéntrate en el ministerio de secundaria y preparatoria para ayudar a formar a la próxima generación. Obtendrás experiencia práctica en mentoría, programación de eventos y liderazgo de grupos pequeños, y aprenderás a conectar con los estudiantes y discipularlos de manera efectiva en la cultura de hoy.',
      },
      {
        title: 'Adoración',
        text: 'Desarrolla tu talento musical y tu corazón de líder en un ambiente de ministerio en vivo. Este enfoque une la habilidad musical con el liderazgo espiritual, y te da la plataforma para dirigir congregaciones y entender cómo funciona un departamento de adoración que florece.',
      },
      {
        title: 'Niños',
        text: 'Descubre la alegría y la estrategia de construir un fundamento de fe en los niños. Tendrás experiencia directa en el manejo del salón de clases, la enseñanza creativa y el ministerio familiar, y estarás preparado para crear ambientes seguros y llenos de energía donde los más pequeños de la iglesia puedan conocer a Jesús.',
      },
    ],
    collageAlt: 'Estudiantes del instituto bíblico estudiando las Escrituras, asistiendo a clase y reuniéndose con amigos.',
    ctaText:
      "Nos encantaría conocerte y responder cualquier pregunta que tengas sobre Dreamer's Bible College. Da el siguiente paso: llena nuestro formulario de información y uno de los miembros de nuestro equipo se comunicará contigo personalmente.",
    buttons: {
      nextSteps: 'DA EL SIGUIENTE PASO',
      aboutOurCity: 'SOBRE NUESTRA CIUDAD',
      faqs: 'PREGUNTAS FRECUENTES',
      handbook: 'MANUAL DEL ESTUDIANTE',
      fallSchedule: 'HORARIO DE OTOÑO',
    },
  },
  testimony: {
    text: 'No te quedes solo con nuestra palabra: ¡mira cómo el programa transformó a nuestros exalumnos!',
    videoTitle: "Historias de estudiantes de Dreamer's Bible College (YouTube)",
  },
};

export const collegeCopy: Record<Lang, Widen<typeof en>> = { en, es };
