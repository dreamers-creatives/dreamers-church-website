/**
 * Blog index data for /blog (all 48 English posts), GENERATED from
 * capture/blog-posts.csv and capture/content/blog.json (21 Dec 2026).
 *
 * ORDER = the live index order: the first 18 exactly as the live page lists
 * them (Framer CMS order, which is NOT strictly by date: e.g. Holy Week and
 * Good Friday sit at 15/16), the rest newest first (matches the live page as
 * it loads more on scroll).
 *
 * `category` is the post's real category from the CSV. The live index shows
 * the pill "Church Life" on EVERY card regardless (see `indexPillLabel`).
 *
 * `title` is the full CMS title (the CSV `title` column was cut at " | ").
 * `cover` is the index thumbnail: the post's og:image, except LEGACY, whose
 * live index thumbnail is a different picture (DqnEkiTdr5IA9ciwmffLBQJEfE.png).
 * It is the original Framer filename; the image lives in
 * src/assets/images/blog/. A few covers were not copied into the site yet; the
 * page shows a grey box for those (see hasImg() in src/pages/blog.astro).
 *
 * LATER: when the posts move into the `blog` content collection, replace
 * `blogPosts` with getCollection('blog') mapped to the same `BlogCard` shape
 * (keep `slug` = live URL segment, URL-encoded exactly as below).
 */
export interface BlogCard {
  /** Live URL segment after /blog/ (kept exactly, including %-encoding). */
  slug: string;
  title: string;
  /** ISO date (YYYY-MM-DD) */
  date: string;
  /** Date as shown on the live site, e.g. "May 21, 2026" */
  dateLabel: string;
  category: string;
  /** Cover image filename (src/assets/images/blog/) */
  cover: string;
  /** Original live cover URL */
  coverUrl: string;
  /** Meta description from the live post (not shown on the index cards) */
  excerpt: string;
}

/** Pill text the live index shows on every card. */
export const indexPillLabel = 'Church Life';

/** How many cards the live index shows before loading more (desktop / phone). */
export const pageSize = { desktop: 18, phone: 6 } as const;

