export const SITE = {
  name: 'Alpannas Creative Academy',
  tagline: 'Spark Your Creativity',
  subtitle: 'Write Beautifully. Express Confidently. Succeed Gracefully.',
  url: 'https://pranav24112004.github.io/alpannas-creative-academy',
  address: 'Pune',
  certification: 'ISO 9001:2015 Certified',
  brainywoodOfficialUrl: 'https://brainywoodindia.com',
  founder: {
    name: 'Alpana Daga',
    role: 'Founder & Lead Mentor · 20+ Years Experience',
    phoneDisplay: '+91 9370948179',
    phoneHref: 'tel:+919370948179',
    whatsappNumber: '919370948179',
    image: {
      src: '/images/brand/alpana-daga.webp',
      width: 1167,
      height: 1348,
      alt: 'Alpana Daga, Founder of Alpannas Creative Academy',
    },
  },
  contacts: [
    {
      name: 'Alpana Daga',
      role: 'Founder & Lead Mentor',
      phoneDisplay: '+91 9370948179',
      phoneHref: 'tel:+919370948179',
      whatsappNumber: '919370948179',
    },
    {
      name: 'Sudarshan Daga',
      role: 'Admissions & Batch Coordinator',
      phoneDisplay: '+91 9960613200',
      phoneHref: 'tel:+919960613200',
      whatsappNumber: '919960613200',
    },
  ],
  socials: {
    facebook: 'https://www.facebook.com/profile.php?id=100093521331333&mibextid=rS40aB7S9Ucbxw6v',
    facebookLabel: 'Alpannas Creative Academy',
    instagram: 'https://www.instagram.com/alpannascreativeacademy?gwpx=MXA1eXhlcmx1ajlnbA==',
    instagramHandle: '@alpannascreativeacademy',
  },
  brand: {
    logo: { src: '/images/brand/logo.png', width: 1587, height: 1587, alt: 'Alpannas Creative Academy logo' },
    iso: { src: '/images/brand/iso.png', width: 1080, height: 1080, alt: 'ISO 9001:2015 Certified Academy badge' },
  },
  heroes: {
    home: { src: '/images/courses/hero-home.webp', width: 2688, height: 1512, alt: 'Alpana Daga mentoring students at Alpannas Creative Academy in Pune' },
    handwriting: { src: '/images/courses/handwriting-hero.webp', width: 960, height: 540, alt: 'Student practicing neat handwriting at Alpannas Creative Academy' },
    brainywood: { src: '/images/courses/brainywood-hero.webp', width: 728, height: 1600, alt: 'BrainyWood Memory Techniques session with Alpannas Creative Academy' },
    vedicMaths: { src: '/images/courses/vedic-maths-hero.webp', width: 960, height: 755, alt: 'Students practicing Vedic Maths calculations' },
    tableTricks: { src: '/images/courses/table-tricks-hero.webp', width: 722, height: 557, alt: 'Young student smiling while practicing Table Tricks' },
    teacherTraining: { src: '/images/courses/teacher-training-hero.webp', width: 2352, height: 1328, alt: 'Handwriting Teacher Training Course mentoring session' },
  },
};

export function waLink(message = "Hello Alpana Ma'am, I would like to enquire about classes at Alpannas Creative Academy.", number = SITE.founder.whatsappNumber) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  {
    label: 'Programs',
    href: '/#programs',
    children: [
      { label: 'Handwriting Improvement', href: '/handwriting-classes', desc: '6 scripts · Online & Offline' },
      { label: 'Teacher Training Course', href: '/handwriting-teacher-training', desc: 'Govt. Certified program' },
      { label: 'BrainyWood Memory', href: '/memory-techniques-brainywood', desc: 'Scientific visual recall' },
      { label: 'Vedic Maths Classes', href: '/vedic-maths', desc: 'Mental calculation sutras' },
      { label: 'Table Tricks Classes', href: '/table-tricks', desc: '1 to 99 pattern mastery' },
    ],
  },
  { label: 'Results & Reviews', href: '/results' },
  { label: 'Contact', href: '/#contact' },
];

