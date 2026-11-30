export const QUESTION_CATEGORIES = [
  {
    id: 'personal',
    name: 'Personal Questions',
    shortName: 'Personal',
    description: 'Introduce yourself, highlight strengths, and explain your motivation.',
    color: 'from-blue-500 to-blue-600',
    badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
    icon: 'User',
  },
  {
    id: 'education',
    name: 'Education Questions',
    shortName: 'Education',
    description: 'Discuss your major, coursework, academic projects, and study habits.',
    color: 'from-violet-500 to-purple-600',
    badgeBg: 'bg-violet-50 text-violet-700 border-violet-200',
    icon: 'GraduationCap',
  },
  {
    id: 'skills',
    name: 'Skills and Strengths',
    shortName: 'Skills & Strengths',
    description: 'Showcase problem solving, teamwork, adaptability, and technical abilities.',
    color: 'from-indigo-500 to-blue-600',
    badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    icon: 'Sparkles',
  },
  {
    id: 'experience',
    name: 'Experience and Projects',
    shortName: 'Experience',
    description: 'Explain real projects, challenges you overcame, and lessons learned.',
    color: 'from-sky-500 to-indigo-600',
    badgeBg: 'bg-sky-50 text-sky-700 border-sky-200',
    icon: 'Briefcase',
  },
  {
    id: 'career',
    name: 'Career Goals',
    shortName: 'Career Goals',
    description: 'Share your five-year vision, company interest, and professional ambitions.',
    color: 'from-purple-500 to-fuchsia-600',
    badgeBg: 'bg-purple-50 text-purple-700 border-purple-200',
    icon: 'Target',
  },
  {
    id: 'technical',
    name: 'Technical Interview Questions',
    shortName: 'Technical',
    description: 'Beginner-friendly questions on programming, Java, OOP, and databases.',
    color: 'from-blue-600 to-violet-600',
    badgeBg: 'bg-blue-50 text-indigo-700 border-indigo-200',
    icon: 'Code2',
  },
];

