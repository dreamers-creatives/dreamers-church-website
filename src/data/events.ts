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
 */
export interface ChurchEvent {
  id: string;
  status: 'upcoming' | 'past';
  title: string;
  /** ISO date (YYYY-MM-DD), local Austin date of the event */
  date: string;
  button?: { label: string; href: string };
  /** Filename in src/assets/images/ (use img() from src/lib/images.ts) */
  image?: string;
  imageAlt?: string;
  /** Full text as shown on /events */
  description?: string;
  /** Shorter text shown on the home page card (when it differs) */
  summary?: string;
  /** Phrases inside `description` that should be links */
  links?: { text: string; href: string }[];
}

export const events: ChurchEvent[] = [
  {
    id: "candlelight-service-2026",
    status: 'upcoming',
    title: "Candlelight Service",
    date: "2026-12-20",
    button: { label: "Invite a Friend", href: "https://vreach.co/aboutdreamerschurch" },
    image: "cOVs9YU1ECry5EY1BDftd97aY.png",
    imageAlt: "candlelight services",
    description: "Join us at Dreamer’s Church for a Candlelight Service as we experience the wonder of Christmas together. There’s something beautiful about slowing down, gathering together, and remembering the hope we have in Jesus.\n\nBring your family, invite a friend, and make room for a meaningful moment in the middle of a busy season.\n\nSunday, December 20\n9:30 or 11:30 AM\n10700 Anderson Mill Rd, Austin, TX 78750\n\nWe saved you a seat!",
    summary: "There’s something beautiful about slowing down, gathering together, and remembering the hope we have in Jesus. Join us at Dreamer’s Church for a Candlelight Service as we experience the wonder of Christmas together. Bring your family, invite a friend, and make room for a meaningful moment in the middle of a busy season. Sunday, December 20 9:30 or 11:30 AM 10700 Anderson Mill Rd, Austin, TX 78750 We saved you a seat!",
  },
  {
    id: "water-baptism-2026-12",
    status: 'upcoming',
    title: "Water Baptism Sunday",
    date: "2026-12-27",
    button: { label: "SIGN UP", href: "https://dreamerschurch.churchcenter.com/people/forms/1167070" },
    image: "GSoZziVx7PQWUoDsgXL5ZDIyXE8.png",
    imageAlt: "Water Baptism Sunday",
    description: "We're seeing so many people take the next step in their faith Journey! Have you been water baptized? Sign up today and our team will reach out and answer all your questions.\n\nWater baptism symbolizes your public declaration of faith. It's a transformative step in your spiritual journey, marking a new chapter in your life journey, surrounded by a community that supports and uplifts you.",
    summary: "Water baptism symbolizes your public declaration of faith.",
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
  },
  {
    id: "youth-summer-camp-2027",
    status: 'upcoming',
    title: "Youth Summer Camp 2027",
    date: "2027-06-07",
    button: { label: "LEARN MORE AND/OR REGISTER", href: "https://dreamerschurch.churchcenter.com/registrations/events/3897539" },
    image: "SRNnTWNnjSV8keAEiN0bxZvFt8.png",
    imageAlt: "Youth Summer Camp 2027",
    description: "Dreamer's Youth Camp 2027 is going to be Amazing! \nThis year our youth camp date is June 7th-11th. It will be both fun and powerful as we encounter God with all our Middle School and High School students.\n\nIn 2026, Dreamer’s Church Youth Camp was filled with lives being changed in the presence of God. Click here to watch the video recap of last years camp.",
    summary: "Dreamer's Youth Camp 2027 is going to be Amazing!  This year our youth camp date is June 7th-11th.",
    links: [{ text: "Click here", href: "https://www.facebook.com/share/v/1DcGJFGbT3/" }],
  },
  {
    id: "kids-christmas-program-2026-12",
    status: 'past',
    title: "Kids Christmas Program",
    date: "2026-12-13",
    button: { label: "Invite A Friend", href: "https://vreach.co/aboutdreamerschurch" },
    // Image not captured (the Past tab's images were not in the saved HTML).
    description: "Join us at Dreamer’s Church for our Kids Christmas Program on Sunday, December 13, at 9:30 or 11:30 AM. There’s something special about seeing the wonder of Christmas through the eyes of our kids. Come cheer on our kids as they help us celebrate the birth of Jesus and the hope He brings.\n\nBring your friends, gather your family, and invite a coworker to sit with you. Whether you’ve been part of Dreamer’s for years or this will be your first Sunday, we would love to celebrate with you.\n\nWe saved you a seat!",
  },
  {
    id: "encounter-day-2026-11",
    status: 'past',
    title: "Encounter Day",
    date: "2026-11-21",
    button: { label: "REGISTER", href: "https://dreamerschurch.churchcenter.com/registrations/events/3876270" },
    // Image not captured (the Past tab's images were not in the saved HTML).
    description: "Our upcoming Encounter Day is an intentional space to slow down, lean in, and make room for God to meet us in a personal and powerful way.\n\nThis is part of our Discipleship pathway and is an all-church event for those in Small Groups. This day is about creating margin to know Him more deeply, to hear His voice more clearly, and to allow the Holy Spirit to do the kind of work that only He can do.\n\nRegister for November 21st, from 9:00 am to 2:00 pm. Snacks and lunch will be provided, and the cost to attend is $10. Childcare is available for $10 per child.",
  },
  {
    id: "worship-night-2026-10",
    status: 'past',
    title: "Worship Night",
    date: "2026-10-30",
    button: { label: "RSVP Free Tickets", href: "https://vreach.co/worship" },
    // Image not captured (the Past tab's images were not in the saved HTML).
    description: "Some nights are more than just another gathering, they become sacred moments we carry with us. On Friday, October 30, we’re setting aside the evening to simply seek God together, lift up the name of Jesus, and make room for the Holy Spirit to move in our hearts and in our church. \n\nWe believe this will be a significant night for the Dreamers Church family! A night of worship, prayer, surrender, healing, and fresh faith for what God is doing among us. Come expectant, bring your family and friends, and don’t miss this special night in the presence of God.",
  },
  {
    id: "legacy-night-2026-2026-10",
    status: 'past',
    title: "Legacy Night 2026",
    date: "2026-10-16",
    button: { label: "Register", href: "https://dreamerschurch.churchcenter.com/registrations/events/3875928" },
    // Image not captured (the Past tab's images were not in the saved HTML).
    description: "Celebrate 8 amazing years with us on Friday, October 16th at our Red Carpet Legacy Night with dinner at The Oasis on Lake Travis (in the Starlight Terrace). This will be a powerful and fun evening for our whole church as we celebrate all that God has done and look ahead with faith to the future He is calling us into.\n\nArrive between 6:00 and 7:00 PM to enjoy hors d'oeuvres and capture beautiful red-carpet photos. Dinner will begin promptly at 7:00 PM. Cost is $25 per person.\n\nCome ready to celebrate stories of God’s faithfulness, hear a special update from our Leadership Team, and catch a heartfelt glimpse of the Legacy doors God is opening for Dreamer’s Church.\n\nThis event is for all adults (middle school age and above). Tickets are required for all who attend. \n\nPlease note that childcare will not be provided.",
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
  },
  {
    id: "serve-day-2026-2026-07",
    status: 'past',
    title: "Serve Day 2026",
    date: "2026-07-18",
    button: { label: "Sign Up", href: "https://dreamerschurch.churchcenter.com/registrations/events/3694627" },
    // Image not captured (the Past tab's images were not in the saved HTML).
    description: "Let's serve our city together! On Saturday, July 18th, from 9:00 AM to 2:00 PM, we will gather as a church family for Serve Day. Sign up today!\n\nThis is more than just a project day. It is an opportunity to be the hands and feet of Jesus, love our neighbors, and make a practical difference in our church and community. When we serve together, we reflect the heart of God and remind people that they are seen, valued, and loved.\n\nWe would love for you, your family, your friends, and your Dream Team to be part of this special day. Everyone who signs up will receive a Serve Day shirt, so register today and let us know your shirt size.",
  },
  {
    id: "learning-to-lead-2026-07",
    status: 'past',
    title: "Learning To Lead",
    date: "2026-07-08",
    button: { label: "REGISTER", href: "https://dreamerschurch.churchcenter.com/registrations/events/3683682" },
    // Image not captured (the Past tab's images were not in the saved HTML).
    description: "This year’s Learning to Lead series will carry a special emphasis on how the Holy Spirit shapes, strengthens, and empowers our leadership.\n\nThis six-week class is designed to help develop the leadership potential inside every person, whether you are currently serving in a high-capacity leadership role or simply have a desire to grow and step into leadership one day.\n\nTogether, we will learn how to grow in our leadership gifting, build our faith, and take the next step God is calling us to take.\n\nThe cost is $10, which covers the leadership manual and materials. Childcare will not be provided.\n\nSpace is limited, so register today to reserve your spot  and help us make sure your leadership manual is printed and ready for you.",
  },
  {
    id: "prime-high-school-summer-opportunity-2026-06",
    status: 'past',
    title: "PRIME - High School Summer Opportunity",
    date: "2026-06-10",
    button: { label: "LEARN MORE & REGISTER", href: "https://dreamerschurch.churchcenter.com/registrations/events/3658346" },
    // Image not captured (the Past tab's images were not in the saved HTML).
    description: "Dreamer's Youth Ministry + Dreamer's Bible College, is launching the PRIME Internship Bible Courses this summer—designed specifically for high school students hungry to grow in faith and leadership.\n\nThrough this 10-week experience, students will learn to integrate a Biblical worldview into everyday life, deepen their understanding of God’s Word, and step confidently into their calling. This course also serves as a foundational step in leadership development and the discipleship pathway.\n\nClasses begin Wednesday, June 10th, and will meet weekly from 1:00–5:00 PM, then students will have dinner together and will stay through until the end of youth ministry at 8:30pm.\nEach student will earn 1 Dreamer's Bible College credit upon completion of all class lectures.\n\nCost: $100 per student. DBC Credit and dinners are included in the cost.",
  },
  {
    id: "easter-sunday-additional-services-2026-04",
    status: 'past',
    title: "Easter Sunday Additional Services",
    date: "2026-04-05",
    button: { label: "RSVP", href: "https://dreamerschurch.com/easter" },
    // Image not captured (the Past tab's images were not in the saved HTML).
    description: "There's something special for the whole family! RSVP today to save your spots for the service you plan to attend.\n\nWe have 3 services to choose from; 9:30 AM & 11:30 AM English and 1:30 PM Español. We'll have a family photo booth, an animal petting zoo for the kids, an egg hunt, and our cafe will be open before and after service. We’ve have an exciting Kids program, powerful worship, and a message that’ll stir your faith and gratitude.",
  },
  {
    id: "mariage-night-2026-02",
    status: 'past',
    title: "Mariage Night",
    date: "2026-02-20",
    button: { label: "Register", href: "https://dreamerschurch.churchcenter.com/registrations/events/3392444" },
    // Image not captured (the Past tab's images were not in the saved HTML).
    description: "Marriage is one of God’s greatest gifts, and it deserves time, intention, and investment. This evening is designed to help couples reconnect, communicate, and grow stronger together. Whether you're married, engaged, or heading that way, this night will encourage your relationship and help you grow stronger together.\n\nWe will have Pastors Bob & Cara Grimm joining us for this uplifting, practical, and faith-filled experience that will leave you refreshed and inspired.\n\nLimited space, so please sign up today:\n\n6:30 hors d’oeuvres; 7:00 - 9:30 PM\n\nCost: $25 per person | Childcare: Available for $10 per child",
  },
  {
    id: "parenting-workshop-2026-02",
    status: 'past',
    title: "Parenting Workshop",
    date: "2026-02-17",
    button: { label: "Register", href: "https://dreamerschurch.churchcenter.com/registrations/events/3392494" },
    // Image not captured (the Past tab's images were not in the saved HTML).
    description: "Parenting is one of the most important callings we will ever have, and none of us were meant to do it alone! Pastors Bob & Cara Grimm will share principles and tools to equip, encourage, and empower parents of kids of all ages. You will walk away with practical tools, a fresh perspective, and renewed confidence for raising your children in today’s world.\nThis is a hands-on, hope-filled workshop that meets you right where you are. Whether you are parenting toddlers, teens, or somewhere in between, you will gain insight that helps you lead your home with wisdom, grace, and strength.\n11:00 AM - 2:00 PM\nCost: $10 per person | Childcare: Available for $10 per child",
  },
  {
    id: "21-days-of-prayer-and-fasting-2026-01",
    status: 'past',
    title: "21 Days of Prayer and Fasting",
    date: "2026-01-05",
    // Image not captured (the Past tab's images were not in the saved HTML).
  },
  {
    id: "backpack-outreaches-2025-08",
    status: 'past',
    title: "Backpack Outreaches",
    date: "2025-08-25",
    // Image not captured (the Past tab's images were not in the saved HTML).
    description: "Thanks to everyone who participated in our Dreamer's Church Back to School Backpack outreach. We assembled 150 backpacks for elementary and middle school students in our city who are walking through tough financial situations.\n\nThis was more than just handing out school supplies — it was a chance to be the hands and feet of Jesus to families who need to know they’re seen, loved, and not alone. Every backpack was filled with school essentials and prayed over. We believe that each one is a seed of hope in a young person's life.",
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
 */
export function formatEventDate(iso: string, style: 'short' | 'long' = 'short', locale = 'en-US'): string {
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d, 12));
  return new Intl.DateTimeFormat(
    locale,
    style === 'long'
      ? { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }
      : { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' },
  ).format(date);
}