export const STATS = [
  { value: '1,000+', label: 'Students Trained', accent: 'gold' },
  { value: '50+', label: 'Teachers Trained', accent: 'gold' },
  { value: '20+', label: 'Years Experience', accent: 'gold' },
  { value: 'India & Global', label: 'Online & Offline Classes', accent: 'light' },
];

export const BEFORE_AFTER_PAIRS = [
  {
    id: 'cursive-1',
    title: 'English Cursive Transformation · Set 1',
    script: 'English Cursive',
    caption: 'Improved slant consistency, spacing, and neat baseline alignment.',
    before: '/images/before-after/cursive-1-before.webp',
    after: '/images/before-after/cursive-1-after.webp',
    width: 1248,
    height: 832,
  },
  {
    id: 'cursive-2',
    title: 'English Cursive Transformation · Set 2',
    script: 'English Cursive',
    caption: 'Cleaner letter connections and steadier rhythm for daily school notebooks.',
    before: '/images/before-after/cursive-2-before.webp',
    after: '/images/before-after/cursive-2-after.webp',
    width: 1248,
    height: 832,
  },
  {
    id: 'print-1',
    title: 'English Print Transformation',
    script: 'English Print',
    caption: 'Crisper letter proportions, uniform sizing, and confident legibility.',
    before: '/images/before-after/print-1-before.webp',
    after: '/images/before-after/print-1-after.webp',
    width: 1248,
    height: 832,
  },
  {
    id: 'hindi-1',
    title: 'Hindi (Devanagari) Transformation',
    script: 'Hindi Writing',
    caption: 'Accurate matras, straight shirorekha lines, and balanced word spacing.',
    before: '/images/before-after/hindi-1-before.webp',
    after: '/images/before-after/hindi-1-after.webp',
    width: 1200,
    height: 770,
  },
  {
    id: 'marathi-1',
    title: 'Marathi (Balbodh) Transformation',
    script: 'Marathi Writing',
    caption: 'Well-rounded Balbodh letterforms, crisp vowel signs, and clean alignment.',
    before: '/images/before-after/marathi-1-before.webp',
    after: '/images/before-after/marathi-1-after.webp',
    width: 1248,
    height: 702,
  },
];

