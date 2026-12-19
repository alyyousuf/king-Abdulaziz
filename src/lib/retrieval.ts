import { normalize, terms, type SearchEntry } from '@/lib/catalog';

export type Answer = { text: string; mode: 'extract' | 'generated' | 'empty'; related: string[] };
const questions: Record<string, string> = {
  birth:
    'أين ومتى ولد ما اسم والدة والد نسب أبو تركي ابوه أمه امه عائلة عائله ميلاد لقب معزي birthplace mother father parents born nickname',
  departure:
    'لماذا خرج غادر ترك طفولة طفولته نشأة نشأ تعلم قران قراءة فروسية childhood learn exile childhood leave left',
  kuwait: 'كم سنة عاش كم مكث الكويت اخته نوره أخت الأميره sister live kuwait encouragement stayed sister',
  masmak:
    'متى استرد الملك الرياض كيف استعاد الرياض فتح الرياض استعادة الرياض المصمك بدايه الدوله الثالثه recovered recovery captured retook riyadh return founder third state',
  road: 'كم عدد رفاق الرجال الرواد الأربعين رحلة انطلقت companions pioneers how many men journey',
  'national-day':
    'كم سنة استغرق توحيد المملكة ما مدة التوحيد اول ملك سعودي من هو مؤسس المملكة من هو الموحد متى تأسست السعودية متى توحدت تم التوحيد تاريخ إعلان قيام اليوم الوطني يوم التأسيس اول ملوك عاصمه national day foundation founder unified established first king unification',
  order: 'رقم الامر المرسوم وثيقه تحويل الاسم الملكي 2716 royal decree order',
  death:
    'متى توفي وكيف مات وفاة من تولى الحكم بعده اين دفن قبره خلفه died death buried succeeded passing successor',
  ministry: 'من اول وزير الخارجية الوزارة الاولى تأسيس وزارة first minister ministry',
  quincy: 'من التقى روزفلت متى لقاء كوينسي امريكا الرئيس الامريكي روزفيلت meeting meet us president roosevelt ship',
  oil: 'متى تم اكتشاف النفط متى اكتشف البترول أول بئر الخير نفط oil discovered petroleum well',
  export: 'اول شحنة صدرت تصدير النفط ناقلة first oil export shipment tanker',
  rail: 'القطار سكة الحديد متى افتتح خط القطار train railway transport railway',
  gazette: 'متى تاسيس جريدة صحيفة ام القرى مطبوعات press newspaper official gazette',
  education: 'كيف اهتم بالتعليم تعليم تدريس اول مدرسة المدارس مديرية المعارف education schools teaching',
  darah: 'دارة الملك عبد العزيز مكتبته الخاصة عدد كتب مكتبه library personal books collection Darah',
  radio: 'بداية البث متى بدا الراديو اذاعة اذاعه صوت broadcast begin radio',
  hajj: 'خطاب كلمة تسجيل صوت الملك موسم الحج منى recording speech pilgrim',
  crown: 'من ولي العهد ولاية العهد ولي عهده crown prince',
};
const ignore = new Set(
  terms(
    'فيم بماذا قصه عطني تكلم اخبر قل اود اعرف اهم من ما هو هي وما وهل و كان عن متى كيف لماذا الذي التي اي كم اذكر اذكرلي اعطني ممكن اين في او قد ماذا حدث لي اريد معرفه معلومات الملك عبدالعزيز عبد العزيز بن عبدالرحمن ال سعود أخبرني قليلا ملخص تم تاريخ عام سنة عصر عهد اسال سؤال كانت هل the what a tell give me of on and when where why how did was were is who about information king ibn saud abdulaziz bin abdulrahman al his in to which at please year date do does you many',
  ),
);
const synonyms = new Map<string, string>();
const groups = [
  'ولد ولادته ولاده مولده مولد ميلاده ميلاد born birth',
  'توفي وفاة وفاته مات died death',
  'استرداد يسترد استرد استعاد استعادة فتح استرجاع عودة retook return recapture recovered recover recovery',
  'توحدت توحيد وحد اتحدت unification unify united unified',
  'تأسيس تأسست مؤسس اسس founded founder founding',
  'اعلان أعلن أعلنها الاعلان اعلنت proclaimed declaration proclamation',
  'لقاء التقى قابل اجتمع met meeting meet',
  'اكتشف اكتشاف اكتشفوا discovered discovery',
  'مملكة المملكه',
  'طفولته صغره طفولة',
  'الأم أمه والدته والدة',
  'والد والده ابوه الاب',
  'أخته اخته اخت شقيقة',
  'مدرسة المدارس مدارس',
  'نوره نورة',
  'سعودية السعوديه السعودية',
  'نفط بترول',
  'روزفلت روزفيلت',
  'سكة سكك',
  'وثيقة وثائق',
  'صورة صور',
  'أول اولى',
  'خلفه خلف يليه',
  'رياض الرياض',
];
function stem(s: string) {
  return s.replace(/^(?:وال|بال|لل|ال)(?=.{3})/, '');
}
for (const group of groups) {
  const synonymsInGroup = terms(group).map(stem);
  for (const word of synonymsInGroup) synonyms.set(word, synonymsInGroup[0]);
}
function tokenize(s: string) {
  return terms(s)
    .filter((x) => x.length > 1 && !ignore.has(x))
    .map((x) => synonyms.get(stem(x)) ?? stem(x));
}

