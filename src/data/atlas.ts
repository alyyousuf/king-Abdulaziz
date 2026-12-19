import { asset } from '@/lib/assets';

export type Bilingual = readonly [string, string];
export type Language = 'ar' | 'en';
export const b = (ar: string, en: string): Bilingual => [ar, en];
export const image = (name: string) => asset(`/assets/images/${name}.webp`);
export const scan = (name: string) => asset(`/assets/archive/${name}.webp`);

// The archival viewer always links to the full copy, not these list thumbnails.
export function thumbnail(path: string, size: 200 | 520 = 200) {
  const file = path.split('/').pop();
  if (!file || (size === 520 && (!path.includes('/assets/archive/') || ['3.webp', '37.webp'].includes(file))))
    return path;
  return asset(`/assets/thumb/${size}-${file}`);
}

export type Citation = { title: Bilingual; links: Bilingual };
export function citation(title: Bilingual, url: string): Citation {
  return { title, links: b(url, url) };
}
export function commons(file: string) {
  return `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(' ', '_'))}`;
}
function saudi(ar: string, en: string, arSlug: string, enSlug: string): Citation {
  return {
    title: b('سعوديبيديا · ' + ar, 'Saudipedia · ' + en),
    links: b('https://saudipedia.com/' + arSlug, 'https://saudipedia.com/en/' + enSlug),
  };
}
export const sources = {
  life: saudi(
    'عبدالعزيز بن عبدالرحمن آل سعود',
    'Abdulaziz bin Abdulrahman Al Saud',
    'عبدالعزيز-بن-عبدالرحمن-آل-سعود',
    'abdulaziz-bin-abdulrahman-al-saud',
  ),
  history: saudi(
    'تاريخ المملكة العربية السعودية',
    'History of Saudi Arabia',
    'تاريخ-المملكة-العربية-السعودية',
    'history-of-saudi-arabia',
  ),
  masmak: saudi(
    'قصر المصمك',
    'Al Masmak Palace',
    'قصر-المصمك',
    'article/854/history/landmarks-and-monuments/al-masmak-palace',
  ),
  nora: saudi(
    'نورة بنت عبدالرحمن آل سعود',
    'Nourah bint Abdulrahman Al Saud',
    'نورة-بنت-عبدالرحمن-آل-سعود',
    'article/764/figures/nourah-bint-abdulrahman-al-saud',
  ),
  international: saudi(
    'العلاقات السعودية الدولية',
    'Saudi international relations',
    'العلاقات-السعودية-الدولية',
    'saudi-international-relations',
  ),
  oil: saudi(
    'اكتشاف النفط في السعودية',
    'Oil discovery in Saudi Arabia',
    'اكتشاف-النفط-في-السعودية',
    'article/1051/economy-and-business/energy-and-natural-resources/oil-discovery-in-saudi-arabia',
  ),
  school: saudi(
    'التعليم في عهد الملك عبدالعزيز',
    'Education in the reign of King Abdulaziz',
    'التعليم-في-عهد-الملك-عبدالعزيز',
    'article/4875/history/history-of-the-kingdom-of-saudi-arabia/education-in-the-reign-of-king-abdulaziz',
  ),
  currency: saudi(
    'متى أُصدرت أول نقود سعودية؟',
    'When was the first Saudi currency issued?',
    'متى-أُصدرت-أول-نقود-سعودية؟',
    'when-was-the-first-saudi-currency-issued',
  ),
  papers: saudi('جريدة أم القرى', 'Umm al-Qura newspaper', 'جريدة-أم-القرى', 'umm-al-qura-newspaper'),
  riyadh: saudi('مدينة الرياض', 'Riyadh City', 'مدينة-الرياض', 'riyadh-city'),
  palace: citation(
    b(
      'وكالة الأنباء السعودية · قصر المصمك، عراقة بناء ومكانة تاريخية',
      'Saudi Press Agency · History of Al Masmak Palace',
    ),
    'https://www.spa.gov.sa/N2175884',
  ),
  council: saudi(
    'مجلس الوزراء السعودي',
    'The Saudi Council of Ministers',
    'مجلس-الوزراء-السعودي',
    'saudi-arabia%22s-council-of-ministers',
  ),
  rail: saudi(
    'الخطوط الحديدية السعودية سار',
    'Saudi Arabia Railways',
    'الخطوط-الحديدية-السعودية-%22سار%22',
    'saudi-arabia-railways-%22sar%22',
  ),
  center: saudi(
    'مركز الملك عبدالعزيز التاريخي',
    'King Abdulaziz Historical Center',
    'مركز-الملك-عبدالعزيز-التاريخي',
    'article/1347/economy-and-business/projects/king-abdulaziz-historical-center',
  ),
  order: citation(
    b('أم القرى · العدد 406، الصفحة الأولى', 'Umm al-Qura · Issue 406, front page'),
    'https://www.qdl.qa/en/archive/81055/vdc_100023520516.0x000083',
  ),
  hajj: citation(
    b('دارة الملك عبدالعزيز · كلمة الملك في حج 1357هـ', 'Darah · Address at Hajj, 1357 AH'),
    'https://oerx.nelc.gov.sa/resource/9979',
  ),
  diplomacy: citation(
    b('رسالة الملك عبدالعزيز إلى روزفلت · 1945م', 'King Abdulaziz’s letter to Roosevelt · 1945'),
    commons('رسالة الملك عبد العزيز إلى روزفلت.jpg'),
  ),
  meeting: citation(
    b('الملك عبدالعزيز والملك فاروق · 1946م', 'Kings Farouk and Ibn Saud · 1946'),
    commons('Kings Farouk and Ibn Saud in 1946.jpg'),
  ),
  league: citation(
    b('وثيقة موافقة الملك على ميثاق الجامعة · 1945م', 'Approval of the Arab League Charter · 1945'),
    commons('موافقة الملك عبد العزيز آل سعود على ميثاق جامعة الدول العربية.jpg'),
  ),
};
export type SourceKey = keyof typeof sources;