// Real parent WhatsApp reviews ONLY (no fake Google or Facebook reviews).
export const REVIEWS = [
  {
    id: 'avyaan-jain',
    platform: 'whatsapp',
    sender: 'Parent of Avyaan Jain',
    note: 'Year 3 Pen License Award (Lime Walk School, dated 13/09/24 — "Consistently neat and joined up handwriting")',
    text: 'Hey Alpana hope you are doing well.. thought you will be happy to know that Avyaan got this pen license reward for joined up and neat handwriting...he was the only child from year 3 to be awarded this. Thanks to your teaching and efforts',
    timestamp: '23:44',
    featured: true,
    tag: 'Pen License Award',
  },
  {
    id: 'advik',
    platform: 'whatsapp',
    sender: 'Parent of Advik',
    subtitle: 'Handwriting Class',
    text: "Thank you so much Alpana ma'am for this wonderful Handwriting class for me and Advik I found it to be an invaluable experience. The course covered a range of topics, from the basics of letter formation to advanced techniques for improving legibility and style",
    timestamp: '12:41',
    featured: false,
    tag: 'Handwriting Class',
  },
  {
    id: 'shivraj-desai',
    platform: 'whatsapp',
    sender: 'Parent of Shivraj Desai',
    text: "I wanted to thank you for the incredible work you've done with Shivraj. It's amazing to see how much their handwriting has improved, and I know it's thanks to your patience, guidance, and encouragement. We've noticed a big improvement, and he feels more confident now. We're grateful for everything you've done to help them learn. We truly appreciate all that you done Thank you so much",
    timestamp: '13:02',
    featured: true,
    tag: 'Confidence & Neatness',
  },
  {
    id: 'anika-rao',
    platform: 'whatsapp',
    sender: 'Parent of Anika Rao',
    text: "I wanted to express my heartfelt thanks for the wonderful progress Anika has made with her handwriting. Since starting your class, her writing has not only improved but has become truly impressive. We are thrilled with the results and deeply appreciate the personal attention and dedication you've shown. Your teaching has made a significant difference, and Anika is more confident and enthusiastic about her writing. Thank you once again for all your support!",
    timestamp: '11:11',
    featured: false,
    tag: 'Personal Attention',
  },
  {
    id: 'shreyas-naik',
    platform: 'whatsapp',
    sender: 'Shreyas Naik',
    subtitle: 'Parent of Online Student',
    text: "Hello ma'am .. long pending feedback. I was looking for a class for my daughter to improve handwriting and speed. And landed with you. I must appreciate you for teaching techniques and patience you have with kids during online classes. All letters, numbers , paragraphs explained very well. My daughter really enjoyed the class and has got immense interest in writing. Thank you",
    timestamp: '11:34',
    featured: false,
    tag: 'Online Classes',
  },
  {
    id: 'mrunmayi-medh',
    platform: 'whatsapp',
    sender: 'Mrunmayi Medh',
    subtitle: 'Parent of Online Student',
    text: "Dear Alpana Ma'am, Thanks for the amazing sessions of handwriting improvement. I have seen phenomenal improvement in my daughter's handwriting. At the beginning I was a bit skeptical about online handwriting class, however your engaging style of teaching with useful techniques are really good which has led to improvement at this level. Thank you so much. I would definitely recommend your classes. All the best to you.",
    timestamp: '20:05',
    featured: true,
    tag: 'Online Classes',
  },
  {
    id: 'chaitrali-rishaan',
    platform: 'whatsapp',
    sender: 'Chaitrali Rishaan',
    subtitle: 'Parent of Online Student',
    text: "Alpana ma'am I can certainly say.. it was one of the best decisions for my child. I loved the way you very gently and patiently taught him. While joining I was concerned how it will turn out being online, but looking at his progress all my worries subsided. Not only did his handwriting improve, but it also improved his overall personality. Now he himself wants to write things. It has also improved his devnagari writing. I will be coming back to you for his devnagari writing and vedic maths, for sure. Thank you very much for making it possible!!",
    timestamp: '21:53',
    featured: false,
    tag: 'Devanagari & Vedic Maths',
  },
];

export const FEATURED_REVIEWS = REVIEWS.filter((r) => r.featured);

