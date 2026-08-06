const fs = require('fs');
const path = require('path');

const PREFIX_BASE =
  'Wide horizontal 16:9 landscape YouTube video frame, mandatory exact widescreen format 1920 pixels wide by 1080 pixels tall, image must be much wider than tall, never portrait never square never vertical never 1:1 never 9:16 never tall image. Minimal 2D YouTube doodle explainer stick figure ONLY, thick black wobbly hand-drawn outlines, main character is a stick figure with large perfectly white circular head, two small black dot eyes, one simple line mouth, one small wobbly black hair curl on top of head, simple flat soft purple shirt shape on torso, thin black stick arms and thin black stick legs, never a realistic human never a cartoon human never brown hair never skin tone never human child illustration, only the main character has the purple shirt and hair curl every other person is a plain stick figure with no shirt and no curl, flat solid colors with soft color accents, not black and white monochrome, simple flat colored background environment, medium-wide doodle composition centered, 8-10% safe margin all edges, no shading no 3D no gradients no realism no ground shadow, rich detailed visual metaphor with grouped icons, never any English words or Latin letters anywhere in the image ever';

const COLOR_HINTS = [
  ', soft dusty blue night room with warm ochre lamp glow',
  ', pale morning cream background with soft blue and yellow accents',
  ', muted grey investigation room with dusty blue accents',
  ', soft lavender dream-haze background with cool blue accents',
  ', warm paper cream with soft purple and dusty rose accents',
  ', pale cyan sky strip and tan ground with soft green accent',
  ', dim evening blue background with soft orange window light',
  ', off-white paper background with soft teal and yellow accents',
];

function buildPrompt(scene, index) {
  const color = COLOR_HINTS[index % COLOR_HINTS.length];
  let scenePart = scene;
  let textRule =
    'absolutely zero text in image pure visual icons only narration comes from voice';
  const arMatch = scene.match(/\[AR:([^\]]+)\]/);
  if (arMatch) {
    scenePart = scene.replace(/\s*\[AR:[^\]]+\]/, '').trim();
    textRule = `if text needed use bold hand-drawn Arabic only exactly 2 to 10 words and nothing else: ${arMatch[1]}, no English no Latin letters no numbers no other text anywhere`;
  }
  return `${PREFIX_BASE}${color}. ${textRule}. Scene: ${scenePart}. Only the main character has the purple shirt and hair curl; every other person in the scene is a plain stick figure with no shirt and no curl. This single frame visually summarizes multiple narration beats at once using grouped icons and one clear metaphor.`;
}

