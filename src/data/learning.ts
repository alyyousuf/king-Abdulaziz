import { b, type Bilingual } from './atlas';

export const trails = [
  {
    id: 'homecoming',
    title: b('الطريق إلى الرياض', 'The road to Riyadh'),
    art: 'passage',
    intro: b(
      'من مجالس الكويت إلى المصمك، اقتفِ أثر رحلة غيّرت تاريخ الجزيرة العربية.',
      'Follow a journey from the gatherings of Kuwait to Al Masmak that changed the history of Arabia.',
    ),
    stops: ['kuwait', 'road', 'yabrin', 'sands', 'masmak', 'pledge'],
    end: b(
      'ما أثر معرفة طرق الصحراء وعلاقات الرفاق في هذه الرحلة؟',
      'How did knowledge of the desert and the bonds between companions shape the journey?',
    ),
  },
  {
    id: 'coasts',
    title: b('من الواحة إلى البحر', 'From oasis to sea'),
    art: 'horizon',
    intro: b(
      'شاهد كيف ربطت الوحدة مدن نجد بالواحات وسواحل الخليج والبحر الأحمر.',
      'See how unification linked Najd with the oases and the shores of the Gulf and Red Sea.',
    ),
    stops: ['kharj', 'unaizah', 'ahsa', 'qatif', 'makkah', 'jeddah', 'jazan'],
    end: b(
      'ابحث على الخريطة عن مدينتين تطلان على بحرين مختلفين.',
      'Find two cities on the map that face different seas.',
    ),
  },
  {
    id: 'one-name',
    title: b('حكاية اسم المملكة', 'The story of a name'),
    art: 'books',
    intro: b(
      'اقرأ أثر تغيّر اسم الدولة في الصحف والأوامر الملكية وحتى نقود الناس.',
      'Trace a change of name in newspapers, royal orders and even the coins in people’s pockets.',
    ),
    stops: ['gazette', 'hejazi-pledge', 'order', 'national-day', 'printing', 'coins'],
    end: b(
      'أيّهما أسبق: إعلان الاسم الجديد أم ظهوره على الريال؟',
      'Which came first: the announcement of the new name or its appearance on the riyal?',
    ),
  },
  {
    id: 'world',
    title: b('المملكة والعالم', 'A Kingdom and the world'),
    art: 'cartography',
    intro: b(
      'تتبّع تشكّل الدبلوماسية السعودية بين المعاهدات والمراسلات ولقاءات القادة.',
      'Explore how diplomacy took shape through treaties, correspondence and meetings of leaders.',
    ),
    stops: ['darin', 'basra', 'diplomacy', 'ministry', 'quincy', 'letter', 'league'],
    end: b(
      'قارن ما تكشفه صورة اللقاء بما تكشفه الرسالة المؤرخة بعده.',
      'Compare what you learn from the meeting photograph with what you learn from the later letter.',
    ),
  },
  {
    id: 'energy',
    title: b('من بئر الخير إلى القطار', 'From well to railway'),
    art: 'palace',
    intro: b(
      'في شرق البلاد بدأت حكاية اكتشاف النفط وتغيّر طرق النقل والتجارة.',
      'Follow the discovery of oil in the east and the changing routes of transport and trade.',
    ),
    stops: ['concession', 'oil', 'export', 'rail', 'money'],
    end: b(
      'حدّد ميناءين أدّيا دورين مختلفين في هذه القصة.',
      'Identify two ports that played different roles in this story.',
    ),
  },
];

