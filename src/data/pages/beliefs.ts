/**
 * /beliefs — the twelve "Core Beliefs" cards, text exactly as on the live
 * Framer page (captured 21 Dec 2026), including its spacing (the wide gap
 * before each Scripture reference is three spaces on the live site) and the
 * missing ")" at the end of "Women in Leadership".
 *
 * `columns` follows the live desktop layout: four independent columns of
 * three cards (a masonry look). On phones the live site lists them row by
 * row instead (Bible, Church, Trinity, Father, Jesus, ...); the page does
 * that with CSS `order`.
 *
 * `icon` is the original Framer SVG filename in src/assets/images.
 */
export interface Belief {
  icon: string;
  /** alt text for the icon; '' = decorative (the title says it all) */
  alt: string;
  title: string;
  body: string;
}

export const beliefColumns: Belief[][] = [
  [
    {
      icon: '7Jy0ar3X5yaZdRwPsC00eFDnWJw.svg',
      alt: '',
      title: "THE BIBLE - God's Book",
      body: 'The Scriptures have been written by men under the supernatural guidance of the Holy Spirit. It is relevant to all people, everywhere. Being inspired by God, the Bible is without error and pertinent to everyday life as a believer.   (1 Corinthians 2:13; 2 Timothy 3:16)',
    },
    {
      icon: 'HQ4V87ajWjhy39nFWRKoXt4UF4.svg',
      alt: '',
      title: 'JESUS CHRIST - God Became Man',
      body: 'Jesus was born of a virgin, Mary, and lived on earth as fully man and fully God. By living a perfect life, He has met the requirements of God for righteousness. Through the sacrifice of His life upon a roman cross, He has enabled forgiveness of sins. He rose from the dead after 3 days and, in doing so, offers us the ability to follow Him in living victorious over sin and death.   (Acts 1:20; Romans 4:25; I Corinthians 15:1-8, Matthew 24; Mark 16:19; John 14:2-3; Acts 1:9-11; Philippians 2:5-11; I Thessalonians 4:13-18; Hebrews 9:28)',
    },
    {
      icon: 'GeVuZtNALFHSVrYICS3Kmwhkgo.svg',
      alt: '',
      title: 'BAPTISM - A New Identity',
      body: 'God instructs believers to be identified with Christ through water baptism. It is a symbolic and spiritual act signifying death to sin and being resurrected with a new identity in Christ.   (Matthew 28:19; Acts 2:38,39; 19:1-6)',
    },
  ],
  [
    {
      icon: 'nPjV83bmImtHLghplZVjd0QiEGg.svg',
      alt: '',
      title: "THE CHURCH - God's Community",
      body: 'The church is God’s plan for believers to learn and grow in relationship with Him. Unified through faith and the desire to glorify God, the church is God’s community of people who are committed to becoming more like Him.   (Acts 2; I Corinthians 11; Hebrews 10:25)',
    },
    {
      icon: 'DkbmUYmG1EsY9FbXo3otNZoGUM.svg',
      alt: '',
      title: 'HOLY SPIRIT - God is Present',
      body: 'When Jesus ascended to Heaven after being resurrected from the dead, He sent the Holy Spirit to empower believers to live a victorious life over sin. The Holy Spirit baptizes the believer internally and gives spiritual gifts that strengthen and encourage the church.   (Romans 12:6-8; Ephesians 4:8-12)',
    },
    {
      icon: '12lnahro037IYONDc4N5UXENOGM.svg',
      alt: '',
      title: 'ETERNITY - Forever and Ever',
      body: 'Man was created to exist forever. Salvation gives us access to eternity in Heaven with God. While the rejection of God and His gift of salvation result in an eternity separated from Him.   (John 3:16; 5:24, Mark 9:43-48; II Thessalonians 1:9; Revelation 20:10-15)',
    },
  ],
  [
    {
      icon: 'A6G9Gd5D8SFlDWA0rc7MQOCzd0.svg',
      alt: '',
      title: 'THE TRINITY - God; Three in One',
      body: 'God has revealed Himself as one God existing in the three person: the Father, the Son, and the Holy Spirit. Each of these roles is unique from the others but, at the same time, they cannot be separated from each other.   (Matthew 28:19; 2 Corinthians 13:14)',
    },
    {
      icon: 'CvhfyzCyHdwK5CaozmVBwAMP0g.svg',
      alt: '',
      title: 'MANKIND - Created in the Image of God',
      body: 'God designed man and woman in His own image. When the first man and woman disobeyed God, they introduced sin resulting in the fall of mankind from the relationship with God and the status of authority that God intended for them and their descendants to walk in.   (Romans 5:12,18, Romans 3:10,23; 6:23; 14:23; James 4:17; 1 John 5:17)',
    },
    {
      icon: 'UPdrc4n5692b4hMk2gLSJoefzGI.svg',
      alt: '',
      title: 'BIBLICAL MARRIAGE - Defined by God',
      body: 'Biblical Marriage has only one meaning and is clearly defined in scripture as a covenant, a sacred bond uniting one man (born a man) and one woman (born a woman) in a single, exclusive union for life, instituted by and publicly entered into before God (Matthew 19:4-6), and that God intends sexual intimacy to occur only between a man and a woman who are married to each other . The covenant is with God and should not be taken lightly or altered to fit personal preferences. (Genesis 2:22-24; Ephesians 5:22-33; Mark 10:6-9; Galatians 5:24-25)',
    },
  ],
  [
    {
      icon: 'VNcfa3Padq32okPC9ICCVZgDXg.svg',
      alt: '',
      title: 'THE FATHER - God is Good',
      body: 'God reveals Himself throughout Scripture as a faithful, loving father. Despite man’s continual disobedience and rebellion towards God, He continually acts graciously towards us. His story unfolding throughout eternity is that of unconditional love.  (Luke 15:20-24, James 1:16-18, John 14:1-6, Ephesians 2:17-19, Matthew 6:6-13)',
    },
    {
      icon: 'cN5MoYW5qBryOb1Y8uBC33tI30.svg',
      alt: '',
      title: "SALVATION - God's Only Plan",
      body: 'Salvation is a free gift which cannot be earned but received only by faith and the repentance of sins. We are restored to relationship with God and the status of authority we were designed for by God’s grace.   (Romans 5:11; Ephesians 2:8-9; Hebrews 9:12,22)',
    },
    {
      icon: 'ybB45crXzGdDJCoczwQ6MSI0BE.svg',
      alt: '',
      title: "WOMEN IN LEADERSHIP  – God's Plan",
      body: 'We believe that God calls and equips both men and women to lead and serve in all areas of the church, according to their gifting and the guidance of the Holy Spirit. In the body of Christ, there is neither male nor female, for all are one in Jesus. Throughout Scripture, we see examples of women being raised up by God to lead His people, prophesy, and proclaim His truth. The gifts and calling of leadership are not limited by gender but are extended to all who follow Christ and seek to advance His Kingdom. We affirm that God empowers women to lead, teach, and serve at every level of the church, and we honor their unique contributions to the mission of the gospel. (Genesis 1:27-28; Joel 2:28-29; Matthew 28:1-10; Luke 8:1-3; Acts 2:17-18; Romans 16:1-7; Galatians 3:28',
    },
  ],
];