// Dream Evidence YT — ماذا لو أصبحت أحلامك دليلا ضدك؟
// ~6:27 | v7 merged rhythm | dystopian dream-surveillance story
const frames = [
  [
    '0:00',
    'ماذا لو أصبحت أحلامك دليلا ضدك؟',
    'hook main character shocked beside giant dream cloud turning into courtroom evidence folder pointing at him [AR:دليل ضدك؟]',
  ],
  [
    '0:03',
    'تفتح عينيك صباحا على طرقا قوي على الباب.',
    'main character jolts awake in bed morning room loud knock lines radiating from closed door scared eyes',
  ],
  [
    '0:06',
    'تنظر إلى الساعة، ثم إلى هاتفك، ولا تجد أي رسالة أو مكالمة فائتة.',
    'main character checks bedside clock then phone screen empty no missed call icons confused',
  ],
  [
    '0:12',
    'تتجه نحو الباب، وأنت تحاول تذكر الحلم الذي أيقظك قبل دقائق.',
    'main character walking toward door foggy dream bubble floating behind trying to remember',
  ],
  [
    '0:17',
    'كان غريبا ومخيفا، لكنه مجرد حلم، وسيختفي حال ما يبدأ يومك.',
    'scary weird dream bubble shrinking fading as morning sunlight starts day relieved shrug',
  ],
  [
    '0:22',
    'تفتح الباب، فتجد شخصين يحملان إشارة رسمية',
    'main character opens door two plain stick official agents holding badge shapes standing serious',
  ],
  [
    '0:26',
    'يطلبان منك ارتداء ملابسك ومرافقتهما للتحقيق.',
    'agents gesture dress and come with us for investigation main character tense in doorway',
  ],
  [
    '0:29',
    'تسأل عن السبب، فيعرض أحدهما مقطعا مسجلا من حلمك الليلة الماضية.',
    'main character asking why one plain stick agent holds tablet showing recorded dream clip of him',
  ],
  [
    '0:34',
    'تظهر فيه وأنت تلاحق رجلا تعرفه، ثم تدفعه من فوق مبنى مرتفع.',
    'dream screen metaphor main character chasing plain stick coworker then symbolic push near tall building edge no gore shocked',
  ],
  [
    '0:40',
    'تضحك في البداية لأن الأمر غير منطقي.',
    'main character laughing disbelief absurd dream evidence ridiculous',
  ],
  [
    '0:42',
    'أنت لم تفعل شيئا، وحتى داخل الحلم لم تكن تعرف لماذا حدث ذلك.',
    'main character confused shrug empty hands even inside dream question marks why it happened',
  ],
  [
    '0:48',
    'لكن الرجل أمامك لا يضحك.',
    'plain stick agent stern cold face no smile main character smile fading',
  ],
  [
    '0:50',
    'في هذا العالم أصبحت الأجهزة قادرة على قراءة نشاط العقل أثناء النوم',
    'sleeping main character head with scanner device reading brain wave activity at night',
  ],
  [
    '0:54',
    'وتحويل أجزاء من الأحلام إلى صور تقريبية.',
    'brain fragments converting into rough approximate dream images on a device screen',
  ],
  [
    '0:58',
    'لم تعد أحلامك تختفي عند الاستيقاظ.',
    'dream bubbles locked in glass jars not vanishing when main character wakes up',
  ],
  [
    '1:01',
    'كل ليلة تحفظ داخل ملف يحمل اسمك، مثل سجل طبي أو سجل جنائي.',
    'night after night dream files stacked named folder beside medical chart and criminal record icons',
  ],
  [
    '1:07',
    'في مركز التحقيق يخبرونك أنك لست متهما بارتكاب جريمة، ليس بعد.',
    'investigation center desk plain stick agents tell main character not accused yet empty charge stamp',
  ],
  [
    '1:12',
    'لكن النظام صنفك على أنك شخص قد يشكل خطرا في المستقبل.',
    'system dashboard labels main character as future danger risk profile glowing warning silhouette',
  ],
  [
    '1:17',
    'يسألونك عن الرجل الذي ظهر في حلمك.',
    'plain stick agents point at dream-man silhouette questioning main character',
  ],
  [
    '1:20',
    'تقول إنه زميل قديم لم تتحدث معه منذ سنوات.',
    'main character and faded plain stick old coworker separated by years calendar gap',
  ],
  [
    '1:24',
    'يسألونك إن كنت تكرهه، تقول لا.',
    'agents ask hate question main character firmly shakes head no broken heart icon crossed out',
  ],
  [
    '1:27',
    'ثم يعرضون لك حلما آخر. رأيت فيه نفسك تصرخ في وجهه.',
    'second dream clip on tablet main character screaming angrily at plain stick coworker face',
  ],
  [
    '1:31',
    'وحلما ثالثا يظهر فيه منزله وهو يحترق.',
    'third dream clip plain stick coworker house with symbolic fire flames main character watching horrified',
  ],
  [
    '1:35',
    'فجأة لم يعد الأمر يبدو لهم كحلم عشوائي.',
    'agents connect three dream clips into clear pattern board no longer random',
  ],
  [
    '1:38',
    'أصبح نمطا. تخرج بعد ساعات لكنك لا تعود إلى حياتك القديمة.',
    'main character exits investigation center hours later old life doorway sealed closed behind',
  ],
  [
    '1:43',
    'تصل إلى عملك فتكتشف أن تصريح دخولك موقوف.',
    'main character at office door work badge access denied big red block symbol',
  ],
  [
    '1:47',
    'الشركة قرأت تقرير أحلامك',
    'company desk staff reading main character dream report folder serious',
  ],
  [
    '1:51',
    'وقررت أنك غير مناسب للتعامل مع معلومات مهمة.',
    'decision stamp unfit for sensitive documents lock icons around main character',
  ],
  [
    '1:54',
    'مديرك يعتذر ويقول إن القرار مؤقت.',
    'plain stick boss apologizing temporary decision hand on shoulder main character tense',
  ],
  [
    '1:57',
    'لكنك تعرف أن كلمة مؤقت قد تستمر سنوات.',
    'calendar marked temporary stretching into long years main character weary knowing look',
  ],
  [
    '2:01',
    'تعود إلى المنزل فتجد شريكتك تنتظرك وهي تحمل هاتفها.',
    'home doorway partner plain stick figure waiting holding phone tense worried stance',
  ],
  [
    '2:06',
    'وصلها مقطع من حلم رأيت فيه شخصا آخر.',
    'partner phone shows dream clip main character with another plain stick person different silhouette',
  ],
  [
    '2:09',
    'تحاول أن تشرح أنك لم تختر الحلم ولا الشخص ولا ما حدث.',
    'main character explaining with open hands did not choose dream or person or events',
  ],
  [
    '2:14',
    'لكنها تسألك سؤالا لا تملك له جوابا. لماذا اختار عقلك هذا الشخص تحديدا؟',
    'partner asking hard question main character silent empty answer bubble why this person specifically [AR:لماذا هذا؟]',
  ],
  [
    '2:20',
    'وفي لحظة واحدة يتحول شيء لم تقله ولم تفعله',
    'tiny unspoken undone dream spark glowing between the couple',
  ],
  [
    '2:24',
    'إلى أزمة حقيقية في حياتك.',
    'spark explodes into huge real-life relationship crisis storm around home',
  ],
  [
    '2:27',
    'خلال أشهر يتغير المجتمع كله.',
    'city skyline months later society shifting whole world mood cooler surveillance',
  ],
  [
    '2:29',
    'شركات التوظيف تطلب سجل الأحلام قبل توقيع العقود.',
    'employers demand dream-record folder before signing job contract',
  ],
  [
    '2:33',
    'شركات التأمين ترفع أسعارها على من تتكرر في أحلامه الحوادث أو الأمراض.',
    'insurance desk raising price arrows for repeated accident and illness dream icons',
  ],
  [
    '2:39',
    'المدارس تراقب أحلام الطلاب بحثا عن إشارات العنف.',
    'school classroom monitors scanning student dream screens for violence warning signs symbolic',
  ],
  [
    '2:43',
    'والأزواج يتبادلون ملفات أحلامهم كما يتبادلون الفحوصات الطبية.',
    'couple exchanging dream file folders like medical checkup papers',
  ],
  [
    '2:48',
    'في البداية يقول الجميع إن النظام سيمنع الجرائم قبل وقوعها.',
    'crowd of plain stick people cheering crime-prevention shield system before crime happens',
  ],
  [
    '2:53',
    'إذا حلم شخص مرارا بمهاجمة مكان معين، أليس من الأفضل مراقبته؟',
    'repeat dream of attacking a place map pin then surveillance eye is monitoring better question',
  ],
  [
    '2:58',
    'وإذا رأى أحدهم نفسه يؤذي شخصا، ألا يجب إبعاده عنه؟',
    'dream of harming someone then keep-away barrier between two figures logical question',
  ],
  [
    '3:03',
    'السؤال يبدو منطقيا حتى ترى حلما لا يشبهك.',
    'logical question mark then mirror shows dream-self unlike real main character shocked',
  ],
  [
    '3:06',
    'ترى نفسك تسرق من شخص تحبه، أو تهرب من حادث بدلا من مساعدة المصابين،',
    'shameful dream montage steal from loved one and flee accident instead of helping injured symbolic',
  ],
  [
    '3:12',
    'أو تترك عائلتك وتختفي، تستيقظ وأنت تشعر بالخجل',
    'dream leave family vanish into fog then main character wakes ashamed head down',
  ],
  [
    '3:16',
    'رغم أنك لم تتخذ أي قرار.',
    'main character empty hands no decision made innocent shrug',
  ],
  [
    '3:18',
    'لكن الجهاز لا يسجل شعورك بعد الاستيقاظ، يسجل الصورة فقط.',
    'device records cold dream image only ignores guilty feeling after waking',
  ],
  [
    '3:23',
    'وهنا تظهر المشكلة التي تجاهلها القانون.',
    'law book with ignored blind spot gap spotlight problem appearing',
  ],
  [
    '3:27',
    'الأحلام ليست اعترافات سرية.',
    'dreams not secret confession stamp crossed out [AR:ليست اعترافات]',
  ],
  [
    '3:29',
    'أثناء النوم يعيد العقل ترتيب أجزاء من الذكريات والمشاعر،',
    'sleeping brain reshuffling memory and feeling puzzle pieces',
  ],
  [
    '3:34',
    'ثم يجمعها داخل قصص غريبة وغير منطقية.',
    'reshuffled pieces forming weird illogical collage story cloud',
  ],
  [
    '3:37',
    'قد يظهر في الحلم شيء تخاف منه، لا شيء تريده.',
    'dream shows feared shadow object not desired heart want icon crossed out',
  ],
  [
    '3:41',
    'وقد تفعل فيه شيء يصدمك لأنك في الواقع ترفضه تماما.',
    'dream-self doing shocking act while awake main character rejects it with stop hands',
  ],
  [
    '3:45',
    'الحلم ليس خطة واضحة لما ستفعله بعد الاستيقاظ.',
    'clear waking action plan blueprint crossed out dream is not that',
  ],
  [
    '3:49',
    'إنه خليط من صور وذكريات وخوف وخيال، وقد لا تملك السيطرة على مساره.',
    'swirling mix images memories fear imagination no steering wheel main character loses control of path',
  ],
  [
    '3:55',
    'ومع ذلك لا يستطيع الناس تجاهل ما شاهدوه.',
    'plain stick people staring unable to look away from dream images they saw',
  ],
  [
    '3:59',
    'الأم تعرف الآن أن ابنها حلم بموتها،',
    'mother plain stick figure learns son dreamed her death symbolic broken heart sad',
  ],
  [
    '4:02',
    'والصديق رأى أنك ضربته، والمدير شاهدك وأنت تسرق الشركة.',
    'friend saw dream hit and boss saw dream steal from company grouped broken trust icons',
  ],
  [
    '4:06',
    'الجميع يقول إن الأحلام ليست حقيقية، لكن صورتك داخل عقولهم تغيرت.',
    'people say dreams not real while their mind-portraits of main character darken and change',
  ],
  [
    '4:12',
    'قد لا تدان في المحكمة، لكن ربما تدان داخل كل علاقة حولك.',
    'court not guilty stamp then every relationship around him shows silent social guilty faces',
  ],
  [
    '4:17',
    'بعد سنوات يبدأ الناس بمحاولة التحكم في نومهم.',
    'years later people trying to control sleep with rules and bedtime shields',
  ],
  [
    '4:20',
    'يتجنبون الأفلام المخيفة ليس لأنها تؤذيهم، بل خوفا من ظهورها في أحلامهم.',
    'avoid scary movie screen not from hurt but fear it will replay inside dream cloud',
  ],
  [
    '4:26',
    'ويحاولون ألا يفكروا في أشخاص معينين قبل النوم،',
    'main character forcing mind blank blocking certain people faces before bed',
  ],
  [
    '4:30',
    'ويشترون أدوية تقلل الأحلام.',
    'buying dream-reducing medicine bottles at counter anxious shoppers',
  ],
  [
    '4:33',
    'لأن الحلم الذي لا تتذكره أنت قد يتذكره الجهاز.',
    'main character forgets dream fog while device still stores glowing remembered file',
  ],
  [
    '4:37',
    'لكن كلما قلت لنفسك لا تحلم بهذا الشخص، أصبح آخر شيء تفكر فيه قبل أن تنام.',
    'ironic loop saying do not dream of person makes that face the last thought before sleep',
  ],
  [
    '4:43',
    'وتبدأ أخطر نتيجة للنظام. الناس لا يخافون من النوم فقط، يخافون من أنفسهم.',
    'most dangerous result people fear sleep pillow and also fear their own inner shadow self',
  ],
  [
    '4:49',
    'بعد عام من التحقيق الأول، تستيقظ على الطرق نفسه.',
    'one year later same morning knock wake main character dread deja vu',
  ],
  [
    '4:53',
    'هذه المرة لا يسألونك عن زميلك القديم.',
    'agents arrive not holding old coworker photo this time different serious folder',
  ],
  [
    '4:56',
    'يخبرونك أن رجلا قتل بالطريقة نفسها التي ظهرت في حلمك الأول.',
    'news that a man was killed matching first dream method symbolic outline matching dream screen no gore',
  ],
  [
    '5:01',
    'المكان متشابه، والتفاصيل قريبة.',
    'side by side dream location and real location nearly matching details close',
  ],
  [
    '5:04',
    'أنت متأكد أنك لم تغادر المنزل، ولديك تسجيل يثبت ذلك.',
    'main character sure stayed home security recording proves alibi checkmark',
  ],
  [
    '5:09',
    'إذن أنت بريء، لكن الشرطة تطرح احتمالا آخر.',
    'innocent stamp then police raise another theory arrow twist',
  ],
  [
    '5:12',
    'ماذا لو شاهد شخص حلمك المسرب، ثم نفذه؟',
    'leaked dream file watched by stranger then stranger copies the act shadow [AR:ماذا لو؟]',
  ],
  [
    '5:16',
    'فجأة لم يعد حلمك دليلا على جريمة ارتكبتها.',
    'dream evidence stamp no longer proving main character committed the crime',
  ],
  [
    '5:20',
    'أصبح خطة لجريمة ارتكبها شخص آخر.',
    'dream transforms into blueprint plan used by another plain stick criminal',
  ],
  [
    '5:23',
    'وأنت لا تعرف هل أنت شاهد، أم ضحية، أم متهم،',
    'main character at three-way fork witness victim or accused question marks',
  ],
  [
    '5:27',
    'أم مجرد عقل صنع قصة أثناء النوم، ثم حولها العالم إلى حقيقة.',
    'or just a sleeping mind that made a story then the world turned it into reality',
  ],
  [
    '5:32',
    'يضعون أمامك ورقة، ويطلبون منك الموافقة على فحص كل أحلامك السابقة.',
    'consent paper placed before main character approve examine all past dream archive',
  ],
  [
    '5:37',
    'ربما يجدون بينها ما يقود إلى القاتل،',
    'searching dream archive maybe path arrow leading to killer silhouette',
  ],
  [
    '5:41',
    'وربما يجدون أشياء أخرى لم يكن من المفترض أن يراها أي إنسان.',
    'archive opens private forbidden dream vault things no human should see',
  ],
  [
    '5:45',
    'أحلاما عن عائلتك، عن مخاوفك، عن أشخاص فقدتهم،',
    'private dream collage family fears and lost people soft memorial icons',
  ],
  [
    '5:49',
    'وعن نسخة منك لا تعرفها ولا تستطيع الدفاع عنها.',
    'unknown shadow version of main character he cannot recognize or defend',
  ],
  [
    '5:53',
    'أمامك خياران.',
    'main character facing two glowing path choices fork road [AR:خياران]',
  ],
  [
    '5:55',
    'ترفض وتحمي آخر مكان خاص داخل عقلك، لكنك قد تترك قاتلا حرا،',
    'choice A refuse protect last private mind lock maybe leave killer free walking away',
  ],
  [
    '6:01',
    'أو توافق وتفتح كل أحلامك للشرطة،',
    'choice B agree open every dream folder to plain stick police',
  ],
  [
    '6:04',
    'وأنت تعرف أنها قد تبرئك من جريمة واحدة، ثم تحاكمك على ألف شيء لم تفعله.',
    'may clear one crime then judge him for thousand undone dream acts stacked',
  ],
  [
    '6:10',
    'فماذا ستختار؟',
    'big choice question main character between two paths [AR:ماذا تختار؟]',
  ],
  [
    '6:14',
    'وهل يحق للعالم أن يعرف ما يحدث داخل عقلك، إذا كان ذلك قد ينقذ حياة إنسان؟',
    'ethics scale world right to know mind versus saving a life glowing',
  ],
  [
    '6:17',
    'أم أن الحلم يجب أن يبقى المكان الوحيد الذي لا تستطيع القوانين دخوله؟',
    'dream as last private sanctuary door laws and police cannot enter soft protected space',
  ],
  [
    '6:22',
    'فكر جيدا قبل أن تنام الليلة،',
    'main character in bed thinking carefully before sleep tonight warning pause',
  ],
  [
    '6:25',
    'لأنك قد تستيقظ بريئا، لكن حلمك قد يشهد ضدك.',
    'wake innocent morning light while dream cloud points accusing finger like witness against him [AR:حلمك يشهد]',
  ],
];