export interface Question {
  prompt: Bilingual;
  choices: Bilingual[];
  correct: number;
  event: string;
}
const q = (event: string, ar: string, en: string, answers: Bilingual[], correct: number): Question => ({
  prompt: b(ar, en),
  choices: answers,
  correct,
  event,
});
const years = (...options: number[]) => options.map((y) => b(`${y}م`, `${y}`));
const cities = [b('الرياض', 'Riyadh'), b('مكة المكرمة', 'Makkah'), b('الكويت', 'Kuwait City')];
const east = [b('الظهران', 'Dhahran'), b('رأس تنورة', 'Ras Tanura'), b('الدمام', 'Dammam')];
const persons = [
  b('الأمير سعود', 'Prince Saud'),
  b('الأمير خالد', 'Prince Khalid'),
  b('الأمير فيصل', 'Prince Faisal'),
];
export interface Unit {
  id: string;
  title: Bilingual;
  activity: Bilingual;
  questions: Question[];
  goal: Bilingual;
}
export const units: Unit[] = [
  {
    id: 'roots',
    title: b('نشأة المؤسس', 'Growing up'),
    goal: b(
      'تحديد أثر الأسرة والبيئة في النشأة.',
      'Identify the role of family and place in the King’s early years.',
    ),
    activity: b(
      'ارسم خطاً زمنياً بين مولد عبدالعزيز وإقامته في الكويت. سجّل مهارتين اكتسبهما في هذه الفترة.',
      'Draw a timeline between Abdulaziz’s birth and his life in Kuwait. Mark two skills he learned during that time.',
    ),
    questions: [
      q('birth', 'أين وُلد الملك عبدالعزيز؟', 'Where was King Abdulaziz born?', cities, 0),
      q(
        'departure',
        'متى انتهى حكم الدولة السعودية الثانية؟',
        'When did the Second Saudi State end?',
        years(1877, 1891, 1902),
        1,
      ),
      q(
        'kuwait',
        'من أخته الكبرى التي شجّعته على العودة؟',
        'Which elder sister encouraged his return?',
        [b('سارة', 'Sarah'), b('الجوهرة', 'Al Jawhara'), b('نورة', 'Nourah')],
        2,
      ),
    ],
  },
  {
    id: 'return',
    title: b('على طريق الرياض', 'On the road to Riyadh'),
    goal: b('ترتيب مراحل العودة على الخريطة.', 'Sequence the stages of the return on the map.'),
    activity: b(
      'صل بين الكويت ويبرين والجافورة والرياض على خريطة. اكتب جملة عمّا جرى في كل محطة.',
      'Connect Kuwait, Yabrin, Al Jafurah and Riyadh on a map. Write one sentence about each stop.',
    ),
    questions: [
      q('road', 'من أين انطلقت رحلة يوليو 1901م؟', 'Where did the July 1901 journey start?', cities, 2),
      q(
        'sands',
        'كم يوماً تقريباً قضى الرفاق في الجافورة؟',
        'About how many days did the group spend in Al Jafurah?',
        [b('عشرة', 'Ten'), b('خمسون', 'Fifty'), b('مئة', 'One hundred')],
        1,
      ),
      q(
        'masmak',
        'في أي عام استرد الملك الرياض؟',
        'In which year was Riyadh recovered?',
        years(1902, 1913, 1932),
        0,
      ),
    ],
  },
  {
    id: 'unity',
    title: b('جغرافية الوحدة', 'Geography of unity'),
    goal: b('ربط انضمام المدن بمناطقها.', 'Relate the towns to their regions.'),
    activity: b(
      'لوّن القصيم والأحساء وعسير بألوان مختلفة، ثم رتّب تواريخ انضمام المدن التي درستها.',
      'Use different colours for Qassim, Al Ahsa and Asir. Put the dates of the towns you studied in order.',
    ),
    questions: [
      q(
        'unaizah',
        'في أي منطقة تقع عنيزة؟',
        'Which region contains Unaizah?',
        [b('عسير', 'Asir'), b('القصيم', 'Qassim'), b('الحجاز', 'Hejaz')],
        1,
      ),
      q('ahsa', 'متى انضمت الأحساء؟', 'When did Al Ahsa join?', years(1904, 1924, 1913), 2),
      q(
        'abha',
        'من عاد بعسير إلى الحكم السعودي عام 1922م؟',
        'Who restored Saudi rule in Asir in 1922?',
        persons,
        2,
      ),
    ],
  },
  {
    id: 'holy-cities',
    title: b('المدينتان المقدّستان', 'The two holy cities'),
    goal: b('قراءة التحولات في مدن الحجاز.', 'Read the changes in the cities of the Hejaz.'),
    activity: b(
      'اكتب بطاقة تعريف لمكة وأخرى للمدينة. ضع في كل بطاقة تاريخاً وحدثاً يرتبط بخدمة الناس.',
      'Make one card for Makkah and another for Madinah. Include a date and an event connected with public service.',
    ),
    questions: [
      q(
        'makkah',
        'دخل عبدالعزيز مكة محرماً لأداء ماذا؟',
        'Which rite did Abdulaziz enter Makkah to perform?',
        [b('العمرة', 'Umrah'), b('الحج', 'Hajj'), b('زيارة المدينة', 'A visit to Madinah')],
        0,
      ),
      q(
        'madinah',
        'في أي سنة انضمت المدينة المنورة؟',
        'In which year did Madinah join?',
        years(1913, 1925, 1932),
        1,
      ),
      q(
        'hajj',
        'في أي مشعر ألقى الملك كلمته عام 1357هـ؟',
        'Where did the King give his 1357 AH address?',
        [b('عرفات', 'Arafat'), b('مزدلفة', 'Muzdalifah'), b('منى', 'Mina')],
        2,
      ),
    ],
  },
  {
    id: 'document',
    title: b('اقرأ وثيقة التوحيد', 'Read the unification order'),
    goal: b('التمييز بين النص الأصلي وتفسيره.', 'Distinguish an original text from an interpretation.'),
    activity: b(
      'افتح صورة العدد 406. انسخ سطراً من المادة الأولى وضعه بين علامتي اقتباس، ثم اشرح معناه بكلماتك.',
      'Open the scan of issue 406. Copy a line from Article One in quotation marks, then explain it in your own words.',
    ),
    questions: [
      q(
        'order',
        'ما رقم الأمر الملكي بتوحيد المملكة؟',
        'What is the number of the unification order?',
        [b('406', '406'), b('2716', '2716'), b('1351', '1351')],
        1,
      ),
      q(
        'printing',
        'في أي صحيفة نُشر الأمر؟',
        'Which newspaper published the order?',
        [b('أم القرى', 'Umm al-Qura'), b('البلاد', 'Al Bilad'), b('الرياض', 'Al Riyadh')],
        0,
      ),
      q(
        'national-day',
        'في أي يوم تحتفل المملكة باليوم الوطني؟',
        'When is Saudi National Day?',
        [b('22 فبراير', '22 February'), b('15 يناير', '15 January'), b('23 سبتمبر', '23 September')],
        2,
      ),
    ],
  },
  {
    id: 'knowledge',
    title: b('التعليم والإعلام', 'Learning and media'),
    goal: b('اكتشاف كيف وصلت المعرفة إلى الناس.', 'Discover how knowledge reached the public.'),
    activity: b(
      'قارن بين المدرسة والصحيفة والإذاعة من حيث طريقة الوصول إلى الجمهور، مع مثال مؤرخ لكل وسيلة.',
      'Compare how schools, newspapers and radio reached people. Include a dated example for each.',
    ),
    questions: [
      q('gazette', 'في أي مدينة ظهرت أم القرى؟', 'Where did Umm al-Qura first appear?', cities, 1),
      q(
        'education',
        'متى أُنشئت مديرية المعارف؟',
        'When was the Directorate of Education established?',
        years(1926, 1932, 1949),
        0,
      ),
      q(
        'radio',
        'من افتتح بث الإذاعة بالنيابة عن الملك؟',
        'Who inaugurated broadcasting on behalf of the King?',
        persons,
        2,
      ),
    ],
  },
  {
    id: 'world',
    title: b('الدبلوماسية السعودية', 'Saudi diplomacy'),
    goal: b(
      'تفسير صورة ووثيقة من تاريخ العلاقات الخارجية.',
      'Interpret a photograph and a document from diplomatic history.',
    ),
    activity: b(
      'قارن صورة لقاء روزفلت برسالة 10 مارس. اكتب معلومة تقدمها كل مادة ولا تظهر في الأخرى.',
      'Compare the photograph of the Roosevelt meeting with the 10 March letter. Note a fact from each that the other omits.',
    ),
    questions: [
      q(
        'ministry',
        'ما أول وزارة في عهد الملك عبدالعزيز؟',
        'Which ministry was founded first?',
        [b('المالية', 'Finance'), b('الخارجية', 'Foreign Affairs'), b('الصحة', 'Health')],
        1,
      ),
      q(
        'quincy',
        'ما اسم السفينة التي شهدت لقاء روزفلت؟',
        'Where did the Roosevelt meeting take place?',
        [b('كوينسي', 'USS Quincy'), b('سكوفيلد', 'D. G. Scofield'), b('على اليابسة', 'On land')],
        0,
      ),
      q(
        'league',
        'في أي عام شاركت المملكة في تأسيس جامعة الدول العربية؟',
        'When did Saudi Arabia co-found the Arab League?',
        years(1932, 1945, 1953),
        1,
      ),
    ],
  },
  {
    id: 'oil',
    title: b('رحلة النفط', 'Oil: from well to port'),
    goal: b('تتبّع تسلسل الاستكشاف والإنتاج والتصدير.', 'Sequence exploration, production and export.'),
    activity: b(
      'اربط بين ثلاث سنوات: 1933 و1938 و1939. حدّد لكل سنة مكاناً وحدثاً يخص النفط.',
      'Connect 1933, 1938 and 1939. Add one location and an oil-related event for each year.',
    ),
    questions: [
      q(
        'concession',
        'متى وُقعت اتفاقية الامتياز؟',
        'When was the oil concession signed?',
        years(1933, 1938, 1939),
        0,
      ),
      q('oil', 'أين تقع بئر الخير؟', 'Where is the Well of Prosperity?', east, 0),
      q(
        'export',
        'من أين غادرت أول ناقلة للنفط السعودي؟',
        'Where did the first tanker of Saudi crude depart from?',
        east,
        1,
      ),
    ],
  },
  {
    id: 'institutions',
    title: b('حياة الناس والاقتصاد', 'Daily life and the economy'),
    goal: b('ربط الخدمات العامة بتحولات الاقتصاد.', 'Connect services and economic change.'),
    activity: b(
      'تخيّل رحلة بضاعة من ميناء الدمام إلى الرياض بعد عام 1951. صِف دور النقل والنقد في هذه الرحلة.',
      'Imagine goods travelling from Dammam port to Riyadh after 1951. Describe the roles of transport and money.',
    ),
    questions: [
      q(
        'coins',
        'متى ظهر اسم المملكة على الريال الفضي؟',
        'When did the Kingdom’s name appear on the silver riyal?',
        years(1925, 1932, 1935),
        2,
      ),
      q('rail', 'أي ميناء اتصل بالرياض بالقطار؟', 'Which port was linked to Riyadh by rail?', east, 2),
      q(
        'money',
        'أين كان مقر مؤسسة النقد عند إنشائها؟',
        'Where was the Monetary Agency first based?',
        [b('جدة', 'Jeddah'), b('أبها', 'Abha'), b('الرياض', 'Riyadh')],
        0,
      ),
    ],
  },
  {
    id: 'memory',
    title: b('حفظ الذاكرة الوطنية', 'Preserving memory'),
    goal: b('التعرّف على مؤسسات حفظ التاريخ.', 'Identify institutions that preserve history.'),
    activity: b(
      'اختر صورة من المكتبة. اكتب بطاقة فهرسة تتضمن عنواناً وتاريخاً ومصدراً وحقوق الاستخدام وسؤالاً للباحث.',
      'Choose a photograph from the library. Catalogue its title, date, source and rights, and add a research question.',
    ),
    questions: [
      q('death', 'من خلف الملك عبدالعزيز؟', 'Who succeeded King Abdulaziz?', persons, 0),
      q(
        'darah',
        'أي مؤسسة ترعى مكتبة الملك الخاصة؟',
        'Who looks after the King’s private library?',
        [b('الإذاعة', 'Radio'), b('دارة الملك عبدالعزيز', 'Darah'), b('وزارة الخارجية', 'Foreign Affairs')],
        1,
      ),
      q(
        'center',
        'متى افتُتح مركز الملك عبدالعزيز التاريخي؟',
        'When was the King Abdulaziz Historical Center opened?',
        years(1972, 1988, 1999),
        2,
      ),
    ],
  },
];