export const INTERVIEW_QUESTIONS = [
  // A. Personal Questions (5)
  {
    id: 'pers-1',
    categoryId: 'personal',
    difficulty: 'Beginner',
    question: 'Tell me about yourself.',
    questionAr: 'حدثني عن نفسك.',
    sampleAnswer:
      'I am a recent computer science graduate with a strong passion for software development and problem solving. During university, I built several web applications and collaborated in student teams. I enjoy learning modern technologies and I am excited to contribute my skills to a dynamic company.',
    sampleAnswerAr:
      'أنا خريج حديث في علوم الحاسوب ولدي شغف قوي بتطوير البرمجيات وحل المشكلات. خلال الجامعة، قمت ببناء عدة تطبيقات ويب وتعاونت ضمن فرق طلابية. أستمتع بتعلم التقنيات الحديثة وأنا متحمس للمساهمة بمهاراتي في شركة ديناميكية.',
    explanation:
      'Use the Present-Past-Future formula: briefly state who you are today, mention relevant academic or project achievements, and explain why you are excited about this role.',
    vocabulary: [
      { word: 'graduate', arabic: 'خريج' },
      { word: 'passion', arabic: 'شغف' },
      { word: 'collaborated', arabic: 'تعاون' },
      { word: 'contribute', arabic: 'يساهم' },
    ],
  },
  {
    id: 'pers-2',
    categoryId: 'personal',
    difficulty: 'Beginner',
    question: 'What are your strengths?',
    questionAr: 'ما هي نقاط قوتك؟',
    sampleAnswer:
      'My greatest strength is my analytical thinking combined with clear communication. I break complex tasks into manageable steps and stay calm under tight deadlines. For example, I organized our graduation project schedule so our team delivered every milestone on time.',
    sampleAnswerAr:
      'أكبر نقاط قوتي هي التفكير التحليلي مقترناً بالتواصل الواضح. أقسم المهام المعقدة إلى خطوات يمكن إدارتها وأبقى هادئاً تحت المواعيد النهائية الضيقة. على سبيل المثال، نظمت جدول مشروع تخرجنا بحيث أنجز فريقنا كل مرحلة في وقتها.',
    explanation:
      'Choose two or three job-relevant strengths and prove each one with a short real example rather than just listing adjectives.',
    vocabulary: [
      { word: 'analytical', arabic: 'تحليلي' },
      { word: 'manageable', arabic: 'قابل للإدارة' },
      { word: 'deadlines', arabic: 'المواعيد النهائية' },
      { word: 'milestone', arabic: 'إنجاز مرحلي' },
    ],
  },
  {
    id: 'pers-3',
    categoryId: 'personal',
    difficulty: 'Intermediate',
    question: 'What are your weaknesses?',
    questionAr: 'ما هي نقاط ضعفك؟',
    sampleAnswer:
      'Sometimes I spend too much time perfecting small visual details in my code or presentations. However, I have learned to set clear time limits for each task and prioritize core functionality first before polishing the design.',
    sampleAnswerAr:
      'أحياناً أقضي وقتاً طويلاً في إتقان التفاصيل البصرية الصغيرة في الكود أو العروض التقديمية. ومع ذلك، تعلمت أن أضع حدوداً زمنية واضحة لكل مهمة وأن أعطي الأولوية للوظائف الأساسية أولاً قبل تحسين التصميم.',
    explanation:
      'Be honest about a real, manageable weakness, never say "I have no weaknesses", and immediately show the concrete steps you take to improve.',
    vocabulary: [
      { word: 'perfecting', arabic: 'إتقان' },
      { word: 'prioritize', arabic: 'يعطي الأولوية' },
      { word: 'functionality', arabic: 'الوظائف الأساسية' },
      { word: 'polishing', arabic: 'صقل / تحسين' },
    ],
  },
  {
    id: 'pers-4',
    categoryId: 'personal',
    difficulty: 'Intermediate',
    question: 'Why should we hire you?',
    questionAr: 'لماذا يجب علينا توظيفك؟',
    sampleAnswer:
      'You should hire me because I combine solid foundational knowledge with a proactive attitude. I adapt quickly to new tools, take ownership of my work, and genuinely care about creating reliable solutions that help both the team and customers.',
    sampleAnswerAr:
      'يجب أن توظفوني لأنني أجمع بين المعرفة الأساسية المتينة والموقف الاستباقي. أتكيف بسرعة مع الأدوات الجديدة، وأتحمل مسؤولية عملي، وأهتم حقاً بإنشاء حلول موثوقة تساعد الفريق والعملاء معاً.',
    explanation:
      'Connect your skills directly to the employer needs: show what value you bring, your reliability, and your eagerness to grow with the team.',
    vocabulary: [
      { word: 'foundational', arabic: 'أساسي' },
      { word: 'proactive', arabic: 'استباقي / مبادر' },
      { word: 'ownership', arabic: 'تحمل المسؤولية' },
      { word: 'reliable', arabic: 'موثوق' },
    ],
  },
  {
    id: 'pers-5',
    categoryId: 'personal',
    difficulty: 'Beginner',
    question: 'What motivates you?',
    questionAr: 'ما الذي يحفزك؟',
    sampleAnswer:
      'I am motivated by solving meaningful problems and seeing people benefit from what I build. I also feel energized when learning new concepts and receiving constructive feedback that helps me improve every week.',
    sampleAnswerAr:
      'يحفزني حل المشكلات ذات الأثر ورؤية الناس يستفيدون مما أبنيه. كما أشعر بالنشاط عند تعلم مفاهيم جديدة وتلقي ملاحظات بناءة تساعدني على التحسن كل أسبوع.',
    explanation:
      'Highlight intrinsic motivation such as learning, measurable progress, teamwork, and creating real impact rather than focusing only on salary.',
    vocabulary: [
      { word: 'motivated', arabic: 'محفز' },
      { word: 'meaningful', arabic: 'ذو معنى / هادف' },
      { word: 'energized', arabic: 'مفعم بالنشاط' },
      { word: 'constructive', arabic: 'بناء' },
    ],
  },

  // B. Education Questions (5)
  {
    id: 'edu-1',
    categoryId: 'education',
    difficulty: 'Beginner',
    question: 'Why did you choose your major?',
    questionAr: 'لماذا اخترت تخصصك الدراسي؟',
    sampleAnswer:
      'I chose software engineering because I have always been curious about how digital products work behind the scenes. Combining logical thinking with creativity appealed to me, and university confirmed that building useful software is the career I want.',
    sampleAnswerAr:
      'اخترت هندسة البرمجيات لأنني لطالما كنت فضولياً لمعرفة كيف تعمل المنتجات الرقمية خلف الكواليس. الجمع بين التفكير المنطقي والإبداع جذبني، وأكدت لي الجامعة أن بناء برمجيات مفيدة هو المسار المهني الذي أريده.',
    explanation:
      'Share genuine curiosity, connect your personality to the field, and mention how your studies reinforced your career commitment.',
    vocabulary: [
      { word: 'curious', arabic: 'فضولي / محب للاستطلاع' },
      { word: 'logical', arabic: 'منطقي' },
      { word: 'creativity', arabic: 'إبداع' },
      { word: 'confirmed', arabic: 'أكد' },
    ],
  },
  {
    id: 'edu-2',
    categoryId: 'education',
    difficulty: 'Beginner',
    question: 'What did you learn at university?',
    questionAr: 'ماذا تعلمت في الجامعة؟',
    sampleAnswer:
      'Beyond core technical subjects like algorithms and databases, university taught me how to research independently, collaborate with diverse classmates, and present complex ideas clearly in both written reports and oral presentations.',
    sampleAnswerAr:
      'إلى جانب المواد التقنية الأساسية مثل الخوارزميات وقواعد البيانات، علمتني الجامعة كيفية البحث باستقلالية، والتعاون مع زملاء متنوعين، وتقديم الأفكار المعقدة بوضوح في التقارير المكتوبة والعروض الشفهية.',
    explanation:
      'Mention both hard academic knowledge and transferable soft skills such as time management, research, and teamwork.',
    vocabulary: [
      { word: 'algorithms', arabic: 'الخوارزميات' },
      { word: 'independently', arabic: 'باستقلالية' },
      { word: 'diverse', arabic: 'متنوع' },
      { word: 'presentations', arabic: 'العروض التقديمية' },
    ],
  },
  {
    id: 'edu-3',
    categoryId: 'education',
    difficulty: 'Beginner',
    question: 'What was your favorite subject?',
    questionAr: 'ما هي مادتك الدراسية المفضلة؟',
    sampleAnswer:
      'My favorite subject was object-oriented programming because it taught me how to structure large applications cleanly. I loved designing reusable classes and watching individual components work together smoothly in our lab assignments.',
    sampleAnswerAr:
      'كانت مادتي المفضلة هي البرمجة كائنية التوجه لأنها علمتني كيفية هيكلة التطبيقات الكبيرة بشكل منظم. أحببت تصميم الفئات القابلة لإعادة الاستخدام ومشاهدة المكونات الفردية تعمل معاً بسلاسة في تمارين المختبر.',
    explanation:
      'Pick a course related to the target job and explain specifically what concept excited you and how you practiced it.',
    vocabulary: [
      { word: 'structure', arabic: 'يهيكل / ينظم' },
      { word: 'reusable', arabic: 'قابل لإعادة الاستخدام' },
      { word: 'components', arabic: 'مكونات' },
      { word: 'assignments', arabic: 'الواجبات / المهام' },
    ],
  },
  {
    id: 'edu-4',
    categoryId: 'education',
    difficulty: 'Intermediate',
    question: 'Tell me about an academic project.',
    questionAr: 'حدثني عن مشروع أكاديمي قمت به.',
    sampleAnswer:
      'For my final-year project, I built a student study planner web app with two teammates. I designed the user interface and connected the task tracker to local storage. Testing it with twenty classmates helped us simplify navigation and boost daily engagement.',
    sampleAnswerAr:
      'في مشروع تخرجي، قمت ببناء تطبيق ويب لتنظيم دراسة الطلاب مع زميلين. صممت واجهة المستخدم وربطت متتبع المهام بالتخزين المحلي. ساعدنا اختباره مع عشرين زميلاً على تبسيط التنقل وزيادة التفاعل اليومي.',
    explanation:
      'Focus on your specific contribution, the tools you used, and a measurable outcome or user feedback you received.',
    vocabulary: [
      { word: 'teammates', arabic: 'زملاء الفريق' },
      { word: 'interface', arabic: 'واجهة' },
      { word: 'simplify', arabic: 'يبسط' },
      { word: 'engagement', arabic: 'تفاعل' },
    ],
  },
  {
    id: 'edu-5',
    categoryId: 'education',
    difficulty: 'Beginner',
    question: 'How do you manage your studies?',
    questionAr: 'كيف تدير وقتك ودراستك؟',
    sampleAnswer:
      'I plan my week every Sunday evening by listing upcoming lectures, exams, and project deadlines. I break large assignments into daily goals and review difficult topics early so I never leave critical work until the last night.',
    sampleAnswerAr:
      'أخطط لأسبوعي كل مساء أحد من خلال كتابة قائمة بالمحاضرات والامتحانات ومواعيد المشاريع القادمة. أقسم المهام الكبيرة إلى أهداف يومية وأراجع المواضيع الصعبة مبكراً حتى لا أؤجل العمل المهم إلى الليلة الأخيرة.',
    explanation:
      'Employers ask this to assess your organization and reliability. Describe a clear routine or system you actually follow.',
    vocabulary: [
      { word: 'upcoming', arabic: 'القادمة' },
      { word: 'routine', arabic: 'روتين / نظام' },
      { word: 'critical', arabic: 'حرج / مهم جداً' },
      { word: 'review', arabic: 'يراجع' },
    ],
  },

  // C. Skills and Strengths (5)
  {
    id: 'skill-1',
    categoryId: 'skills',
    difficulty: 'Beginner',
    question: 'What are your technical skills?',
    questionAr: 'ما هي مهاراتك التقنية؟',
    sampleAnswer:
      'My core technical skills include JavaScript, React, Java, HTML, CSS, and SQL databases. I am also comfortable using Git for version control and building responsive layouts that work smoothly across desktop and mobile devices.',
    sampleAnswerAr:
      'تشمل مهاراتي التقنية الأساسية جافاسكريبت ورياكت وجافا وHTML وCSS وقواعد بيانات SQL. كما أشعر بالراحة في استخدام Git للتحكم بالإصدارات وبناء تصاميم متجاوبة تعمل بسلاسة على أجهزة الحاسوب والهواتف.',
    explanation:
      'Group your strongest skills logically, mention tools you have genuinely used in projects, and avoid listing technologies you barely know.',
    vocabulary: [
      { word: 'core', arabic: 'أساسي' },
      { word: 'comfortable', arabic: 'متمكن / مرتاح' },
      { word: 'responsive', arabic: 'متجاوب' },
      { word: 'devices', arabic: 'أجهزة' },
    ],
  },
  {
    id: 'skill-2',
    categoryId: 'skills',
    difficulty: 'Intermediate',
    question: 'How do you solve problems?',
    questionAr: 'كيف تقوم بحل المشكلات؟',
    sampleAnswer:
      'First, I make sure I fully understand the root cause of the problem instead of guessing. Then I break it into smaller parts, test possible solutions step by step, and ask targeted questions if I need another perspective.',
    sampleAnswerAr:
      'أولاً، أتأكد من فهم السبب الجذري للمشكلة بالكامل بدلاً من التخمين. ثم أقسمها إلى أجزاء أصغر، وأختبر الحلول الممكنة خطوة بخطوة، وأطرح أسئلة محددة إذا احتجت إلى وجهة نظر أخرى.',
    explanation:
      'Show a structured troubleshooting mindset: diagnose carefully, test systematically, document or learn from the fix.',
    vocabulary: [
      { word: 'root', arabic: 'جذر / أصل' },
      { word: 'guessing', arabic: 'تخمين' },
      { word: 'targeted', arabic: 'محدد / موجه' },
      { word: 'perspective', arabic: 'وجهة نظر' },
    ],
  },
  {
    id: 'skill-3',
    categoryId: 'skills',
    difficulty: 'Beginner',
    question: 'Are you good at teamwork?',
    questionAr: 'هل تجيد العمل ضمن فريق؟',
    sampleAnswer:
      'Yes, I enjoy working in teams because different viewpoints lead to stronger results. I listen actively to my teammates, share progress updates openly, and offer help whenever someone faces a blocker before a deadline.',
    sampleAnswerAr:
      'نعم، أستمتع بالعمل ضمن الفرق لأن وجهات النظر المختلفة تؤدي إلى نتائج أقوى. أستمع بانتباه لزملائي، وأشارك تحديثات التقدم بشفافية، وأعرض المساعدة كلما واجه أحدهم عائقاً قبل الموعد النهائي.',
    explanation:
      'Demonstrate active listening, clear communication, accountability, and willingness to support teammates.',
    vocabulary: [
      { word: 'viewpoints', arabic: 'وجهات نظر' },
      { word: 'actively', arabic: 'بفاعلية / بانتباه' },
      { word: 'openly', arabic: 'بصراحة / بشفافية' },
      { word: 'blocker', arabic: 'عائق' },
    ],
  },
  {
    id: 'skill-4',
    categoryId: 'skills',
    difficulty: 'Intermediate',
    question: 'How do you handle pressure?',
    questionAr: 'كيف تتعامل مع ضغط العمل؟',
    sampleAnswer:
      'Under pressure, I pause for a moment to organize my tasks by urgency and impact. Focusing on one priority at a time keeps me calm and productive. During exam week, this approach helped me finish both coursework and a team demo smoothly.',
    sampleAnswerAr:
      'تحت الضغط، أتوقف للحظة لتنظيم مهامي حسب الأولوية والأثر. التركيز على أولوية واحدة في كل مرة يبقيني هادئاً ومنتجاً. خلال أسبوع الامتحانات، ساعدتني هذه الطريقة على إنهاء الدروس والعرض التجريبي للفريق بسلاسة.',
    explanation:
      'Show composure and a repeatable method for prioritizing work when deadlines tighten.',
    vocabulary: [
      { word: 'urgency', arabic: 'الاستعجال / الأهمية العاجلة' },
      { word: 'impact', arabic: 'الأثر' },
      { word: 'productive', arabic: 'منتج' },
      { word: 'approach', arabic: 'منهج / أسلوب' },
    ],
  },
  {
    id: 'skill-5',
    categoryId: 'skills',
    difficulty: 'Intermediate',
    question: 'What makes you a good candidate?',
    questionAr: 'ما الذي يجعلك مرشحاً مناسباً؟',
    sampleAnswer:
      'I bring a strong foundation in modern web development, consistent work habits, and a genuine willingness to learn. I communicate clearly in English, accept feedback positively, and focus on delivering clean, user-friendly results.',
    sampleAnswerAr:
      'أقدم أساساً قوياً في تطوير الويب الحديث، وعادات عمل منتظمة، واستعداداً حقيقياً للتعلم. أتواصل بوضوح باللغة الإنجليزية، وأتقبل الملاحظات بإيجابية، وأركز على تقديم نتائج نظيفة وسهلة الاستخدام.',
    explanation:
      'Summarize your unique combination of technical ability, soft skills, and cultural fit for the role.',
    vocabulary: [
      { word: 'candidate', arabic: 'مرشح' },
      { word: 'consistent', arabic: 'ثابت / منتظم' },
      { word: 'willingness', arabic: 'استعداد / رغبة' },
      { word: 'delivering', arabic: 'تقديم / تسليم' },
    ],
  },

  // D. Experience and Projects (5)
  {
    id: 'exp-1',
    categoryId: 'experience',
    difficulty: 'Beginner',
    question: 'Tell me about your previous projects.',
    questionAr: 'حدثني عن مشاريعك السابقة.',
    sampleAnswer:
      'Recently, I built an interactive language learning platform using React and Tailwind CSS. It includes flashcards, audio pronunciation, and progress tracking. Designing every feature from scratch taught me how to organize components and improve usability.',
    sampleAnswerAr:
      'مؤخراً، قمت ببناء منصة تفاعلية لتعلم اللغة باستخدام رياكت وTailwind CSS. تتضمن بطاقات تعليمية ونطقاً صوتياً وتتبعاً للتقدم. علمني تصميم كل ميزة من الصفر كيفية تنظيم المكونات وتحسين سهولة الاستخدام.',
    explanation:
      'Pick one or two standout projects, explain their purpose, your technical stack, and what you learned by building them.',
    vocabulary: [
      { word: 'interactive', arabic: 'تفاعلي' },
      { word: 'pronunciation', arabic: 'نطق' },
      { word: 'tracking', arabic: 'تتبع' },
      { word: 'usability', arabic: 'سهولة الاستخدام' },
    ],
  },
  {
    id: 'exp-2',
    categoryId: 'experience',
    difficulty: 'Intermediate',
    question: 'What challenges did you face?',
    questionAr: 'ما التحديات التي واجهتها؟',
    sampleAnswer:
      'One major challenge in a group project was merging conflicting code changes right before our presentation. I suggested creating smaller branches and reviewing code together daily, which eliminated conflicts and made our final week much smoother.',
    sampleAnswerAr:
      'أحد التحديات الرئيسية في مشروع جماعي كان دمج تغييرات الكود المتعارضة قبيل عرضنا التقديمي مباشرة. اقترحت إنشاء فروع أصغر ومراجعة الكود معاً يومياً، مما أزال التعارضات وجعل أسبوعنا الأخير أكثر سلاسة.',
    explanation:
      'Describe a realistic obstacle, your constructive reaction, and the positive change that resulted.',
    vocabulary: [
      { word: 'conflicting', arabic: 'متعارض' },
      { word: 'suggested', arabic: 'اقترح' },
      { word: 'eliminated', arabic: 'أزال / قضى على' },
      { word: 'smoother', arabic: 'أكثر سلاسة' },
    ],
  },
  {
    id: 'exp-3',
    categoryId: 'experience',
    difficulty: 'Intermediate',
    question: 'How did you solve a difficult problem?',
    questionAr: 'كيف قمت بحل مشكلة صعبة؟',
    sampleAnswer:
      'In a university project, our search feature became slow with large datasets. I profiled the rendering loop, added input debouncing, and filtered results efficiently. As a result, page responsiveness improved immediately and users noticed the speed boost.',
    sampleAnswerAr:
      'في مشروع جامعي، أصبحت ميزة البحث بطيئة مع البيانات الكبيرة. قمت بفحص حلقة العرض، وأضفت تأخيراً ذكياً للإدخال، وقمت بتصفية النتائج بكفاءة. ونتيجة لذلك، تحسنت استجابة الصفحة فوراً ولاحظ المستخدمون زيادة السرعة.',
    explanation:
      'Use the STAR method (Situation, Task, Action, Result) to explain both what you did and the measurable result.',
    vocabulary: [
      { word: 'datasets', arabic: 'مجموعات البيانات' },
      { word: 'efficiently', arabic: 'بكفاءة' },
      { word: 'responsiveness', arabic: 'سرعة الاستجابة' },
      { word: 'immediately', arabic: 'فوراً' },
    ],
  },
  {
    id: 'exp-4',
    categoryId: 'experience',
    difficulty: 'Beginner',
    question: 'Describe your role in a team project.',
    questionAr: 'صف دورك في مشروع جماعي.',
    sampleAnswer:
      'In our four-person capstone team, I served as the frontend developer and coordinator. I built the main dashboard components, maintained our shared task board, and helped integrate everyone’s modules cleanly before each weekly review.',
    sampleAnswerAr:
      'في فريق مشروع التخرج المكون من أربعة أشخاص، عملت كمطور واجهات أمامية ومنسق. قمت ببناء مكونات لوحة التحكم الرئيسية، وحافظت على لوحة المهام المشتركة، وساعدت في دمج وحدات الجميع بسلاسة قبل كل مراجعة أسبوعية.',
    explanation:
      'Be clear about "I" versus "we": give credit to teammates while clearly explaining your own responsibilities.',
    vocabulary: [
      { word: 'coordinator', arabic: 'منسق' },
      { word: 'maintained', arabic: 'حافظ على / أدار' },
      { word: 'integrate', arabic: 'يدمج' },
      { word: 'modules', arabic: 'وحدات برمجية' },
    ],
  },
  {
    id: 'exp-5',
    categoryId: 'experience',
    difficulty: 'Beginner',
    question: 'What did you learn from your experience?',
    questionAr: 'ماذا تعلمت من تجربتك؟',
    sampleAnswer:
      'I learned that writing clean, readable code is just as important as making a feature work. I also discovered that early user feedback saves hours of rework and helps teams build products that people truly enjoy using.',
    sampleAnswerAr:
      'تعلمت أن كتابة كود نظيف وسهل القراءة لا تقل أهمية عن جعل الميزة تعمل. كما اكتشفت أن الملاحظات المبكرة من المستخدمين توفر ساعات من إعادة العمل وتساعد الفرق على بناء منتجات يستمتع الناس باستخدامها حقاً.',
    explanation:
      'Reflect thoughtfully on engineering habits, communication lessons, or user empathy you gained.',
    vocabulary: [
      { word: 'readable', arabic: 'سهل القراءة' },
      { word: 'discovered', arabic: 'اكتشف' },
      { word: 'feedback', arabic: 'ملاحظات / تغذية راجعة' },
      { word: 'rework', arabic: 'إعادة العمل' },
    ],
  },

  // E. Career Goals (5)
  {
    id: 'car-1',
    categoryId: 'career',
    difficulty: 'Intermediate',
    question: 'Where do you see yourself in five years?',
    questionAr: 'أين ترى نفسك بعد خمس سنوات؟',
    sampleAnswer:
      'In five years, I see myself growing into a dependable senior developer who leads impactful features and mentors junior teammates. I want to deepen my architectural skills and contribute long-term value within an innovative organization.',
    sampleAnswerAr:
      'بعد خمس سنوات، أرى نفسي أتطور لأصبح مطوراً أول موثوقاً يقود ميزات مؤثرة ويوجه الزملاء المبتدئين. أرغب في تعميق مهاراتي المعمارية البرمجية والمساهمة بقيمة طويلة الأمد داخل مؤسسة مبتكرة.',
    explanation:
      'Show ambition paired with loyalty and realism: focus on skill growth, responsibility, and contributing to the company.',
    vocabulary: [
      { word: 'dependable', arabic: 'يعتمد عليه / موثوق' },
      { word: 'mentors', arabic: 'يوجه / يرشد' },
      { word: 'deepen', arabic: 'يعمق' },
      { word: 'innovative', arabic: 'مبتكر' },
    ],
  },
  {
    id: 'car-2',
    categoryId: 'career',
    difficulty: 'Beginner',
    question: 'Why do you want this position?',
    questionAr: 'لماذا تريد هذه الوظيفة؟',
    sampleAnswer:
      'This position matches my background in building responsive web interfaces and my eagerness to grow in a collaborative engineering environment. The role offers real product challenges where I can learn quickly and make a visible impact.',
    sampleAnswerAr:
      'تتطابق هذه الوظيفة مع خلفيتي في بناء واجهات الويب المتجاوبة ومع شغفي للنمو في بيئة هندسية تعاونية. يوفر الدور تحديات حقيقية للمنتج حيث يمكنني التعلم بسرعة وإحداث تأثير ملموس.',
    explanation:
      'Align the job description with your skills and explain why this specific role excites you.',
    vocabulary: [
      { word: 'position', arabic: 'منصب / وظيفة' },
      { word: 'background', arabic: 'خلفية علمية أو عملية' },
      { word: 'eagerness', arabic: 'شغف / حماس' },
      { word: 'visible', arabic: 'ملحوظ / واضح' },
    ],
  },
  {
    id: 'car-3',
    categoryId: 'career',
    difficulty: 'Beginner',
    question: 'What are your professional goals?',
    questionAr: 'ما هي أهدافك المهنية؟',
    sampleAnswer:
      'My short-term goal is to master the team’s workflow and deliver high-quality features reliably. Long-term, I aim to strengthen my system design expertise, earn industry certifications, and help teams ship user-centered software.',
    sampleAnswerAr:
      'هدفي قصير المدى هو إتقان سير عمل الفريق وتقديم ميزات عالية الجودة بموثوقية. وعلى المدى الطويل، أسعى لتعزيز خبرتي في تصميم الأنظمة، والحصول على شهادات مهنية، ومساعدة الفرق على إطلاق برمجيات تركز على المستخدم.',
    explanation:
      'Split your answer cleanly into short-term goals (immediate onboarding and contribution) and long-term growth.',
    vocabulary: [
      { word: 'workflow', arabic: 'سير العمل' },
      { word: 'reliably', arabic: 'بموثوقية' },
      { word: 'expertise', arabic: 'خبرة متخصصة' },
      { word: 'certifications', arabic: 'شهادات مهنية' },
    ],
  },
  {
    id: 'car-4',
    categoryId: 'career',
    difficulty: 'Intermediate',
    question: 'Why do you want to work for our company?',
    questionAr: 'لماذا تريد العمل في شركتنا؟',
    sampleAnswer:
      'I admire your company’s commitment to building accessible digital tools and fostering continuous learning. Reading about your recent product updates showed me that your engineering culture values quality, teamwork, and thoughtful user experience.',
    sampleAnswerAr:
      'أعجبني التزام شركتكم ببناء أدوات رقمية سهلة الوصول وتعزيز التعلم المستمر. أظهرت لي القراءة عن تحديثات منتجاتكم الأخيرة أن ثقافتكم الهندسية تقدر الجودة والعمل الجماعي وتجربة المستخدم المدروسة.',
    explanation:
      'Mention something specific you researched about the company—its products, mission, or engineering culture.',
    vocabulary: [
      { word: 'admire', arabic: 'يعجب بـ' },
      { word: 'commitment', arabic: 'التزام' },
      { word: 'fostering', arabic: 'تعزيز / رعاية' },
      { word: 'culture', arabic: 'ثقافة عمل' },
    ],
  },
  {
    id: 'car-5',
    categoryId: 'career',
    difficulty: 'Intermediate',
    question: 'What are your expectations?',
    questionAr: 'ما هي توقعاتك من هذه الوظيفة؟',
    sampleAnswer:
      'I expect a supportive environment with clear goals, constructive code reviews, and opportunities to take on real responsibilities. In return, I am ready to work diligently, communicate transparently, and grow alongside the team.',
    sampleAnswerAr:
      'أتوقع بيئة داعمة بأهداف واضحة، ومراجعات بناءة للكود، وفرصاً لتحمل مسؤوليات حقيقية. وفي المقابل، أنا مستعد للعمل بجد، والتواصل بشفافية، والنمو جنباً إلى جنب مع الفريق.',
    explanation:
      'Focus on mentorship, clear communication, learning opportunities, and fair mutual growth.',
    vocabulary: [
      { word: 'expectations', arabic: 'توقعات' },
      { word: 'supportive', arabic: 'داعم' },
      { word: 'diligently', arabic: 'بجد واجتهاد' },
      { word: 'transparently', arabic: 'بشفافية' },
    ],
  },

  // F. Technical Interview Questions (6)
  {
    id: 'tech-1',
    categoryId: 'technical',
    difficulty: 'Beginner',
    question: 'What is the difference between a compiler and an interpreter?',
    questionAr: 'ما الفرق بين المترجم (Compiler) والمفسر (Interpreter)؟',
    sampleAnswer:
      'A compiler translates the entire source code into machine code before the program runs, which usually results in faster execution. An interpreter reads and executes code line by line at runtime, making testing and debugging quicker during development.',
    sampleAnswerAr:
      'يقوم المترجم بتحويل الكود المصدري بالكامل إلى لغة الآلة قبل تشغيل البرنامج، مما يؤدي عادةً إلى تنفيذ أسرع. أما المفسر فيقرأ الكود وينفذه سطراً بسطر أثناء التشغيل، مما يجعل الاختبار واكتشاف الأخطاء أسرع أثناء التطوير.',
    explanation:
      'Define both clearly in plain English and give one practical advantage of each (execution speed vs. rapid testing).',
    vocabulary: [
      { word: 'translates', arabic: 'يترجم / يحول' },
      { word: 'execution', arabic: 'تنفيذ' },
      { word: 'runtime', arabic: 'وقت التشغيل' },
      { word: 'debugging', arabic: 'تتبع الأخطاء وإصلاحها' },
    ],
  },
  {
    id: 'tech-2',
    categoryId: 'technical',
    difficulty: 'Beginner',
    question: 'Why is Java considered platform-independent?',
    questionAr: 'لماذا تعتبر لغة جافا مستقلة عن المنصة؟',
    sampleAnswer:
      'Java code is compiled into intermediate bytecode instead of machine-specific instructions. Any operating system with a Java Virtual Machine can run that same bytecode, following the principle of write once and run anywhere.',
    sampleAnswerAr:
      'يتم ترجمة كود جافا إلى بايت كود وسيط بدلاً من تعليمات خاصة بجهاز معين. يمكن لأي نظام تشغيل يحتوي على آلة جافا الافتراضية تشغيل نفس البايت كود، وفقاً لمبدأ اكتب مرة وشغل في أي مكان.',
    explanation:
      'Mention bytecode and the Java Virtual Machine (JVM)—those two terms show you understand how Java achieves portability.',
    vocabulary: [
      { word: 'compiled', arabic: 'مترجم برمجياً' },
      { word: 'intermediate', arabic: 'وسيط' },
      { word: 'virtual', arabic: 'افتراضي' },
      { word: 'principle', arabic: 'مبدأ' },
    ],
  },
  {
    id: 'tech-3',
    categoryId: 'technical',
    difficulty: 'Beginner',
    question: 'What are the four main principles of Object-Oriented Programming?',
    questionAr: 'ما هي المبادئ الأربعة الرئيسية للبرمجة كائنية التوجه؟',
    sampleAnswer:
      'The four main principles are encapsulation, inheritance, polymorphism, and abstraction. Encapsulation protects data inside classes, inheritance promotes code reuse, polymorphism lets objects share interfaces flexibly, and abstraction hides unnecessary complexity.',
    sampleAnswerAr:
      'المبادئ الأربعة الرئيسية هي التغليف والوراثة وتعدد الأشكال والتجريد. يحمي التغليف البيانات داخل الفئات، وتعزز الوراثة إعادة استخدام الكود، ويتيح تعدد الأشكال مشاركة الواجهات بمرونة، ويخفي التجريد التعقيد غير الضروري.',
    explanation:
      'Name all four pillars clearly and add a single concise sentence explaining what each pillar achieves in practice.',
    vocabulary: [
      { word: 'encapsulation', arabic: 'التغليف' },
      { word: 'inheritance', arabic: 'الوراثة' },
      { word: 'polymorphism', arabic: 'تعدد الأشكال' },
      { word: 'abstraction', arabic: 'التجريد' },
    ],
  },
  {
    id: 'tech-4',
    categoryId: 'technical',
    difficulty: 'Beginner',
    question: 'What is a primary key in a relational database?',
    questionAr: 'ما هو المفتاح الأساسي في قاعدة البيانات العلائقية؟',
    sampleAnswer:
      'A primary key is a column or set of columns that uniquely identifies every row in a database table. It cannot contain duplicate or null values, which ensures accurate relationships between tables and reliable data retrieval.',
    sampleAnswerAr:
      'المفتاح الأساسي هو عمود أو مجموعة أعمدة تميز كل صف بشكل فريد في جدول قاعدة البيانات. لا يمكن أن يحتوي على قيم مكررة أو فارغة، مما يضمن علاقات دقيقة بين الجداول واسترجاعاً موثوقاً للبيانات.',
    explanation:
      'Emphasize uniqueness, non-null constraints, and how primary keys connect with foreign keys across tables.',
    vocabulary: [
      { word: 'uniquely', arabic: 'بشكل فريد' },
      { word: 'duplicate', arabic: 'مكرر' },
      { word: 'null', arabic: 'قيمة فارغة' },
      { word: 'retrieval', arabic: 'استرجاع' },
    ],
  },
  {
    id: 'tech-5',
    categoryId: 'technical',
    difficulty: 'Beginner',
    question: 'What is version control, and why do software developers use Git?',
    questionAr: 'ما هو التحكم بالإصدارات، ولماذا يستخدم المطورون Git؟',
    sampleAnswer:
      'Version control tracks every change made to source code over time. Developers use Git to collaborate safely on separate branches, review history, and restore previous working versions whenever a bug appears.',
    sampleAnswerAr:
      'يتتبع التحكم بالإصدارات كل تغيير يتم إجراؤه على الكود المصدري بمرور الوقت. يستخدم المطورون Git للتعاون بأمان عبر فروع منفصلة، ومراجعة السجل، واستعادة الإصدارات السابقة العاملة كلما ظهر خطأ برمجي.',
    explanation:
      'Explain how Git protects code history and enables multiple developers to work simultaneously without overwriting each other.',
    vocabulary: [
      { word: 'tracks', arabic: 'يتتبع' },
      { word: 'branches', arabic: 'فروع' },
      { word: 'restore', arabic: 'يستعيد' },
      { word: 'bug', arabic: 'خطأ برمجي' },
    ],
  },
  {
    id: 'tech-6',
    categoryId: 'technical',
    difficulty: 'Intermediate',
    question: 'How do you approach debugging when your program produces an unexpected output?',
    questionAr: 'كيف تتعامل مع تصحيح الأخطاء عندما ينتج برنامجك مخرجات غير متوقعة؟',
    sampleAnswer:
      'First, I reproduce the bug consistently and read any error messages carefully. Next, I inspect variable values using logs or a debugger, isolate the faulty function, verify my assumptions, and write a quick test after fixing it.',
    sampleAnswerAr:
      'أولاً، أعيد إنتاج الخطأ بشكل متسق وأقرأ أي رسائل خطأ بعناية. بعد ذلك، أفحص قيم المتغيرات باستخدام السجلات أو مصحح الأخطاء، وأعزل الدالة المعيبة، وأتحقق من افتراضاتي، وأكتب اختباراً سريعاً بعد إصلاحه.',
    explanation:
      'Walk the interviewer through a calm, repeatable debugging workflow from reproduction to verification.',
    vocabulary: [
      { word: 'reproduce', arabic: 'يعيد إنتاج / يكرر' },
      { word: 'inspect', arabic: 'يفحص' },
      { word: 'isolate', arabic: 'يعزل' },
      { word: 'assumptions', arabic: 'افتراضات' },
    ],
  },
];
