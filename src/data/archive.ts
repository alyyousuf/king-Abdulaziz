import { b, citation, commons, image, scan, sources, type Bilingual, type Citation } from './atlas';
import { type Milestone } from './history';

export const formats = {
  document: b('الوثائق', 'Documents'),
  photo: b('الصور', 'Photographs'),
  letter: b('الخطابات', 'Letters'),
  book: b('الكتب', 'Books'),
  recording: b('التسجيلات', 'Recordings'),
  press: b('الصحافة', 'Press'),
};
export type Format = keyof typeof formats;
export const formatKeys = Object.keys(formats) as Format[];
export interface Material {
  id: string;
  type: Format;
  date: Bilingual;
  title: Bilingual;
  text: Bilingual;
  source: Citation;
  picture: string;
  events: string[];
  original: boolean;
  transcript?: string;
  translation?: string;
  definition?: Bilingual;
  reference?: Citation;
  rights?: Bilingual;
}
function record(
  id: string,
  type: Format,
  date: string | Bilingual,
  title: Bilingual,
  text: Bilingual,
  file: string,
  name: string,
  credit: Bilingual,
  events: string[],
  extra: Partial<Material> = {},
): Material {
  return {
    id,
    type,
    date: typeof date === 'string' ? b(date, date) : date,
    title,
    text,
    source: citation(credit, commons(name)),
    picture: scan(file),
    events,
    original: true,
    rights: b(
      'ويكيميديا كومنز · صفحة الملف المرتبطة توضح حالة الملكية العامة والترخيص.',
      'Wikimedia Commons · the linked file page documents its public-domain status and license.',
    ),
    ...extra,
  };
}
const forties = b('أربعينيات القرن العشرين', '1940s');
export const archive: Material[] = [
  record(
    'decree',
    'document',
    '1932',
    b('الأمر الملكي بتوحيد المملكة', 'The royal order of unification'),
    b(
      'نشرت أم القرى في عددها 406، بتاريخ 23 سبتمبر 1932م، الأمر رقم 2716 في العمود الأيسر من الصفحة الأولى. يوضح مطلع الأمر دور برقيات الأهالي، ثم تنتقل المادة الأولى من اسم يعدد الأقاليم إلى اسم واحد للدولة والملك.',
      'Umm al-Qura published Order 2716 in the left column of its front page in issue 406, dated 23 September 1932. The preamble refers to telegrams from the public. The first article replaces a list of regions with a single name for the country and its sovereign.',
    ),
    '29',
    'Um Al Qura 306.jpg',
    b('صحيفة أم القرى · نسخة عبر ويكيميديا كومنز', 'Umm al-Qura · via Wikimedia Commons'),
    ['order', 'national-day', 'printing', 'gazette', 'coins'],
    {
      transcript:
        'المادة الأولى ـ يحول اسم «المملكة الحجازية النجدية وملحقاتها» إلى اسم «المملكة العربية السعودية» ويصبح لقبنا بعد الآن «ملك المملكة العربية السعودية».',
      translation:
        'Article One — The name “The Kingdom of the Hejaz and Najd and its Dependencies” shall be changed to “The Kingdom of Saudi Arabia”, and our title shall henceforth be “King of the Kingdom of Saudi Arabia”.',
      definition: b(
        'ملحقاتها: تعبير إداري في الاسم السابق للدولة يشير إلى الأقاليم التابعة لها.',
        'Dependencies: an administrative term in the earlier name of the state for territories under its authority.',
      ),
      reference: sources.order,
      picture: image('29'),
    },
  ),
  record(
    'portrait',
    'photo',
    forties,
    b('الملك عبدالعزيز بالزيّ الرسمي', 'King Abdulaziz in formal attire'),
    b(
      'صورة للملك عبدالعزيز جالساً، يظهر فيها العقال المقصّب والبشت. استُخدمت قصاصة ملوّنة بدرجات بنية من هذه الصورة في غلاف البوابة، أما هنا فتظهر الصورة كاملة.',
      'A seated portrait showing the embroidered agal and bisht. The portal cover uses a cropped, sepia-toned version of this portrait. The full archival frame is presented here.',
    ),
    'portrait',
    'Ibn Saud.png',
    b(
      'المتحف الوطني السعودي بحسب فهرس ويكيميديا كومنز',
      'Saudi National Museum, as catalogued on Wikimedia Commons',
    ),
    ['birth', 'national-day', 'death'],
    {
      rights: b(
        'ويكيميديا كومنز · مصنّفة ملكاً عاماً في السعودية (PD-Saudi Arabia). حُوّلت إلى WebP للعرض.',
        'Wikimedia Commons · public domain in Saudi Arabia (PD-Saudi Arabia). Converted to WebP for display.',
      ),
    },
  ),
  record(
    'quincy',
    'photo',
    '1945',
    b('لقاء الملك عبدالعزيز والرئيس روزفلت', 'Meeting President Roosevelt'),
    b(
      'صورة للملك عبدالعزيز والرئيس الأمريكي على متن كوينسي في 14 فبراير. تكملها في المكتبة رسالة بعث بها الملك بعد اللقاء بأسابيع.',
      'King Abdulaziz and the US president aboard USS Quincy on 14 February. The collection includes a letter the King sent several weeks later.',
    ),
    '16',
    'Franklin D. Roosevelt with King Ibn Saud aboard USS Quincy (CA-71), 14 February 1945 (USA-C-545) (1).jpg',
    b('الأرشيف الأمريكي · USA-C-545', 'US archive · USA-C-545'),
    ['quincy', 'letter', 'fayoum'],
  ),
  record(
    'mecca-letter',
    'letter',
    '1924',
    b('خطاب من أهالي مكة المكرمة', 'A letter from the people of Makkah'),
    b(
      'مبايعة بخط اليد لعبدالعزيز بن عبدالرحمن الفيصل. تظهر الأسماء في صفوف تحت متن الخطاب، وتليها كتابة قصيرة في أسفل الصفحة.',
      'A handwritten pledge to Abdulaziz bin Abdulrahman Al Faisal. Rows of names sit beneath the main letter, followed by a short text at the bottom of the page.',
    ),
    '11',
    'خطاب من أهالي مكة يبايعون فيه الملك عبد العزيز آل سعود.jpg',
    b('كاتب غير معروف · صحيفة الرياض عبر كومنز', 'Unknown author · Al Riyadh via Commons'),
    ['makkah', 'hejazi-pledge'],
    {
      transcript: 'بسم الله الرحمن الرحيم\nالحمد لله وحده والصلاة والسلام على من لا نبي بعده',
      translation:
        'In the name of God, the Most Gracious, the Most Merciful. Praise be to God alone, and prayers and peace upon him after whom there is no prophet.',
      definition: b(
        'البيعة: إقرار بالولاء وتولّي الحاكم شؤون الحكم.',
        'Bay‘ah: a pledge of allegiance acknowledging a ruler’s authority.',
      ),
    },
  ),
  record(
    'well',
    'photo',
    '1938',
    b('بئر الدمام رقم 7', 'Dammam Well No. 7'),
    b(
      'لقطة مؤرخة في 4 مارس 1938م لمنشأة الحفر في الظهران. ارتبط رقم البئر ببداية الإنتاج التجاري للنفط.',
      'A photograph of the drilling installation in Dhahran, dated 4 March 1938. Its well number came to signify the start of commercial oil production.',
    ),
    '33',
    'Dammam No. 7 on March 4, 1938.jpg',
    b('مصور غير معروف · مجلة وورلد أويل عبر كومنز', 'Unknown photographer · World Oil via Commons'),
    ['oil', 'concession', 'export'],
    { reference: sources.oil },
  ),
  {
    id: 'hajj',
    type: 'recording',
    date: b('1357هـ / 1939م', '1357 AH / 1939'),
    title: b('كلمة الملك في موسم الحج', 'The King’s Hajj address'),
    text: b(
      'تسجيل بالصوت والصورة لكلمة الملك عبدالعزيز في مشعر منى عن تيسير الحج وخدمة الحجاج. يُشاهد المقطع من صفحة الناشر.',
      'An audiovisual record of the King speaking at Mina about facilitating Hajj and serving pilgrims. Watch the recording on the publisher’s page.',
    ),
    source: sources.hajj,
    picture: image('passage'),
    original: false,
    events: ['hajj', 'radio', 'health'],
    rights: b(
      'دارة الملك عبدالعزيز · استخدام في نظام تعليمي حسب ترخيص الناشر. الملف مستضاف لدى المصدر.',
      'Darah · licensed for use in an educational system by the publisher. The recording is hosted at source.',
    ),
  },
  record(
    'train',
    'photo',
    '1951',
    b('حفل افتتاح خط الدمام – الرياض', 'Opening the Dammam–Riyadh line'),
    b(
      'مشهد جماعي من افتتاح الخط في 20 أكتوبر 1951م بحضور الملك عبدالعزيز. نُشرت الصورة بعد أيام في مطبوعة أرامكو.',
      'A group portrait at the railway opening attended by King Abdulaziz on 20 October 1951. The picture appeared in Aramco’s newspaper days later.',
    ),
    '96',
    'King Abdulaziz, Dammam–Riyadh line opening.png',
    b('أرامكو · Sun and Flare، 24 أكتوبر 1951م', 'Aramco · Sun and Flare, 24 October 1951'),
    ['rail'],
    { reference: sources.rail },
  ),
  record(
    'league',
    'document',
    '1945',
    b('الموافقة على ميثاق جامعة الدول العربية', 'Approval of the Arab League Charter'),
    b(
      'وثيقة موافقة الملك عبدالعزيز على مواد ميثاق جامعة الدول العربية. تظهر الخيوط والختم أسفل المتن في النسخة المصورة.',
      'The document records King Abdulaziz’s approval of the Arab League Charter. A cord and seal are visible below the text.',
    ),
    '28',
    'موافقة الملك عبد العزيز آل سعود على ميثاق جامعة الدول العربية.jpg',
    b('وكالة الأنباء السعودية · نسخة عبر كومنز', 'Saudi Press Agency · via Commons'),
    ['league', 'fayoum', 'ministry'],
    {
      transcript: 'فبعد أن اطلعنا على مواد الميثاق السالفة الذكر وأمعنا النظر فيها صدقناها وقبلناها',
      translation:
        'Having read and carefully considered the articles of the aforementioned Charter, we have ratified and accepted them.',
      definition: b(
        'التصديق: إقرار الدولة الرسمي بالتزامها بمضمون اتفاق أو ميثاق.',
        'Ratification: a state’s formal confirmation of its consent to an agreement.',
      ),
      reference: sources.international,
    },
  ),
  {
    id: 'najd',
    type: 'book',
    date: b('1928 · طبعة رقمية 2021', '1928 · digital edition 2021'),
    title: b('تاريخ نجد الحديث وملحقاته', 'Modern History of Najd and its Dependencies'),
    text: b(
      'يروي أمين الريحاني تاريخ نجد وسيرة الملك عبدالعزيز من وجهة نظر مؤلف عاصر مرحلة التوحيد. تختلف بعض التواريخ عن المراجع اللاحقة، لذا تُقرأ الروايتان بالمقارنة.',
      'Ameen Rihani recounts the history of Najd and the King from the perspective of a contemporary writer. Some dates differ from later accounts, inviting comparison.',
    ),
    source: citation(
      b('أمين الريحاني · مؤسسة هنداوي', 'Ameen Rihani · Hindawi Foundation'),
      'https://www.hindawi.org/books/93039714/',
    ),
    picture: image('books'),
    events: ['masmak', 'buraydah', 'ahsa', 'makkah', 'departure', 'kuwait', 'hail', 'jeddah', 'kharj', 'unaizah'],
    original: false,
  },
  record(
    'roosevelt-letter',
    'letter',
    '1945',
    b('رسالة الملك إلى فرانكلين روزفلت', 'The King’s letter to Franklin Roosevelt'),
    b(
      'صفحة من رسالة رسمية تحمل اسم الرئيس الأمريكي في صدرها. تتناول فلسطين بعد لقاء البحيرات المرة. تُظهر الصورة بداية الرسالة، ولا تمثل كامل المراسلات.',
      'A page from an official letter addressed to the US president concerning Palestine after the Great Bitter Lake meeting. The image shows the opening, not the complete correspondence.',
    ),
    '25',
    'رسالة الملك عبد العزيز إلى روزفلت.jpg',
    b('صحيفة الرياض · نسخة عبر كومنز', 'Al Riyadh · via Commons'),
    ['letter', 'quincy'],
    {
      transcript: 'من عبد العزيز بن عبد الرحمن الفيصل آل سعود\nملك المملكة العربية السعودية',
      translation: 'From Abdulaziz bin Abdulrahman Al Faisal Al Saud, King of the Kingdom of Saudi Arabia.',
      definition: b(
        'صاحب الفخامة: لقب مخاطبة رسمي يُستخدم مع رؤساء الدول.',
        'His Excellency: a formal style of address used for heads of state.',
      ),
    },
  ),
  record(
    'father',
    'photo',
    b('أوائل القرن العشرين', 'Early 1900s'),
    b('الإمام عبدالرحمن بن فيصل', 'Imam Abdulrahman bin Faisal'),
    b(
      'صورة لوالد الملك المؤسس، آخر أئمة الدولة السعودية الثانية. وردت في الأطلس التاريخي للمملكة العربية السعودية.',
      'The founder’s father, the last Imam of the Second Saudi State. This image appeared in the Historical Atlas of Saudi Arabia.',
    ),
    '139',
    'Abdul Rahman bin Faisal bin Turki Al Saud.jpg',
    b('دارة الملك عبدالعزيز · الأطلس التاريخي، 1999، ص 3', 'Darah · Historical Atlas, 1999, p. 3'),
    ['birth', 'kuwait', 'departure', 'bahrain', 'first-visit', 'pledge', 'road', 'yabrin'],
  ),
  record(
    'kuwait',
    'photo',
    '1910',
    b('عبدالعزيز في الكويت', 'Abdulaziz in Kuwait'),
    b(
      'لقطة للمصور وليم شكسبير التقطت بعد استرداد الرياض بسنوات. لا تعود الصورة إلى سنوات الإقامة الأولى في الكويت.',
      'William Shakespear photographed Abdulaziz years after the recovery of Riyadh. This picture does not date to his earlier residence in Kuwait.',
    ),
    '3',
    'Ibn Saud (kuwait 1910).jpg',
    b(
      'وليم هنري إرفين شكسبير · الجمعية الجغرافية الملكية',
      'William Henry Irvine Shakespear · Royal Geographical Society',
    ),
    ['kuwait', 'road', 'basra'],
  ),
  record(
    'faisal',
    'photo',
    '1932',
    b('الأمير فيصل في موسكو', 'Prince Faisal in Moscow'),
    b(
      'صورة للأمير فيصل أثناء زيارته روسيا في مايو 1932م بصفته وزيراً للخارجية آنذاك.',
      'Prince Faisal visiting Russia in May 1932, when he was minister of foreign affairs.',
    ),
    '15',
    'الملك فيصل أثناء زيارته روسيا في مايو 1932.jpg',
    b('مصور غير معروف · الاقتصادية عبر كومنز', 'Unknown photographer · Al Eqtisadiah via Commons'),
    ['diplomacy', 'ministry', 'abha', 'radio'],
  ),
  record(
    'farouk',
    'photo',
    '1946',
    b('الملك عبدالعزيز والملك فاروق', 'King Abdulaziz and King Farouk'),
    b(
      'زيارة الملك عبدالعزيز لمصر مع عدد من الأمراء في عام 1946م. تتيح الصورة المقارنة مع لقاءات العام السابق.',
      'King Abdulaziz on a 1946 visit to Egypt with several princes. The image offers a comparison with the meetings the year before.',
    ),
    '18',
    'Kings Farouk and Ibn Saud in 1946.jpg',
    b('مصور غير معروف · صورة ممسوحة عبر كومنز', 'Unknown photographer · scan via Commons'),
    ['egypt', 'fayoum'],
  ),
  record(
    'official',
    'photo',
    forties,
    b('الصورة الرسمية للملك عبدالعزيز', 'Official portrait of King Abdulaziz'),
    b(
      'صورة ملونة يظهر فيها الملك جالساً إلى جانب العلم. تشكل الصور الرسمية جزءاً من السجل البصري للدولة.',
      'A colour portrait of the King seated beside the flag. Official portraiture forms part of the visual record of the state.',
    ),
    'official',
    'Official Portrait of King Abdulaziz.jpg',
    b('وكالة الأنباء السعودية · ويكيميديا كومنز', 'Saudi Press Agency · Wikimedia Commons'),
    ['national-day', 'crown', 'death', 'center'],
  ),
  record(
    'aboard',
    'photo',
    '1945',
    b('الملك على متن كوينسي', 'Aboard USS Quincy'),
    b(
      'صورة أحادية اللون للملك عبدالعزيز خلال لقاء عام 1945م، تبرز لحظة من الحوار.',
      'A black-and-white photograph of King Abdulaziz in conversation during the 1945 meeting.',
    ),
    'king1945',
    'Ibn Saud 1945.jpg',
    b('مكتبة ومتحف فرانكلين روزفلت', 'Franklin D. Roosevelt Library and Museum'),
    ['quincy', 'letter'],
  ),
  record(
    'aramco',
    'photo',
    '1947',
    b('الملك عبدالعزيز في صالة استقبال أرامكو', 'King Abdulaziz in the Aramco reception room'),
    b(
      'صورة للملك عبدالعزيز في صالة الاستقبال بشركة أرامكو في الظهران عام 1947م. تصف صفحة الملف الصورة بأنها للملك في عام 1947م.',
      'A photograph of King Abdulaziz in Aramco’s Dhahran reception room in 1947. The file page describes it as a 1947 photograph of the King.',
    ),
    'aramco-reception',
    'الملك عبدالعزيز في صالة الاستقبال بشركة أرامكو عام 1947.jpg',
    b('مصور غير معروف · ويكيميديا كومنز', 'Unknown photographer · Wikimedia Commons'),
    ['oil', 'export', 'darah'],
    {
      original: false,
      rights: b(
        'ويكيميديا كومنز · مصنّفة ملكاً عاماً في السعودية (PD-Saudi Arabia). حُوّلت إلى WebP للعرض.',
        'Wikimedia Commons · public domain in Saudi Arabia (PD-Saudi Arabia). Converted to WebP for display.',
      ),
    },
  ),
  record(
    'murabba-palace',
    'photo',
    b('غير مؤرخة', 'Undated'),
    b('الملك عبدالعزيز في قصر المربع', 'King Abdulaziz at Al Murabba Palace'),
    b(
      'تصف صفحة الملف في ويكيميديا كومنز المكان بأنه قصر المربع، مع أن اسم الملف يذكر جدة؛ لذلك لا ننسب الصورة إلى جدة.',
      'The Wikimedia Commons file description identifies the location as Al Murabba Palace, although the filename mentions Jeddah; the image is not attributed to Jeddah here.',
    ),
    'murabba-palace',
    'الملك عبدالعزيز في قصره بمدينة جدة.jpg',
    b('مصور غير معروف · ويكيميديا كومنز', 'Unknown photographer · Wikimedia Commons'),
    [],
    {
      original: false,
      rights: b(
        'ويكيميديا كومنز · مصنّفة ملكاً عاماً في السعودية (PD-Saudi Arabia). حُوّلت إلى WebP للعرض.',
        'Wikimedia Commons · public domain in Saudi Arabia (PD-Saudi Arabia). Converted to WebP for display.',
      ),
    },
  ),
  record(
    'faisal-iraq',
    'photo',
    b('العشرينيات من القرن العشرين', '1920s'),
    b('الملك عبدالعزيز والملك فيصل الأول', 'King Abdulaziz and King Faisal I'),
    b(
      'صورة للملك عبدالعزيز والملك فيصل الأول. يصف سجل الملف الصورة بأنها من منتصف العشرينيات، بينما يذكر التعليق المنظّم عام 1932م؛ لذا فالتاريخ الدقيق غير محسوم.',
      'A photograph of King Abdulaziz with King Faisal I. The file description says the mid-1920s, while its structured caption says 1932; the exact date is uncertain.',
    ),
    'faisal-iraq',
    'King Faisal I of Syria with King Abdul-Aziz of Saudi Arabia in the mid-1920s.jpg',
    b('مصور غير معروف · متحف تاريخ سوريا على الإنترنت عبر كومنز', 'Unknown photographer · Online Museum of Syrian History via Commons'),
    ['diplomacy'],
    {
      original: false,
      rights: b(
        'ويكيميديا كومنز · ملك عام في سوريا (PD-Syria)، والمؤلف غير معروف. حُوّلت إلى WebP للعرض.',
        'Wikimedia Commons · public domain in Syria (PD-Syria); author unknown. Converted to WebP for display.',
      ),
    },
  ),
  record(
    'education-letter',
    'document',
    b('1344هـ', '1344 AH'),
    b('وثيقة تعيين مدير للمعارف', 'Appointment of a director of education'),
    b(
      'تنسب بطاقة الوثيقة إلى الشيخ صالح شطّا مهمة إدارة المعارف. يظهر التاريخ الهجري في رأس الصفحة مع صيغة المخاطبة والتوقيع في آخر الخطاب.',
      'The catalogue associates this appointment with Sheikh Saleh Shatta. The Hijri date appears in the heading, with the signature at the end of the letter.',
    ),
    '38',
    'وثيقة تعيين الشيخ صالح شطا مدير للمعارف.jpg',
    b('صحيفة الرياض · نسخة عبر كومنز', 'Al Riyadh · via Commons'),
    ['education', 'scholars'],
    {
      transcript: 'من عبد العزيز بن عبد الرحمن الفيصل آل سعود',
      translation: 'From Abdulaziz bin Abdulrahman Al Faisal Al Saud.',
      definition: b(
        'المعارف: الاسم الذي استُخدم آنذاك للإدارة المختصّة بشؤون التعليم.',
        'Ma‘arif: the term then used for the administration responsible for education.',
      ),
      reference: sources.school,
    },
  ),
  record(
    'family',
    'photo',
    '1947',
    b('الملك عبدالعزيز مع 21 من أبنائه', 'King Abdulaziz with 21 of his sons'),
    b(
      'تجمع هذه الصورة الملك عبدالعزيز وواحداً وعشرين من أبنائه عام 1947م، ولا تُظهر الأسرة كاملة. تورد قائمة الأبناء في سيرة سعوديبيديا 37 ابناً و28 بنتاً، ومن أبنائه تركي وسعود وفيصل وخالد وفهد وعبدالله وسلمان.',
      'This photograph shows King Abdulaziz with twenty-one sons in 1947, not the entire family. Saudipedia’s biographical list names 37 sons and 28 daughters. His sons include Turki, Saud, Faisal, Khalid, Fahd, Abdullah and Salman.',
    ),
    '71',
    'H.M. King Abdul Aziz with 21 of his sons.jpg',
    b('جون تارفن · أرامكو السعودية', 'John C. Tarvin · Saudi Aramco'),
    ['crown', 'death', 'library'],
    { reference: sources.life },
  ),
  record(
    'masmak-museum',
    'photo',
    '2008',
    b('قصر المصمك ليلاً', 'Al Masmak at night'),
    b(
      'صورة معاصرة التقطت في مايو 2008م، وليست صورة لحظة الاسترداد. وفق وكالة الأنباء السعودية، شرع الإمام عبدالله بن فيصل بن تركي في بناء المصمك عام 1282هـ / 1865م. يقع القصر في حي الثميري وسط الرياض، ويعود اسمه إلى سُمك بنائه.',
      'This is a modern view taken in May 2008, not a photograph of the recovery. According to the Saudi Press Agency, Imam Abdullah bin Faisal bin Turki began construction of Al Masmak in 1282 AH (1865). The palace is in Al Thumairi in central Riyadh and takes its name from its thick walls.',
    ),
    '5',
    'Masmak Fortress, Riyadh at night.jpg',
    b('تصوير Jpatokal · ويكيميديا كومنز', 'Photograph by Jpatokal · Wikimedia Commons'),
    ['museum', 'masmak', 'first-visit'],
    {
      reference: sources.palace,
      rights: b(
        'تصوير Jpatokal، مايو 2008. معروضة بترخيص المشاع الإبداعي، النسبة والمشاركة بالمثل 1.0. صُغّرت الصورة وضُغطت للويب، وقد تُقتص المعاينة. الترخيص ذاته يسري على النسخة المعدّلة.',
        'Jpatokal, May 2008. Creative Commons Attribution-ShareAlike 1.0. Resized and compressed for the web; previews may be cropped. Adapted copies retain the same licence.',
      ),
    },
  ),
  record(
    'saud',
    'photo',
    '1947',
    b('الملك ووليّ عهده', 'The King and the Crown Prince'),
    b(
      'يظهر الأمير سعود واقفاً إلى جوار والده الملك عبدالعزيز في صورة التقطها جون تارفن. كان الأمير سعود قد بويع بولاية العهد في مايو 1933م.',
      'Prince Saud stands beside his father in this portrait by John C. Tarvin. He had been designated Crown Prince in May 1933.',
    ),
    '62',
    'King Abdul Aziz with Prince Saud.jpg',
    b('جون تارفن · أرامكو السعودية', 'John C. Tarvin · Saudi Aramco'),
    ['crown', 'council', 'death'],
    { reference: sources.life },
  ),
  record(
    'directorate',
    'photo',
    b('غير مؤرخة', 'Undated'),
    b('مبنى مديرية المعارف في مكة', 'The education directorate in Makkah'),
    b(
      'صورة لمقر مديرية المعارف في مكة المكرمة. لا يحدد السجل تاريخ التقاطها، ولذلك لا تُؤرّخ بسنة إنشاء المديرية.',
      'A view of the education directorate in Makkah. The record does not give a capture date; the founding year is not a date for this photograph.',
    ),
    '37',
    'مديرية المعارف في مكة.png',
    b('مصور غير معروف · الاقتصادية عبر كومنز', 'Unknown photographer · Al Eqtisadiah via Commons'),
    ['education', 'scholars'],
    { reference: sources.school },
  ),
  record(
    'railway-ceremony',
    'photo',
    '1951',
    b('المسمار الأخير في السكة', 'The last spike'),
    b(
      'يتأمل الملك عبدالعزيز المسمار الذهبي التذكاري في احتفال اكتمال السكة بالرياض. وتبيّن بطاقة أرامكو دور ولي العهد الأمير سعود في المراسم.',
      'King Abdulaziz examines the ceremonial golden spike at the railway celebration in Riyadh. The Aramco caption also describes the part played by Crown Prince Saud.',
    ),
    '87',
    'King Abdul Aziz Ibn Saud inspects the gold spike, Dammam–Riyadh line.png',
    b('أرامكو · Sun and Flare، 24 أكتوبر 1951م', 'Aramco · Sun and Flare, 24 October 1951'),
    ['rail', 'crown'],
    { reference: sources.rail },
  ),
  record(
    'ibrahim',
    'photo',
    '1950',
    b('قصر إبراهيم بالأحساء', 'Ibrahim Palace in Al Ahsa'),
    b(
      'صورة من عام 1950م لقصر إبراهيم في الهفوف، يظهر فيها المسجد بقبّته ومئذنته. توثّق اللقطة أحد معالم الواحة بعد عقود من انضمامها.',
      'A 1950 photograph of Ibrahim Palace in Hofuf showing the mosque, dome and minaret. The view documents a landmark of the oasis decades after it joined the state.',
    ),
    '8',
    'Ebrahimpal.jpg',
    b('المصور غير معروف · ويكيميديا كومنز', 'Unknown photographer · Wikimedia Commons'),
    ['ahsa', 'qatif'],
  ),
  {
    id: 'gazette',
    type: 'press',
    date: b('منذ 1924', 'Since 1924'),
    title: b('أم القرى: سجل الدولة الرسمي', 'Umm al-Qura: the official record'),
    text: b(
      'دليل إلى تاريخ الصحيفة الرسمية وأبوابها وارتباطها بمكة المكرمة. يمكن الاطلاع على صورة من العدد 406 في وثيقة التوحيد بالمكتبة.',
      'A guide to the official gazette, its sections and its home in Makkah. A scan of issue 406 is available in the library’s unification record.',
    ),
    picture: image('learning'),
    events: ['gazette', 'printing', 'riyal', 'education'],
    source: sources.papers,
    original: false,
  },
];
export const materialsFor = (event: string) => archive.filter((item) => item.events.includes(event));
export const eventRecord = (event: Milestone) =>
  materialsFor(event.id).find((x) => x.original && x.events[0] === event.id);
export const relatedPicture = (event: Milestone) => eventRecord(event)?.picture ?? image(event.art);
