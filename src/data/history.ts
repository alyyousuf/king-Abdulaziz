import { b, chapters, type Bilingual, type PersonKey, type PlaceKey, type SourceKey } from './atlas';

export interface Milestone {
  id: string;
  year: number;
  chapter: number;
  place: PlaceKey;
  title: Bilingual;
  text: Bilingual;
  effect: Bilingual;
  people: PersonKey[];
  sources: SourceKey[];
  keywords: string;
  art: string;
}

type Options = { with?: PersonKey[]; refs?: SourceKey[]; tags?: string; art?: string };
function entry(
  id: string,
  year: number,
  chapter: number,
  place: PlaceKey,
  title: Bilingual,
  text: Bilingual,
  effect: Bilingual,
  opts: Options = {},
): Milestone {
  const people: PersonKey[] = [...(chapter === 5 && id !== 'death' ? [] : ['king' as const]), ...(opts.with ?? [])];
  return {
    id,
    year,
    chapter,
    place,
    title,
    text,
    effect,
    people,
    sources: opts.refs ?? ['life'],
    keywords: opts.tags ?? '',
    art: opts.art ?? chapters[chapter].art,
  };
}

// Topics overlap in time: cultural and administrative institutions predate the proclamation.
export const events: Milestone[] = [
  entry(
    'birth',
    1877,
    0,
    'riyadh',
    b('مولد الملك عبدالعزيز', 'Birth of King Abdulaziz'),
    b(
      'وُلد عبدالعزيز بن عبدالرحمن بن فيصل آل سعود في الرياض، عاصمة الدولة السعودية الثانية، في 19 ذي الحجة 1293هـ، الموافق 4 يناير 1877م، وفق سيرة سعوديبيديا.',
      'According to Saudipedia, Abdulaziz bin Abdulrahman bin Faisal Al Saud was born in Riyadh, capital of the Second Saudi State, on 19 Dhu al-Hijjah 1293 AH (4 January 1877).',
    ),
    b(
      'نشأ في كنف والده الإمام عبدالرحمن بن فيصل ووالدته الأميرة سارة بنت أحمد السديري. وعُرف بكنية أبي تركي ولقب معزّي.',
      'He grew up in the care of his father, Imam Abdulrahman bin Faisal, and his mother, Princess Sarah bint Ahmed Al Sudairi. He was also known as Abu Turki and Muazzi.',
    ),
    {
      with: ['father', 'mother'],
      tags: 'ولد ميلاد مولد والد والدة أب أم كنية نسب أبو تركي معزي 1293 born parents mother father nickname',
    },
  ),
  entry(
    'departure',
    1891,
    0,
    'riyadh',
    b('مغادرة الرياض', 'Leaving Riyadh'),
    b(
      'انتهى حكم الدولة السعودية الثانية سنة 1891م. غادر عبدالعزيز الرياض مع أسرته، بعدما تعلّم في طفولته القراءة والكتابة وتلاوة القرآن والفروسية.',
      'The Second Saudi State came to an end in 1891. Abdulaziz left Riyadh with his family, having learned to read, write, recite the Quran and ride horses as a child.',
    ),
    b(
      'عرّفه الترحال بين بادية الأحساء وقطر والبحرين بموارد الصحراء ومسالكها وأهلها.',
      'Travelling between Al Ahsa, Qatar and Bahrain taught him about desert routes, water sources and communities.',
    ),
    { with: ['father'], art: 'passage', tags: 'طفولة تعلم نشأة exile childhood education' },
  ),
  entry(
    'bahrain',
    1891,
    0,
    'bahrain',
    b('رسالة إلى حاكم البحرين', 'A message to Bahrain'),
    b(
      'في أعقاب الخروج من الرياض، كلّف الإمام عبدالرحمن ابنه عبدالعزيز بطلب الإذن لنساء الأسرة بالإقامة في البحرين.',
      'In the wake of the departure from Riyadh, Imam Abdulrahman entrusted Abdulaziz with requesting a place for the women of the family to stay in Bahrain.',
    ),
    b(
      'وافق الشيخ عيسى بن علي آل خليفة على الطلب. وكان هذا التكليف من التجارب المبكرة لعبدالعزيز في التواصل السياسي.',
      'Sheikh Isa bin Ali Al Khalifa agreed. The mission gave Abdulaziz early experience of political communication.',
    ),
    { with: ['father', 'isa'], art: 'cartography' },
  ),
  entry(
    'kuwait',
    1893,
    0,
    'kuwait',
    b('الإقامة في الكويت', 'Life in Kuwait'),
    b(
      'استقرت أسرة الإمام عبدالرحمن في الكويت مطلع 1893م. هناك عاش عبدالعزيز نحو تسع سنوات، يتابع أخبار نجد من التجار والعلماء القادمين منها.',
      'Imam Abdulrahman’s family settled in Kuwait in early 1893. For about nine years Abdulaziz followed news from Najd through visiting merchants and scholars.',
    ),
    b(
      'أثرت مجالس والده وتشجيع أخته الكبرى نورة في استعداده للعودة. وكان يعتز بقوله «أنا أخو نورة».',
      'His father’s counsel and his elder sister Nourah’s encouragement shaped his resolve to return. He proudly called himself “the brother of Nourah.”',
    ),
    {
      with: ['father', 'nourah'],
      refs: ['life', 'nora'],
      tags: 'نوره أخو نورة أخته كم سنة عاش الكويت sister years lived',
    },
  ),
  entry(
    'first-visit',
    1901,
    1,
    'riyadh',
    b('المحاولة الأولى للعودة', 'The first attempt to return'),
    b(
      'في عام 1901م وصل عبدالعزيز إلى الرياض في محاولة أولى لاستردادها بالتزامن مع وقعة الصريف في القصيم.',
      'In 1901 Abdulaziz reached Riyadh in his first attempt to recover the city, at the time of the Battle of Al Sarif in Qassim.',
    ),
    b(
      'لم تكتمل المحاولة، فعاد إلى الكويت. وظل يستأذن والده في الخروج إلى الرياض مرة أخرى.',
      'The attempt did not succeed. Back in Kuwait, he sought his father’s consent for another journey.',
    ),
    { with: ['father', 'mubarak'] },
  ),
  entry(
    'road',
    1901,
    1,
    'kuwait',
    b('من الكويت إلى نجد', 'From Kuwait towards Najd'),
    b(
      'بعد موافقة الإمام عبدالرحمن، غادر عبدالعزيز الكويت في يوليو 1901م مع أربعين من أقاربه ورفاقه، واتجه نحو شمال الأحساء.',
      'With Imam Abdulrahman’s consent, Abdulaziz left Kuwait in July 1901 with forty relatives and companions, heading towards northern Al Ahsa.',
    ),
    b(
      'استمرت الرحلة أشهراً وانضم إليها آخرون في الطريق، وصار رفاقها يُعرفون بروّاد استرداد الرياض.',
      'Others joined over the following months. The returning party became known as the pioneers of the recovery of Riyadh.',
    ),
    { with: ['father'], art: 'passage', tags: 'عدد الرجال الرواد رفاق companions journey pioneers' },
  ),
  entry(
    'yabrin',
    1901,
    1,
    'yabrin',
    b('التوقف في يبرين', 'A stop in Yabrin'),
    b(
      'وصل عبدالعزيز ورفاقه إلى يبرين. وحمل إليه رسول من أبيه رسالة يطلب فيها العودة إلى الكويت، فعرضها على من معه.',
      'Abdulaziz and his companions reached Yabrin. A messenger brought a letter from his father asking him to return to Kuwait, and he shared it with the group.',
    ),
    b(
      'اختار الرفاق البقاء معه. وتُظهر هذه الوقفة دور الرابطة الشخصية في استمرار الرحلة.',
      'His companions chose to stay. The episode illustrates the personal ties that sustained the journey.',
    ),
    { with: ['father'], art: 'routes' },
  ),
  entry(
    'sands',
    1901,
    1,
    'jafurah',
    b('خمسون يوماً في رمال الجافورة', 'Fifty days in Al Jafurah'),
    b(
      'أمضى عبدالعزيز ورفاقه نحو خمسين يوماً في رمال الجافورة شمال الربع الخالي خلال نوفمبر وديسمبر 1901م.',
      'Abdulaziz and his companions spent about fifty days in the sands of Al Jafurah, north of the Empty Quarter, during November and December 1901.',
    ),
    b(
      'انتهت إقامة الصحراء في رمضان 1319هـ، ومن هناك استأنفوا الرحلة نحو الرياض.',
      'Their stay in the desert ended in Ramadan 1319 AH, when they resumed the journey to Riyadh.',
    ),
    { art: 'passage' },
  ),
  entry(
    'masmak',
    1902,
    1,
    'riyadh',
    b('استرداد الرياض', 'The recovery of Riyadh'),
    b(
      'فجر الخامس من شوال 1319هـ، الموافق 15 يناير 1902م، استرد الملك عبدالعزيز ورفاقه مدينة الرياض. ارتبطت العودة بالمصمك في قلب المدينة. وبحسب تاريخ الميلاد الوارد في سعوديبيديا كان الملك قد أتمّ 25 عاماً.',
      'At dawn on 5 Shawwal 1319 AH (15 January 1902), King Abdulaziz and his companions recovered Riyadh. Al Masmak Palace is closely associated with the return. Based on the birth date in Saudipedia, the King had just turned 25.',
    ),
    b(
      'عادت عاصمة الدولة السعودية الثانية إلى حكم آل سعود، وأصبحت نقطة انطلاق الدولة السعودية الثالثة ورحلة توحيد البلاد.',
      'The former capital of the Second Saudi State returned to Al Saud rule. It became the starting point of the Third Saudi State and the unification of the country.',
    ),
    {
      with: ['mohammed', 'jalawi'],
      refs: ['life', 'masmak', 'history'],
      tags: 'استعاد استعادة فتح استرجاع معركة استرداد الرياض قصر المصمك حصن 1319 شوال return recapture recovered fortress',
    },
  ),
  entry(
    'pledge',
    1902,
    1,
    'riyadh',
    b('البيعة في الرياض', 'The pledge in Riyadh'),
    b(
      'عاد الإمام عبدالرحمن من الكويت. عرض عليه ابنه عبدالعزيز الإمارة، لكن الإمام تنازل عنها لابنه في جمع من أهل الرياض.',
      'Imam Abdulrahman returned from Kuwait. Abdulaziz offered him leadership, but the Imam publicly handed it to his son in Riyadh.',
    ),
    b(
      'قبل عبدالعزيز تولّي الحكم على أن يستمر والده في إبداء الرأي والمشورة.',
      'Abdulaziz accepted leadership on the understanding that his father would continue to advise him.',
    ),
    { with: ['father'], art: 'palace' },
  ),
  entry(
    'kharj',
    1902,
    2,
    'kharj',
    b('انضمام بلدات جنوب الرياض', 'Towns south of Riyadh'),
    b(
      'عقب استرداد الرياض قدم أهالي الخرج والحريق والحوطة ووادي الدواسر والأفلاج مبايعين عبدالعزيز.',
      'After the recovery of Riyadh, people from Al Kharj, Al Hariq, Al Hawtah, Wadi Al Dawasir and Al Aflaj pledged allegiance to Abdulaziz.',
    ),
    b(
      'امتد الارتباط السياسي بالعاصمة إلى بلدات زراعية وواحات في جنوب نجد.',
      'The capital’s political ties extended to farming towns and oases in southern Najd.',
    ),
  ),
  entry(
    'unaizah',
    1904,
    2,
    'unaizah',
    b('عنيزة في مسيرة الوحدة', 'Unaizah joins the state'),
    b(
      'بعد اتساع نفوذ عبدالعزيز في الوشم وسدير، انتقلت مسيرة التوحيد إلى القصيم، وانضمت عنيزة عام 1904م.',
      'After Abdulaziz’s authority extended to Al Washm and Sudair, unification reached Qassim. Unaizah joined in 1904.',
    ),
    b(
      'أصبحت عنيزة إحدى المحطات التي ربطت وسط نجد بالقصيم.',
      'Unaizah became one of the links between central Najd and Qassim.',
    ),
    { art: 'palace' },
  ),
  entry(
    'buraydah',
    1904,
    2,
    'buraydah',
    b('دخول بريدة', 'Buraydah joins'),
    b(
      'شهد العام نفسه الذي انضمت فيه عنيزة دخول بريدة في حكم عبدالعزيز، بعد مبايعة آل مهنا له.',
      'The year Unaizah joined also saw Buraydah come under Abdulaziz’s authority following a pledge from Al Muhanna.',
    ),
    b(
      'صار للقصيم بمدنه الكبرى دور في مراحل توحيد شمال البلاد.',
      'Qassim and its major towns played a part in the subsequent unification of the north.',
    ),
  ),
  entry(
    'ahsa',
    1913,
    2,
    'ahsa',
    b('انضمام الأحساء', 'Al Ahsa joins'),
    b(
      'في عام 1913م استرد عبدالعزيز الأحساء، ودخل الهفوف عاصمة الواحة في شرقي شبه الجزيرة العربية.',
      'In 1913 Abdulaziz recovered Al Ahsa and entered Hofuf, the oasis capital in the eastern Arabian Peninsula.',
    ),
    b(
      'وصلت الدولة من نجد إلى واحات الشرق، وانفتح لها طريق نحو موانئ الخليج العربي.',
      'The state extended from Najd to the eastern oases, opening a connection to the ports of the Arabian Gulf.',
    ),
    { art: 'palace', tags: 'الاحساء الهفوف شرقية Eastern Province Hofuf' },
  ),
  entry(
    'qatif',
    1913,
    2,
    'qatif',
    b('القطيف وساحل الخليج', 'Qatif and the Gulf coast'),
    b(
      'شملت مرحلة توحيد الشرق القطيف بعد انتقال الحكم في الأحساء إلى عبدالعزيز في عام 1913م.',
      'The eastern phase of unification included Qatif after Al Ahsa came under Abdulaziz’s authority in 1913.',
    ),
    b(
      'أضافت مدن الساحل بُعداً بحرياً إلى جغرافية الدولة.',
      'The coastal towns added a maritime dimension to the state’s geography.',
    ),
    { art: 'cartography' },
  ),
  entry(
    'darin',
    1915,
    2,
    'darin',
    b('معاهدة دارين', 'Treaty of Darin'),
    b(
      'عقد عبدالعزيز معاهدة دارين مع بريطانيا في 26 ديسمبر 1915م، خلال الحرب العالمية الأولى.',
      'Abdulaziz concluded the Treaty of Darin with Britain on 26 December 1915, during the First World War.',
    ),
    b(
      'تمثل المعاهدة محطة مبكرة في تاريخ علاقات الدولة الخارجية قبل إعلان المملكة.',
      'The treaty marks an early chapter in the state’s foreign relations before the proclamation of the Kingdom.',
    ),
    { art: 'books' },
  ),
  entry(
    'basra',
    1916,
    2,
    'basra',
    b('زيارة البصرة', 'A visit to Basra'),
    b(
      'زار عبدالعزيز الكويت في نوفمبر 1916م، كما توجّه في العام نفسه إلى البصرة بالعراق للقاء مسؤولين بريطانيين.',
      'Abdulaziz visited Kuwait in November 1916 and travelled that year to Basra in Iraq to meet British officials.',
    ),
    b(
      'ربطت الزيارات بين تطورات نجد والاتصالات السياسية في الخليج.',
      'The visits connected events in Najd with political discussions in the Gulf.',
    ),
    { art: 'cartography' },
  ),
  entry(
    'abha',
    1920,
    2,
    'abha',
    b('أبها ومرتفعات عسير', 'Abha and the Asir highlands'),
    b(
      'وصلت مسيرة التوحيد إلى أبها في عام 1920م. ومرّت المنطقة بتغيّرات أخرى حتى عاد الحكم السعودي إليها عام 1922م بقيادة الأمير فيصل.',
      'Unification reached Abha in 1920. Further changes followed until Prince Faisal restored Saudi rule in the region in 1922.',
    ),
    b(
      'اتصلت مرتفعات عسير بمناطق الدولة في وسط الجزيرة.',
      'The Asir highlands were connected to the state’s territories in central Arabia.',
    ),
    { with: ['faisal'] },
  ),
  entry(
    'hail',
    1921,
    2,
    'hail',
    b('حائل وتوحيد شمال نجد', 'Hail and northern Najd'),
    b(
      'ارتبط انضمام حائل إلى حكم عبدالعزيز بعام 1340هـ، الممتد بين 1921 و1922م. وقد حمل عبدالعزيز لقب سلطان نجد في 1921م.',
      'Hail came under Abdulaziz’s rule in 1340 AH, spanning 1921 and 1922. Abdulaziz took the title of Sultan of Najd in 1921.',
    ),
    b('شكّلت حائل حلقة وصل بين وسط نجد وشمالها.', 'Hail linked central and northern Najd.'),
    { art: 'palace' },
  ),
  entry(
    'makkah',
    1924,
    2,
    'makkah',
    b('دخول مكة المكرمة', 'Arrival in Makkah'),
    b(
      'قدم عبدالعزيز من الرياض إلى مكة المكرمة في عام 1924م، ودخلها مُحرماً لأداء العمرة.',
      'In 1924 Abdulaziz travelled from Riyadh to Makkah, entering the city in a state of ihram to perform Umrah.',
    ),
    b(
      'ارتبطت المرحلة الجديدة في الحجاز بتنظيم شؤون الحجاج والخدمات في المدن المقدسة.',
      'The new phase in the Hejaz brought the administration of pilgrim services in the holy cities to the fore.',
    ),
  ),
  entry(
    'gazette',
    1924,
    4,
    'makkah',
    b('صدور صحيفة أم القرى', 'Umm al-Qura first appears'),
    b(
      'أسّس الملك عبدالعزيز صحيفة أم القرى في مكة المكرمة، وخرج عددها الأول في ديسمبر 1924م. وكان يوسف ياسين أول رئيس لتحريرها.',
      'King Abdulaziz founded Umm al-Qura in Makkah. Its first issue appeared in December 1924, with Yusuf Yasin as its first editor.',
    ),
    b(
      'حفظت صفحات الصحيفة الرسمية الأوامر والأنظمة، ومنها أمر توحيد المملكة بعد ثماني سنوات.',
      'The official gazette preserved orders and regulations, including the unification order eight years later.',
    ),
    { refs: ['papers'], with: ['yousef'], art: 'books', tags: 'جريدة الإعلام صحافة press newspaper' },
  ),
  entry(
    'madinah',
    1925,
    2,
    'madinah',
    b('المدينة المنورة', 'Madinah joins'),
    b(
      'دخلت المدينة المنورة في حكم عبدالعزيز سلمياً في سياق اكتمال توحيد الحجاز عام 1925م.',
      'Madinah came peacefully under Abdulaziz’s rule as the unification of the Hejaz was completed in 1925.',
    ),
    b(
      'أصبحت رعاية الحرمين الشريفين في مكة والمدينة ضمن مسؤوليات إدارة واحدة.',
      'Care of the Two Holy Mosques in Makkah and Madinah came under one administration.',
    ),
    { art: 'palace' },
  ),
  entry(
    'jeddah',
    1925,
    2,
    'jeddah',
    b('اتفاقية جدة', 'The Jeddah agreement'),
    b(
      'في عام 1925م وُقّعت اتفاقية جدة، واكتمل انضمام مدن الحجاز إلى الدولة.',
      'The Jeddah agreement was signed in 1925, completing the integration of the cities of the Hejaz.',
    ),
    b(
      'باتت الدولة تضم مدناً على البحر الأحمر إلى جانب مدنها المطلة على الخليج العربي.',
      'The state now included cities on the Red Sea as well as those on the Arabian Gulf.',
    ),
    { art: 'cartography' },
  ),
  entry(
    'health',
    1925,
    4,
    'makkah',
    b('تنظيم الصحة العامة', 'Organising public health'),
    b(
      'أُنشئت مصلحة الصحة العامة عام 1925م للإشراف على تنظيم الرعاية الصحية وتطويرها في البلاد.',
      'The Public Health Department was set up in 1925 to organise and develop healthcare in the country.',
    ),
    b(
      'توسّع إنشاء المرافق الطبية، وشملت الرعاية السكان والحجاج.',
      'Medical facilities expanded to serve residents and pilgrims alike.',
    ),
  ),
  entry(
    'hejazi-pledge',
    1926,
    2,
    'makkah',
    b('البيعة ملكاً على الحجاز', 'King of the Hejaz'),
    b(
      'في يناير 1926م بُويع عبدالعزيز ملكاً على الحجاز بالمسجد الحرام قرب باب الصفا.',
      'In January 1926 Abdulaziz was proclaimed King of the Hejaz at the Grand Mosque near the gate of Al Safa.',
    ),
    b(
      'صار لقبه ملك الحجاز وسلطان نجد وملحقاتها، ثم ملك الحجاز ونجد وملحقاتها في 1927م.',
      'His title became King of the Hejaz and Sultan of Najd and its Dependencies, then King of the Hejaz and Najd and its Dependencies in 1927.',
    ),
    { art: 'palace' },
  ),
  entry(
    'education',
    1926,
    4,
    'makkah',
    b('مديرية المعارف', 'The Directorate of Education'),
    b(
      'بعد اجتماع الملك عبدالعزيز بالعلماء والمهتمين بالتعليم في مكة، أُنشئت مديرية المعارف في مارس 1926م.',
      'Following a meeting between the King and educators in Makkah, the Directorate of Education was established in March 1926.',
    ),
    b(
      'تولّت الإشراف على المدارس عبر أقسام الإدارة والتعليم والتفتيش والامتحانات، وبدأ تطبيق أول منهج دراسي في عهده.',
      'It supervised schools through departments of administration, education, inspection and examinations. The first curriculum of his reign followed.',
    ),
    { refs: ['school'], tags: 'تعليم مدارس طلاب schools education curriculum' },
  ),
  entry(
    'diplomacy',
    1926,
    4,
    'makkah',
    b('مديرية الشؤون الخارجية', 'A directorate for foreign affairs'),
    b(
      'أُنشئت المديرية العامة للشؤون الخارجية في مكة المكرمة عام 1926م لتنظيم الاتصال مع الدول الأخرى.',
      'The General Directorate of Foreign Affairs was founded in Makkah in 1926 to organise relations with other countries.',
    ),
    b(
      'كانت النواة التي تطورت إلى أول وزارة في حكومة الملك عبدالعزيز.',
      'It became the foundation of the first ministry in the government of King Abdulaziz.',
    ),
    { refs: ['international', 'life'], art: 'books' },
  ),
  entry(
    'scholars',
    1927,
    4,
    'cairo',
    b('أولى بعثات الدراسة إلى مصر', 'The first study missions to Egypt'),
    b(
      'أُرسلت في عام 1927م أولى البعثات الدراسية إلى مصر، في وقت كانت فيه المدارس تتوسع داخل البلاد.',
      'The first student missions went to Egypt in 1927 as schools were expanding at home.',
    ),
    b(
      'صار الابتعاث سبيلاً لإعداد كوادر متخصصة، ثم أُنشئت مدرسة تحضير البعثات عام 1935م.',
      'Scholarships became a way to train specialists. A school to prepare scholarship students followed in 1935.',
    ),
    { tags: 'ابتعاث طلاب scholarship' },
  ),
  entry(
    'riyal',
    1928,
    4,
    'makkah',
    b('نظام النقد الحجازي النجدي', 'The Hejazi-Najdi monetary system'),
    b(
      'نشرت أم القرى عام 1928م أول نظام للنقد في البلاد، بعد تداول نقود متعددة الأصول.',
      'In 1928 Umm al-Qura published the first monetary regulations, following a period when coins of several origins circulated.',
    ),
    b(
      'أوجب النظام التعامل بالريال السعودي، فجمع المعاملات على وحدة نقدية.',
      'The regulations required use of the Saudi riyal, giving trade a common monetary unit.',
    ),
    { refs: ['currency', 'life'], art: 'time' },
  ),
  entry(
    'jazan',
    1930,
    2,
    'jazan',
    b('جازان وتهامة', 'Jazan and Tihama'),
    b(
      'نظّمت معاهدة مكة عام 1926م علاقة عبدالعزيز بالحسن الإدريسي، ثم تنازل الإدريسي عن الحكم سنة 1930م.',
      'The 1926 Treaty of Makkah set out relations between Abdulaziz and Al Hassan Al Idrisi. Al Idrisi then relinquished authority in 1930.',
    ),
    b(
      'انضمت جازان وتهامة عسير في الجنوب الغربي إلى الدولة.',
      'Jazan and the Tihama of Asir in the southwest joined the state.',
    ),
    { with: ['hassan'], art: 'cartography' },
  ),
  entry(
    'ministry',
    1930,
    4,
    'makkah',
    b('تأسيس وزارة الخارجية', 'The first ministry'),
    b(
      'في ديسمبر 1930م صدر أمر ملكي بتحويل مديرية الشؤون الخارجية إلى وزارة. عُيّن الأمير فيصل بن عبدالعزيز أول وزير للخارجية، وفؤاد حمزة وكيلاً للوزارة.',
      'In December 1930 a royal order turned the Directorate of Foreign Affairs into a ministry. Prince Faisal bin Abdulaziz became the first foreign minister, with Fuad Hamza as his deputy.',
    ),
    b(
      'كانت وزارة الخارجية أول وزارة في الدولة، وسبقت إعلان المملكة بنحو عامين.',
      'Foreign Affairs was the first ministry, established about two years before the proclamation of the Kingdom.',
    ),
    {
      with: ['faisal', 'fuad'],
      refs: ['international', 'life'],
      art: 'palace',
      tags: 'اول وزارة وزارات وزير الخارجية دبلوماسية foreign minister ministry',
    },
  ),
  entry(
    'order',
    1932,
    3,
    'riyadh',
    b('الأمر الملكي رقم 2716', 'Royal Order No. 2716'),
    b(
      'صدر في الرياض في 17 جمادى الأولى 1351هـ الأمر الملكي رقم 2716. تذكر مقدمته البرقيات التي رفعها الأهالي رغبة في توحيد اسم البلاد.',
      'Royal Order 2716 was issued in Riyadh on 17 Jumada I 1351 AH. Its preamble mentions public telegrams requesting a united name for the country.',
    ),
    b(
      'حوّلت المادة الأولى اسم المملكة الحجازية النجدية وملحقاتها إلى «المملكة العربية السعودية» وحددت لقب الملك.',
      'Article One changed the name of the Kingdom of the Hejaz and Najd and its Dependencies to the “Kingdom of Saudi Arabia” and set the King’s title.',
    ),
    { refs: ['order', 'life'], tags: 'مرسوم قرار تسمية تغيير الاسم 2716 وثيقة royal decree name order' },
  ),
  entry(
    'national-day',
    1932,
    3,
    'riyadh',
    b('إعلان توحيد المملكة', 'Proclamation of Saudi Arabia'),
    b(
      'أُعلن توحيد البلاد باسم المملكة العربية السعودية في 23 سبتمبر 1932م في عهد الملك عبدالعزيز بن عبدالرحمن آل سعود، مؤسس المملكة وموحّدها وأول ملوكها.',
      'On 23 September 1932 the country was proclaimed the Kingdom of Saudi Arabia under King Abdulaziz bin Abdulrahman Al Saud, its founder, unifier and first king.',
    ),
    b(
      'استغرقت رحلة التوحيد منذ استرداد الرياض نحو ثلاثة عقود (1902–1932م، 1319–1351هـ). أصبحت الرياض عاصمة المملكة، وصار 23 سبتمبر يومها الوطني. ويختلف عن يوم التأسيس في 22 فبراير، الذي يستذكر قيام الدولة السعودية الأولى عام 1727م.',
      'Unification took about three decades after Riyadh’s recovery (1902–1932, 1319–1351 AH). Riyadh became the capital and 23 September the National Day. This differs from Founding Day on 22 February, commemorating the First Saudi State in 1727.',
    ),
    {
      refs: ['history', 'international', 'order'],
      tags: 'اليوم الوطني متى توحدت تأسست قامت تأسيس اعلن اعلان المملكة السعودية توحيد المؤسس فرق 1351 national day founded founder unified declared founding date kingdom unification capital',
      art: 'horizon',
    },
  ),
  entry(
    'printing',
    1932,
    3,
    'makkah',
    b('الأمر على صفحات أم القرى', 'The order goes to print'),
    b(
      'حمل العدد 406 من صحيفة أم القرى الصادر يوم الجمعة 22 جمادى الأولى 1351هـ نص الأمر الملكي في عمود على الصفحة الأولى.',
      'Issue 406 of Umm al-Qura, dated Friday 22 Jumada I 1351 AH, carried the royal order in a column on its front page.',
    ),
    b(
      'تتيح الصفحة قراءة صياغة الأمر إلى جانب الأخبار التي أحاطت بإعلانه.',
      'The page lets us read the order together with the news that surrounded its publication.',
    ),
    { refs: ['order', 'papers'] },
  ),
  entry(
    'crown',
    1933,
    4,
    'makkah',
    b('ولاية العهد للأمير سعود', 'Saud becomes Crown Prince'),
    b(
      'بعد اقتراح مجلسي الوكلاء والشورى، صدر الأمر بتعيين الأمير سعود بن عبدالعزيز ولياً للعهد، وتمت البيعة في مايو 1933م.',
      'Following a proposal from the councils of Deputies and Shura, an order designated Prince Saud bin Abdulaziz as Crown Prince. The pledge followed in May 1933.',
    ),
    b(
      'تولّى الأمير سعود مسؤوليات متزايدة في الدولة، ثم خلف والده في الحكم.',
      'Saud assumed growing responsibilities before succeeding his father.',
    ),
    { with: ['saud'], art: 'palace' },
  ),
  entry(
    'concession',
    1933,
    4,
    'jeddah',
    b('اتفاقية امتياز النفط', 'The oil concession'),
    b(
      'في 29 مايو 1933م أبرمت الحكومة السعودية اتفاقية امتياز للتنقيب عن النفط مع شركة ستاندرد أويل أوف كاليفورنيا.',
      'On 29 May 1933 the Saudi government concluded an oil exploration concession with Standard Oil of California.',
    ),
    b(
      'فتحت الاتفاقية باب المسح الجيولوجي في المنطقة الشرقية قبل تدفّق النفط بكميات تجارية.',
      'The agreement opened the way for geological surveys in the Eastern Province before commercial oil was found.',
    ),
    { refs: ['oil', 'life'], art: 'cartography', tags: 'أرامكو شركة Aramco' },
  ),
  entry(
    'taif',
    1934,
    4,
    'taif',
    b('معاهدة الطائف', 'Treaty of Taif'),
    b(
      'وُقّعت معاهدة الطائف بين السعودية واليمن في 20 مايو 1934م. ترأس الوفد السعودي الأمير خالد بن عبدالعزيز.',
      'The Treaty of Taif between Saudi Arabia and Yemen was signed on 20 May 1934. Prince Khalid bin Abdulaziz led the Saudi delegation.',
    ),
    b(
      'أرست المعاهدة إطاراً للسلام ومعالجة قضايا الحدود الجنوبية.',
      'The treaty set out a framework for peace and the settlement of southern boundary issues.',
    ),
    { with: ['khalid'], art: 'books' },
  ),
  entry(
    'coins',
    1935,
    4,
    'riyadh',
    b('اسم المملكة على الريال', 'The Kingdom’s name on coins'),
    b(
      'ظهر اسم المملكة العربية السعودية على النقد عام 1935م، حين طُرح الريال الفضي وأجزاؤه بالاسم الجديد.',
      'The name Kingdom of Saudi Arabia appeared on currency in 1935, with the issue of the silver riyal and its subdivisions.',
    ),
    b(
      'حمل الريال ونصف الريال وربعه أثراً يومياً لتغيير الاسم في 1932م.',
      'The riyal, half-riyal and quarter-riyal brought the change of name into everyday life.',
    ),
    { refs: ['currency'], art: 'time' },
  ),
  entry(
    'oil',
    1938,
    4,
    'dhahran',
    b('اكتشاف النفط بكميات تجارية', 'Commercial oil discovery'),
    b(
      'في مارس 1938م تدفّق النفط بكميات تجارية من بئر الدمام رقم 7 في جبل الظهران، وهي البئر التي عُرفت لاحقاً باسم بئر الخير.',
      'In March 1938 oil flowed in commercial quantities from Dammam Well No. 7 at Jabal Dhahran, later known as the Well of Prosperity.',
    ),
    b(
      'تسارعت أعمال التخزين ومد الأنابيب، وتبع ذلك تجهيز ميناء رأس تنورة لشحن النفط.',
      'Storage and pipeline work accelerated, followed by preparations to ship oil from Ras Tanura.',
    ),
    {
      refs: ['oil', 'life'],
      tags: 'بترول أرامكو بئر الخير اكتشف سبعة 7 petroleum well discovery Aramco',
      art: 'passage',
    },
  ),
  entry(
    'hajj',
    1939,
    4,
    'makkah',
    b('كلمة الملك في منى', 'An address at Mina'),
    b(
      'في موسم حج عام 1357هـ ألقى الملك عبدالعزيز كلمة في مشعر منى بمكة المكرمة، تناول فيها خدمة الحجاج وتيسير أداء المناسك.',
      'During the Hajj of 1357 AH, King Abdulaziz delivered an address at Mina in Makkah on serving pilgrims and making the rites easier to perform.',
    ),
    b(
      'حُفظ مقطع من الكلمة بالصوت والصورة، وأتاحته دارة الملك عبدالعزيز مورداً تعليمياً.',
      'A film with sound survives and has been shared by the King Abdulaziz Foundation as a learning resource.',
    ),
    { refs: ['hajj'], tags: 'حج تسجيل خطاب صوت pilgrimage speech recording' },
  ),
  entry(
    'export',
    1939,
    4,
    'tanura',
    b('أول ناقلة نفط من رأس تنورة', 'The first tanker at Ras Tanura'),
    b(
      'في 1 مايو 1939م شهد الملك عبدالعزيز في رأس تنورة تحميل أول شحنة سعودية من النفط الخام للتصدير على متن ناقلة، هي «دي جي سكوفيلد».',
      'On 1 May 1939 King Abdulaziz attended the loading of the first Saudi crude oil export by tanker, aboard the D. G. Scofield at Ras Tanura.',
    ),
    b(
      'وصل خط الأنابيب بين حقل الدمام والميناء بطول يقارب 69 كيلومتراً.',
      'A pipeline of about 69 kilometres linked the Dammam field with the port.',
    ),
    { refs: ['oil'], art: 'cartography' },
  ),
  entry(
    'quincy',
    1945,
    4,
    'lake',
    b('لقاء الملك عبدالعزيز وروزفلت', 'King Abdulaziz meets Roosevelt'),
    b(
      'التقى الملك عبدالعزيز الرئيس الأمريكي فرانكلين روزفلت في 14 فبراير 1945م على متن السفينة كوينسي في البحيرة المرة الكبرى بقناة السويس في مصر.',
      'King Abdulaziz met US President Franklin D. Roosevelt on 14 February 1945 aboard USS Quincy on the Great Bitter Lake in Egypt’s Suez Canal.',
    ),
    b(
      'أصبح اللقاء محطة بارزة في العلاقات السعودية الأمريكية، وتواصلت المراسلات بعده.',
      'The meeting became a landmark of Saudi–American relations. Correspondence continued afterwards.',
    ),
    {
      with: ['roosevelt'],
      refs: ['life', 'diplomacy'],
      tags: 'امريكا أمريكا روزفلت الرئيس كوينسي Quincy meeting Roosevelt president American',
    },
  ),
  entry(
    'fayoum',
    1945,
    4,
    'fayoum',
    b('لقاء على بحيرة قارون', 'A meeting at Lake Qarun'),
    b(
      'في 16 فبراير 1945م التقى الملك عبدالعزيز بالملك فاروق والرئيس السوري شكري القوتلي في الفيوم بمصر.',
      'On 16 February 1945 King Abdulaziz met King Farouk and Syrian President Shukri Al Quwatli in Fayoum, Egypt.',
    ),
    b(
      'جمع اللقاء ثلاثة قادة عرب قبيل تأسيس جامعة الدول العربية.',
      'The meeting brought three Arab leaders together shortly before the Arab League was founded.',
    ),
    { with: ['farouk', 'quwatli'], art: 'palace' },
  ),
  entry(
    'letter',
    1945,
    4,
    'riyadh',
    b('رسالة إلى الرئيس روزفلت', 'A letter to President Roosevelt'),
    b(
      'تحمل الرسالة المؤرخة في 10 مارس 1945م اسم الملك عبدالعزيز واسم الرئيس فرانكلين روزفلت، وتعود إلى موضوعات لقائهما في فبراير.',
      'A letter dated 10 March 1945 names King Abdulaziz and President Franklin Roosevelt and revisits subjects discussed in February.',
    ),
    b(
      'تتيح المراسلة قراءة موقف الملك من قضية فلسطين في نص رسمي معاصر للّقاء.',
      'The correspondence provides a contemporary account of the King’s position on Palestine.',
    ),
    { with: ['roosevelt'], refs: ['diplomacy'], art: 'books' },
  ),
  entry(
    'league',
    1945,
    4,
    'cairo',
    b('تأسيس جامعة الدول العربية', 'Founding the Arab League'),
    b(
      'شاركت المملكة في تأسيس جامعة الدول العربية عام 1945م. وتعرض المكتبة نص موافقة الملك عبدالعزيز على مواد الميثاق.',
      'Saudi Arabia participated in founding the Arab League in 1945. The library holds a reproduction of the King’s approval of the charter.',
    ),
    b(
      'انضمت المملكة في العام نفسه إلى الدول الموقّعة على ميثاق الأمم المتحدة.',
      'The Kingdom also signed the United Nations Charter that year.',
    ),
    { refs: ['international', 'league'], art: 'books', tags: 'عصبة الأمم المتحدة United Nations UN' },
  ),
  entry(
    'egypt',
    1946,
    4,
    'cairo',
    b('زيارة الملك إلى مصر', 'A royal visit to Egypt'),
    b(
      'في عام 1946م التقى الملك عبدالعزيز بالملك فاروق أثناء زيارته مصر. وتُظهر صورة من الزيارة عدداً من الأمراء المرافقين.',
      'In 1946 King Abdulaziz met King Farouk during a visit to Egypt. A surviving photograph shows several princes accompanying the King.',
    ),
    b(
      'يضيف السجل المصوّر وجهاً إنسانياً إلى تاريخ الصلات السعودية المصرية.',
      'The photographic record adds a human dimension to the history of Saudi–Egyptian relations.',
    ),
    { refs: ['meeting', 'life'], with: ['farouk'], art: 'palace' },
  ),
  entry(
    'water',
    1947,
    4,
    'jeddah',
    b('عين العزيزية في جدة', 'The Aziziyah water project'),
    b(
      'جاء إنشاء عين العزيزية عام 1947م ضمن سلسلة مشروعات لتوفير المياه لمدينة جدة، سبقتها عين الوزيرية عام 1933م.',
      'The creation of Ain Al Aziziyah in 1947 was part of a series of Jeddah water projects, following Ain Al Waziriyah in 1933.',
    ),
    b(
      'ارتبط نمو المدينة الساحلية بالبحث المستمر عن موارد للمياه.',
      'Growth in the coastal city went hand in hand with the search for sources of water.',
    ),
    { art: 'palace' },
  ),
  entry(
    'farming',
    1948,
    4,
    'riyadh',
    b('مديرية الزراعة', 'The Directorate of Agriculture'),
    b(
      'بعد سنوات من الاستعانة بالخبرات الزراعية، أُنشئت مديرية الزراعة في عام 1948م وفُتحت فروع لها في مناطق مختلفة.',
      'After years of consulting agricultural specialists, the Directorate of Agriculture was established in 1948 with branches in several regions.',
    ),
    b(
      'توسّعت مساعدة المزارعين في تطوير الري وتجربة محاصيل جديدة.',
      'Support for farmers expanded to include irrigation improvements and trials of new crops.',
    ),
    { art: 'palace' },
  ),
  entry(
    'radio',
    1949,
    4,
    'jeddah',
    b('انطلاق الإذاعة السعودية', 'Saudi radio begins'),
    b(
      'بدأ البث من محطة جدة الإذاعية في 1 أكتوبر 1949م، يوم عرفة. افتتح الأمير فيصل البث بكلمة نيابة عن الملك عبدالعزيز رحّب فيها بالحجاج.',
      'Broadcasting began from Jeddah on 1 October 1949, the Day of Arafat. Prince Faisal spoke for the King and welcomed pilgrims.',
    ),
    b(
      'أضافت الإذاعة إلى الصحافة وسيلة مسموعة لمخاطبة الناس ونقل أخبار الحج.',
      'Radio gave the press an audio counterpart for reaching the public and sharing news of Hajj.',
    ),
    { with: ['faisal'], art: 'time', tags: 'بث إذاعة إعلام broadcast radio' },
  ),
  entry(
    'rail',
    1951,
    4,
    'dammam',
    b('افتتاح سكة حديد الدمام والرياض', 'The Dammam–Riyadh railway'),
    b(
      'افتتح الملك عبدالعزيز عام 1951م خط سكة الحديد بين ميناء الدمام والرياض. تحفظ صورة حفل الافتتاح مشهداً من هذه المناسبة.',
      'In 1951 King Abdulaziz inaugurated the railway between the port of Dammam and Riyadh. An archival photograph records the ceremony.',
    ),
    b(
      'أوجد الخط رابطاً مباشراً لنقل البضائع والركاب بين ساحل الخليج والعاصمة.',
      'The line provided a direct connection for goods and passengers between the Gulf coast and the capital.',
    ),
    { refs: ['rail'], art: 'cartography', tags: 'قطارات قطار النقل السكة الحديدية railway train transport' },
  ),
  entry(
    'money',
    1952,
    4,
    'jeddah',
    b('مؤسسة النقد العربي السعودي', 'The Saudi Arabian Monetary Agency'),
    b(
      'في 20 أبريل 1952م صدر مرسوم ملكي بتأسيس مؤسسة النقد العربي السعودي، واتخذت من جدة مقراً لها.',
      'A royal decree of 20 April 1952 established the Saudi Arabian Monetary Agency, headquartered in Jeddah.',
    ),
    b(
      'أُسند إلى المؤسسة تنظيم إصدار النقد السعودي والمحافظة على قيمته.',
      'The agency was responsible for regulating currency issuance and maintaining its value.',
    ),
    { art: 'time', tags: 'ساما البنك المركزي مال bank SAMA' },
  ),
  entry(
    'council',
    1953,
    4,
    'riyadh',
    b('إنشاء مجلس الوزراء', 'The Council of Ministers'),
    b(
      'في 9 أكتوبر 1953م، الموافق أول صفر 1373هـ، صدر المرسوم الملكي بإنشاء مجلس الوزراء في أواخر عهد الملك عبدالعزيز.',
      'A royal decree established the Council of Ministers on 9 October 1953 (1 Safar 1373 AH), towards the end of King Abdulaziz’s reign.',
    ),
    b(
      'عُقدت أول جلسة في 7 مارس 1954م برئاسة الملك سعود، وكان الأمير فيصل نائباً للرئيس.',
      'The first session took place on 7 March 1954, with King Saud presiding and Prince Faisal as his deputy.',
    ),
    { refs: ['council', 'history'], with: ['saud', 'faisal'], art: 'palace' },
  ),
  entry(
    'death',
    1953,
    5,
    'taif',
    b('وفاة الملك المؤسس', 'The passing of the King'),
    b(
      'توفي الملك عبدالعزيز بن عبدالرحمن آل سعود في الطائف في نوفمبر 1953م، الموافق ربيع الأول 1373هـ، عن 76 عاماً بالتقويم الميلادي. ونُقل جثمانه إلى الرياض ودُفن في مقبرة العود.',
      'King Abdulaziz bin Abdulrahman Al Saud died in Taif in November 1953 (Rabi I 1373 AH) at the age of 76 in Gregorian years. He was brought to Riyadh and buried at Al Oud Cemetery.',
    ),
    b(
      'استمر حكمه نحو 54 عاماً بالتقويم الهجري، من استرداد الرياض عام 1319هـ حتى وفاته عام 1373هـ. خلفه في الحكم ولي عهده الملك سعود بن عبدالعزيز.',
      'His rule lasted about 54 Hijri years, from the recovery of Riyadh in 1319 AH until 1373 AH. His Crown Prince, King Saud bin Abdulaziz, succeeded him.',
    ),
    {
      refs: ['history', 'life'],
      with: ['saud'],
      tags: 'توفي مات وفاته وفاة دفن قبر متى خلفه 1373 died death buried successor',
    },
  ),
  entry(
    'darah',
    1972,
    5,
    'riyadh',
    b('إنشاء دارة الملك عبدالعزيز', 'Establishment of Darah'),
    b(
      'أُنشئت دارة الملك عبدالعزيز في الرياض في سبتمبر 1972م لخدمة تاريخ المملكة والجزيرة العربية.',
      'The King Abdulaziz Foundation for Research and Archives (Darah) was founded in Riyadh in September 1972 to serve the history of the Kingdom and the Arabian Peninsula.',
    ),
    b(
      'تجمع الدارة المصادر وتصنّفها، وتتولى رعاية المكتبة الخاصة للملك عبدالعزيز، التي تضم أكثر من ثلاثة آلاف كتاب.',
      'Darah collects and catalogues sources and cares for the King’s personal library of more than three thousand books.',
    ),
    { refs: ['center', 'life'], art: 'books', tags: 'مكتبة الملك الخاصة الأرشيف مراجع archive personal library' },
  ),
  entry(
    'library',
    1988,
    5,
    'riyadh',
    b('افتتاح مكتبة الملك عبدالعزيز العامة', 'King Abdulaziz Public Library opens'),
    b(
      'افتُتحت مكتبة الملك عبدالعزيز العامة في الرياض عام 1988م بمبادرة من الملك عبدالله بن عبدالعزيز.',
      'King Abdulaziz Public Library opened in Riyadh in 1988 on the initiative of King Abdullah bin Abdulaziz.',
    ),
    b(
      'أصبحت المكتبة من مرافق المعرفة المتاحة للقرّاء في حي المربع.',
      'The library became one of the institutions serving readers in the Murabba district.',
    ),
    { refs: ['center'], with: ['abdullah'], art: 'books' },
  ),
  entry(
    'museum',
    1996,
    5,
    'riyadh',
    b('افتتاح متحف المصمك', 'Al Masmak Museum opens'),
    b(
      'أُعيد ترميم قصر المصمك في حي الثميري وسط الرياض، وافتُتح متحفاً عام 1416هـ / 1996م. تقع الرياض وسط المملكة بجوار الدرعية، عاصمة الدولة السعودية الأولى.',
      'Following restoration, Al Masmak in the Al Thumairi district of central Riyadh opened as a museum in 1416 AH (1996). Riyadh lies in central Saudi Arabia, near Diriyah, the capital of the First Saudi State.',
    ),
    b(
      'يتيح المتحف قراءة قصة استرداد الرياض وتوحيد المملكة في المكان الذي شهد عودة عبدالعزيز ورفاقه.',
      'Visitors can now learn about the recovery of Riyadh and unification at the very place where Abdulaziz and his companions returned.',
    ),
    { refs: ['masmak', 'riyadh'], art: 'horizon', tags: 'متحف افتتاح المصمك موقع' },
  ),
  entry(
    'center',
    1999,
    5,
    'riyadh',
    b('مركز الملك عبدالعزيز التاريخي', 'King Abdulaziz Historical Center'),
    b(
      'افتُتح المركز التاريخي في حي المربع بالرياض في 22 يناير 1999م بمناسبة مرور مئة عام هجرية على استرداد الرياض.',
      'The historical center opened in Riyadh’s Murabba district on 22 January 1999 to mark the Hijri centenary of the recovery of Riyadh.',
    ),
    b(
      'يجمع الموقع بين قصر المربع والمتحف الوطني والدارة والمكتبة العامة، فتلتقي الأماكن بالمقتنيات والبحوث.',
      'Murabba Palace, the National Museum, Darah and the public library bring historic places, collections and research together.',
    ),
    { refs: ['center'], tags: 'ذكرى مئوية متحف وطني palace museum centenary' },
  ),
];

export const eventById = Object.fromEntries(events.map((e) => [e.id, e])) as Record<string, Milestone | undefined>;
export const atPlace = (key: PlaceKey) => events.filter((e) => e.place === key);