function tsToFile(ts) {
  const [m, s] = ts.split(':');
  return `${m}-${s.padStart(2, '0')}.webp`;
}

function csvEscape(v) {
  return `"${String(v).replace(/"/g, '""')}"`;
}

function tsToSec(ts) {
  const [m, s] = ts.split(':').map(Number);
  return m * 60 + s;
}

const root = __dirname;
const imagesDir = path.join(root, 'images');
const promptsDir = path.join(root, 'prompts');
const metadataDir = path.join(root, 'metadata');
fs.mkdirSync(imagesDir, { recursive: true });
fs.mkdirSync(promptsDir, { recursive: true });
fs.mkdirSync(metadataDir, { recursive: true });

const END_TS = '6:30';

const built = frames.map((f, i) => {
  const [ts, narration, scene] = f;
  const nextTs = i + 1 < frames.length ? frames[i + 1][0] : END_TS;
  const dur = tsToSec(nextTs) - tsToSec(ts);
  const filename = tsToFile(ts);
  const prompt = buildPrompt(scene, i);
  return {
    index: i + 1,
    timestamp: ts,
    timestamp_end: nextTs,
    duration_sec: dur,
    filename,
    narration,
    visual_idea: scene,
    prompt,
    status: 'pending_generation',
  };
});

const over = built.filter((f) => f.duration_sec > 6);
const under = built.filter((f) => f.duration_sec < 2);
console.log(`Frames: ${built.length}`);
console.log(
  `Over 6s: ${over.length}`,
  over.map((f) => `${f.timestamp}(${f.duration_sec}s)`).join(', ') || 'none'
);
console.log(
  `Under 2s: ${under.length}`,
  under.map((f) => `${f.timestamp}(${f.duration_sec}s)`).join(', ') || 'none'
);