export const GALLERIES = {
  schoolHandwriting: [
    { src: '/images/classes/brainywood/brainywood-1.webp', width: 1600, height: 728, alt: 'Alpana Daga conducting a handwriting class at school (session 1)' },
    { src: '/images/classes/brainywood/brainywood-2.webp', width: 1600, height: 728, alt: 'Alpana Daga conducting a handwriting class at school (session 2)' },
    { src: '/images/classes/brainywood/brainywood-3.webp', width: 1600, height: 728, alt: 'Alpana Daga teaching ruled-line handwriting at a school classroom' },
    { src: '/images/classes/brainywood/brainywood-4.webp', width: 728, height: 1600, alt: 'Students attending a handwriting improvement session taken at school' },
  ],
  vedicMaths: [
    { src: '/images/classes/vedic-maths/vedic-maths-1.webp', width: 996, height: 1372, alt: 'Vedic Maths practice session 1' },
    { src: '/images/classes/vedic-maths/vedic-maths-2.webp', width: 924, height: 1556, alt: 'Vedic Maths practice session 2' },
    { src: '/images/classes/vedic-maths/vedic-maths-3.webp', width: 596, height: 552, alt: 'Vedic Maths online calculation session' },
    { src: '/images/classes/vedic-maths/vedic-maths-4.webp', width: 960, height: 755, alt: 'Vedic Maths classroom batch' },
  ],
  offlinePune: [
    { src: '/images/classes/handwriting-offline/offline-pune-1.webp', width: 1040, height: 780, alt: 'Offline Handwriting Class batch in Pune' },
    { src: '/images/classes/handwriting-offline/offline-pune-2.webp', width: 2688, height: 1512, alt: 'Alpana Daga guiding students in Offline Classes in Pune' },
  ],
  onlineInternational: [
    { src: '/images/classes/handwriting-online/australia/online-australia-pahel.webp', width: 596, height: 540, label: 'Australia', alt: 'Online handwriting student from Australia showing notebook' },
    { src: '/images/classes/handwriting-online/myanmar/online-myanmar-avni-1.webp', width: 512, height: 383, label: 'Myanmar', alt: 'Online handwriting student from Myanmar showing notebook' },
    { src: '/images/classes/handwriting-online/norway/online-norway-shreyas.webp', width: 615, height: 378, label: 'Norway', alt: 'Online handwriting student from Norway in live session' },
    { src: '/images/classes/handwriting-online/singapore/online-singapore-megha.webp', width: 594, height: 524, label: 'Singapore', alt: 'Online handwriting student from Singapore showing notebook' },
    { src: '/images/classes/handwriting-online/uae/online-dubai-anaika.webp', width: 537, height: 318, label: 'Dubai, UAE', alt: 'Online handwriting student from Dubai smiling during class' },
    { src: '/images/classes/handwriting-online/uae/online-dubai-shriya.webp', width: 588, height: 797, label: 'Dubai, UAE', alt: 'Online handwriting student from Dubai holding practice notebook' },
    { src: '/images/classes/handwriting-online/usa/online-usa-akshaja-chicago.webp', width: 475, height: 273, label: 'Chicago, USA', alt: 'Online handwriting student from Chicago showing written work' },
  ],
  onlineIndia: [
    { src: '/images/classes/handwriting-online/india/bangalore/online-bangalore-akshaj.webp', width: 490, height: 285, label: 'Bangalore', alt: 'Online handwriting student from Bangalore showing notebook' },
    { src: '/images/classes/handwriting-online/india/chennai/online-chennai-thejus.webp', width: 595, height: 790, label: 'Chennai', alt: 'Online handwriting student from Chennai holding notebook' },
    { src: '/images/classes/handwriting-online/india/himachal/online-himachal-sahishnu.webp', width: 960, height: 568, label: 'Himachal Pradesh', alt: 'Online handwriting student from Himachal Pradesh showing cursive page' },
    { src: '/images/classes/handwriting-online/india/himachal/online-himachal-sonal.webp', width: 1076, height: 651, label: 'Himachal Pradesh', alt: 'Online handwriting student from Himachal Pradesh showing neat writing' },
    { src: '/images/classes/handwriting-online/india/kolkata/online-kolkata-advika.webp', width: 567, height: 318, label: 'Kolkata', alt: 'Online handwriting student from Kolkata displaying practice sheet' },
    { src: '/images/classes/handwriting-online/india/mumbai/online-mumbai-vivaan.webp', width: 594, height: 796, label: 'Mumbai', alt: 'Online handwriting student from Mumbai smiling with notebook' },
    { src: '/images/classes/handwriting-online/india/pune/online-pune-anusha.webp', width: 1280, height: 390, label: 'Pune', alt: 'Online handwriting students from Pune showing practice sheets' },
    { src: '/images/classes/handwriting-online/india/pune/online-pune-ojas-shreyas.webp', width: 1040, height: 377, label: 'Pune', alt: 'Online handwriting students from Pune displaying cursive writing' },
    { src: '/images/classes/handwriting-online/india/pune/online-pune-riyaansh.webp', width: 628, height: 787, label: 'Pune', alt: 'Online handwriting student from Pune showing notebook' },
    { src: '/images/classes/handwriting-online/india/pune/online-pune-rudraneel.webp', width: 606, height: 407, label: 'Pune', alt: 'Online handwriting student from Pune smiling during session' },
    { src: '/images/classes/handwriting-online/india/raichur/online-raichur-raghav-innani.webp', width: 272, height: 286, label: 'Raichur', alt: 'Online handwriting student from Raichur showing written page' },
    { src: '/images/classes/handwriting-online/india/online/online-2.webp', width: 491, height: 623, label: 'India', alt: 'Online handwriting student from India holding completed page' },
    { src: '/images/classes/handwriting-online/india/online/online-kabir-bhatia.webp', width: 557, height: 399, label: 'India', alt: 'Online handwriting student smiling during live class' },
    { src: '/images/classes/handwriting-online/india/online/online-pune-archana-mohod.webp', width: 646, height: 389, label: 'Pune', alt: 'Online handwriting student from Pune displaying written sheet' },
    { src: '/images/classes/handwriting-online/india/online/online-soni.webp', width: 388, height: 291, label: 'India', alt: 'Online handwriting student holding finished notebook' },
    { src: '/images/classes/handwriting-online/india/online/online-vishal-manglani.webp', width: 376, height: 444, label: 'India', alt: 'Online handwriting student attending live class' },
  ],
  teacherTraining: [
    { src: '/images/classes/teaching/online-teach-1.webp', width: 1016, height: 577, alt: 'Alpana Daga during Handwriting Teacher Training online session' },
    { src: '/images/classes/teaching/online-teach-komal-rathi-alpana.webp', width: 1280, height: 364, alt: 'Handwriting Teacher Training trainee sharing practice notebook' },
    { src: '/images/classes/teaching/online-teach-kunal-rekha-alpana.webp', width: 1600, height: 787, alt: 'Live online Handwriting Teacher Training batch' },
    { src: '/images/classes/teaching/online-teach-madhuri.webp', width: 1280, height: 720, alt: 'Teacher training participant presenting completed handwriting sheet' },
    { src: '/images/classes/teaching/online-teach-mrunal-arti-alpana.webp', width: 1280, height: 720, alt: 'Interactive Teacher Training review session' },
    { src: '/images/classes/teaching/online-teach-nisha-alpana.webp', width: 1280, height: 360, alt: 'One-on-one Handwriting Teacher Training mentoring' },
    { src: '/images/classes/teaching/online-teach-sheetal-darak-tejal-alpana.webp', width: 1599, height: 468, alt: 'Teacher Training batch practice evaluation' },
    { src: '/images/classes/handwriting-online/india/teacher-training/online-teacher-training-rajshree-jayashree-sudarshan.webp', width: 1080, height: 764, alt: 'Group Handwriting Teacher Training cohort in India' },
  ],
};