const place = (ar: string, en: string, lat: number, lng: number) => ({ name: b(ar, en), lat, lng });
// Approximate settlement centres; the map is an index, not a survey of historic frontiers.
export const places = {
  riyadh: place('الرياض', 'Riyadh', 24.64, 46.71),
  kuwait: place('الكويت', 'Kuwait City', 29.37, 47.98),
  bahrain: place('البحرين', 'Bahrain', 26.22, 50.58),
  yabrin: place('يبرين', 'Yabrin', 23.29, 48.99),
  jafurah: place('رمال الجافورة', 'Al Jafurah sands', 23.73, 49.92),
  kharj: place('الخرج', 'Al Kharj', 24.15, 47.31),
  unaizah: place('عنيزة', 'Unaizah', 26.09, 43.99),
  buraydah: place('بريدة', 'Buraydah', 26.36, 43.96),
  ahsa: place('الأحساء', 'Al Ahsa', 25.37, 49.59),
  qatif: place('القطيف', 'Qatif', 26.56, 50.01),
  darin: place('دارين', 'Darin', 26.54, 50.08),
  basra: place('البصرة', 'Basra', 30.51, 47.78),
  abha: place('أبها', 'Abha', 18.22, 42.51),
  hail: place('حائل', 'Hail', 27.52, 41.7),
  makkah: place('مكة المكرمة', 'Makkah', 21.42, 39.83),
  madinah: place('المدينة المنورة', 'Madinah', 24.47, 39.61),
  jeddah: place('جدة', 'Jeddah', 21.5, 39.18),
  jazan: place('جازان', 'Jazan', 16.89, 42.56),
  taif: place('الطائف', 'Taif', 21.28, 40.42),
  dhahran: place('الظهران', 'Dhahran', 26.31, 50.12),
  tanura: place('رأس تنورة', 'Ras Tanura', 26.64, 50.16),
  lake: place('البحيرات المرة', 'Great Bitter Lake', 30.32, 32.41),
  fayoum: place('الفيوم', 'Fayoum', 29.47, 30.68),
  cairo: place('القاهرة', 'Cairo', 30.04, 31.24),
  dammam: place('الدمام', 'Dammam', 26.43, 50.1),
};
export type PlaceKey = keyof typeof places;
export const placeKeys = Object.keys(places) as PlaceKey[];
export const people = {
  king: b('الملك عبدالعزيز بن عبدالرحمن آل سعود', 'King Abdulaziz bin Abdulrahman Al Saud'),
  father: b('الإمام عبدالرحمن بن فيصل', 'Imam Abdulrahman bin Faisal'),
  mother: b('الأميرة سارة بنت أحمد السديري', 'Princess Sarah bint Ahmed Al Sudairi'),
  nourah: b('الأميرة نورة بنت عبدالرحمن', 'Princess Nourah bint Abdulrahman'),
  isa: b('الشيخ عيسى بن علي آل خليفة', 'Sheikh Isa bin Ali Al Khalifa'),
  mubarak: b('الشيخ مبارك الصباح', 'Sheikh Mubarak Al Sabah'),
  mohammed: b('الأمير محمد بن عبدالرحمن', 'Prince Mohammed bin Abdulrahman'),
  jalawi: b('الأمير عبدالله بن جلوي', 'Prince Abdullah bin Jiluwi'),
  faisal: b('الملك فيصل بن عبدالعزيز', 'King Faisal bin Abdulaziz'),
  saud: b('الملك سعود بن عبدالعزيز', 'King Saud bin Abdulaziz'),
  khalid: b('الملك خالد بن عبدالعزيز', 'King Khalid bin Abdulaziz'),
  abdullah: b('الملك عبدالله بن عبدالعزيز', 'King Abdullah bin Abdulaziz'),
  yousef: b('يوسف ياسين', 'Yusuf Yasin'),
  hassan: b('الحسن الإدريسي', 'Al Hassan Al Idrisi'),
  roosevelt: b('فرانكلين روزفلت', 'Franklin D. Roosevelt'),
  farouk: b('الملك فاروق', 'King Farouk'),
  quwatli: b('شكري القوتلي', 'Shukri Al Quwatli'),
  fuad: b('فؤاد حمزة', 'Fuad Hamza'),
};
export type PersonKey = keyof typeof people;
export const personKeys = Object.keys(people) as PersonKey[];