export const blogPosts: BlogCard[] = [
  {
    "slug": "what-starts-here-changes-the-world",
    "title": "What Starts Here Changes the World",
    "date": "2026-05-21",
    "dateLabel": "May 21, 2026",
    "category": "Church Life",
    "cover": "k1kXbiNE3GjnnnL2hTxvvgWOU.png",
    "coverUrl": "https://framerusercontent.com/images/k1kXbiNE3GjnnnL2hTxvvgWOU.png",
    "excerpt": "Austin knows how to dream. See how Dreamer's Church is rejecting mediocrity and helping people fuel the dreams God placed in them."
  },
  {
    "slug": "created-to-create",
    "title": "Created to Create",
    "date": "2026-05-15",
    "dateLabel": "May 15, 2026",
    "category": "Church Life",
    "cover": "B8I6KRxYZw7q6XgChm8A2WYlMA.png",
    "coverUrl": "https://framerusercontent.com/images/B8I6KRxYZw7q6XgChm8A2WYlMA.png",
    "excerpt": "Your life is an assignment to steward, not an accident to survive. Explore how God can use your gifts, story and personality."
  },
  {
    "slug": "access-granted",
    "title": "Access Granted",
    "date": "2026-02-27",
    "dateLabel": "Feb 27, 2026",
    "category": "Sermon Series",
    "cover": "fp4LnhOaqlH4YZ4fnYpwyPtmsk.jpg",
    "coverUrl": "https://framerusercontent.com/images/fp4LnhOaqlH4YZ4fnYpwyPtmsk.jpg",
    "excerpt": "Learn how to live aware, not afraid. A look at spiritual pressure, hearing God's voice and the unseen realm from Dreamer's Church Austin."
  },
  {
    "slug": "the-bible-gods-words-for-us",
    "title": "THE BIBLE – God's Words for us",
    "date": "2026-02-25",
    "dateLabel": "Feb 25, 2026",
    "category": "Beliefs",
    "cover": "sx3dwHv6Gf7vAjYpqsQGQkrH1bU.jpg",
    "coverUrl": "https://framerusercontent.com/images/sx3dwHv6Gf7vAjYpqsQGQkrH1bU.jpg",
    "excerpt": "What we believe about the Bible at Dreamer's Church Austin"
  },
  {
    "slug": "fasting-that-leads-to-breakthrough",
    "title": "Fasting that Leads to Breakthrough",
    "date": "2026-01-03",
    "dateLabel": "Jan 3, 2026",
    "category": "Church Life",
    "cover": "ehSfbHpvqAkhfKLSs1aIU9GsAk.png",
    "coverUrl": "https://framerusercontent.com/images/ehSfbHpvqAkhfKLSs1aIU9GsAk.png",
    "excerpt": "Some of the most spiritual decisions you’ll ever make will feel painfully unspiritual in the moment. "
  },
  {
    "slug": "overflowing-in-2026",
    "title": "OVERFLOWING in 2026",
    "date": "2026-01-01",
    "dateLabel": "Jan 1, 2026",
    "category": "Sermon Series",
    "cover": "HNtIeESdOqKVt5GwSPKijZ57DI.png",
    "coverUrl": "https://framerusercontent.com/images/HNtIeESdOqKVt5GwSPKijZ57DI.png",
    "excerpt": "Running on empty? When God fills you, it is never just for you. Step into an overflowing 2026 with Dreamer's Church Austin."
  },
  {
    "slug": "the-power-of-a-legacy-minded-church",
    "title": "The Power of a Legacy Minded Church",
    "date": "2025-11-14",
    "dateLabel": "Nov 14, 2025",
    "category": "Church Life",
    "cover": "B1QeMlfARK0EWaKCXB3oFQ0NVw.png",
    "coverUrl": "https://framerusercontent.com/images/B1QeMlfARK0EWaKCXB3oFQ0NVw.png",
    "excerpt": "There is peace in living with eternity in mind. Discover what it means to be a legacy-minded church that gives what outlasts us."
  },
  {
    "slug": "stretch-out",
    "title": "Stretch Out",
    "date": "2025-11-01",
    "dateLabel": "Nov 1, 2025",
    "category": "Sermon Series",
    "cover": "lH4u6DBFmOOoxRulZpqyNLekFjM.jpg",
    "coverUrl": "https://framerusercontent.com/images/lH4u6DBFmOOoxRulZpqyNLekFjM.jpg",
    "excerpt": "Isaiah 54:2 says to enlarge your tent and stretch out. Explore what living with legacy looks like at Dreamer's Church in Austin."
  },
  {
    "slug": "because-theres-a-cause-finding-purpose-in-the-battle",
    "title": "BECAUSE There’s a Cause: Finding Purpose in the Battle",
    "date": "2025-10-10",
    "dateLabel": "Oct 10, 2025",
    "category": "Sermon Series",
    "cover": "HMggFIypNJfQr0yj9MJRU0qe7kw.jpg",
    "coverUrl": "https://framerusercontent.com/images/HMggFIypNJfQr0yj9MJRU0qe7kw.jpg",
    "excerpt": "Your life is not random. You were created for a cause. Find purpose in the battle with this message from Dreamer's Church Austin."
  },
  {
    "slug": "inside-out",
    "title": "Inside Out",
    "date": "2025-08-24",
    "dateLabel": "Aug 24, 2025",
    "category": "Sermon Series",
    "cover": "wLLqkar5W6Ah3VX6OI78krBoo0.jpg",
    "coverUrl": "https://framerusercontent.com/images/wLLqkar5W6Ah3VX6OI78krBoo0.jpg",
    "excerpt": "What is on the inside shapes your destiny. See why God cares more about your heart than your job title, image or social following."
  },
  {
    "slug": "god-trademarked-the-word-family",
    "title": "God Trademarked the Word Family",
    "date": "2025-07-27",
    "dateLabel": "Jul 27, 2025",
    "category": "Sermon Series",
    "cover": "AHgeGEEnV5glbImStf1aAzdem3o.jpg",
    "coverUrl": "https://framerusercontent.com/images/AHgeGEEnV5glbImStf1aAzdem3o.jpg",
    "excerpt": "Everything is branded, but God trademarked the word family. See what it means to be the family of God at Dreamer's Church Austin."
  },
  {
    "slug": "encountering-god-at-a-church-in-austin-texas-near-me",
    "title": "Encountering God at a Church in Austin, Texas near me",
    "date": "2025-07-20",
    "dateLabel": "Jul 20, 2025",
    "category": "Church Life",
    "cover": "AHgeGEEnV5glbImStf1aAzdem3o.jpg",
    "coverUrl": "https://framerusercontent.com/images/AHgeGEEnV5glbImStf1aAzdem3o.jpg",
    "excerpt": "Where can you truly encounter God? From the Tabernacle to today, learn how to meet Him and find a church in Austin, Texas near you."
  },
  {
    "slug": "the-mosaic-of-the-church-%E2%80%93-a-new-series-at-dreamer%E2%80%99s-church-in-austin",
    "title": "The Mosaic of the Church – A New Series at Dreamer’s Church in Austin",
    "date": "2025-07-14",
    "dateLabel": "Jul 14, 2025",
    "category": "Sermon Series",
    "cover": "AHgeGEEnV5glbImStf1aAzdem3o.jpg",
    "coverUrl": "https://framerusercontent.com/images/AHgeGEEnV5glbImStf1aAzdem3o.jpg",
    "excerpt": "A mosaic is made of many pieces that form one picture. Join our Mosaic of the Church series at Dreamer's Church in Austin, TX."
  },
  {
    "slug": "discovering-what-god-values-most",
    "title": "Discovering What God Values Most",
    "date": "2025-04-24",
    "dateLabel": "Apr 24, 2025",
    "category": "Church Life",
    "cover": "4F7VzwoEO8X80e3ygLO3pgYIA0s.jpg",
    "coverUrl": "https://framerusercontent.com/images/4F7VzwoEO8X80e3ygLO3pgYIA0s.jpg",
    "excerpt": "What if we have been chasing the wrong version of valuable? Discover what God values most, beyond likes, followers and success."
  },
  {
    "slug": "why-good-friday-still-matters-(especially-in-austin-tx)",
    "title": "Why Good Friday Still Matters (Especially in Austin, TX)",
    "date": "2026-03-08",
    "dateLabel": "Mar 8, 2026",
    "category": "Church Life",
    "cover": "iFxyqD3ZNMQIv9OxSqQkhPPl4Gs.png",
    "coverUrl": "https://framerusercontent.com/images/iFxyqD3ZNMQIv9OxSqQkhPPl4Gs.png",
    "excerpt": "Good Friday is a time to remember Jesus' ultimate act of love and sacrifice. Here is why it still matters for people in Austin, TX."
  },
  {
    "slug": "what-is-holy-week-a-guide-for-understanding-the-week-of-easter",
    "title": "What is Holy Week? A Guide for Understanding the Week of Easter",
    "date": "2026-03-09",
    "dateLabel": "Mar 9, 2026",
    "category": "Church Life",
    "cover": "SU9feReQl9yzloxGXAJWkhK6fk.png",
    "coverUrl": "https://framerusercontent.com/images/SU9feReQl9yzloxGXAJWkhK6fk.png",
    "excerpt": "What is Holy Week? A guide to the days between Palm Sunday and Resurrection Sunday, and how to walk through them with Jesus."
  },
  {
    "slug": "activate-humility-a-kingdom-shortcode-that-changes-everything",
    "title": "Activate Humility: A Kingdom Shortcode That Changes Everything",
    "date": "2025-04-03",
    "dateLabel": "Apr 3, 2025",
    "category": "Church Life",
    "cover": "YWigUiJz9r2iWEZomHZILDqPWr0.png",
    "coverUrl": "https://framerusercontent.com/images/YWigUiJz9r2iWEZomHZILDqPWr0.png",
    "excerpt": "Like a phone shortcut, a Kingdom shortcode unlocks something big. Learn how activating humility can change everything."
  },
  {
    "slug": "kingdom-shortcodes-unlocking-heaven%E2%80%99s-promises-on-earth",
    "title": "Kingdom Shortcodes: Unlocking Heaven’s Promises on Earth",
    "date": "2025-03-31",
    "dateLabel": "Mar 31, 2025",
    "category": "Sermon Series",
    "cover": "JVUsQsbHrbLCjf2UuONeiR5Y54.png",
    "coverUrl": "https://framerusercontent.com/images/JVUsQsbHrbLCjf2UuONeiR5Y54.png",
    "excerpt": "Unlock heaven's promises on earth with Kingdom shortcodes, a sermon series from Dreamer's Church in Austin on God's promises."
  },
  {
    "slug": "work-in-progress---whats-shaping-you",
    "title": "Work in Progress - Whats shaping you?",
    "date": "2025-03-08",
    "dateLabel": "Mar 8, 2025",
    "category": "Sermon Series",
    "cover": "EVpcox7SKf8vAMc8mO7jwOwEpU.jpg",
    "coverUrl": "https://framerusercontent.com/images/EVpcox7SKf8vAMc8mO7jwOwEpU.jpg",
    "excerpt": "We are all a work in progress. See how God is shaping, refining and strengthening you in this sermon series from Dreamer's Church."
  },
  {
    "slug": "finding-people-of-peace-in-a-world-of-chaos",
    "title": "Finding People of Peace in a World of Chaos",
    "date": "2025-01-17",
    "dateLabel": "Jan 17, 2025",
    "category": "Church Life",
    "cover": "9hIa0ZtWWDzqbA51XUvUHJym08.jpg",
    "coverUrl": "https://framerusercontent.com/images/9hIa0ZtWWDzqbA51XUvUHJym08.jpg",
    "excerpt": "How do you find, and become, a person of peace in a world of chaos? A deeper look at a powerful Sunday message at Dreamer's Church."
  },
  {
    "slug": "camping-with-jesus",
    "title": "Camping with Jesus",
    "date": "2025-01-08",
    "dateLabel": "Jan 8, 2025",
    "category": "Church Life",
    "cover": "GdQYoHUIU0g6zjKLdEho5cUTpHg.jpg",
    "coverUrl": "https://framerusercontent.com/images/GdQYoHUIU0g6zjKLdEho5cUTpHg.jpg",
    "excerpt": "God desires to dwell with His people, from the wilderness Tabernacle to the Holy Spirit within you. Explore camping with Jesus."
  },
  {
    "slug": "does-god-have-a-dwelling-place-in-austin",
    "title": "Does God have a Dwelling Place in Austin",
    "date": "2025-01-05",
    "dateLabel": "Jan 5, 2025",
    "category": "Church Life",
    "cover": "DPmz20O6XxooLdZccZjejZVpX0g.jpg",
    "coverUrl": "https://framerusercontent.com/images/DPmz20O6XxooLdZccZjejZVpX0g.jpg",
    "excerpt": "Does God have a dwelling place in Austin? Yes, it is you and me. Explore God's heart to live among His people and transform them."
  },
  {
    "slug": "kingdom-culture-reflecting-the-king%E2%80%99s-heart",
    "title": "Kingdom Culture: Reflecting the King’s Heart",
    "date": "2025-01-02",
    "dateLabel": "Jan 2, 2025",
    "category": "Church Life",
    "cover": "0VqNEJGoGVS5p9CAUjlzGvPLc.jpg",
    "coverUrl": "https://framerusercontent.com/images/0VqNEJGoGVS5p9CAUjlzGvPLc.jpg",
    "excerpt": "What does it mean to reflect the King? Learn how followers of Jesus show the character, culture and mission of the Kingdom."
  },
  {
    "slug": "living-with-kingdom-anticipation-the-story-begins",
    "title": "Living with Kingdom Anticipation: The Story Begins",
    "date": "2024-12-30",
    "dateLabel": "Dec 30, 2024",
    "category": "Church Life",
    "cover": "yke8w1ozV9WERJndPK5BCJzuo.jpg",
    "coverUrl": "https://framerusercontent.com/images/yke8w1ozV9WERJndPK5BCJzuo.jpg",
    "excerpt": "Jesus taught a vibrant expectation that God is at work. Begin the story of living with Kingdom anticipation at Dreamer's Church."
  },
  {
    "slug": "when-can-we-access-peace",
    "title": "When Can We Access Peace?",
    "date": "2024-12-26",
    "dateLabel": "Dec 26, 2024",
    "category": "Church Life",
    "cover": "nf2ZliNSrxH6IfAylO0pcOkIxeo.png",
    "coverUrl": "https://framerusercontent.com/images/nf2ZliNSrxH6IfAylO0pcOkIxeo.png",
    "excerpt": "Peace is not confined to perfect circumstances. Learn how Romans 8:6 shows that peace can flow into every part of your life."
  },
  {
    "slug": "the-promise-of-peace",
    "title": "The Promise of Peace",
    "date": "2024-12-23",
    "dateLabel": "Dec 23, 2024",
    "category": "Church Life",
    "cover": "tiX7wOZfT13bJvtxsBFvV67JzS8.png",
    "coverUrl": "https://framerusercontent.com/images/tiX7wOZfT13bJvtxsBFvV67JzS8.png",
    "excerpt": "Peace is more than a feeling. It is a promise from Jesus, the Prince of Peace. Learn how to hold on to it when life feels heavy."
  },
  {
    "slug": "living-in-god%E2%80%99s-peace%E2%80%94no-matter-what",
    "title": "Living in God’s Peace—No Matter What",
    "date": "2024-12-21",
    "dateLabel": "Dec 21, 2024",
    "category": "Church Life",
    "cover": "JOpVvKa22lJI6YpkYjdaHkbPc.png",
    "coverUrl": "https://framerusercontent.com/images/JOpVvKa22lJI6YpkYjdaHkbPc.png",
    "excerpt": "Life is full of storms, yet Jesus says peace is possible in the middle of them. Learn to live in God's peace, no matter what."
  },
  {
    "slug": "becoming-carriers-of-peace",
    "title": "Becoming Carriers of Peace",
    "date": "2024-12-19",
    "dateLabel": "Dec 19, 2024",
    "category": "Church Life",
    "cover": "s2oR2Tl3RxcFI3jWwvnCyZslc.png",
    "coverUrl": "https://framerusercontent.com/images/s2oR2Tl3RxcFI3jWwvnCyZslc.png",
    "excerpt": "The peace Jesus gives is meant to be shared. Learn how to become a carrier of peace to the people around you in Austin."
  },
  {
    "slug": "finding-true-peace-through-the-prince-of-peace",
    "title": "Finding True Peace Through the Prince of Peace",
    "date": "2024-12-17",
    "dateLabel": "Dec 17, 2024",
    "category": "Church Life",
    "cover": "DWXPfkCIPVIpqKzU7mUEgfdctIM.png",
    "coverUrl": "https://framerusercontent.com/images/DWXPfkCIPVIpqKzU7mUEgfdctIM.png",
    "excerpt": "In a world of stress, anxiety and uncertainty, true peace comes through the Prince of Peace. Here is how to find it."
  },
  {
    "slug": "accessing-peace",
    "title": "ACCESSING PEACE",
    "date": "2024-12-15",
    "dateLabel": "Dec 15, 2024",
    "category": "Church Life",
    "cover": "9TmfnbMvzf6brpLVJRnH8t6KxGI.jpg",
    "coverUrl": "https://framerusercontent.com/images/9TmfnbMvzf6brpLVJRnH8t6KxGI.jpg",
    "excerpt": "A King who brings peace was born to us. Explore how the Christmas story gives you access to God's peace today."
  },
  {
    "slug": "legacy---investing-in-god-s-kingdom-knowing-it-ll-outlast-our-lives-on-earth",
    "title": "LEGACY - Investing in God's Kingdom, knowing it'll outlast our lives on earth",
    "date": "2024-10-30",
    "dateLabel": "Oct 30, 2024",
    "category": "Church Life",
    "cover": "DqnEkiTdr5IA9ciwmffLBQJEfE.png",
    "coverUrl": "https://framerusercontent.com/images/8V6XHMJ0rLwlRqu7C56nL72FdB4.webp",
    "excerpt": "Learn about the Legacy Offering at Dreamer's Church Austin and how investing in God's Kingdom outlasts our lives on earth."
  },
  {
    "slug": "missions",
    "title": "Missions",
    "date": "2024-09-11",
    "dateLabel": "Sep 11, 2024",
    "category": "Church Life",
    "cover": "hTTUwrWJlhA63KQnp1OAQnbInw.jpeg",
    "coverUrl": "https://framerusercontent.com/images/hTTUwrWJlhA63KQnp1OAQnbInw.jpeg",
    "excerpt": "Why does Dreamer's Church Austin support global missions? The local church is central to God's plan for every nation."
  },
  {
    "slug": "forging-community",
    "title": "Forging Community",
    "date": "2024-09-09",
    "dateLabel": "Sep 9, 2024",
    "category": "Church Life",
    "cover": "SUzQu7nhjwUlEEjifaw6bVYcL8.jpeg",
    "coverUrl": "https://framerusercontent.com/images/SUzQu7nhjwUlEEjifaw6bVYcL8.jpeg",
    "excerpt": "Explore the active pursuit of spiritual Kingdom community in our Forging Community series at Dreamer's Church in Austin."
  },
  {
    "slug": "why-my-words-matter-learning-how-words-shape-our-world",
    "title": "Why My Words Matter | Learning How Words Shape Our World",
    "date": "2024-05-28",
    "dateLabel": "May 28, 2024",
    "category": "Church Life",
    "cover": "X5oa0my30G1WSZ5ES5mvBPCvCmk.jpg",
    "coverUrl": "https://framerusercontent.com/images/X5oa0my30G1WSZ5ES5mvBPCvCmk.jpg",
    "excerpt": "Our words carry real power. Learn how the words we speak shape our world in this message from Dreamer's Church Austin."
  },
  {
    "slug": "kingdom-builders-in-austin",
    "title": "Kingdom Builders in Austin",
    "date": "2024-03-08",
    "dateLabel": "Mar 8, 2024",
    "category": "Church Life",
    "cover": "9G8aA9a44ghGXTuqtt4fH4vY.png",
    "coverUrl": "https://framerusercontent.com/images/9G8aA9a44ghGXTuqtt4fH4vY.png",
    "excerpt": "What is a Kingdom builder? Explore the kingdom of God in Scripture and how you can help build it in Austin, Texas."
  },
  {
    "slug": "born-for-this-why-we-worship-the-way-we-do",
    "title": "BORN FOR THIS | Why we worship the way we do",
    "date": "2023-09-01",
    "dateLabel": "Sep 1, 2023",
    "category": "Church Life",
    "cover": "C0pF6lzgMn7ebxidpOjVM2z4.jpg",
    "coverUrl": "https://framerusercontent.com/images/C0pF6lzgMn7ebxidpOjVM2z4.jpg",
    "excerpt": "Why we worship the way we do. A look at our Born for This series and the heart behind worship at Dreamer's Church Austin."
  },
  {
    "slug": "serving-with-purpose-the-heart-of-dreamer-s-church",
    "title": "Serving with Purpose: The Heart of Dreamer's Church",
    "date": "2023-08-17",
    "dateLabel": "Aug 17, 2023",
    "category": "Church Life",
    "cover": "PHA2xYRDGo9FDxftRJjuZlwqjAc.jpg",
    "coverUrl": "https://framerusercontent.com/images/PHA2xYRDGo9FDxftRJjuZlwqjAc.jpg",
    "excerpt": "Pursuing God, passionate worship and serving others come together at Dreamer's Church. See why serving is at our heart."
  },
  {
    "slug": "water-baptism-taking-a-powerful-next-step-in-your-spiritual-journey",
    "title": "Water Baptism: Taking a Powerful Next-Step in Your Spiritual Journey",
    "date": "2023-08-15",
    "dateLabel": "Aug 15, 2023",
    "category": "Church Life",
    "cover": "wc6ntiiAd4A4veX9SfkqqWVrmdI.png",
    "coverUrl": "https://framerusercontent.com/images/wc6ntiiAd4A4veX9SfkqqWVrmdI.png",
    "excerpt": "You said yes to Jesus, so what is next? Learn what water baptism means and how to take this powerful next step."
  },
  {
    "slug": "finding-joy-in-the-midst-of-trials-a-source-of-strength",
    "title": "Finding Joy in the Midst of Trials: A Source of Strength",
    "date": "2023-08-08",
    "dateLabel": "Aug 8, 2023",
    "category": "Church Life",
    "cover": "RBpVhFo2S3pY3cWjtZY9aCp6oPQ.jpg",
    "coverUrl": "https://framerusercontent.com/images/RBpVhFo2S3pY3cWjtZY9aCp6oPQ.jpg",
    "excerpt": "Trials and setbacks can leave us feeling overwhelmed. Learn how to find joy in hard seasons as a source of strength."
  },
  {
    "slug": "growth-impact-and-blessings-celebrating-two-services-at-dreamer-s-church",
    "title": "Growth, Impact, and Blessings: Celebrating Two Services at Dreamer's Church!",
    "date": "2023-08-02",
    "dateLabel": "Aug 2, 2023",
    "category": "Church Life",
    "cover": "c4kTOMdRj5pDYzJwBmEWLjIXvw.jpg",
    "coverUrl": "https://framerusercontent.com/images/c4kTOMdRj5pDYzJwBmEWLjIXvw.jpg",
    "excerpt": "Celebrate with us as Dreamer's Church Austin grows to two Sunday services. See what God is doing through growth and impact."
  },
  {
    "slug": "finding-peace-amidst-anxiety-how-going-to-church-can-help",
    "title": "Finding Peace Amidst Anxiety: How Going to Church Can Help",
    "date": "2023-07-25",
    "dateLabel": "Jul 25, 2023",
    "category": "Church Life",
    "cover": "fuNrzFz1SztWjmPzwBAotDai5NA.jpg",
    "coverUrl": "https://framerusercontent.com/images/fuNrzFz1SztWjmPzwBAotDai5NA.jpg",
    "excerpt": "Anxiety is common, and you do not have to face it alone. Learn how going to church can help you find peace in the middle of it."
  },
  {
    "slug": "personal-transformation-through-serving-a-serving-church-in-austin-texas",
    "title": "Personal Transformation Through Serving: A Serving Church in Austin Texas",
    "date": "2023-07-24",
    "dateLabel": "Jul 24, 2023",
    "category": "Church Life",
    "cover": "e5eXUApavtTMZE7XGpMzC70WOLw.jpg",
    "coverUrl": "https://framerusercontent.com/images/e5eXUApavtTMZE7XGpMzC70WOLw.jpg",
    "excerpt": "Serving changes the one who serves. See how serving at a church in Austin, Texas can lead to personal transformation."
  },
  {
    "slug": "embracing-uncertainty-a-foundational-principle-in-our-christian-journey",
    "title": "Embracing Uncertainty: A Foundational Principle in Our Christian Journey",
    "date": "2023-07-23",
    "dateLabel": "Jul 23, 2023",
    "category": "Church Life",
    "cover": "hnR6SEdfYOHSbjIRo9tRUQnNyc.png",
    "coverUrl": "https://framerusercontent.com/images/hnR6SEdfYOHSbjIRo9tRUQnNyc.png",
    "excerpt": "Embracing uncertainty is a foundational principle in the Christian journey. Learn how to trust God when the path is unclear."
  },
  {
    "slug": "what-is-a-non-denominational-church",
    "title": "What is a Non Denominational Church?",
    "date": "2023-07-21",
    "dateLabel": "Jul 21, 2023",
    "category": "Church Life",
    "cover": "Co95P8aQtrQaTvxAokkf2p6s.png",
    "coverUrl": "https://framerusercontent.com/images/Co95P8aQtrQaTvxAokkf2p6s.png",
    "excerpt": "What is a non-denominational church? A clear explanation for Austin newcomers and longtime Christians alike."
  },
  {
    "slug": "the-power-of-community-being-part-of-god-s-dream-team",
    "title": "The Power of Community | Being Part of God's Dream Team",
    "date": "2023-07-20",
    "dateLabel": "Jul 20, 2023",
    "category": "Church Life",
    "cover": "NJFImbduFfGVfddk2gKj1AbpkD0.jpg",
    "coverUrl": "https://framerusercontent.com/images/NJFImbduFfGVfddk2gKj1AbpkD0.jpg",
    "excerpt": "Community is central to God's big plan. Learn why being part of God's Dream Team matters at Dreamer's Church Austin."
  },
  {
    "slug": "embracing-the-physical-word-the-power-of-embracing-a-physical-bible",
    "title": "Embracing the Physical Word | The Power of Embracing a Physical Bible",
    "date": "2023-07-12",
    "dateLabel": "Jul 12, 2023",
    "category": "Church Life",
    "cover": "7t9G6bzUHrWB2F2bBjiYlOxoeIM.jpg",
    "coverUrl": "https://framerusercontent.com/images/7t9G6bzUHrWB2F2bBjiYlOxoeIM.jpg",
    "excerpt": "In a digital age, why hold a physical Bible? Explore the power of embracing God's Word in print and how it deepens your faith."
  },
  {
    "slug": "embracing-uncertainty-navigating-life-s-challenges-with-faith-dreamer-s-church-austin",
    "title": "Embracing Uncertainty: Navigating Life's Challenges with Faith | Dreamer's Church Austin",
    "date": "2023-07-12",
    "dateLabel": "Jul 12, 2023",
    "category": "Church Life",
    "cover": "5gv3cMEltxzsVxwZV0z49d7AmY.jpg",
    "coverUrl": "https://framerusercontent.com/images/5gv3cMEltxzsVxwZV0z49d7AmY.jpg",
    "excerpt": "Navigate life's challenges with faith. Lessons on embracing uncertainty from Dreamer's Church in Austin, Texas."
  },
  {
    "slug": "experience-transformation-and-spirit-filled-worship-at-dreamer-s-church-austin",
    "title": "Experience Transformation and Spirit-Filled Worship at Dreamer's Church Austin",
    "date": "2023-07-12",
    "dateLabel": "Jul 12, 2023",
    "category": "Church Life",
    "cover": "Co95P8aQtrQaTvxAokkf2p6s.png",
    "coverUrl": "https://framerusercontent.com/images/Co95P8aQtrQaTvxAokkf2p6s.png",
    "excerpt": "Experience transformation and Spirit-filled worship at Dreamer's Church in Austin. Learn what to expect and how to join us."
  }
];

export const blogHref = (post: Pick<BlogCard, 'slug'>) => `/blog/${post.slug}`;
