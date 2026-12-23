// WBPSC Study Guide — Separate Examination Patterns & Bilingual Study Materials

window.WBPSC_STUDY = {
  exams: [
    {
      id: "clerkship",
      name: "WBPSC Clerkship",
      name_bn: "WBPSC ক্লার্কশিপ",
      qual: "Madhyamik (10th) + Computer Typing (20 WPM EN / 10 WPM BN)",
      qual_bn: "মাধ্যমিক পাস + কম্পিউটার টাইপিং (২০ WPM ইংরেজি / ১০ WPM বাংলা)",
      stages: [
        { stage: "Part-I (Objective MCQ)", marks: "100 Marks (100 Qs)", time: "90 Mins", neg: "-0.25 per wrong" },
        { stage: "Part-II (Descriptive)", marks: "100 Marks (50 EN + 50 BN)", time: "60 Mins", neg: "No negative" },
        { stage: "Computer & Typing Test", marks: "Qualifying", time: "—", neg: "—" }
      ],
      focus: "Part-I splits into English (30), General Studies (40), and Arithmetic (30). Speed and accuracy in Madhyamik-level Arithmetic + Fixed Prepositions/Phrasal Verbs decide the Part-I cut-off, while Part-II requires crisp Report Writing, Précis (1/3rd length), and Translation.",
      focus_bn: "Part-I-এ ইংরেজি (৩০), সাধারণ জ্ঞান (৪০) ও পাটিগণিত (৩০) থাকে। কাট-অফ ক্লিয়ার করতে পাটিগণিতের শর্টকাট ও ইংরেজি Preposition/Phrasal Verb অত্যন্ত জরুরি। Part-II-এ প্রতিবেদন, সারাংশ ও বঙ্গানুবাদে ভালো নম্বর তোলা চূড়ান্ত মেধাতালিকার জন্য অপরিহার্য।",
      modules: ["Arithmetic", "English", "Bengali", "WB_GK", "History", "Science"]
    },
    {
      id: "misc",
      name: "WBPSC Miscellaneous Services",
      name_bn: "WBPSC মিসলেনিয়াস সার্ভিসেস",
      qual: "Bachelor's Degree in any discipline",
      qual_bn: "যেকোনো শাখায় স্নাতক (Graduate)",
      stages: [
        { stage: "Prelims (Objective MCQ)", marks: "200 Marks (100 Qs × 2)", time: "90 Mins", neg: "-0.50 per wrong" },
        { stage: "Final Written (Mains)", marks: "450 Marks (EN 150 + BN 150 + GS/Math 150)", time: "3 Papers", neg: "No negative" },
        { stage: "Personality Test", marks: "100 Marks", time: "—", neg: "—" }
      ],
      focus: "Prelims is heavily GS-dominant (75 Qs = 150 Marks) + Arithmetic (25 Qs = 50 Marks). Because each wrong answer deducts 0.50 marks, avoid blind guessing. Mains Paper-III tests descriptive GS (100) and step-by-step Arithmetic (50).",
      focus_bn: "প্রিলিমিনারিতে সাধারণ জ্ঞান (৭৫টি প্রশ্ন = ১৫০ নম্বর) ও পাটিগণিত (২৫টি প্রশ্ন = ৫০ নম্বর) থাকে। প্রতিটি ভুল উত্তরে ০.৫০ নম্বর কাটা যায়, তাই অনুমাননির্ভর উত্তর এড়িয়ে চলুন। মেইনসে লিখিত ইংরেজি, বাংলা ও GS+অঙ্ক চূড়ান্ত র‍্যাঙ্ক নির্ধারণ করে।",
      modules: ["History", "Geography", "Polity", "Science", "WB_GK", "Arithmetic"]
    },
    {
      id: "wbcs",
      name: "WBCS (Executive & Allied)",
      name_bn: "WBCS (এক্সিকিউটিভ)",
      qual: "Bachelor's Degree + Ability to read, write & speak Bengali",
      qual_bn: "স্নাতক + বাংলা পড়তে, লিখতে ও বলতে পারা",
      stages: [
        { stage: "Prelims (Screening)", marks: "200 Marks (8 sections × 25)", time: "2.5 Hours", neg: "-0.25 per wrong" },
        { stage: "Mains (6 Compulsory + Optional)", marks: "1200 + 400 (Gr A/B)", time: "3 Hrs/Paper", neg: "Objective papers" },
        { stage: "Personality Test", marks: "200 (A/B) / 150 (C) / 100 (D)", time: "—", neg: "—" }
      ],
      focus: "Prelims tests 8 equal 25-mark pillars: English, Science, Current Affairs, Indian History, India & WB Geography, Polity & Economy, Indian National Movement (separate 25 marks!), and Reasoning/Math. History + National Movement alone carry 50/200 marks.",
      focus_bn: "প্রিলিমিনারিতে ৮টি বিষয়ে ২৫ নম্বর করে মোট ২০০ নম্বর থাকে। ভারতের ইতিহাস (২৫) ও ভারতের স্বাধীনতা সংগ্রাম (২৫) মিলে একাই ৫০ নম্বর বহন করে। এছাড়া পশ্চিমবঙ্গের ভূগোল, সংবিধান, অর্থনীতি ও সাম্প্রতিক ঘটনাবলিতে গভীর ধারণা থাকা আবশ্যক।",
      modules: ["History", "Geography", "Polity", "Science", "WB_GK", "English"]
    },
    {
      id: "foodsi",
      name: "WBPSC Food SI (Sub-Inspector)",
      name_bn: "WBPSC ফুড এস.আই.",
      qual: "Madhyamik (10th) Pass",
      qual_bn: "মাধ্যমিক পাস",
      stages: [
        { stage: "Written Exam (Objective MCQ)", marks: "100 Marks (50 GS + 50 Math)", time: "90 Mins", neg: "-1/3rd mark" },
        { stage: "Personality Test", marks: "20 Marks", time: "—", neg: "—" }
      ],
      focus: "50% of the entire written exam is Madhyamik-standard Arithmetic (50/100 marks) with 1/3rd negative marking. Mastering Ratio, Percentage, Profit & Loss, SI/CI, Time & Work, and Nutrition/Vitamins in GS is the fastest route to clearing Food SI.",
      focus_bn: "লিখিত পরীক্ষার ৫০% নম্বরই মাধ্যমিক স্তরের পাটিগণিত (৫০/১০০) এবং ভুল উত্তরে ১/৩ নম্বর কাটা যায়। অনুপাত, শতকরা, লাভ-ক্ষতি, সুদকষা, সময়-কার্য এবং বিজ্ঞানে ভিটামিন ও পুষ্টি অধ্যায়গুলো ভালোভাবে আয়ত্ত করা জরুরি।",
      modules: ["Arithmetic", "Science", "WB_GK", "History", "Geography"]
    }
  ],

  chapters: [
    {
      id: "History",
      title: "Indian History & Bengal National Movement",
      title_bn: "ভারতের ইতিহাস ও বাংলার স্বাধীনতা সংগ্রাম",
      examTag: "WBCS (50 Marks) • Clerkship • Misc • Food SI",
      sections: [
        {
          heading: "1. Ancient & Bengal Dynasties",
          heading_bn: "১. প্রাচীন ভারত ও বাংলার রাজবংশ",
          body: `<ul>
            <li><strong>Indus Valley (2500–1750 BCE):</strong> Harappa (Ravi, granaries), Mohenjo-daro (Indus, Great Bath), <strong>Lothal</strong> (Bhogava, dockyard), <strong>Kalibangan</strong> (ploughed field, fire altars).</li>
            <li><strong>Buddhism &amp; Jainism:</strong> Buddha born at Lumbini, enlightenment at Bodh Gaya, 1st sermon at Sarnath, Nirvana at Kushinagar. 4th Buddhist Council (Kashmir, Kanishka).</li>
            <li><strong>Mauryas &amp; Guptas:</strong> Kautilya's <em>Arthashastra</em>; Ashoka's Kalinga War (261 BCE); Brahmi deciphered by <strong>James Prinsep (1837)</strong>. Samudragupta = Napoleon of India (Harishena).</li>
            <li><strong>Bengal Dynasties:</strong> <strong>Shashanka</strong> (Gauda, capital Karnasuvarna). <strong>Pala Dynasty:</strong> Gopala (founder, 750 CE), Dharmapala (Vikramashila &amp; Somapura), <em>Ramacharita</em> by Sandhyakar Nandi (Kaivarta Revolt). <strong>Sena Dynasty:</strong> Lakshmanasena (court poet Jayadeva — <em>Gita Govinda</em>).</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>সিন্ধু সভ্যতা:</strong> হরপ্পা (রাভি নদী), মহেঞ্জোদারো (সিন্ধু, বৃহৎ স্নানাগার), <strong>লোথাল</strong> (ডকইয়ার্ড), <strong>কালিবঙ্গান</strong> (লাঙল চষা জমি ও অগ্নিকুণ্ড)।</li>
            <li><strong>বৌদ্ধ ও জৈন ধর্ম:</strong> বুদ্ধের জন্ম লুম্বিনী, বোধিলাভ বোধগয়া, প্রথম ধর্মোপদেশ সারনাথ, মহাপরিনির্বাণ কুশীনগর। ৪র্থ বৌদ্ধ সংগীতি কাশ্মীরে (কনিষ্ক)।</li>
            <li><strong>মৌর্য ও গুপ্ত যুগ:</strong> কৌটিল্যের <em>অর্থশাস্ত্র</em>; অশোকের কলিঙ্গ যুদ্ধ (২৬১ খ্রিঃপূঃ); ব্রাহ্মী লিপির পাঠোদ্ধার করেন <strong>জেমস প্রিন্সেপ (১৮৩৭)</strong>। সমুদ্রগুপ্ত = ভারতের নেপোলিয়ন।</li>
            <li><strong>বাংলার রাজবংশ:</strong> <strong>শশাঙ্ক</strong> (রাজধানী কর্ণসুবর্ণ)। <strong>পাল বংশ:</strong> গোপাল (প্রতিষ্ঠাতা, ৭৫০ খ্রিঃ), ধর্মপাল (বিক্রমশিলা মহাবিহার), সন্ধ্যাকর নন্দী (<em>রামচরিত</em>)। <strong>সেন বংশ:</strong> লক্ষ্মণসেন (সভাকবি জয়দেব — <em>গীতগোবিন্দ</em>)।</li>
          </ul>`
        },
        {
          heading: "2. Medieval, British Expansion & Bengal Renaissance",
          heading_bn: "২. মধ্যযুগ, ব্রিটিশ শাসন ও বাংলার নবজাগরণ",
          body: `<ul>
            <li><strong>Delhi Sultanate &amp; Bengal:</strong> Alauddin Khalji (Market control, Dagh &amp; Chehra). <strong>Shamsuddin Ilyas Shah</strong> united Bengal; <strong>Alauddin Hussain Shah</strong> (contemporary of Sri Chaitanya).</li>
            <li><strong>Decisive Battles:</strong> 1st Panipat (1526, Babur vs Ibrahim Lodi), Plassey (23 June 1757), Buxar (22 Oct 1764) → Treaty of Allahabad (1765) → Dual Govt by Clive.</li>
            <li><strong>Reformers:</strong> Raja Rammohan Roy (Atmiya Sabha 1815, Brahmo Samaj 1828, Sati abolished 1829 by Bentinck); Vidyasagar (Widow Remarriage 1856); Derozio (Young Bengal); Swami Vivekananda (Ramakrishna Mission 1897).</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>সুলতানি যুগ ও বাংলা:</strong> আলাউদ্দিন খলজি (বাজার নিয়ন্ত্রণ, দাগ ও চেহরা)। <strong>শামসুদ্দিন ইলিয়াস শাহ</strong> (স্বাধীন বাংলা সুলতানি); <strong>আলাউদ্দিন হুসেন শাহ</strong> (শ্রীচৈতন্যের সমসাময়িক)।</li>
            <li><strong>গুরুত্বপূর্ণ যুদ্ধ:</strong> পানিপথের ১ম যুদ্ধ (১৫২৬), পলাশী (২৩ জুন ১৭৫৭), বক্সার (২২ অক্টোবর ১৭৬৪) → এলাহাবাদের সন্ধি (১৭৬৫)।</li>
            <li><strong>বাংলার নবজাগরণ:</strong> রামমোহন রায় (আত্মীয় সভা ১৮১৫, ব্রাহ্মসমাজ ১৮২৮, সতীদাহ রদ ১৮২৯); বিদ্যাসাগর (বিধবাবিবাহ ১৮৫৬); ডিরোজিও (নব্যবঙ্গ); বিবেকানন্দ (রামকৃষ্ণ মিশন ১৮৯৭)।</li>
          </ul>`
        },
        {
          heading: "3. Indian National Movement (1885–1947)",
          heading_bn: "৩. ভারতের স্বাধীনতা সংগ্রাম (১৮৮৫–১৯৪৭)",
          body: `<ul>
            <li><strong>INC (1885):</strong> A.O. Hume; 1st President <strong>W.C. Bonnerjee</strong>. <strong>1905:</strong> Partition of Bengal (16 Oct); Swadeshi &amp; Raksha Bandhan. <strong>1911:</strong> Capital shifted Calcutta → Delhi.</li>
            <li><strong>Bengal Revolutionaries:</strong> Anushilan Samiti (Pramathanath Mitra, 1902), Bagha Jatin (Balasore 1915), <strong>Surya Sen</strong> (Chittagong Armoury Raid 1930), <strong>Binoy-Badal-Dinesh</strong> (Writers' Building 1930), Pritilata Waddedar, Matangini Hazra (1942).</li>
            <li><strong>Gandhian Era &amp; Netaji:</strong> Non-Cooperation (1920–22, Chauri Chaura); Swaraj Party (1923, C.R. Das); Lahore Purna Swaraj (1929); Dandi March (1930); Subhas Chandra Bose (Haripura 1938, Tripuri 1939, Forward Bloc 1939, INA); Quit India (1942).</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>কংগ্রেস (১৮৮৫):</strong> প্রথম সভাপতি <strong>উমেশচন্দ্র বন্দ্যোপাধ্যায়</strong>। <strong>১৯০৫:</strong> বঙ্গভঙ্গ (১৬ অক্টোবর); রাখীবন্ধন। <strong>১৯১১:</strong> কলকাতা থেকে দিল্লিতে রাজধানী স্থানান্তর।</li>
            <li><strong>বাংলার বিপ্লবী আন্দোলন:</strong> অনুশীলন সমিতি (প্রমথনাথ মিত্র, ১৯০২), বাঘা যতীন (১৯১৫), <strong>সূর্য সেন</strong> (চট্টগ্রাম অস্ত্রাগার লুণ্ঠন ১৯৩০), <strong>বিনয়-বাদল-দinesh</strong> (রাইটার্স বিল্ডিং ১৯৩০), প্রীতিলতা ও মাতঙ্গিনী হাজরা।</li>
            <li><strong>গান্ধীযুগ ও নেতাজি:</strong> অসহযোগ (১৯২০–২২), স্বরাজ্য দল (১৯২৩), পূর্ণ স্বরাজ (১৯২৯), ডান্ডি অভিযান (১৯৩০), সুভাষচন্দ্র বসু (হরিপুরা ১৯৩৮, ত্রিপুরী ১৯৩৯, ফরওয়ার্ড ব্লক, আজাদ হিন্দ ফৌজ), ভারত ছাড়ো (১৯৪২)।</li>
          </ul>`
        }
      ]
    },
    {
      id: "Geography",
      title: "Geography of India & West Bengal",
      title_bn: "ভারত ও পশ্চিমবঙ্গের ভূগোল",
      examTag: "WBCS • Clerkship • Misc • Food SI",
      sections: [
        {
          heading: "1. Indian Physiography, Rivers & Industries",
          heading_bn: "১. ভারতের ভূপ্রকৃতি, নদনদী ও শিল্প",
          body: `<ul>
            <li><strong>IST &amp; Coastline:</strong> 82°30'E (5h 30m ahead of GMT). <strong>Gujarat</strong> has the longest coastline (~1,214 km).</li>
            <li><strong>Rivers:</strong> Bhagirathi + Alaknanda meet at <strong>Devprayag</strong>. <strong>Godavari</strong> = Dakshin Ganga. <strong>Mahi</strong> crosses Tropic of Cancer twice.</li>
            <li><strong>Steel Plants (2nd Plan):</strong> <strong>Durgapur (WB)</strong> = UK; <strong>Rourkela (Odisha)</strong> = Germany; <strong>Bhilai &amp; Bokaro</strong> = USSR.</li>
            <li><strong>Monsoon &amp; Soils:</strong> Coromandel Coast (Tamil Nadu) gets rain from Retreating Monsoon (Oct–Nov). Black/Regur soil = Cotton; Alluvial = largest area (~43%).</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>সময় ও উপকূল:</strong> ৮২°৩০' পূর্ব (GMT থেকে ৫ ঘণ্টা ৩০ মিনিট এগিয়ে)। ভারতের দীর্ঘতম উপকূল <strong>গুজরাটের</strong>।</li>
            <li><strong>নদনদী:</strong> ভাগীরথী + অলকানন্দা মিলিত হয়েছে <strong>দেবপ্রয়াগে</strong>। <strong>গোদাবরী</strong> = দক্ষিণ ভারতের গঙ্গা। <strong>মাহি</strong> নদী কর্কটক্রান্তি রেখাকে দুবার ছেদ করেছে।</li>
            <li><strong>ইস্পাত কারখানা:</strong> <strong>দুর্গাপুর</strong> = ব্রিটেন; <strong>রাউরকেলা</strong> = জার্মানি; <strong>ভিলাই ও বোকারো</strong> = সোভিয়েত ইউনিয়ন।</li>
            <li><strong>বৃষ্টিপাত ও মাটি:</strong> করমণ্ডল উপকূলে প্রত্যাবর্তনকারী মৌসুমি বায়ুতে শীতকালে বৃষ্টি হয়। কৃষ্ণমৃত্তিকা (রেগুর) তুলা চাষের জন্য আদর্শ।</li>
          </ul>`
        },
        {
          heading: "2. West Bengal Geography (High-Yield)",
          heading_bn: "২. পশ্চিমবঙ্গের ভূগোল (অতি গুরুত্বপূর্ণ)",
          body: `<ul>
            <li><strong>Borders &amp; Districts:</strong> 23 Districts (Largest: South 24 Parganas; Smallest: Kolkata). Borders 3 countries (Bangladesh longest, Nepal, Bhutan) &amp; 5 states (Odisha, Jharkhand, Bihar, Sikkim, Assam).</li>
            <li><strong>Tropic of Cancer:</strong> Passes through <strong>Purulia, Bankura, Purba Bardhaman, Paschim Bardhaman, Nadia</strong>.</li>
            <li><strong>Peaks &amp; Rivers:</strong> Highest peak: <strong>Sandakphu (3,636 m)</strong>; Purulia: Gorgaburu. <strong>Teesta</strong> (Zemu Glacier) divides Terai (west) &amp; Dooars (east). <strong>Damodar</strong> (Sorrow of Bengal, DVC 1948); Massanjore Dam on Mayurakshi.</li>
            <li><strong>6 National Parks:</strong> Sundarbans (South 24 Pgs), Gorumara (Jalpaiguri), Jaldapara &amp; Buxa (Alipurduar), Singalila (Darjeeling — Red Panda), Neora Valley (Kalimpong).</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>সীমানা ও জেলা:</strong> ২৩টি জেলা (বৃহত্তম: দক্ষিণ ২৪ পরগনা; ক্ষুদ্রতম: কলকাতা)। ৩টি দেশ (বাংলাদেশ দীর্ঘতম, নেপাল, ভুটান) ও ৫টি রাজ্যের (ওড়িশা, ঝাড়খণ্ড, বিহার, সিকিম, অসম) সাথে সীমানা।</li>
            <li><strong>কর্কটক্রান্তি রেখা:</strong> পুরুলিয়া, বাঁকুড়া, পূর্ব ও পশ্চিম বর্ধমান এবং নদিয়া জেলার উপর দিয়ে গেছে।</li>
            <li><strong>শৃঙ্গ ও নদনদী:</strong> সর্বোচ্চ শৃঙ্গ <strong>সান্দাকফু</strong>; পুরুলিয়ার গোর্গাবুরু। <strong>তিস্তা</strong> (জেমু হিমবাহ) তরাই ও ডুয়ার্সকে ভাগ করেছে। <strong>দামোদর</strong> (বাংলার দুঃখ, DVC ১৯৪৮); ম্যাসাঞ্জোর বাঁধ ময়ূরাক্ষী নদীতে।</li>
            <li><strong>৬টি জাতীয় উদ্যান:</strong> সুন্দরবন, গরুমারা (জলপাইগুড়ি), জলদাপাড়া ও বক্সা (আলিপুরদুয়ার), সিঙ্গালীলা (দার্জিলিং — রেড পান্ডা), নেওড়া ভ্যালি (কালিম্পং)।</li>
          </ul>`
        }
      ]
    },
    {
      id: "Polity",
      title: "Indian Polity & Economy",
      title_bn: "ভারতীয় সংবিধান ও অর্থনীতি",
      examTag: "WBCS • Misc • Clerkship • Panchayat",
      sections: [
        {
          heading: "1. Constitution, Fundamental Rights & Amendments",
          heading_bn: "১. সংবিধান, মৌলিক অধিকার ও সংশোধনী",
          body: `<ul>
            <li><strong>Preamble:</strong> Amended once by <strong>42nd Amendment (1976)</strong> (Socialist, Secular, Integrity).</li>
            <li><strong>Fundamental Rights (Part III):</strong> Art. 17 (Untouchability), <strong>Art. 21A</strong> (Right to Education, 86th Amend 2002), <strong>Art. 32</strong> (Constitutional Remedies — 5 Writs, "Heart &amp; Soul"). High Court Writs: <strong>Art. 226</strong>.</li>
            <li><strong>DPSP &amp; Duties:</strong> Art. 40 (Village Panchayats), Art. 44 (UCC). Fundamental Duties (<strong>Art. 51A</strong>) added by 42nd Amend on Swaran Singh Committee's advice.</li>
            <li><strong>Key Amendments:</strong> 52nd (1985, Anti-Defection 10th Schedule), 61st (1988, Voting age 21→18), 73rd/74th (1992, Panchayats 11th Sch / Municipalities 12th Sch), 101st (GST, 1 July 2017).</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>প্রস্তাবনা:</strong> ১৯৭৬ সালের <strong>৪২তম সংশোধনীতে</strong> সমাজতান্ত্রিক, ধর্মনিরপেক্ষ ও সংহতি শব্দ তিনটি যুক্ত হয়।</li>
            <li><strong>মৌলিক অধিকার:</strong> ধারা ১৭ (অস্পৃশ্যতা দূরীকরণ), <strong>ধারা ২১ক</strong> (শিক্ষার অধিকার, ৮৬তম সংশোধনী), <strong>ধারা ৩২</strong> (সাংবিধানিক প্রতিবিধান — ৫টি লেখ)। হাইকোর্টের লেখ: <strong>ধারা ২২৬</strong>।</li>
            <li><strong>নির্দেশমূলক নীতি ও কর্তব্য:</strong> ধারা ৪০ (গ্রাম পঞ্চায়েত), ধারা ৪৪ (অভিন্ন দেওয়ানি বিধি)। মৌলিক কর্তব্য (<strong>ধারা ৫১ক</strong>) সরণ সিং কমিটির সুপারিশে যুক্ত হয়।</li>
            <li><strong>প্রধান সংশোধনী:</strong> ৫২তম (দলত্যাগ বিরোধী আইন), ৬১তম (ভোটের বয়স ২১→১৮), ৭৩তম/৭৪তম (পঞ্চায়েত ও পুরসভা), ১০১তম (GST, ১ জুলাই ২০১৭)।</li>
          </ul>`
        },
        {
          heading: "2. Parliament, Panchayati Raj & Indian Economy",
          heading_bn: "২. সংসদ, পঞ্চায়েতি রাজ ও ভারতীয় অর্থনীতি",
          body: `<ul>
            <li><strong>Parliament &amp; Executive:</strong> Money Bill = <strong>Art. 110</strong> (Lok Sabha Speaker decides). Joint Sitting = <strong>Art. 108</strong> (Speaker presides). Ordinance = President <strong>Art. 123</strong> / Governor <strong>Art. 213</strong>.</li>
            <li><strong>Constitutional Bodies:</strong> Finance Commission (<strong>Art. 280</strong>), UPSC/SPSC (Art. 315), Election Commission (<strong>Art. 324</strong>), CAG (Art. 148).</li>
            <li><strong>Panchayati Raj:</strong> First in Nagaur, Rajasthan (2 Oct 1959). West Bengal reserves <strong>50% seats for women</strong> in Panchayats.</li>
            <li><strong>Economy:</strong> 2nd Plan = <strong>P.C. Mahalanobis Model</strong>. RBI est. 1 April 1935, nationalized <strong>1 Jan 1949</strong>. NABARD est. 12 July 1982 (Sivaraman Committee). NITI Aayog: 1 Jan 2015.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>সংসদ ও শাসনবিভাগ:</strong> অর্থবিল = <strong>ধারা ১১০</strong> (লোকসভার স্পিকার নির্ধারণ করেন)। যৌথ অধিবেশন = <strong>ধারা ১০৮</strong>। অধ্যাদেশ = রাষ্ট্রপতি (১২৩) / রাজ্যপাল (২১৩)।</li>
            <li><strong>সাংবিধানিক সংস্থা:</strong> অর্থ কমিশন (<strong>ধারা ২৮০</strong>), UPSC/WBPSC (৩১৫), নির্বাচন কমিশন (<strong>৩২৪</strong>), CAG (১৪৮)।</li>
            <li><strong>পঞ্চায়েতি রাজ:</strong> ১৯৫৯ সালের ২ অক্টোবর রাজস্থানের নাগৌরে শুরু। পশ্চিমবঙ্গে পঞ্চায়েতে মহিলাদের <strong>৫০% আসন সংরক্ষিত</strong>।</li>
            <li><strong>অর্থনীতি:</strong> ২য় পরিকল্পনা = <strong>মহলানবিশ মডেল</strong>। RBI প্রতিষ্ঠা ১৯৩৫, জাতীয়করণ <strong>১ জানুয়ারি ১৯৪৯</strong>। NABARD (১৯৮২, শিবরামন কমিটি)। নীতি আয়োগ (২০১৫)।</li>
          </ul>`
        }
      ]
    },
    {
      id: "Science",
      title: "General Science, Nutrition & Environment",
      title_bn: "সাধারণ বিজ্ঞান, পুষ্টি ও পরিবেশবিদ্যা",
      examTag: "Food SI • ICDS • Clerkship • WBCS",
      sections: [
        {
          heading: "1. Physics & Chemistry Essentials",
          heading_bn: "১. ভৌতবিজ্ঞান ও রসায়ন",
          body: `<ul>
            <li><strong>Optics:</strong> Rear-view mirror = <strong>Convex</strong>; Dentist/Headlight = <strong>Concave</strong>. Optical fibre &amp; diamond sparkle = <strong>Total Internal Reflection</strong>. Myopia = Concave lens; Hypermetropia = Convex lens.</li>
            <li><strong>Chemicals &amp; Alloys:</strong> Baking Soda = $NaHCO_3$; Washing Soda = $Na_2CO_3 \\cdot 10H_2O$; Laughing Gas = $N_2O$; Bleaching Powder = $CaOCl_2$. <strong>Brass</strong> = Cu+Zn; <strong>Bronze</strong> = Cu+Sn; <strong>Solder</strong> = Pb+Sn.</li>
            <li><strong>Units:</strong> Frequency = Hertz; Resistance = Ohm; Ozone thickness = <strong>Dobson Unit</strong>; Blood pressure = Sphygmomanometer.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>আলোকবিজ্ঞান:</strong> রিয়ার-ভিউ দর্পণ = <strong>উত্তল</strong>; ডেন্টিস্ট/হেডলাইট = <strong>অবতল</strong>। অপটিক্যাল ফাইবার = <strong>অভ্যন্তরীণ পূর্ণ প্রতিফলন</strong>। মায়োপিয়া = অবতল লেন্স; হাইপারমেট্রোপিয়া = উত্তল লেন্স।</li>
            <li><strong>রাসায়নিক ও সংকর ধাতু:</strong> বেকিং সোডা = $NaHCO_3$; লাফিং গ্যাস = $N_2O$; ব্লিচিং পাউডার = $CaOCl_2$। <strong>পিতল</strong> = তামা+দস্তা; <strong>ব্রোঞ্জ</strong> = তামা+টিন; <strong>রাংঝাল</strong> = সিসা+টিন।</li>
            <li><strong>একক ও যন্ত্র:</strong> কম্পাঙ্ক = হার্জ; রোধ = ওহম; ওজোন স্তর = <strong>ডবসন একক</strong>; রক্তচাপ = স্ফিগমোম্যানোমিটার।</li>
          </ul>`
        },
        {
          heading: "2. Biology, Vitamins, Diseases & EVS",
          heading_bn: "২. জীববিজ্ঞান, ভিটামিন, রোগ ও পরিবেশ",
          body: `<ul>
            <li><strong>Blood &amp; Cell:</strong> Universal Donor = <strong>O-</strong>; Recipient = <strong>AB+</strong>. Mitochondria = Powerhouse; Lysosome = Suicidal bag.</li>
            <li><strong>Vitamins:</strong> A (Night blindness), B1 (Beriberi), <strong>B12 (Cobalt, Pernicious Anaemia)</strong>, <strong>C (Scurvy)</strong>, D (Rickets), K (Blood clotting).</li>
            <li><strong>Diseases &amp; Pollution:</strong> Typhoid = Widal test; Kala-azar = Sandfly; Malaria = Female Anopheles. <strong>Minamata</strong> = Mercury; <strong>Itai-Itai</strong> = Cadmium; Blue Baby = Nitrates. Montreal Protocol (1987) = Ozone; Environment Day = 5 June.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>রক্ত ও কোষ:</strong> সর্বজনীন দাতা = <strong>O-</strong>; গ্রহীতা = <strong>AB+</strong>। মাইটোকন্ড্রিয়া = শক্তিঘর; লাইসোজোম = আত্মঘাতী থলি।</li>
            <li><strong>ভিটামিন:</strong> A (রাতকানা), B1 (বেরিবেরি), <strong>B12 (কোবাল্ট, অ্যানিমিয়া)</strong>, <strong>C (স্কার্ভি)</strong>, D (রিকেট), K (রক্ত তঞ্চন)।</li>
            <li><strong>রোগ ও দূষণ:</strong> টাইফয়েড = ওয়াইডাল টেস্ট; কালাজ্বর = বালুমাছি। <strong>মিনামাটা</strong> = পারদ; <strong>ইটাই-ইটাই</strong> = ক্যাডমিয়াম; ব্লু বেবি = নাইট্রেট। মন্ট্রিল প্রোটোকল (১৯৮৭) = ওজোন সুরক্ষা; পরিবেশ দিবস = ৫ জুন।</li>
          </ul>`
        }
      ]
    },
    {
      id: "WB_GK",
      title: "West Bengal Schemes & Static GK",
      title_bn: "পশ্চিমবঙ্গের প্রকল্প ও স্ট্যাটিক জিকে",
      examTag: "All WBPSC Exams + ICDS + Panchayat",
      sections: [
        {
          heading: "1. Flagship West Bengal Welfare Schemes",
          heading_bn: "১. পশ্চিমবঙ্গ সরকারের প্রধান প্রকল্পসমূহ",
          body: `<ul>
            <li><strong>Kanyashree (2013):</strong> K2 = ₹25,000 at age 18; UN Public Service Award (2017).</li>
            <li><strong>Sabooj Sathi (2015):</strong> Free bicycles for Classes IX–XII.</li>
            <li><strong>Swasthya Sathi (2016):</strong> ₹5 Lakh/year cashless health cover; card in eldest female member's name.</li>
            <li><strong>Rupashree (2018):</strong> ₹25,000 one-time grant for adult daughter's marriage.</li>
            <li><strong>WB Student Credit Card (2021):</strong> Up to ₹10 Lakhs loan at 4% simple interest.</li>
            <li><strong>Taruner Swapna (2021):</strong> ₹10,000 DBT for Class XII tablets/smartphones.</li>
            <li><strong>BHARSHA Scheme (Notified Dec 2026, rollout Jan 2027):</strong> Youth financial assistance — ₹1,500/mo (Madhyamik/HS/UG) and ₹2,000/mo (Graduates/ITI) for up to 5 years.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>কন্যাশ্রী (২০১৩):</strong> ১৮ বছরে ২৫,০০০ টাকা (K2); ২০১৭ সালে রাষ্ট্রসংঘের পুরস্কার লাভ।</li>
            <li><strong>সবুজ সাথী (২০১৫):</strong> নবম থেকে দ্বাদশ শ্রেণির ছাত্রছাত্রীদের বিনামূল্যে সাইকেল।</li>
            <li><strong>স্বাস্থ্য সাথী (২০১৬):</strong> বার্ষিক ৫ লক্ষ টাকার স্বাস্থ্যবিমা; পরিবারের বয়োজ্যেষ্ঠ মহিলার নামে কার্ড।</li>
            <li><strong>রূপশ্রী (২০১৮):</strong> ১৮+ কন্যার বিবাহে এককালীন ২৫,০০০ টাকা।</li>
            <li><strong>স্টুডেন্ট ক্রেডিট কার্ড (২০২১):</strong> ৪% সরল সুদে সর্বোচ্চ ১০ লক্ষ টাকা ঋণ।</li>
            <li><strong>তরুণের স্বপ্ন (২০২১):</strong> দ্বাদশ শ্রেণির ছাত্রছাত্রীদের ট্যাব/স্মার্টফোনের জন্য ১০,০০০ টাকা।</li>
            <li><strong>ভরসা প্রকল্প (BHARSHA — ডিসেম্বর ২০২৬ বিজ্ঞপ্তি):</strong> শিক্ষিত বেকার যুবকদের ₹১,৫০০/মাস (মাধ্যমিক/HS/UG) এবং ₹২,০০০/মাস (স্নাতক/ITI) সহায়তা।</li>
          </ul>`
        },
        {
          heading: "2. GI Tags, UNESCO Sites & State Symbols",
          heading_bn: "২. জিআই ট্যাগ, ইউনেস্কো সাইট ও রাজ্য প্রতীক",
          body: `<ul>
            <li><strong>GI Tags:</strong> Darjeeling Tea (2004, India's 1st), Banglar Rasogolla (2017), Bardhaman Mihidana &amp; Sitabhog, Purulia Chhau Mask, Bankura Baluchari &amp; Terracotta.</li>
            <li><strong>UNESCO &amp; Ramsar:</strong> Sundarbans (1987), Darjeeling Himalayan Railway (1999), <strong>Santiniketan (2023)</strong>, <strong>Durga Puja (2021)</strong>. Ramsar: East Kolkata Wetlands (2002) &amp; Sundarban Wetland (2019).</li>
            <li><strong>State Symbols:</strong> Animal: Fishing Cat; Bird: White-throated Kingfisher; Tree: Chatim; Flower: Shiuli.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>জিআই ট্যাগ:</strong> দার্জিলিং চা (২০০৪, ভারতের প্রথম), বাংলার রসগোল্লা (২০১৭), বর্ধমানের মিহিদানা ও সীতাভোগ, পুরুলিয়ার ছৌ মুখোশ, বাঁকুড়ার বালুচরী ও টেরাকোটা।</li>
            <li><strong>ইউনেস্কো ও রামসার:</strong> সুন্দরবন (১৯৮৭), দার্জিলিং টয় ট্রেন (১৯৯৯), <strong>শান্তিনিকেতন (২০২৩)</strong>, <strong>দুর্গাপূজা (২০২১)</strong>। রামসার: পূর্ব কলকাতা জলাভূমি (২০০২) ও সুন্দরবন জলাভূমি (২০১৯)।</li>
            <li><strong>রাজ্য প্রতীক:</strong> পশু: মেছো বিড়াল; পাখি: শ্বেতকণ্ঠ মাছরাঙা; গাছ: ছাতিম; ফুল: শিউলি।</li>
          </ul>`
        }
      ]
    },
    {
      id: "Arithmetic",
      title: "Arithmetic Shortcuts & Worked Examples",
      title_bn: "পাটিগণিতের শর্টকাট ও সমাধান কৌশল",
      examTag: "Food SI (50 Marks) • Clerkship (30) • Misc (50)",
      sections: [
        {
          heading: "1. Core Formulas & Exam Shortcuts",
          heading_bn: "১. প্রধান সূত্র ও শর্টকাট টেকনিক",
          body: `<ul>
            <li><strong>Percentage (Price vs Consumption):</strong> If price rises by $R\\%$, reduce consumption by $\\frac{R}{100+R}\\times 100\\%$.<br><em>Example:</em> Sugar +25% → Reduce by $\\frac{25}{125}\\times 100 = 20\\%$.</li>
            <li><strong>Same SP Profit &amp; Loss:</strong> Selling 2 items at the same SP (one +x%, one -x%) always gives a <strong>Net Loss of $(x/10)^2\\%$</strong>.<br><em>Example:</em> +20% and -20% → $(20/10)^2 = 4\\%$ loss.</li>
            <li><strong>SI &amp; CI Tricks:</strong> SI Multiples: $\\frac{T_1}{T_2} = \\frac{n_1-1}{n_2-1}$. CI 2-Year Diff: $CI - SI = P\\left(\\frac{R}{100}\\right)^2$.</li>
            <li><strong>Time &amp; Work (LCM Method):</strong> Total Work = LCM of days; Efficiency = Work / Days.</li>
            <li><strong>Boats &amp; Streams:</strong> Boat $u = \\frac{D+U}{2}$, Stream $v = \\frac{D-U}{2}$.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>শতকরা:</strong> দাম R% বাড়লে ব্যবহার কমাতে হবে = [R / (100 + R)] × 100%।<br><em>উদাহরণ:</em> চিনির দাম ২৫% বাড়লে ব্যবহার কমাতে হবে (২৫/১২৫) × ১০০ = ২০%।</li>
            <li><strong>একই বিক্রয়মূল্যে লাভ-ক্ষতি:</strong> x% লাভ ও x% ক্ষতি হলে সর্বদা <strong>(x/10)²% ক্ষতি</strong> হয়।<br><em>উদাহরণ:</em> ২০% লাভ ও ২০% ক্ষতি → (২০/১০)² = ৪% ক্ষতি।</li>
            <li><strong>সুদকষা:</strong> সরল সুদে T₁/T₂ = (n₁-1)/(n₂-1)। ২ বছরের CI - SI = P(R/100)²।</li>
            <li><strong>সময় ও কার্য (ল.সা.গু পদ্ধতি):</strong> মোট কাজ = দিনগুলোর ল.সা.গু; দক্ষতা = মোট কাজ / দিন।</li>
            <li><strong>নৌকা ও স্রোত:</strong> নৌকার বেগ = (D + U)/2, স্রোতের বেগ = (D - U)/2।</li>
          </ul>`
        }
      ]
    },
    {
      id: "English",
      title: "English Grammar & Clerkship Part-II Descriptive",
      title_bn: "ইংরেজি ব্যাকরণ ও ডেসক্রিপটিভ গাইড",
      examTag: "Clerkship (30+50 Marks) • WBCS • Misc",
      sections: [
        {
          heading: "1. High-Yield Grammar Rules",
          heading_bn: "১. গুরুত্বপূর্ণ গ্রামার নিয়ম",
          body: `<ul>
            <li><strong>Fixed Prepositions:</strong> Senior/Junior/Prefer + <strong>to</strong>; Die <strong>of</strong> (disease) / <strong>from</strong> (overwork); Deal <strong>in</strong> (goods) / <strong>with</strong> (person); Acquitted <strong>of</strong>; Abide <strong>by</strong>.</li>
            <li><strong>Phrasal Verbs:</strong> <em>Call off</em> (cancel), <em>Put off</em> (postpone), <em>Put out</em> (extinguish), <em>Break out</em> (spread suddenly), <em>Break into</em> (enter by force), <em>Look into</em> (investigate), <em>Take after</em> (resemble).</li>
            <li><strong>Tense &amp; Subject-Verb:</strong> <em>No sooner...than</em>; <em>Hardly...when</em>; <em>Lest...should</em>; <em>It is high time + Subject + V2</em>; <em>One of + Plural Noun + Singular Verb</em>.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>Preposition:</strong> Senior/Junior/Prefer-এর পর সর্বদা <strong>to</strong>; রোগে মারা গেলে Die <strong>of</strong> / পরিশ্রমে Die <strong>from</strong>; ব্যবসায় Deal <strong>in</strong> / ব্যবহারে Deal <strong>with</strong>।</li>
            <li><strong>Phrasal Verb:</strong> <em>Call off</em> (বাতিল করা), <em>Put off</em> (স্থগিত রাখা), <em>Put out</em> (নেভানো), <em>Break out</em> (প্রাদুর্ভাব ঘটা), <em>Look into</em> (তদন্ত করা), <em>Take after</em> (দেখতে একরকম হওয়া)।</li>
            <li><strong>বাক্য গঠন:</strong> <em>No sooner...than</em>; <em>Hardly...when</em>; <em>Lest...should</em>; <em>It is high time + Subject + Past Tense</em>।</li>
          </ul>`
        },
        {
          heading: "2. Descriptive Part-II Templates (Report & Précis)",
          heading_bn: "২. ডেসক্রিপটিভ ফরম্যাট (Report ও Précis)",
          body: `<ul>
            <li><strong>Report Writing:</strong> Crisp Headline (no full stop) → <em>By a Staff Reporter</em> → <strong>Place, Date:</strong> → Objective 3rd-person Past Tense (150–200 words).</li>
            <li><strong>Précis Writing:</strong> Always add a short Title. Condense strictly to <strong>1/3rd length</strong> in your own words (3rd person, no examples/quotes).</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>Report Writing:</strong> শিরোনাম → <em>By a Staff Reporter</em> → <strong>Place, Date:</strong> → নিরপেক্ষভাবে Past Tense ও 3rd person-এ মূল পয়েন্টগুলো লিখুন।</li>
            <li><strong>Précis Writing:</strong> উপযুক্ত শিরোনাম দিন এবং মূল অনুচ্ছেদের ঠিক <strong>১/৩ ভাগ</strong> শব্দে নিজের ভাষায় সারাংশ লিখুন।</li>
          </ul>`
        }
      ]
    },
    {
      id: "Bengali",
      title: "বাংলা ব্যাকরণ ও প্রতিবেদন/সারাংশ গাইড",
      title_bn: "বাংলা ব্যাকরণ ও প্রতিবেদন/সারাংশ গাইড",
      examTag: "Clerkship Part-II (50 Marks) • Misc Mains • Panchayat",
      sections: [
        {
          heading: "১. বাংলা ব্যাকরণের মূল অধ্যায়",
          heading_bn: "১. বাংলা ব্যাকরণের মূল অধ্যায়",
          body: `<ul>
            <li><strong>সন্ধি:</strong> বিদ্যা + আলয় = বিদ্যালয় (স্বরসন্ধি); গো + এষণা = গবেষণা; উৎ + চারণ = উচ্চারণ (ব্যঞ্জনসন্ধি)।</li>
            <li><strong>সমাস:</strong> সিংহাসন (মধ্যপদলোপী কর্মধারয়); হাতেখড়ি (অলুক বহুব্রীহি); পিতামাতা (দ্বন্দ্ব)।</li>
            <li><strong>কারক-বিভক্তি:</strong> 'তিলে তৈল আছে' (অধিকরণ); 'তিল থেকে তৈল হয়' / 'বাজার থেকে' (অপাদান)।</li>
            <li><strong>শুদ্ধ বানান ও বাগধারা:</strong> সমীচীন, মুহুর্মুহু; ডুমুরের ফুল (অদৃশ্য বস্তু), আকাশকুসুম (অলীক কল্পনা)।</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>সন্ধি:</strong> বিদ্যা + আলয় = বিদ্যালয় (স্বরসন্ধি); গো + এষণা = গবেষণা; উৎ + চারণ = উচ্চারণ (ব্যঞ্জনসন্ধি)।</li>
            <li><strong>সমাস:</strong> সিংহাসন (মধ্যপদলোপী কর্মধারয়); হাতেখড়ি (অলুক বহুব্রীহি); পিতামাতা (দ্বন্দ্ব)।</li>
            <li><strong>কারক-বিভক্তি:</strong> 'তিলে তৈল আছে' (অধিকরণ); 'তিল থেকে তৈল হয়' / 'বাজার থেকে' (অপাদান)।</li>
            <li><strong>শুদ্ধ বানান ও বাগধারা:</strong> সমীচীন, মুহুর্মুহু; ডুমুরের ফুল (অদৃশ্য বস্তু), আকাশকুসুম (অলীক কল্পনা)।</li>
          </ul>`
        },
        {
          heading: "২. প্রতিবেদন, সারাংশ ও বঙ্গানুবাদ",
          heading_bn: "২. প্রতিবেদন, সারাংশ ও বঙ্গানুবাদ",
          body: `<ul>
            <li><strong>প্রতিবেদন:</strong> শিরোনাম → <em>নিজস্ব সংবাদদাতা, স্থান, তারিখ:</em> → চলিত গদ্যে, নিরপেক্ষ ও তথ্যভিত্তিক।</li>
            <li><strong>সারাংশ:</strong> মূল অংশের ১/৩ অংশে, উপমা ও উদ্ধৃতি বর্জন করে শিরোনামসহ।</li>
            <li><strong>বঙ্গানুবাদ:</strong> ভাবানুবাদ করুন (আক্ষরিক নয়); কাল (Tense) ঠিক রাখুন।</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>প্রতিবেদন:</strong> শিরোনাম → <em>নিজস্ব সংবাদদাতা, স্থান, তারিখ:</em> → চলিত গদ্যে, নিরপেক্ষ ও তথ্যভিত্তিক।</li>
            <li><strong>সারাংশ:</strong> মূল অংশের ১/৩ অংশে, উপমা ও উদ্ধৃতি বর্জন করে শিরোনামসহ।</li>
            <li><strong>বঙ্গানুবাদ:</strong> ভাবানুবাদ করুন (আক্ষরিক নয়); কাল (Tense) ঠিক রাখুন।</li>
          </ul>`
        }
      ]
    }
  ]
};