export const chapters = [
  {
    id: 'origins',
    years: '1877 – 1900',
    title: b('النشأة والتكوين', 'The early years'),
    art: 'palace',
    focus: 'birth',
    intro: b(
      'في الرياض تعلّم عبدالعزيز القراءة والفروسية، وفي رحلات أسرته عَرَف دروب البادية وأهلها. ثم صارت الكويت نافذته لمتابعة ما يجري في نجد.',
      'Abdulaziz learned to read and ride in Riyadh. As his family travelled, he came to know the desert and its people. Kuwait then became his window on events in Najd.',
    ),
  },
  {
    id: 'return',
    years: '1901 – 1902',
    title: b('استرداد الرياض', 'Return to Riyadh'),
    art: 'horizon',
    focus: 'masmak',
    intro: b(
      'بين الخروج من الكويت والوصول إلى المصمك مرّت أشهر من الترحال. في فجر الخامس من شوال عاد عبدالعزيز إلى عاصمة آبائه، وبدأ منها رحلة التوحيد.',
      'Months of travel separated the departure from Kuwait and the arrival at Al Masmak. At dawn on 5 Shawwal, Abdulaziz returned to his family’s capital and began the work of unification.',
    ),
  },
  {
    id: 'unity',
    years: '1902 – 1930',
    title: b('توحيد البلاد', 'Unifying the land'),
    art: 'passage',
    focus: 'ahsa',
    intro: b(
      'من بلدات نجد إلى موانئ الخليج ومدن الحجاز، اتسع نطاق الدولة. تتبّع على الخريطة كيف اتصلت الواحات والمدن الساحلية والمرتفعات بالعاصمة.',
      'From the towns of Najd to the Gulf coast and the cities of the Hejaz, the state grew. Follow the links between the capital, the oases, the highlands and the seaports.',
    ),
  },
  {
    id: 'proclamation',
    years: '1932',
    title: b('إعلان المملكة', 'Proclaiming the Kingdom'),
    art: 'books',
    focus: 'national-day',
    intro: b(
      'يحمل العدد 406 من صحيفة أم القرى حكاية اسم. بين سطور الأمر الملكي رقم 2716 تظهر رغبة الأهالي في أن يجمع البلاد اسم واحد: المملكة العربية السعودية.',
      'Issue 406 of Umm al-Qura tells the story of a name. Royal Order 2716 records a public wish to unite the country under one name: the Kingdom of Saudi Arabia.',
    ),
  },
  {
    id: 'institutions',
    years: '1924 – 1953',
    title: b('بناء مؤسسات الدولة', 'Building institutions'),
    art: 'learning',
    focus: 'ministry',
    intro: b(
      'بدأت ملامح الإدارة الحديثة تتشكل قبل إعلان المملكة. في المدرسة والصحيفة والوزارة ومحطة القطار شواهد على أثر المؤسسات الجديدة في الحياة اليومية.',
      'Modern administration was taking shape even before the proclamation. Schools, newspapers, ministries and the railway trace the changing rhythms of everyday life.',
    ),
  },
  {
    id: 'legacy',
    years: '1953 – 1999',
    title: b('الإرث والأثر', 'A lasting legacy'),
    art: 'palace',
    focus: 'darah',
    intro: b(
      'بقيت الوثائق والكتب والأماكن شواهد حيّة على مسيرة المؤسس. في قلب الرياض تلتقي ذاكرة قصر المربع بمؤسساتٍ تحفظ المقتنيات وتتيحها للباحثين.',
      'Documents, books and buildings continue to bear witness to the founder’s life. In central Riyadh, Murabba Palace stands alongside institutions that preserve collections for future researchers.',
    ),
  },
];