export const VIDEOS = {
  handwriting: [
    {
      src: '/videos/brainywood/brainywood-video.mp4',
      title: 'Handwriting Class at School',
      caption: 'Alpana Daga conducting a live handwriting improvement session for school students.',
    },
    {
      src: '/videos/handwriting-classes/handwriting-class-video.mp4',
      title: 'Inside Our Handwriting Classes',
      caption: 'Real-time observation of grip, posture, and letter rhythm.',
    },
    {
      src: '/videos/handwriting-classes/handwriting-improvement-video.mp4',
      title: 'Handwriting Improvement Story',
      caption: 'Guided practice leading to neat, confident everyday writing.',
    },
    {
      src: '/videos/handwriting-classes/handwriting-competition.mp4',
      title: 'Handwriting Competition Highlights',
      caption: 'Celebrating young writers showcasing clarity and pride.',
    },
    {
      src: '/videos/handwriting-classes/handwriting-vedic-maths.mp4',
      title: 'Handwriting & Vedic Maths Journey',
      caption: 'How combining neat writing and sharp math builds total confidence.',
    },
    {
      src: '/videos/handwriting-classes/table-handwriting-video.mp4',
      title: 'Table Tricks & Handwriting Together',
      caption: 'Young learners thriving in both writing and multiplication recall.',
    },
  ],
  tables: [
    {
      src: '/videos/tables/table-video.mp4',
      title: 'Table Tricks Live Practice',
      caption: 'Pattern-driven multiplication tricks children genuinely enjoy.',
    },
    {
      src: '/videos/tables/table-handwriting-video.mp4',
      title: 'Table Tricks & Handwriting Story',
      caption: 'Building speed, joy, and strong foundations together.',
    },
  ],
  vedicMaths: [
    {
      src: '/videos/vedic-maths/vedic-maths-video.mp4',
      title: 'Vedic Maths Speed & Confidence',
      caption: 'Step-by-step mental sutras for faster, accurate calculations.',
    },
    {
      src: '/videos/vedic-maths/handwriting-vedic-maths.mp4',
      title: 'Handwriting & Vedic Maths Experience',
      caption: 'Students building exam calm and sharper calculation clarity.',
    },
  ],
};