fs.writeFileSync(path.join(root, 'frames.json'), JSON.stringify(built, null, 2), 'utf8');
fs.writeFileSync(path.join(metadataDir, 'frames.json'), JSON.stringify(built, null, 2), 'utf8');

const csvHeader = 'timestamp,timestamp_end,duration_sec,filename,narration,visual_idea,prompt,status';
const csvRows = built.map((f) =>
  [
    f.timestamp,
    f.timestamp_end,
    f.duration_sec,
    f.filename,
    f.narration,
    f.visual_idea,
    f.prompt,
    f.status,
  ]
    .map(csvEscape)
    .join(',')
);
fs.writeFileSync(path.join(root, 'image_plan.csv'), [csvHeader, ...csvRows].join('\n') + '\n', 'utf8');

const tlHeader = 'timestamp,filename,scene';
const tlRows = built.map((f) => {
  const shortScene = f.visual_idea
    .replace(/\s*\[AR:[^\]]+\]/, '')
    .split(',')[0]
    .trim()
    .slice(0, 80);
  return `${f.timestamp.replace(':', '-')},${f.filename},${shortScene}`;
});
fs.writeFileSync(path.join(root, 'timeline.csv'), [tlHeader, ...tlRows].join('\n') + '\n', 'utf8');

const tlFullHeader = 'timestamp_start,timestamp_end,duration_sec,filename,narration,status';
const tlFullRows = built.map((f) =>
  [f.timestamp, f.timestamp_end, f.duration_sec, f.filename, f.narration, f.status]
    .map(csvEscape)
    .join(',')
);
fs.writeFileSync(
  path.join(root, 'timeline_full.csv'),
  [tlFullHeader, ...tlFullRows].join('\n') + '\n',
  'utf8'
);