// Local word-frequency classifier. Each candidate is represented by its
// title, editorial tags, question paraphrases and body. There is no generated
// factual text in this mode. Out-of-vocabulary questions can be declined.
function buildIndex(records: SearchEntry[]) {
  const docs = records.filter((r) => r.kind === 'event' || r.kind === 'material');
  const df = new Map<string, number>();
  const samples = docs.map((item) => {
    const counts = new Map<string, number>();
    let total = 0;
    const add = (s: string, n: number) => {
      for (const term of tokenize(s)) {
        counts.set(term, (counts.get(term) ?? 0) + n);
        total += n;
      }
    };
    add(item.text.join(' '), 1);
    add(item.title.join(' '), 7);
    add(item.keywords, 3);
    if (item.kind === 'event') add(questions[item.href.split('/').pop()!] ?? '', 5);
    counts.forEach((_, word) => df.set(word, (df.get(word) ?? 0) + 1));
    return { item, counts, total };
  });
  return { docs, samples, df, recordsById: new Map(docs.map((doc) => [doc.href, doc])) };
}
const indexes = new WeakMap<SearchEntry[], ReturnType<typeof buildIndex>>();
export function retrieve(input: string, records: SearchEntry[]) {
  if (!indexes.has(records)) indexes.set(records, buildIndex(records));
  const { docs, samples, df, recordsById } = indexes.get(records)!;
  const plain = normalize(input);
  const pick = (...ids: string[]) =>
    ids.map((id) => recordsById.get(id.startsWith('/') ? id : '/event/' + id)).filter((d): d is SearchEntry => !!d);
  // Disambiguate recurrent, short questions before scoring the supporting evidence.
  if (
    /(?:كم|من هم|اسماء|من هن|عدد|how many|who|name).*(?:ابنا[ءئ]|اولاد|بنات|sons|daughters|children)|^(?:ابناء|اولاد|بنات) (?:الملك|عبد)/.test(
      plain,
    )
  )
    return pick('/library/family');
  if (
    /(?:بني|بنا|بناء|شيد|باني|معني|اسم|built|build|construct).*(?:مصمك|مسمك|masmak)|(?:مصمك|masmak).*(?:بني|بناه|شيد|built|constructed)/.test(
      plain,
    )
  )
    return pick('/library/masmak-museum');
  if (/(?:طريق|رحله|العوده|توجه|انطلق|مسار|route|journey|trave[l]+ed).*(?:الرياض|riyadh)/.test(plain))
    return pick('road', 'sands', 'masmak');
  if (/(مصمك|مسمك|masmak)/.test(plain)) {
    if (/(?:موقع|يقع|where|location|متحف|museum)/.test(plain)) return pick('museum', '/library/masmak-museum');
    return pick('masmak', 'museum');
  }
  if (/(?:تقع|تقع مدينه|موقع)(?: مدينه)? الرياض|where is riyadh/.test(plain)) return pick('museum');
  if (
    /(?:مولد|ولاد|متي ولد|اين ولد|ميلاد|born|birth)/.test(plain) &&
    /(?:عبدالعزيز|موسس|الملك الاول|founder|abdulaziz|ibn saud)/.test(plain) &&
    !/(?:سلمان|فيصل|الامير|salman|faisal)/.test(plain)
  )
    return pick('birth');
  if (
    /(?:اول ملك سعودي|اول ملوك (?:السعوديه|المملكه)|موسس السعوديه|who (?:was|is) the first (?:saudi )?king|first saudi king)/.test(
      plain,
    )
  )
    return pick('national-day');
  if (/(?:مده|كم|استغرق|how long|how many years).*(?:توحيد|وحد|unification|unify)/.test(plain))
    return pick('national-day', 'masmak');
  if (/(?:كم (?:كان )?عمر|how old).*(?:توفي|وفا|مات|death|died)/.test(plain)) return pick('death', 'birth');
  if (/(?:مده حكم|كم (?:سنه|عام) حكم|كم حكم|دام حكم|how long did .* (?:rule|reign))/.test(plain))
    return pick('death', 'masmak');
  if (/(?:باي عمر|كم (?:كان )?عمر|how old).*(?:استرد|استعاد|الرياض|riyadh)/.test(plain))
    return pick('masmak', 'birth');
  if (/(?:من هو الموسس|من (?:هو )?الملك الموسس|^(?:the )?founding king)$/.test(plain))
    return pick('national-day', 'birth', 'masmak', 'death');
  if (/(?:سبب وفا|سبب موت|مرض|زوجات|احفاد|favorite|favourite|cause of death|wives|grandchildren)/.test(plain))
    return [];
  const kinship = input
    .replace(/(?:أ|ا)م(?=\s+(?:الملك|عبد|المؤسس|الأمير))/g, 'والدته')
    .replace(/(?:أ|ا)ب(?=\s+(?:الملك|عبد|المؤسس|الأمير))/g, 'والده');
  const words = Array.from(new Set(tokenize(kinship)));
  if (
    words.length === 2 &&
    words.some((term) => !df.has(term)) &&
    !/قصة|قصه|تقرير|حدثني|اين|about|story/.test(plain)
  )
    return [];

  const biography =
    /^(من هو |من |عن |عرفني ب)?(الملك )?عبدالعزيز( بن عبدالرحمن)?( ال سعود)?$|^(who is |who was |tell me about )?(king )?(abdulaziz|ibn saud)$/.test(
      plain,
    );
  if (biography || /(نبذه|سيره مختصره|biography|سيره الملك)/.test(plain))
    return pick('national-day', 'birth', 'masmak', 'death');
  if (/انجازات|achievements|ماذا حقق/.test(plain)) return pick('national-day', 'education', 'rail', 'oil');
  if (!words.length) return [];
  const scores = samples
    .map(({ item, counts, total }) => {
      let score = 0,
        hits = 0,
        distinctive = false;
      for (const term of words) {
        const tf = counts.get(term) ?? 0;
        if (!tf) continue;
        hits++;
        const idf = Math.log(1 + docs.length / (df.get(term) ?? 1));
        if (idf > 1.5 || tf >= 4) distinctive = true;
        score += idf * Math.log(1 + tf / (0.22 + total / 440));
      }
      score *= item.kind === 'event' ? 1.18 : 1;
      return { item, score, hits, distinctive };
    })
    .filter((x) => x.distinctive && x.hits >= Math.max(1, Math.ceil(words.length * 0.5)))
    .sort((a, b) => b.score - a.score);
  return scores
    .filter((s) => s.score >= scores[0].score * 0.25)
    .slice(0, 6)
    .map((r) => r.item);
}