export const FAQS = {
  handwriting: [
    {
      q: 'What age group can join the handwriting improvement classes?',
      a: 'Students from early primary school through higher grades, as well as college students and adults looking to refine their everyday writing, are welcome. Batches are grouped by age and current writing level.',
    },
    {
      q: 'How do you monitor pencil grip and posture in online classes?',
      a: "During live interactive online classes, Alpana Daga observes each student's hand position, notebook angle, and sitting posture in real time, giving immediate, specific corrections throughout every practice sheet.",
    },
    {
      q: 'Which scripts are covered—can my child learn Hindi or Marathi alongside English?',
      a: "Yes. We teach four English scripts—Cursive, Print, MR Script, and Lucid—as well as Hindi (हिन्दी लेखन) and Marathi (मराठी लेखन). Parents can choose the scripts most relevant to their child's school curriculum.",
    },
    {
      q: 'Are batch timings flexible around school schedules?',
      a: 'Yes. Both Online Classes and Offline Classes in Pune offer flexible batch timings designed to fit comfortably around school hours, homework, and international time zones.',
    },
    {
      q: 'How long does it typically take to see visible improvement?',
      a: 'With consistent guided practice and posture correction, parents usually notice cleaner letter formation, better spacing, and improved neatness within the first few weeks, followed by steady gains in exam speed.',
    },
  ],
  teacherTraining: [
    {
      q: 'Who is eligible to join the Handwriting Teacher Training Course?',
      a: 'Aspiring educators, homemakers, school teachers, private tutors, and academy or tuition owners can join. No prior handwriting teaching experience is required—we train you step by step from fundamentals to classroom delivery.',
    },
    {
      q: 'Are Teacher Training classes conducted online or offline?',
      a: 'We conduct the Handwriting Teacher Training Course exclusively online — we do not offer offline batches for teacher training. Every session is held as a live interactive Online Class with direct observation and practice evaluation from Alpana Daga.',
    },
    {
      q: 'Do I receive guidance on how to start my own handwriting classes?',
      a: 'Yes. The training covers lesson pacing, student fault diagnosis, progress evaluation, and practical habits for running both Online Classes and Offline Classes confidently.',
    },
    {
      q: 'Are batch timings flexible for working professionals and homemakers?',
      a: 'Yes. Flexible batch timings are available so working teachers, tutors, and homemakers can balance training comfortably alongside daily schedules.',
    },
    {
      q: 'Which languages and scripts are covered in the training?',
      a: 'You learn the teaching methodology for English Cursive, Print, MR Script, and Lucid writing, alongside Hindi (हिन्दी लेखन) and Marathi (मराठी लेखन).',
    },
  ],
  brainywood: [
    {
      q: 'What age group is the BrainyWood Memory Technique program suitable for?',
      a: 'School students from primary grades through high school, as well as college learners preparing for competitive exams, benefit from these visual memory and concentration techniques.',
    },
    {
      q: 'How does this help students with school exams and long answers?',
      a: 'Instead of memorizing word-by-word, students learn to convert definitions, history dates, science diagrams, and multi-point answers into structured visual associations they can recall quickly during exams.',
    },
    {
      q: 'Can my child join the BrainyWood program in Online Classes?',
      a: 'Yes. Students from across India and international time zones join our live interactive Online Classes, and students can also attend our guided Offline Classes in Pune.',
    },
    {
      q: 'Are batch timings flexible around regular school and tuition schedules?',
      a: 'Yes. Flexible batch timings are scheduled so students can attend comfortably alongside their regular school hours and homework.',
    },
    {
      q: 'Is prior knowledge or extra study material required to start?',
      a: 'No prior experience is required. Students apply the techniques directly to their own school textbooks and everyday subjects right from the first sessions.',
    },
  ],
  vedicMaths: [
    {
      q: 'What age group is suitable for Vedic Maths classes?',
      a: 'Vedic Maths is ideal for upper-primary, middle, and high school students who already know basic addition and multiplication and want to calculate multi-digit problems faster with greater accuracy.',
    },
    {
      q: 'Will Vedic Maths confuse my child with regular school math methods?',
      a: 'No. Vedic Maths complements regular school math—students continue writing required school steps while using mental sutras to calculate faster and double-check their answers during exams.',
    },
    {
      q: 'Are both online and offline batches available?',
      a: 'Yes. Students from anywhere can join live interactive Online Classes, and students can also attend our guided Offline Classes in Pune.',
    },
    {
      q: 'How does Vedic Maths help in school exams and competitive tests?',
      a: 'Students save valuable minutes on arithmetic steps, verify calculations quickly, and stay calm under time limits in school exams, scholarship tests, and olympiads.',
    },
    {
      q: 'Are batch timings flexible around school schedules?',
      a: 'Yes. Flexible weekday and weekend batch timings are scheduled so students can attend comfortably alongside regular school hours.',
    },
  ],
  tableTricks: [
    {
      q: 'What age group is best for Table Tricks classes?',
      a: 'Table Tricks is ideal for primary and upper-primary school students who are learning multiplication tables or want faster, stress-free recall in everyday school arithmetic.',
    },
    {
      q: 'How is Table Tricks different from memorizing tables by repetition?',
      a: 'Instead of repeating lines blindly, children learn visual number patterns and simple repeatable steps so they can derive and recall any table accurately—even under exam pressure.',
    },
    {
      q: 'Does my child learn tables beyond 1 to 12?',
      a: 'Yes. Students start with foundational tables and progressively learn pattern-based techniques covering tables from 1 to 99.',
    },
    {
      q: 'Are both online and offline batches available?',
      a: 'Yes. Students from anywhere can join live interactive Online Classes, and students can also attend our guided Offline Classes in Pune.',
    },
    {
      q: 'Can my child take Table Tricks before moving on to Vedic Maths?',
      a: 'Yes. Building strong table fluency first gives young learners a confident foundation before progressing to multi-digit Vedic Maths sutras.',
    },
  ],
};

export function faqJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

export function localBusinessJsonLd(includeSudarshan = false) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE.name,
    description:
      'ISO 9001:2015 Certified academy offering Handwriting Improvement (6 scripts), Govt. Certified Handwriting Teacher Training, BrainyWood Memory Techniques, Vedic Maths, and Table Tricks — live in Online Classes and Offline Classes in Pune.',
    url: SITE.url,
    image: `${SITE.url}${SITE.heroes.home.src}`,
    logo: `${SITE.url}${SITE.brand.logo.src}`,
    telephone: includeSudarshan ? ['+919370948179', '+919960613200'] : ['+919370948179'],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Pune',
      addressCountry: 'IN',
    },
    sameAs: [SITE.socials.facebook, SITE.socials.instagram],
    areaServed: ['India', 'Australia', 'Myanmar', 'Norway', 'Singapore', 'United Arab Emirates', 'United States'],
  };
}