let md = `# Dream Evidence YT — Image Plan

**Project:** Dream_Evidence_YT  
**Title:** ماذا لو أصبحت أحلامك دليلا ضدك؟  
**Frames:** ${built.length}  
**Length:** ~6:27  
**Template:** v7 — rich visuals, purple hero only, no English text  

---

`;

for (const f of built) {
  md += `## ${f.timestamp} — \`${f.filename}\` (${f.duration_sec}s)

**Narration:** ${f.narration}

**Visual idea:** ${f.visual_idea}

**Prompt:**

${f.prompt}

---

`;
}

fs.writeFileSync(path.join(root, 'prompts.md'), md, 'utf8');

let scenePrompts = `# Dream_Evidence_YT — scene prompts
contentMode: youtube-long-form
prefix: drm-
frames: ${built.length}

`;
for (const f of built) {
  scenePrompts += `## ${f.index}. ${f.timestamp} → ${f.filename}
${f.narration}

Visual: ${f.visual_idea}

`;
}
fs.writeFileSync(path.join(promptsDir, 'scene-prompts.txt'), scenePrompts, 'utf8');

fs.writeFileSync(
  path.join(root, 'missing_images.txt'),
  built.map((f) => f.filename).join('\n') + '\n',
  'utf8'
);

fs.writeFileSync(
  path.join(metadataDir, 'project.json'),
  JSON.stringify(
    {
      status: 'pending_generation',
      frames: built.length,
      aspectRatio: '16:9',
      contentMode: 'youtube-long-form',
      resolution: '1920x1080',
      title: 'ماذا لو أصبحت أحلامك دليلا ضدك؟',
      prefix: 'drm-',
      duration: '~6:27',
    },
    null,
    2
  ) + '\n',
  'utf8'
);

console.log('Wrote frames.json, image_plan.csv, timeline.csv, timeline_full.csv, prompts.md, prompts/scene-prompts.txt, missing_images.txt, metadata/*');
