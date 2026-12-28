// WBPSC Comprehensive Bilingual Study Guide — Deep Exam-Ready Notes (EN + বাংলা)
// Covers WBPSC Clerkship, Miscellaneous, WBCS (Prelims & Mains), Food SI, ICDS & Gram Panchayat.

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
    },
    {
      id: "ido",
      name: "WBPSC IDO (Industrial Development Officer)",
      name_bn: "WBPSC আই.ডি.ও. (IDO)",
      qual: "Bachelor's Degree OR Diploma in Engineering / Technology / Handloom / Leather",
      qual_bn: "স্নাতক অথবা ইঞ্জিনিয়ারিং / টেকনোলজি / হ্যান্ডলুম / লেদার ডিপ্লোমা",
      stages: [
        { stage: "Written Screening (OMR MCQ)", marks: "100 Marks (100 Qs)", time: "90 Mins", neg: "-0.25 per wrong" },
        { stage: "Interview / Personality Test", marks: "15 Marks (Total 115)", time: "—", neg: "—" }
      ],
      focus: "Unique 7-part official syllabus (Advt. 15/2024): Mental Ability & Arithmetic (20), English (15), Environmental Issues & Renewable Energy (15), Physical Science (15), Industrial Scenario & Potential in WB (15), Industrial Safety & Pollution Control (10), and Elementary Computer Knowledge (10).",
      focus_bn: "IDO-এর ৭টি নির্ধারিত বিভাগ (Advt. 15/2024): রিজনিং ও পাটিগণিত (২০), ইংরেজি (১৫), পরিবেশ ও পুনর্নবীকরণযোগ্য শক্তি (১৫), ভৌতবিজ্ঞান (১৫), পশ্চিমবঙ্গের শিল্প পরিস্থিতি ও MSME সম্ভাবনা (১৫), শিল্প নিরাপত্তা ও দূষণ নিয়ন্ত্রণ (১০) এবং প্রাথমিক কম্পিউটার জ্ঞান (১০)।",
      modules: ["Reasoning", "Arithmetic", "IDO_Industry_Safety", "IDO_Environment", "Computer", "Science", "English"]
    }
  ],

  chapters: [
    // ==================== 1. HISTORY ====================
    {
      id: "History",
      title: "Indian History & Bengal National Movement",
      title_bn: "ভারতের ইতিহাস ও বাংলার স্বাধীনতা সংগ্রাম",
      examTag: "WBCS (50 Marks) • Clerkship • Misc • Food SI",
      sections: [
        {
          heading: "1. Indus Valley, Vedic Age, Buddhism & Jainism",
          heading_bn: "১. সিন্ধু সভ্যতা, বৈদিক যুগ, বৌদ্ধ ও জৈন ধর্ম",
          body: `<ul>
            <li><strong>Indus Valley Civilization (2500–1750 BCE):</strong>
              <ul>
                <li><em>Harappa</em> (Ravi river, Daya Ram Sahni, 1921) — Granaries, Mother Goddess, Coffin burial.</li>
                <li><em>Mohenjo-daro</em> (Indus river, R.D. Banerji, 1922) — Great Bath, Great Granary, Bronze Dancing Girl, Pashupati Seal.</li>
                <li><em>Lothal</em> (Bhogava, Gujarat) — Dockyard, rice husk, bead factory; <em>Kalibangan</em> (Rajasthan) — Ploughed field, fire altars, camel bones; <em>Dholavira</em> (UNESCO site) — Advanced water reservoirs.</li>
              </ul>
            </li>
            <li><strong>Vedic Age:</strong> <em>Rigveda</em> (oldest, 1028 hymns, 10 Mandalas; Gayatri Mantra in 3rd Mandala); <em>Samaveda</em> (Indian music); <em>Yajurveda</em> (sacrificial rituals); <em>Atharvaveda</em> (medicine &amp; charms). Battle of Ten Kings (<em>Dasarajna</em>) on river Parushni (Ravi).</li>
            <li><strong>Buddhism:</strong> Gautama Buddha (563–483 BCE) — Birth: Lumbini; Enlightenment: Bodh Gaya (Niranjana river); First Sermon (<em>Dharmachakrapravartana</em>): Sarnath; Mahaparinirvana: Kushinagar. <strong>4 Buddhist Councils:</strong> 1st Rajagriha (Ajatashatru), 2nd Vaishali (Kalasoka), 3rd Pataliputra (Ashoka), 4th Kashmir (Kanishka — split into Hinayana &amp; Mahayana).</li>
            <li><strong>Jainism:</strong> Rishabhadeva (1st Tirthankara), Parshvanatha (23rd), <strong>Vardhamana Mahavira</strong> (24th — born at Kundagrama, Nirvana at Pavapuri). <em>Triratna:</em> Right Faith, Right Knowledge, Right Conduct.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>সিন্ধু সভ্যতা (২৫০০–১৭৫০ খ্রিঃপূঃ):</strong> হরপ্পা (রাভি নদী, দয়ারাম সাহানি, ১৯২১ — শস্যাগার); মহেঞ্জোদারো (সিন্ধু, রাখালদাস বন্দ্যোপাধ্যায়, ১৯২২ — বৃহৎ স্নানাগার, ব্রোঞ্জের নর্তকী, পশুপতি সিলমোহর); <strong>লোথাল</strong> (গুজরাট — ডকইয়ার্ড); <strong>কালিবঙ্গান</strong> (রাজস্থান — লাঙল চষা জমি ও অগ্নিকুণ্ড); ধোলাবিরা (UNESCO — উন্নত জল সংরক্ষণ)।</li>
            <li><strong>বৈদিক যুগ:</strong> <em>ঋগ্বেদ</em> (প্রাচীনতম, ১০২৮টি স্তোত্র, ৩য় মণ্ডলে গায়ত্রী মন্ত্র); <em>সামবেদ</em> (সঙ্গীত); <em>যজুর্বেদ</em> (যজ্ঞবিধি); <em>অথর্ববেদ</em> (চিকিৎসা ও মন্ত্র)। দশরাজার যুদ্ধ পরুষ্ণী (রাভি) নদীর তীরে।</li>
            <li><strong>বৌদ্ধ ধর্ম:</strong> জন্ম লুম্বিনী, বোধিলাভ বোধগয়া, প্রথম ধর্মোপদেশ সারনাথ, মহাপরিনির্বাণ কুশীনগর। <strong>৪টি বৌদ্ধ সংগীতি:</strong> ১ম রাজগৃহ (অজাতশত্রু), ২য় বৈশালী (কালাশোক), ৩য় পাটলিপুত্র (অশোক), ৪র্থ কাশ্মীর (কনিষ্ক — হীনযান ও মহাযান বিভাজন)।</li>
            <li><strong>জৈন ধর্ম:</strong> ১ম তীর্থঙ্কর ঋষভদেব, ২৩তম পার্শ্বনাথ, ২৪তম <strong>বর্ধমান মহাবীর</strong> (জন্ম কুন্দগ্রাম, নির্বাণ পাবাপুরী)। ত্রিরত্ন: সম্যক দর্শন, সম্যক জ্ঞান, সম্যক চরিত্র।</li>
          </ul>`
        },
        {
          heading: "2. Mauryas, Guptas & Ancient Bengal Dynasties (Pala & Sena)",
          heading_bn: "২. মৌর্য, গুপ্ত ও বাংলার প্রাচীন রাজবংশ (পাল ও সেন)",
          body: `<ul>
            <li><strong>Mauryan Empire (322–185 BCE):</strong> Chandragupta Maurya (guided by Chanakya/Kautilya — <em>Arthashastra</em>; Greek envoy Megasthenes — <em>Indica</em>). <strong>Ashoka</strong>: Kalinga War (261 BCE, 13th Rock Edict); Brahmi &amp; Kharoshthi deciphered by <strong>James Prinsep (1837)</strong>.</li>
            <li><strong>Gupta Golden Age:</strong> Samudragupta (<em>Napoleon of India</em>, Allahabad Pillar Inscription by Harishena). Chandragupta II (<em>Vikramaditya</em>, Chinese pilgrim Fa-Hien visited, Navaratnas incl. Kalidasa — <em>Abhijnanasakuntalam</em>). Kumaragupta founded <strong>Nalanda University</strong>.</li>
            <li><strong>Ancient Bengal:</strong>
              <ul>
                <li><strong>Shashanka</strong> (Gauda ruler, capital Karnasuvarna, contemporary of Harshavardhana).</li>
                <li><strong>Pala Dynasty:</strong> Founded by <strong>Gopala</strong> (750 CE, ended <em>Matsyanyaya</em>). <strong>Dharmapala</strong> founded Vikramashila &amp; Somapura Mahavihara. <strong>Devapala</strong> expanded empire. Kaivarta Revolt (Divya) suppressed by Ramapala (<em>Ramacharita</em> by Sandhyakar Nandi). Atish Dipankara was the famous Buddhist scholar.</li>
                <li><strong>Sena Dynasty:</strong> Vijayasena, Ballalasena (<em>Dan-sagara</em>, <em>Adbhut-sagara</em>), <strong>Lakshmanasena</strong> (court poets: Jayadeva — <em>Gita Govinda</em>, Dhoyi — <em>Pavanaduta</em>). Bakhtiyar Khalji invaded Nadia c. 1204.</li>
              </ul>
            </li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>মৌর্য সাম্রাজ্য:</strong> চন্দ্রগুপ্ত মৌর্য (কৌটিল্য — <em>অর্থশাস্ত্র</em>; মেগাস্থিনিস — <em>ইন্ডিকা</em>)। <strong>অশোক</strong>: কলিঙ্গ যুদ্ধ (২৬১ খ্রিঃপূঃ, ১৩তম শিলালিপি)। ব্রাহ্মী লিপির পাঠোদ্ধার করেন <strong>জেমস প্রিন্সেপ (১৮৩৭)</strong>।</li>
            <li><strong>গুপ্ত যুগ:</strong> সমুদ্রগুপ্ত (ভারতের নেপোলিয়ন, এলাহাবাদ প্রশস্তি — হরিষেণ)। দ্বিতীয় চন্দ্রগুপ্ত (বিক্রমাদিত্য, ফা-হিয়েন, কালিদাস)। কুমারগুপ্ত <strong>নালন্দা বিশ্ববিদ্যালয়</strong> প্রতিষ্ঠা করেন।</li>
            <li><strong>প্রাচীন বাংলা:</strong> <strong>শশাঙ্ক</strong> (গৌড়রাজ, রাজধানী কর্ণসুবর্ণ)। <strong>পাল বংশ:</strong> গোপাল (৭৫০ খ্রিঃ, মাৎস্যন্যায়ের অবসান), ধর্মপাল (বিক্রমশিলা ও সোমপুর মহাবিহার), রামপাল (সন্ধ্যাকর নন্দীর <em>রামচরিত</em> — কৈবর্ত বিদ্রোহ)। <strong>সেন বংশ:</strong> বল্লালসেন (দানসাগর, অদ্ভুতসাগর), লক্ষ্মণসেন (জয়দেব — <em>গীতগোবিন্দ</em>)। ১২০৪ সালে বখতিয়ার খলজি নদীয়া আক্রমণ করেন।</li>
          </ul>`
        },
        {
          heading: "3. Medieval India: Delhi Sultanate, Bengal Sultanate & Mughals",
          heading_bn: "৩. মধ্যযুগ: দিল্লি সুলতানি, বাংলার সুলতান ও মুঘল সাম্রাজ্য",
          body: `<table class="pattern-table">
            <thead><tr><th>Dynasty / Ruler</th><th>Key Contributions &amp; Exam Facts</th></tr></thead>
            <tbody>
              <tr><td><strong>Slave Dynasty</strong></td><td>Qutb-ud-din Aibak (started Qutub Minar); Iltutmish (<em>Iqta</em>, <em>Tanka &amp; Jital</em>); Balban (<em>Sijda &amp; Paibos</em>, Blood &amp; Iron).</td></tr>
              <tr><td><strong>Alauddin Khalji</strong></td><td>Market price control, <em>Dagh &amp; Chehra</em>, Alai Darwaza; poet Amir Khusrau.</td></tr>
              <tr><td><strong>Tughlaq Dynasty</strong></td><td>Muhammad bin Tughlaq (Capital Delhi→Daulatabad, token currency, Ibn Battuta); Firoz Shah Tughlaq (canals, <em>Diwan-i-Khairat</em>).</td></tr>
              <tr><td><strong>Bengal Sultanate</strong></td><td><strong>Shamsuddin Ilyas Shah</strong> (united Bengal 1342); <strong>Alauddin Hussain Shah</strong> (Golden Age of Bengali literature, contemporary of <strong>Sri Chaitanya</strong>).</td></tr>
              <tr><td><strong>Babur &amp; Sher Shah</strong></td><td>Babur: 1st Panipat (1526), Khanwa (1527), Chanderi (1528), Ghaghra (1529). Sher Shah: GT Road, <em>Rupiya</em>, <em>Patta &amp; Kabuliyat</em>.</td></tr>
              <tr><td><strong>Akbar (1556–1605)</strong></td><td>2nd Panipat (1556), <em>Din-i-Ilahi</em> (1582), Mansabdari, Todar Mal's Zabti/Dahsala, Abul Fazl (<em>Akbarnama, Ain-i-Akbari</em>).</td></tr>
              <tr><td><strong>Marathas (Shivaji)</strong></td><td>Coronation at Raigarh (1674); Treaty of Purandar (1665); <em>Ashtapradhan</em> council; <em>Chauth &amp; Sardeshmukhi</em> taxes.</td></tr>
            </tbody>
          </table>`,
          body_bn: `<table class="pattern-table">
            <thead><tr><th>রাজবংশ / শাসক</th><th>প্রধান অবদান ও গুরুত্বপূর্ণ তথ্য</th></tr></thead>
            <tbody>
              <tr><td><strong>দাস বংশ</strong></td><td>কুতুবউদ্দিন আইবক (কুতুব মিনার); ইলতুৎমিশ (<em>ইক্তা</em>, তঙ্কা ও জিতল); বলবন (<em>সিজদা ও পাইবস</em>)।</td></tr>
              <tr><td><strong>আলাউদ্দিন খলজি</strong></td><td>বাজার দর নিয়ন্ত্রণ, <em>দাগ ও চেহরা</em> প্রথা; সভাকবি আমির খসরু।</td></tr>
              <tr><td><strong>তুঘলক বংশ</strong></td><td>মহম্মদ বিন তুঘলক (রাজধানী দৌলতাবাদে স্থানান্তর, তামার মুদ্রা, ইবন বতুতা); ফিরোজ শাহ তুঘলক (খাল খনন, <em>দেওয়ান-ই-খয়রাত</em>)।</td></tr>
              <tr><td><strong>বাংলার সুলতানি</strong></td><td><strong>ইলিয়াস শাহ</strong> (১৩৪২-এ বাংলা ঐক্যবদ্ধ করেন); <strong>আলাউদ্দিন হুসেন শাহ</strong> (শ্রীচৈতন্য মহাপ্রভুর সমসাময়িক, বাংলা সাহিত্যের স্বর্ণযুগ)।</td></tr>
              <tr><td><strong>বাবর ও শেরশাহ</strong></td><td>পানিপথের ১ম যুদ্ধ (১৫২৬), খানুয়া (১৫২৭), চান্দেরি (১৫২৮), ঘর্ঘরা (১৫২৯)। শেরশাহ: গ্র্যান্ড ট্রাঙ্ক রোড, <em>রূপিয়া</em>, <em>পাট্টা ও কবুলিয়ত</em>।</td></tr>
              <tr><td><strong>আকবর</strong></td><td>পানিপথের ২য় যুদ্ধ (১৫৫৬), <em>দীন-ই-ইলাহী</em> (১৫৮২), মনসবদারি, টোডরমলের জাবতি/দহসালা, আবুল ফজলের <em>আইন-ই-আকবরী</em>।</td></tr>
              <tr><td><strong>শিবাজি</strong></td><td>রাজ্যাভিষেক রায়গড় (১৬৭৪); পুরন্দরের সন্ধি (১৬৬৫); <em>অষ্টপ্রধান</em>; <em>চৌথ ও সরদেশমুখী</em> কর।</td></tr>
            </tbody>
          </table>`
        },
        {
          heading: "4. British Expansion, Governor-Generals & Peasant Revolts",
          heading_bn: "৪. ব্রিটিশ শাসন, গভর্নর-জেনারেল ও কৃষক/উপজাতি বিদ্রোহ",
          body: `<ul>
            <li><strong>Key Battles:</strong> Plassey (23 June 1757 — Clive vs Siraj-ud-Daulah); Buxar (22 Oct 1764 — Hector Munro vs Mir Qasim, Shuja-ud-Daula &amp; Shah Alam II) → Treaty of Allahabad (1765) → Dual Government by Clive.</li>
            <li><strong>Important Governor-Generals / Viceroys:</strong>
              <ul>
                <li><em>Warren Hastings:</em> 1st GG of Bengal (Regulating Act 1773); abolished Dual Govt (1772).</li>
                <li><em>Lord Cornwallis:</em> Permanent Settlement in Bengal (1793); Civil Services.</li>
                <li><em>Lord Wellesley:</em> Subsidiary Alliance (1798).</li>
                <li><em>Lord William Bentinck:</em> 1st GG of India; Abolition of Sati (1829) with Raja Rammohan Roy.</li>
                <li><em>Lord Dalhousie:</em> Doctrine of Lapse; First Railway (1853 Bombay–Thane); Widow Remarriage Act (1856) with Vidyasagar.</li>
                <li><em>Lord Canning:</em> Revolt of 1857; 1st Viceroy (1858).</li>
                <li><em>Lord Ripon:</em> Father of Local Self-Government; repealed Vernacular Press Act (1882); Hunter Commission.</li>
                <li><em>Lord Curzon:</em> Partition of Bengal (1905); Ancient Monuments Preservation Act.</li>
              </ul>
            </li>
            <li><strong>Revolts in Bengal:</strong> Sannyasi-Fakir Rebellion (<em>Anandamath</em>), Santhal Hul (1855–56, Sidhu &amp; Kanhu), Indigo Revolt (1859–60, <em>Nil Darpan</em> by Dinabandhu Mitra), Munda Ulgulan (1899–1900, Birsa Munda), Tebhaga Movement (1946–47, sharecroppers).</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>প্রধান যুদ্ধ:</strong> পলাশী (২৩ জুন ১৭৫৭ — ক্লাইভ বনাম সিরাজউদ্দৌলা); বক্সার (২২ অক্টোবর ১৭৬৪) → এলাহাবাদের সন্ধি (১৭৬৫) → দ্বৈত শাসন প্রবর্তন।</li>
            <li><strong>গভর্নর-জেনারেল / ভাইসরয়:</strong> ওয়ারেন হেস্টিংস (বাংলার ১ম গভর্নর-জেনারেল); কর্নওয়ালিস (চিরস্থায়ী বন্দোবস্ত ১৭৯৩); ওয়েলেসলি (অধীনতামূলক মিত্রতা ১৭৯৮); বেন্টিঙ্ক (ভারতের ১ম GG, সতীদাহ রদ ১৮২৯); ডালহৌসি (স্বত্ববিলোপ নীতি, রেল ১৮৫৩, বিধবাবিবাহ ১৮৫৬); ক্যানিং (১৮৫৭ মহাবিদ্রোহ, ১ম ভাইসরয়); রিপন (স্থানীয় স্বায়ত্তশাসনের জনক, ভার্নাকুলার প্রেস অ্যাক্ট বাতিল ১৮৮২); কার্জন (বঙ্গভঙ্গ ১৯০৫)।</li>
            <li><strong>বাংলার বিদ্রোহ:</strong> সন্ন্যাসী-ফকির বিদ্রোহ (<em>আনন্দমঠ</em>), সাঁওতাল হুল (১৮৫৫–৫৬, সিধু ও কানহু), নীল বিদ্রোহ (১৮৫৯–৬০, দীনবন্ধু মিত্রের <em>নীলদর্পণ</em>), মুন্ডা উলগুলান (বিরসা মুন্ডা), তেভাগা আন্দোলন (১৯৪৬–৪৭)।</li>
          </ul>`
        },
        {
          heading: "5. Bengal Renaissance & Indian National Movement (1885–1947)",
          heading_bn: "৫. বাংলার নবজাগরণ ও ভারতের স্বাধীনতা সংগ্রাম (১৮৮৫–১৯৪৭)",
          body: `<ul>
            <li><strong>Bengal Renaissance:</strong> Raja Rammohan Roy (Atmiya Sabha 1815, Brahmo Samaj 1828, <em>Sambad Kaumudi</em>); Derozio (Young Bengal); Ishwar Chandra Vidyasagar (<em>Barnaparichay</em>); Swami Vivekananda (Ramakrishna Mission 1897, Chicago 1893); Asiatic Society of Bengal (Sir William Jones, 1784).</li>
            <li><strong>Early Nationalism &amp; Revolutionaries:</strong> Indian Association (1876, Surendranath Banerjee); INC (1885, 1st President <strong>W.C. Bonnerjee</strong>); Partition of Bengal (16 Oct 1905); Surat Split (1907); Anushilan Samiti (1902, Pramathanath Mitra); Khudiram Bose &amp; Prafulla Chaki (1908); Capital Calcutta → Delhi (1911); Bagha Jatin (Balasore 1915).</li>
            <li><strong>Gandhian Era &amp; Netaji:</strong> Champaran (1917), Kheda &amp; Ahmedabad (1918), Rowlatt &amp; Jallianwala Bagh (13 Apr 1919), Non-Cooperation (1920–22, Chauri Chaura), Swaraj Party (1923, C.R. Das &amp; Motilal Nehru), Lahore Purna Swaraj (1929, Nehru), Dandi March (12 Mar–6 Apr 1930), <strong>Chittagong Armoury Raid</strong> (1930, Surya Sen), <strong>Writers' Building</strong> (Dec 1930, Binoy-Badal-Dinesh), Poona Pact (1932), <strong>Subhas Chandra Bose</strong> (Haripura 1938, Tripuri 1939, Forward Bloc 1939, INA), Quit India (8 Aug 1942, Matangini Hazra), Cabinet Mission (1946), Independence (15 Aug 1947; PM Clement Attlee).</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>বাংলার নবজাগরণ:</strong> রামমোহন রায় (আত্মীয় সভা ১৮১৫, ব্রাহ্মসমাজ ১৮২৮); ডিরোজিও (নব্যবঙ্গ); বিদ্যাসাগর (বর্ণপরিচয়); বিবেকানন্দ (রামকৃষ্ণ মিশন ১৮৯৭); এশিয়াটিক সোসাইটি (উইলিয়াম জোন্স, ১৭৮৪)।</li>
            <li><strong>বিপ্লবী আন্দোলন:</strong> ভারত সভা (১৮৭৬); কংগ্রেস (১৮৮৫, সভাপতি উমেশচন্দ্র বন্দ্যোপাধ্যায়); বঙ্গভঙ্গ (১৬ অক্টোবর ১৯০৫); সুরাট বিভাজন (১৯০৭); অনুশীলন সমিতি (১৯০২); ক্ষুদিরাম বসু (১৯০৮); রাজধানী দিল্লিতে স্থানান্তর (১৯১১); বাঘা যতীন (১৯১৫)।</li>
            <li><strong>গান্ধীযুগ ও নেতাজি:</strong> চম্পারণ (১৯১৭), জালিয়ানওয়ালাবাগ (১৯১৯), অসহযোগ (১৯২০–২২), স্বরাজ্য দল (১৯২৩), লাহোর পূর্ণ স্বরাজ (১৯২৯), ডান্ডি অভিযান (১৯৩০), <strong>চট্টগ্রাম অস্ত্রাগার লুণ্ঠন</strong> (সূর্য সেন, ১৯৩০), <strong>রাইটার্স বিল্ডিং</strong> (বিনয়-বাদল-দীনেশ, ১৯৩০), পুনা চুক্তি (১৯৩২), <strong>সুভাষচন্দ্র বসু</strong> (হরিপুরা ১৯৩৮, ত্রিপুরী ১৯৩৯, ফরওয়ার্ড ব্লক, আজাদ হিন্দ ফৌজ), ভারত ছাড়ো (১৯৪২, মাতঙ্গিনী হাজরা), স্বাধীনতা (১৫ আগস্ট ১৯৪৭)।</li>
          </ul>`
        }
      ]
    },

    // ==================== 2. GEOGRAPHY ====================
    {
      id: "Geography",
      title: "Geography of India & West Bengal",
      title_bn: "ভারত ও পশ্চিমবঙ্গের ভূগোল",
      examTag: "WBCS • Clerkship • Misc • Food SI",
      sections: [
        {
          heading: "1. Indian Physiography, Passes & Highest Peaks",
          heading_bn: "১. ভারতের ভূপ্রকৃতি, গিরিপথ ও সর্বোচ্চ শৃঙ্গ",
          body: `<ul>
            <li><strong>Location &amp; IST:</strong> 8°4'N to 37°6'N; 68°7'E to 97°25'E. Standard Meridian: <strong>82°30'E</strong> (Mirzapur, UP; passes through UP, MP, Chhattisgarh, Odisha, AP — 5h 30m ahead of GMT).</li>
            <li><strong>Coastline &amp; Borders:</strong> Longest coastline: <strong>Gujarat</strong> (~1,214 km). Longest land border: <strong>Bangladesh</strong> (4,096 km). Tropic of Cancer passes through <strong>8 states</strong> (Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura, Mizoram).</li>
            <li><strong>Important Mountain Passes:</strong> Banihal (Jawahar Tunnel), Zoji La (Srinagar–Leh), Shipki La (Himachal, Sutlej enters), Rohtang (Atal Tunnel), <strong>Nathu La &amp; Jelep La</strong> (Sikkim–Tibet), Bomdi La (Arunachal), Pal Ghat (Western Ghats).</li>
            <li><strong>Peaks:</strong> India (overall): K2 (8611 m); Undisputed: <strong>Kanchenjunga</strong> (8586 m, Sikkim). South India: <strong>Anamudi</strong> (2695 m); Nilgiris: Doddabetta; Aravalli: <strong>Guru Shikhar</strong>.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>অবস্থান ও প্রমাণ সময়:</strong> ৮২°৩০' পূর্ব (মির্জাপুর, উত্তরপ্রদেশ; GMT থেকে ৫ ঘণ্টা ৩০ মিনিট এগিয়ে)।</li>
            <li><strong>উপকূল ও সীমানা:</strong> দীর্ঘতম উপকূল <strong>গুজরাট</strong>; দীর্ঘতম স্থলসীমানা <strong>বাংলাদেশ</strong> (৪,০৯৬ কিমি)। কর্কটক্রান্তি রেখা <strong>৮টি রাজ্য</strong> (গুজরাট, রাজস্থান, মধ্যপ্রদেশ, ছত্তিশগড়, ঝাড়খণ্ড, পশ্চিমবঙ্গ, ত্রিপুরা, মিজোরাম)-এর উপর দিয়ে গেছে।</li>
            <li><strong>গুরুত্বপূর্ণ গিরিপথ:</strong> বানিহাল, জোজি লা (শ্রীনগর–লেহ), শিপকি লা, রোহতাং (অটল টানেল), <strong>নাথু লা ও জেলেপ লা</strong> (সিকিম), বোমডি লা (অরুণাচল), পালঘাট।</li>
            <li><strong>সর্বোচ্চ শৃঙ্গ:</strong> K2 (৮৬১১ মি), <strong>কাঞ্চনজঙ্ঘা</strong> (৮৫৮৬ মি, সিকিম)। দক্ষিণ ভারত: <strong>আনাইমুদি</strong>; নীলগিরি: দোদাবেত্তা; আরাবল্লি: <strong>গুরুশিখর</strong>।</li>
          </ul>`
        },
        {
          heading: "2. Indian River Systems, Dams & Lakes",
          heading_bn: "২. ভারতের নদনদী, বাঁধ ও হ্রদ",
          body: `<ul>
            <li><strong>Himalayan Rivers:</strong> <em>Ganga:</em> Bhagirathi + Alaknanda meet at <strong>Devprayag</strong>. <em>Brahmaputra:</em> Tsangpo (Tibet) → Dihang (Arunachal) → Brahmaputra (Assam; Majuli = largest river island) → Jamuna (Bangladesh).</li>
            <li><strong>Peninsular Rivers:</strong> East-flowing (deltas): Mahanadi (<strong>Hirakud Dam</strong>), <strong>Godavari</strong> (<em>Dakshin Ganga</em>, longest peninsular river), Krishna (Nagarjuna Sagar), Kaveri (Shivanasamudra Falls). West-flowing (estuaries): Narmada (rift valley, Dhuandhar Falls), Tapi, <strong>Mahi</strong> (crosses Tropic of Cancer twice), Luni (inland drainage).</li>
            <li><strong>Major Lakes:</strong> <strong>Chilika</strong> (Odisha — largest brackish lagoon), <strong>Wular</strong> (J&amp;K — largest freshwater), <strong>Loktak</strong> (Manipur — floating Keibul Lamjao NP), Sambhar (Rajasthan — saltwater), Pulicat (AP/TN).</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>হিমালয়ের নদী:</strong> ভাগীরথী + অলকানন্দা মিলিত হয়েছে <strong>দেবপ্রয়াগে</strong>। ব্রহ্মপুত্র: তিব্বতে সাংপো → অরুণাচলে দিহং → অসমে ব্রহ্মপুত্র (মাজুলী বৃহত্তম নদীদ্বীপ) → বাংলাদেশে যমুনা।</li>
            <li><strong>উপদ্বীপীয় নদী:</strong> পূর্ববাহিনী: মহানদী (<strong>হীরাকুঁদ বাঁধ</strong>), <strong>গোদাবরী</strong> (দক্ষিণ গঙ্গা), কৃষ্ণা (নাগার্জুন সাগর), কাবেরী। পশ্চিমবাহিনী: নর্মদা (গ্রস্ত উপত্যকা), তাপ্তি, <strong>মাহি</strong> (কর্কটক্রান্তি রেখাকে দুবার ছেদ), লুনি (অন্তর্বাহিনী)।</li>
            <li><strong>প্রধান হ্রদ:</strong> <strong>চিল্কা</strong> (ওড়িশা — বৃহত্তম লবণাক্ত উপহ্রদ), <strong>উলার</strong> (বৃহত্তম মিষ্টি জল), <strong>লোকটাক</strong> (মণিপুর — ভাসমান জাতীয় উদ্যান কেইবুল লামজাও), সম্বর (রাজস্থান)।</li>
          </ul>`
        },
        {
          heading: "3. Soils, Climate, Agriculture & Steel Plants",
          heading_bn: "৩. মাটি, জলবায়ু, কৃষি ও লৌহ-ইস্পাত শিল্প",
          body: `<ul>
            <li><strong>Soils of India:</strong> Alluvial (~43%, Khadar = new, Bhangar = old); Black/Regur (cotton, Deccan Trap); Red (iron oxide); Laterite (leaching, tea/cashew/coffee).</li>
            <li><strong>Monsoon:</strong> SW Monsoon hits Kerala (~1 June). Retreating / NE Monsoon (Oct–Nov) brings rain to the <strong>Coromandel Coast (Tamil Nadu)</strong>.</li>
            <li><strong>Iron &amp; Steel Plants (2nd Five-Year Plan):</strong> <strong>Durgapur (WB)</strong> = UK; <strong>Rourkela (Odisha)</strong> = Germany; <strong>Bhilai (Chhattisgarh)</strong> &amp; <strong>Bokaro (Jharkhand)</strong> = USSR; TISCO (Jamshedpur, 1907, private).</li>
            <li><strong>Agricultural Crops:</strong> <em>Kharif</em> (Monsoon: rice/Aman, cotton, jute); <em>Rabi</em> (Winter: wheat, mustard, barley); <em>Zaid</em> (Summer: watermelon, cucumber).</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>ভারতের মাটি:</strong> পলিমাটি (~৪৩%, খাদার = নতুন, ভাঙর = পুরনো); কৃষ্ণমৃত্তিকা/রেগুর (তুলা); লাল মাটি; ল্যাটেরাইট মাটি (চা, কফি, কাজু)।</li>
            <li><strong>মৌসুমি বায়ু:</strong> দক্ষিণ-পশ্চিম মৌসুমি বায়ু কেরালায় ঢোকে ~১ জুন। প্রত্যাবর্তনকারী মৌসুমি বায়ুতে <strong>করমণ্ডল উপকূলে (তামিলনাড়ু)</strong> শীতকালে বৃষ্টি হয়।</li>
            <li><strong>ইস্পাত কারখানা:</strong> <strong>দুর্গাপুর</strong> = ব্রিটেন; <strong>রাউরকেলা</strong> = জার্মানি; <strong>ভিলাই ও বোকারো</strong> = সোভিয়েত ইউনিয়ন; TISCO (জামশেদপুর, ১৯০৭)।</li>
            <li><strong>ফসলের ধরন:</strong> খারিফ (বর্ষা: আমন ধান, পাট, তুলা); রবি (শীত: গম, সর্ষে, ছোলা); জায়িদ (গ্রীষ্ম: তরমুজ, শসা)।</li>
          </ul>`
        },
        {
          heading: "4. West Bengal Geography: Districts, Rivers & National Parks",
          heading_bn: "৪. পশ্চিমবঙ্গের ভূগোল: জেলা, নদনদী ও জাতীয় উদ্যান",
          body: `<ul>
            <li><strong>Boundaries &amp; Districts:</strong> Area 88,752 sq km; <strong>23 Districts</strong> (Largest: South 24 Parganas; Smallest: Kolkata; Highest literacy 2011: Purba Medinipur). International borders: <strong>Bangladesh (longest), Nepal, Bhutan</strong>. State borders (5): Odisha, Jharkhand, Bihar, Sikkim, Assam.</li>
            <li><strong>Tropic of Cancer:</strong> Passes through <strong>Purulia, Bankura, Purba Bardhaman, Paschim Bardhaman, Nadia</strong>.</li>
            <li><strong>Physiography &amp; Peaks:</strong> Highest peak of WB: <strong>Sandakphu (3,636 m, Singalila Ridge)</strong>. Western Plateau: Ayodhya Hills (<strong>Gorgaburu</strong>, Purulia), Susunia &amp; Biharinath (Bankura). Wettest place: <strong>Buxaduar</strong> (Alipurduar).</li>
            <li><strong>WB Rivers:</strong> Snow-fed North Bengal: <strong>Teesta</strong> (Zemu Glacier; divides Terai west &amp; Dooars east), Torsa, Jaldhaka, Mahananda. Rain-fed South Bengal: <strong>Damodar</strong> (<em>Sorrow of Bengal</em>, DVC 1948), Mayurakshi (<strong>Massanjore Dam</strong>), Kangsabati (Mukutmanipur Dam, Bankura), Rupnarayan (joins Hooghly near Diamond Harbour). Tidal Sundarbans: Matla, Bidyadhari, Gosaba.</li>
            <li><strong>6 National Parks of WB:</strong> 1) Sundarbans NP (South 24 Pgs), 2) Gorumara NP (Jalpaiguri — Rhino), 3) Jaldapara NP (Alipurduar — Rhino), 4) Buxa NP/TR (Alipurduar), 5) Singalila NP (Darjeeling — <strong>Red Panda</strong>), 6) Neora Valley NP (Kalimpong — Red Panda).</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>সীমানা ও জেলা:</strong> ক্ষেত্রফল ৮৮,৭৫২ বর্গকিমি; <strong>২৩টি জেলা</strong> (বৃহত্তম: দক্ষিণ ২৪ পরগনা; ক্ষুদ্রতম: কলকাতা; সর্বোচ্চ সাক্ষরতা: পূর্ব মেদিনীপুর)। ৩টি দেশ (বাংলাদেশ দীর্ঘতম, নেপাল, ভুটান) ও ৫টি রাজ্য (ওড়িশা, ঝাড়খণ্ড, বিহার, সিকিম, অসম)।</li>
            <li><strong>কর্কটক্রান্তি রেখা:</strong> পুরুলিয়া, বাঁকুড়া, পূর্ব ও পশ্চিম বর্ধমান, নদিয়া।</li>
            <li><strong>শৃঙ্গ ও বৃষ্টিপাত:</strong> সর্বোচ্চ শৃঙ্গ <strong>সান্দাকফু (৩,৬৩৬ মি)</strong>। পুরুলিয়ায় অযোধ্যা পাহাড় (<strong>গোর্গাবুরু</strong>), বাঁকুড়ায় শুশুনিয়া ও বিহারীনাথ। সর্বাধিক বৃষ্টিপাত <strong>বক্সাদুয়ার</strong> (আলিপুরদুয়ার)।</li>
            <li><strong>নদনদী:</strong> উত্তরবঙ্গ: <strong>তিস্তা</strong> (জেমু হিমবাহ; তরাই ও ডুয়ার্সকে ভাগ করেছে), তোর্ষা, জলঢাকা, মহানন্দা। দক্ষিণবঙ্গ: <strong>দামোদর</strong> (DVC ১৯৪৮), ময়ূরাক্ষী (<strong>ম্যাসাঞ্জোর বাঁধ</strong>), কংসাবতী (মুকুটমণিপুর), রূপনারায়ণ। সুন্দরবন (জোয়ার-ভাটার নদী): মাতলা, বিদ্যাধরী, গোসাবা।</li>
            <li><strong>৬টি জাতীয় উদ্যান:</strong> সুন্দরবন, গরুমারা (জলপাইগুড়ি), জলদাপাড়া ও বক্সা (আলিপুরদুয়ার), সিঙ্গালীলা (দার্জিলিং — রেড পান্ডা), নেওড়া ভ্যালি (কালিম্পং)।</li>
          </ul>`
        }
      ]
    },

    // ==================== 3. POLITY & ECONOMY ====================
    {
      id: "Polity",
      title: "Indian Polity & Economy",
      title_bn: "ভারতীয় সংবিধান ও অর্থনীতি",
      examTag: "WBCS • Misc • Clerkship • Panchayat",
      sections: [
        {
          heading: "1. Making of Constitution, Borrowed Features & Schedules",
          heading_bn: "১. সংবিধান রচনা, ধার করা বৈশিষ্ট্য ও তফসিলসমূহ",
          body: `<ul>
            <li><strong>Constituent Assembly:</strong> Formed under Cabinet Mission (1946). 1st meeting: 9 Dec 1946 (Temp President: Dr. Sachchidananda Sinha); Permanent: <strong>Dr. Rajendra Prasad</strong>. Drafting Committee Chairman: <strong>Dr. B.R. Ambedkar</strong>. Constitutional Advisor: B.N. Rau. Adopted: <strong>26 Nov 1949</strong>; Enforced: <strong>26 Jan 1950</strong>.</li>
            <li><strong>Borrowed Features:</strong> <em>UK:</em> Parliamentary govt, Single Citizenship, Writs; <em>USA:</em> Fundamental Rights, Judicial Review, Impeachment; <em>Ireland:</em> DPSP; <em>Canada:</em> Strong Centre, Residuary powers; <em>Australia:</em> Concurrent List, Joint Sitting; <em>USSR:</em> Fundamental Duties, Five-Year Plans; <em>South Africa:</em> Amendment (Art. 368).</li>
            <li><strong>Key Schedules:</strong> 7th (Union/State/Concurrent Lists), 8th (<strong>22 Official Languages</strong>), 10th (Anti-Defection, 52nd Amend 1985), 11th (Panchayats, 29 subjects), 12th (Municipalities, 18 subjects).</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>গণপরিষদ:</strong> ক্যাবিনেট মিশন (১৯৪৬) দ্বারা গঠিত। প্রথম সভাপতি (অস্থায়ী): সচ্চিদানন্দ সিনহা; স্থায়ী: <strong>ড. রাজেন্দ্র প্রসাদ</strong>। খসড়া কমিটির চেয়ারম্যান: <strong>ড. বি. আর. আম্বেদকর</strong>। গৃহীত: ২৬ নভেম্বর ১৯৪৯; কার্যকর: ২৬ জানুয়ারি ১৯৫০।</li>
            <li><strong>ধার করা বৈশিষ্ট্য:</strong> ব্রিটেন (সংসদীয় ব্যবস্থা, একক নাগরিকত্ব), আমেরিকা (মৌলিক অধিকার, বিচার বিভাগীয় পর্যালোচনা), আয়ারল্যান্ড (DPSP), কানাডা (শক্তিশালী কেন্দ্র), অস্ট্রেলিয়া (যুগ্ম তালিকা, যৌথ অধিবেশন), সোভিয়েত (মৌলিক কর্তব্য), দক্ষিণ আফ্রিকা (সংশোধন)।</li>
            <li><strong>গুরুত্বপূর্ণ তফসিল:</strong> ৭ম (তিনটি তালিকা), ৮ম (<strong>২২টি ভাষা</strong>), ১০ম (দলত্যাগ বিরোধী আইন), ১১শ (পঞ্চায়েত), ১২শ (পুরসভা)।</li>
          </ul>`
        },
        {
          heading: "2. Fundamental Rights, DPSP, Duties & Writs",
          heading_bn: "২. মৌলিক অধিকার, নির্দেশমূলক নীতি, কর্তব্য ও লেখ (Writs)",
          body: `<table class="pattern-table">
            <thead><tr><th>Article</th><th>Subject / Exam Fact</th></tr></thead>
            <tbody>
              <tr><td><strong>Art. 14 / 17 / 18</strong></td><td>Equality before law / Abolition of Untouchability / Abolition of Titles.</td></tr>
              <tr><td><strong>Art. 21 / 21A</strong></td><td>Life &amp; Personal Liberty / <strong>Right to Education (6–14 yrs)</strong>, 86th Amend 2002.</td></tr>
              <tr><td><strong>Art. 24</strong></td><td>Prohibition of child labour below 14 years.</td></tr>
              <tr><td><strong>Art. 32 / 226</strong></td><td>Constitutional Remedies (SC Writs — <em>Heart &amp; Soul</em>) / High Court Writs.</td></tr>
              <tr><td><strong>Art. 40 / 44 / 50</strong></td><td>Village Panchayats / Uniform Civil Code / Separation of Judiciary &amp; Executive.</td></tr>
              <tr><td><strong>Art. 51A</strong></td><td><strong>11 Fundamental Duties</strong> (Swaran Singh Committee, 42nd Amend 1976).</td></tr>
            </tbody>
          </table>
          <p><strong>5 Writs:</strong> <em>Habeas Corpus</em> (produce the body), <em>Mandamus</em> (we command), <em>Prohibition</em>, <em>Certiorari</em>, <em>Quo Warranto</em> (by what authority).</p>`,
          body_bn: `<table class="pattern-table">
            <thead><tr><th>ধারা</th><th>বিষয়বস্তু</th></tr></thead>
            <tbody>
              <tr><td><strong>১৪ / ১৭ / ১৮</strong></td><td>আইনের দৃষ্টিতে সাম্য / অস্পৃশ্যতা দূরীকরণ / উপাধি বিলোপ।</td></tr>
              <tr><td><strong>২১ / ২১ক</strong></td><td>জীবনের অধিকার / <strong>শিক্ষার অধিকার (৬–১৪ বছর)</strong>, ৮৬তম সংশোধনী ২০০২।</td></tr>
              <tr><td><strong>২৪</strong></td><td>১৪ বছরের কম বয়সী শিশুশ্রম নিষিদ্ধ।</td></tr>
              <tr><td><strong>৩২ / ২২৬</strong></td><td>সুপ্রিম কোর্টের লেখ জারি (<em>হৃদয় ও আত্মা</em>) / হাইকোর্টের লেখ জারি।</td></tr>
              <tr><td><strong>৪০ / ৪৪ / ৫০</strong></td><td>গ্রাম পঞ্চায়েত / অভিন্ন দেওয়ানি বিধি / বিচার ও শাসনবিভাগ পৃথকীকরণ।</td></tr>
              <tr><td><strong>৫১ক</strong></td><td><strong>১১টি মৌলিক কর্তব্য</strong> (সরণ সিং কমিটি, ৪২তম সংশোধনী ১৯৭৬)।</td></tr>
            </tbody>
          </table>`
        },
        {
          heading: "3. Parliament, Executive, Panchayati Raj & Key Amendments",
          heading_bn: "৩. সংসদ, রাষ্ট্রপতি, পঞ্চায়েতি রাজ ও প্রধান সংশোধনী",
          body: `<ul>
            <li><strong>Minimum Ages:</strong> Panchayat = <strong>21</strong> | Lok Sabha = <strong>25</strong> | Rajya Sabha = <strong>30</strong> | President / Governor = <strong>35</strong>.</li>
            <li><strong>Key Articles:</strong> Money Bill = <strong>Art. 110</strong> (Lok Sabha Speaker decides); Joint Sitting = <strong>Art. 108</strong> (Speaker presides); Ordinance = President <strong>Art. 123</strong> / Governor <strong>Art. 213</strong>; Emergencies = <strong>352</strong> (National), <strong>356</strong> (State), <strong>360</strong> (Financial).</li>
            <li><strong>Constitutional Bodies:</strong> Election Commission (<strong>Art. 324</strong>), Finance Commission (<strong>Art. 280</strong>, 5 yrs), UPSC/WBPSC (<strong>Art. 315</strong>), CAG (<strong>Art. 148</strong>), Attorney General (Art. 76).</li>
            <li><strong>Panchayati Raj:</strong> Balwant Rai Mehta Committee (1957); first introduced in <strong>Nagaur, Rajasthan (2 Oct 1959)</strong>. 73rd Amend (1992) gave constitutional status (3-tier). West Bengal reserves <strong>50% seats for women</strong>.</li>
            <li><strong>Must-Know Amendments:</strong> 42nd (1976 — <em>Mini Constitution</em>), 44th (1978 — Right to Property → Art. 300A), 52nd (1985 — Anti-Defection), 61st (1988 — Voting age 21→18), 86th (2002 — Art. 21A), <strong>101st (GST, 1 July 2017)</strong>.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>ন্যূনতম বয়স:</strong> পঞ্চায়েত = ২১ | লোকসভা = ২৫ | রাজ্যসভা = ৩০ | রাষ্ট্রপতি / রাজ্যপাল = ৩৫ বছর।</li>
            <li><strong>গুরুত্বপূর্ণ ধারা:</strong> অর্থবিল = ১১০ | যৌথ অধিবেশন = ১০৮ | অধ্যাদেশ = রাষ্ট্রপতি (১২৩), রাজ্যপাল (২১৩) | জরুরি অবস্থা = ৩৫২ (জাতীয়), ৩৫৬ (রাষ্ট্রপতি শাসন), ৩৬০ (আর্থিক)।</li>
            <li><strong>সাংবিধানিক সংস্থা:</strong> নির্বাচন কমিশন (৩২৪), অর্থ কমিশন (২৮০), UPSC/WBPSC (৩১৫), CAG (১৪৮)।</li>
            <li><strong>পঞ্চায়েতি রাজ:</strong> ১৯৫৯ সালের ২ অক্টোবর রাজস্থানের নাগৌরে শুরু। পশ্চিমবঙ্গে মহিলাদের জন্য <strong>৫০% আসন সংরক্ষিত</strong>।</li>
            <li><strong>প্রধান সংশোধনী:</strong> ৪২তম (মিনি সংবিধান), ৪৪তম (সম্পত্তির অধিকার → ৩০০ক), ৫২তম (দলত্যাগ বিরোধী), ৬১তম (ভোটের বয়স ২১→১৮), ১০১তম (GST, ১ জুলাই ২০১৭)।</li>
          </ul>`
        },
        {
          heading: "4. Indian Economy: Five-Year Plans, RBI, Banking & Taxes",
          heading_bn: "৪. ভারতীয় অর্থনীতি: পঞ্চবার্ষিকী পরিকল্পনা, RBI ও কর ব্যবস্থা",
          body: `<ul>
            <li><strong>Plans &amp; NITI Aayog:</strong> 1st Plan (1951–56, Harrod-Domar, Agriculture); 2nd Plan (1956–61, <strong>P.C. Mahalanobis</strong>, Heavy Industries); 5th Plan (<em>Garibi Hatao</em>). <strong>NITI Aayog</strong> replaced Planning Commission on <strong>1 Jan 2015</strong> (Chair: PM).</li>
            <li><strong>RBI &amp; Banking:</strong> Est. <strong>1 April 1935</strong> (Hilton Young Commission); Nationalized: <strong>1 Jan 1949</strong>. 14 Banks nationalized: 19 July 1969. <strong>NABARD</strong>: 12 July 1982 (Sivaraman Committee, HQ Mumbai). <strong>SIDBI</strong>: 1990 (HQ Lucknow). <strong>SEBI</strong>: statutory 1992.</li>
            <li><strong>Monetary Policy:</strong> <em>Repo Rate</em> (RBI lends to banks), <em>Reverse Repo</em>, <em>CRR</em> (cash kept with RBI), <em>SLR</em> (liquid assets kept by banks).</li>
            <li><strong>Taxation &amp; Revolutions:</strong> Direct (Income, Corporate Tax) vs Indirect (<strong>GST</strong>, Customs). Green = Wheat/Rice; White = Milk; Blue = Fish; Yellow = Oilseeds.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>পরিকল্পনা ও নীতি আয়োগ:</strong> ১ম (কৃষি, হ্যারড-ডোমার), ২য় (ভারী শিল্প, <strong>মহলানবিশ মডেল</strong>), ৫ম (গরিবী হটাও)। <strong>নীতি আয়োগ</strong> চালু: ১ জানুয়ারি ২০১৫ (সভাপতি: প্রধানমন্ত্রী)।</li>
            <li><strong>RBI ও ব্যাঙ্কিং:</strong> RBI প্রতিষ্ঠা: ১ এপ্রিল ১৯৩৫; জাতীয়করণ: <strong>১ জানুয়ারি ১৯৪৯</strong>। NABARD: ১২ জুলাই ১৯৮২ (শিবরামন কমিটি)। SIDBI: লখনউ। SEBI: ১৯৯২।</li>
            <li><strong>মুদ্রানীতি:</strong> রেপো রেট (RBI ব্যাঙ্ককে ঋণ দেয়), রিভার্স রেপো, CRR, SLR।</li>
            <li><strong>কর ও বিপ্লব:</strong> প্রত্যক্ষ কর (আয়কর, কর্পোরেট কর); পরোক্ষ কর (GST)। সবুজ = গম/চাল; শ্বেত = দুধ; নীল = মাছ; হলুদ = তৈলবীজ।</li>
          </ul>`
        }
      ]
    },

    // ==================== 4. SCIENCE & EVS ====================
    {
      id: "Science",
      title: "General Science, Nutrition & Environment",
      title_bn: "সাধারণ বিজ্ঞান, পুষ্টি ও পরিবেশবিদ্যা",
      examTag: "Food SI • ICDS • Clerkship • WBCS",
      sections: [
        {
          heading: "1. Physics: Units, Instruments, Optics & Sound",
          heading_bn: "১. ভৌতবিজ্ঞান: একক, যন্ত্র, আলো ও শব্দ",
          body: `<ul>
            <li><strong>SI Units:</strong> Force (Newton), Work/Energy (Joule), Power (Watt), Pressure (Pascal), Frequency (Hertz), Resistance (Ohm), Charge (Coulomb), Ozone thickness (<strong>Dobson Unit</strong>).</li>
            <li><strong>Instruments:</strong> Barometer (air pressure), Hygrometer (humidity), Anemometer (wind speed), Lactometer (milk purity), Seismograph (earthquakes), Sphygmomanometer (blood pressure).</li>
            <li><strong>Optics &amp; Eye Defects:</strong> Rear-view mirror = <strong>Convex</strong>; Dentist/Headlight = <strong>Concave</strong>. Optical fibre, mirage &amp; diamond sparkle = <strong>Total Internal Reflection</strong>. Blue sky = Rayleigh scattering. Myopia = <strong>Concave lens</strong>; Hypermetropia = <strong>Convex lens</strong>.</li>
            <li><strong>Sound &amp; Electricity:</strong> Sound travels fastest in <strong>solids</strong>, cannot travel in <strong>vacuum</strong>. Audible: <strong>20 Hz–20,000 Hz</strong>. Fuse wire = high resistance, <strong>low melting point</strong> (Sn+Pb). Bulb filament = <strong>Tungsten</strong>.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>একক:</strong> বল (নিউটন), কার্য/শক্তি (জুল), ক্ষমতা (ওয়াট), চাপ (প্যাসকেল), কম্পাঙ্ক (হার্জ), রোধ (ওহম), ওজোন স্তর (<strong>ডবসন একক</strong>)।</li>
            <li><strong>যন্ত্র:</strong> ব্যারোমিটার (বায়ুচাপ), হাইগ্রোমিটার (আর্দ্রতা), অ্যানিমোমিটার (বায়ুবেগ), ল্যাকটোমিটার (দুধের বিশুদ্ধতা), স্ফিগমোম্যানোমিটার (রক্তচাপ)।</li>
            <li><strong>আলো ও চোখ:</strong> রিয়ার-ভিউ = <strong>উত্তল দর্পণ</strong>; ডেন্টিস্ট/হেডলাইট = <strong>অবতল</strong>। অপটিক্যাল ফাইবার ও হীরের উজ্জ্বলতা = <strong>অভ্যন্তরীণ পূর্ণ প্রতিফলন</strong>। মায়োপিয়া = <strong>অবতল লেন্স</strong>; হাইপারমেট্রোপিয়া = <strong>উত্তল লেন্স</strong>।</li>
            <li><strong>শব্দ ও তড়িৎ:</strong> শব্দ শূন্যস্থানে চলে না; শ্রাব্য সীমা <strong>২০–২০,০০০ হার্জ</strong>। ফিউজ তারের গলনাঙ্ক কম; বাল্বের ফিলামেন্ট = <strong>টাংস্টেন</strong>।</li>
          </ul>`
        },
        {
          heading: "2. Chemistry: Common Names, Acids & Alloys",
          heading_bn: "২. রসায়ন: সাধারণ নাম, অ্যাসিড ও সংকর ধাতু",
          body: `<ul>
            <li><strong>Formulas:</strong> Baking Soda ($NaHCO_3$), Washing Soda ($Na_2CO_3 \\cdot 10H_2O$), Bleaching Powder ($CaOCl_2$), Plaster of Paris ($CaSO_4 \\cdot \\frac{1}{2}H_2O$, from Gypsum), Laughing Gas ($N_2O$), Dry Ice (solid $CO_2$), Marsh Gas / CNG / Biogas ($CH_4$), LPG (Butane + Propane).</li>
            <li><strong>Natural Acids:</strong> Vinegar (Acetic), Lemon (Citric), Curd (Lactic), Tamarind (Tartaric), Ant sting (Formic), Tomato (Oxalic).</li>
            <li><strong>Alloys &amp; Metals:</strong> <strong>Brass</strong> (Cu+Zn), <strong>Bronze</strong> (Cu+Sn), <strong>Solder</strong> (Pb+Sn), Stainless Steel (Fe+Cr+Ni). Liquid metal = <strong>Mercury</strong>; Liquid non-metal = <strong>Bromine</strong>. Galvanization = coating iron with <strong>Zinc</strong>.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>সংকেত:</strong> বেকিং সোডা ($NaHCO_3$), ওয়াশিং সোডা ($Na_2CO_3 \\cdot 10H_2O$), ব্লিচিং পাউডার ($CaOCl_2$), লাফিং গ্যাস ($N_2O$), ড্রাই আইস (কঠিন $CO_2$), CNG/বায়োগ্যাস ($CH_4$), LPG (বিউটেন + প্রোপেন)।</li>
            <li><strong>প্রাকৃতিক অ্যাসিড:</strong> ভিনিগার (অ্যাসিটিক), লেবু (সাইট্রিক), দই (ল্যাকটিক), তেঁতুল (টারটারিক), পিঁপড়ের হুল (ফর্মিক)।</li>
            <li><strong>সংকর ধাতু:</strong> <strong>পিতল</strong> (Cu+Zn), <strong>ব্রোঞ্জ</strong> (Cu+Sn), <strong>রাংঝাল</strong> (Pb+Sn)। তরল ধাতু = পারদ; তরল অধাতু = ব্রোমিন। গ্যালভানাইজেশন = লোহায় দস্তার প্রলেপ।</li>
          </ul>`
        },
        {
          heading: "3. Biology: Cell, Blood, Vitamins & Hormones",
          heading_bn: "৩. জীববিজ্ঞান: কোষ, রক্ত, ভিটামিন ও হরমোন",
          body: `<table class="pattern-table">
            <thead><tr><th>Vitamin</th><th>Chemical Name</th><th>Deficiency Disease</th></tr></thead>
            <tbody>
              <tr><td><strong>Vit A</strong></td><td>Retinol</td><td>Night Blindness, Xerophthalmia</td></tr>
              <tr><td><strong>Vit B1</strong></td><td>Thiamine</td><td>Beriberi</td></tr>
              <tr><td><strong>Vit B12</strong></td><td>Cyanocobalamin (<strong>Cobalt</strong>)</td><td>Pernicious Anaemia</td></tr>
              <tr><td><strong>Vit C</strong></td><td>Ascorbic Acid</td><td>Scurvy (bleeding gums)</td></tr>
              <tr><td><strong>Vit D</strong></td><td>Calciferol (sunlight)</td><td>Rickets (kids), Osteomalacia</td></tr>
              <tr><td><strong>Vit E / K</strong></td><td>Tocopherol / Phylloquinone</td><td>Infertility / Delayed blood clotting</td></tr>
            </tbody>
          </table>
          <ul>
            <li><strong>Cell &amp; Blood:</strong> Mitochondria (Powerhouse), Ribosome (Protein factory), Lysosome (Suicidal bag). Blood pH: <strong>7.4</strong>; Normal BP: <strong>120/80 mmHg</strong>; Universal Donor: <strong>O-</strong>; Recipient: <strong>AB+</strong>.</li>
            <li><strong>Hormones:</strong> Pituitary (Master gland), Thyroid (Thyroxine — Iodine → Goitre), Pancreas (<strong>Insulin</strong> → Diabetes), Plant <strong>Gibberellin</strong> (breaks seed dormancy).</li>
          </ul>`,
          body_bn: `<table class="pattern-table">
            <thead><tr><th>ভিটামিন</th><th>রাসায়নিক নাম</th><th>অভাবজনিত রোগ</th></tr></thead>
            <tbody>
              <tr><td><strong>A</strong></td><td>রেটিনল</td><td>রাতকানা, জেরপথ্যালমিয়া</td></tr>
              <tr><td><strong>B1</strong></td><td>থিয়ামিন</td><td>বেরিবেরি</td></tr>
              <tr><td><strong>B12</strong></td><td>সায়ানোকোবালামিন (<strong>কোবাল্ট</strong>)</td><td>পারনিসিয়াস অ্যানিমিয়া</td></tr>
              <tr><td><strong>C</strong></td><td>অ্যাসকরবিক অ্যাসিড</td><td>স্কার্ভি</td></tr>
              <tr><td><strong>D</strong></td><td>ক্যালসিফেরল</td><td>রিকেট, অস্টিওম্যালেশিয়া</td></tr>
              <tr><td><strong>E / K</strong></td><td>টোকোফেরল / ফাইলোকুইনোন</td><td>বন্ধ্যাত্ব / রক্ত তঞ্চনে বিলম্ব</td></tr>
            </tbody>
          </table>
          <ul>
            <li><strong>কোষ ও রক্ত:</strong> মাইটোকন্ড্রিয়া (শক্তিঘর), লাইসোজোম (আত্মঘাতী থলি)। রক্তের pH <strong>৭.৪</strong>; সর্বজনীন দাতা <strong>O-</strong>; গ্রহীতা <strong>AB+</strong>।</li>
            <li><strong>হরমোন:</strong> ইনসুলিন (অগ্ন্যাশয় — ডায়াবেটিস), থাইরক্সিন (আয়োডিন — গলগণ্ড), জিব্বেরেলিন (বীজের সুপ্তাবস্থা ভঙ্গ করে)।</li>
          </ul>`
        },
        {
          heading: "4. Diseases, Pollution & Environment Protocols",
          heading_bn: "৪. রোগব্যাধি, দূষণ ও পরিবেশ সংক্রান্ত চুক্তি",
          body: `<ul>
            <li><strong>Diseases:</strong> <em>Bacterial:</em> TB (BCG), Typhoid (Widal test), Cholera. <em>Viral:</em> HIV/AIDS (ELISA test), Dengue (Aedes). <em>Protozoan:</em> Malaria (female Anopheles, Quinine from Cinchona), <strong>Kala-azar</strong> (Sandfly).</li>
            <li><strong>Pollution Diseases:</strong> <strong>Minamata</strong> (Mercury), <strong>Itai-Itai</strong> (Cadmium), <strong>Blue Baby Syndrome</strong> (Nitrates), Arsenicosis (groundwater Arsenic in WB). Acid rain: $SO_2$ &amp; $NO_2$.</li>
            <li><strong>Acts &amp; Days:</strong> Wildlife Act (1972), Project Tiger (1973), Chipko Movement (1973), <strong>Montreal Protocol (1987 — Ozone)</strong>. Environment Day (5 June), Earth Day (22 Apr), Ozone Day (16 Sep), Biodiversity Day (22 May).</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>রোগ:</strong> যক্ষ্মা (BCG), টাইফয়েড (ওয়াইডাল টেস্ট), AIDS (ELISA), ম্যালেরিয়া (স্ত্রী অ্যানোফিলিস), <strong>কালাজ্বর</strong> (বালুমাছি)।</li>
            <li><strong>দূষণজনিত রোগ:</strong> <strong>মিনামাটা</strong> (পারদ), <strong>ইটাই-ইটাই</strong> (ক্যাডমিয়াম), <strong>ব্লু বেবি সিন্ড্রোম</strong> (নাইট্রেট)। অ্যাসিড বৃষ্টি: $SO_2$ ও $NO_2$।</li>
            <li><strong>আইন ও দিবস:</strong> বন্যপ্রাণ আইন (১৯৭২), প্রজেক্ট টাইগার (১৯৭৩), চিপকো আন্দোলন (১৯৭৩), <strong>মন্ট্রিল প্রোটোকল (১৯৮৭ — ওজোন)</strong>। পরিবেশ দিবস (৫ জুন), বসুন্ধরা দিবস (২২ এপ্রিল), ওজোন দিবস (১৬ সেপ্টেম্বর)।</li>
          </ul>`
        }
      ]
    },

    // ==================== 5. WB SCHEMES & STATIC GK ====================
    {
      id: "WB_GK",
      title: "West Bengal Schemes & Static GK",
      title_bn: "পশ্চিমবঙ্গের প্রকল্প ও স্ট্যাটিক জিকে",
      examTag: "All WBPSC Exams + ICDS + Panchayat",
      sections: [
        {
          heading: "1. West Bengal Flagship Government Schemes",
          heading_bn: "১. পশ্চিমবঙ্গ সরকারের প্রধান প্রকল্পসমূহ",
          body: `<table class="pattern-table">
            <thead><tr><th>Scheme</th><th>Year</th><th>Key Benefit / Exam Fact</th></tr></thead>
            <tbody>
              <tr><td><strong>Kanyashree Prakalpa</strong></td><td>2013</td><td>K2 = <strong>₹25,000</strong> at age 18 (unmarried &amp; studying). Won <strong>UN Public Service Award (2017)</strong>.</td></tr>
              <tr><td><strong>Yuvasree / Shishu Sathi</strong></td><td>2013</td><td>Yuvasree: ₹1,500/mo employment assistance. Shishu Sathi: free child heart surgery.</td></tr>
              <tr><td><strong>Sabooj Sathi</strong></td><td>2015</td><td>Free bicycles to students of <strong>Classes IX–XII</strong>.</td></tr>
              <tr><td><strong>Swasthya Sathi</strong></td><td>2016</td><td><strong>₹5 Lakh/year</strong> cashless cover; smart card in <strong>eldest female member's name</strong>.</td></tr>
              <tr><td><strong>Rupashree Prakalpa</strong></td><td>2018</td><td><strong>₹25,000</strong> one-time marriage grant for adult girls (18+).</td></tr>
              <tr><td><strong>Krishak Bandhu</strong></td><td>2019</td><td>Up to <strong>₹10,000/yr</strong> assistance + ₹2 Lakh death benefit for farmers.</td></tr>
              <tr><td><strong>Student Credit Card</strong></td><td>2021</td><td>Education loan up to <strong>₹10 Lakhs</strong> at <strong>4% simple interest</strong>.</td></tr>
              <tr><td><strong>Taruner Swapna</strong></td><td>2021</td><td><strong>₹10,000</strong> DBT for Class XI/XII students (tablets/smartphones).</td></tr>
              <tr><td><strong>BHARSHA (Yuva Shakti)</strong></td><td>2026–27</td><td><strong>₹1,500/mo</strong> (Madhyamik/HS/UG) &amp; <strong>₹2,000/mo</strong> (Graduates/ITI) for up to 5 years.</td></tr>
            </tbody>
          </table>`,
          body_bn: `<table class="pattern-table">
            <thead><tr><th>প্রকল্প</th><th>সাল</th><th>প্রধান সুবিধা</th></tr></thead>
            <tbody>
              <tr><td><strong>কন্যাশ্রী</strong></td><td>২০১৩</td><td>১৮ বছরে <strong>২৫,০০০ টাকা</strong>। ২০১৭ সালে রাষ্ট্রসংঘের জনসেবা পুরস্কার লাভ।</td></tr>
              <tr><td><strong>যুবশ্রী / শিশু সাথী</strong></td><td>২০১৩</td><td>যুবশ্রী: মাসিক ১,৫০০ টাকা ভাতা। শিশু সাথী: শিশুদের বিনামূল্যে হার্ট সার্জারি।</td></tr>
              <tr><td><strong>সবুজ সাথী</strong></td><td>২০১৫</td><td>নবম–দ্বাদশ শ্রেণির ছাত্রছাত্রীদের বিনামূল্যে সাইকেল।</td></tr>
              <tr><td><strong>স্বাস্থ্য সাথী</strong></td><td>২০১৬</td><td>বার্ষিক <strong>৫ লক্ষ টাকা</strong> স্বাস্থ্যবিমা; পরিবারের বয়োজ্যেষ্ঠ মহিলার নামে কার্ড।</td></tr>
              <tr><td><strong>রূপশ্রী</strong></td><td>২০১৮</td><td>প্রাপ্তবয়স্ক কন্যার বিবাহে এককালীন <strong>২৫,০০০ টাকা</strong>।</td></tr>
              <tr><td><strong>কৃষক বন্ধু</strong></td><td>২০১৯</td><td>বার্ষিক সর্বোচ্চ <strong>১০,০০০ টাকা</strong> + ২ লক্ষ টাকা মৃত্যুজনিত সহায়তা।</td></tr>
              <tr><td><strong>স্টুডেন্ট ক্রেডিট কার্ড</strong></td><td>২০২১</td><td><strong>৪% সরল সুদে</strong> সর্বোচ্চ <strong>১০ লক্ষ টাকা</strong> শিক্ষাঋণ।</td></tr>
              <tr><td><strong>তরুণের স্বপ্ন</strong></td><td>২০২১</td><td>ট্যাব/স্মার্টফোন কেনার জন্য <strong>১০,০০০ টাকা</strong>।</td></tr>
              <tr><td><strong>ভরসা (BHARSHA)</strong></td><td>২০২৬–২৭</td><td><strong>₹১,৫০০/মাস</strong> (মাধ্যমিক/HS/UG) ও <strong>₹২,০০০/মাস</strong> (স্নাতক/ITI)।</td></tr>
            </tbody>
          </table>`
        },
        {
          heading: "2. GI Tags, UNESCO Sites, Firsts & Literature",
          heading_bn: "২. জিআই ট্যাগ, ইউনেস্কো সাইট, প্রথম ও বাংলা সাহিত্য",
          body: `<ul>
            <li><strong>GI Tags of WB:</strong> <strong>Darjeeling Tea (2004 — 1st in India)</strong>, Banglar Rasogolla (2017), Bardhaman Mihidana &amp; Sitabhog, Purulia Chhau Mask, Bankura Baluchari &amp; Panchmura Terracotta, Gobindobhog &amp; Tulaipanji Rice, Joynagarer Moa.</li>
            <li><strong>UNESCO &amp; Ramsar:</strong> Sundarbans NP (1987), Darjeeling Himalayan Railway (1999), <strong>Santiniketan (2023)</strong>; Intangible: <strong>Durga Puja in Kolkata (2021)</strong>. Ramsar: East Kolkata Wetlands (2002), Sundarban Wetland (2019).</li>
            <li><strong>Firsts in WB:</strong> 1st CM: <strong>Dr. Prafulla Chandra Ghosh</strong>; 1st Railway in Eastern India: Howrah–Hooghly (1854); 1st Metro in India: Kolkata Metro (24 Oct 1984); 1st Nobel Laureate of Asia: Rabindranath Tagore (1913, <em>Gitanjali</em>).</li>
            <li><strong>State Symbols:</strong> Animal: <em>Fishing Cat</em>; Bird: <em>White-throated Kingfisher</em>; Tree: <em>Chatim</em>; Flower: <em>Shiuli</em>.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>জিআই ট্যাগ:</strong> <strong>দার্জিলিং চা (২০০৪ — ভারতের প্রথম)</strong>, বাংলার রসগোল্লা (২০১৭), মিহিদানা ও সীতাভোগ, পুরুলিয়ার ছৌ মুখোশ, বালুচরী ও পাঁচমুড়া টেরাকোটা, গোবিন্দভোগ চাল।</li>
            <li><strong>ইউনেস্কো ও রামসার:</strong> সুন্দরবন (১৯৮৭), দার্জিলিং টয় ট্রেন (১৯৯৯), <strong>শান্তিনিকেতন (২০২৩)</strong>, <strong>দুর্গাপূজা (২০২১)</strong>। রামসার: পূর্ব কলকাতা (২০০২), সুন্দরবন (২০১৯)।</li>
            <li><strong>পশ্চিমবঙ্গে প্রথম:</strong> ১ম মুখ্যমন্ত্রী: ড. প্রফুল্লচন্দ্র ঘোষ; পূর্ব ভারতের ১ম রেল: হাওড়া–হুগলি (১৮৫৪); ভারতের ১ম মেট্রো: কলকাতা (১৯৮৪); এশিয়ার ১ম নোবেল: রবীন্দ্রনাথ ঠাকুর (১৯১৩)।</li>
            <li><strong>রাজ্য প্রতীক:</strong> পশু: মেছো বিড়াল; পাখি: শ্বেতকণ্ঠ মাছরাঙা; গাছ: ছাতিম; ফুল: শিউলি।</li>
          </ul>`
        }
      ]
    },

    // ==================== 6. ARITHMETIC ====================
    {
      id: "Arithmetic",
      title: "Arithmetic: Concepts, Shortcuts & Worked Examples",
      title_bn: "পাটিগণিত: ধারণা, শর্টকাট ও সমাধানসহ উদাহরণ",
      examTag: "Food SI (50 Marks) • Clerkship (30) • Misc (50) • IDO",
      sections: [
        {
          heading: "1. Number System, Divisibility & Unit Digit",
          heading_bn: "১. সংখ্যা তত্ত্ব, বিভাজ্যতা ও একক স্থানের অঙ্ক",
          body: `<ul>
            <li><strong>Core Types:</strong> Natural ($1,2,3\\dots$), Whole ($0,1,2\\dots$), Prime (only 2 factors; smallest prime = <strong>2</strong>, only even prime), Composite (≥3 factors; <strong>1</strong> is neither prime nor composite).</li>
            <li><strong>Divisibility Rules:</strong> <strong>3 / 9</strong> → sum of digits divisible by 3 / 9. <strong>4 / 8</strong> → last 2 / 3 digits divisible by 4 / 8. <strong>6</strong> → divisible by both 2 and 3. <strong>11</strong> → $|(\\text{sum of odd-place digits}) - (\\text{sum of even-place digits})| = 0$ or multiple of 11.</li>
            <li><strong>Useful Sum Formulas:</strong> First $n$ natural numbers $= \\frac{n(n+1)}{2}$ | First $n$ odd numbers $= n^2$ | First $n$ even numbers $= n(n+1)$ | Division rule: $\\text{Dividend} = \\text{Divisor} \\times \\text{Quotient} + \\text{Remainder}$.</li>
            <li><strong>Worked Example 1 (Divisibility of 11):</strong> Find the smallest digit $x$ so that $7x25$ is divisible by 11.<br>
              <em>Step 1:</em> Odd-place sum $= 7 + 2 = 9$; Even-place sum $= x + 5$.<br>
              <em>Step 2:</em> Difference $= (x + 5) - 9 = x - 4$. For it to be $0$, <strong>$x = 4$</strong> (check: $7425 \\div 11 = 675$).</li>
            <li><strong>Worked Example 2 (Unit Digit):</strong> Find the unit digit of $7^{53}$.<br>
              <em>Step 1:</em> Cyclicity of 7 is <strong>4</strong> ($7^1\\to7, 7^2\\to9, 7^3\\to3, 7^4\\to1$).<br>
              <em>Step 2:</em> $53 \\div 4$ leaves remainder <strong>1</strong> → unit digit is $7^1 =$ <strong>7</strong>.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>মৌলিক ধারণা:</strong> স্বাভাবিক সংখ্যা ($1,2,3\\dots$), পূর্ণসংখ্যা ($0,1,2\\dots$), মৌলিক সংখ্যা (সবচেয়ে ছোট ও একমাত্র জোড় মৌলিক সংখ্যা = <strong>২</strong>; <strong>১</strong> মৌলিক বা যৌগিক কোনোটিই নয়)।</li>
            <li><strong>বিভাজ্যতার নিয়ম:</strong> <strong>৩ ও ৯</strong> → অঙ্কগুলোর যোগফল ৩/৯ দ্বারা বিভাজ্য। <strong>৪ ও ৮</strong> → শেষ ২/৩ অঙ্ক ৪/৮ দ্বারা বিভাজ্য। <strong>১১</strong> → বিজোড় ও জোড় স্থানের অঙ্কের যোগফলের পার্থক্য ০ বা ১১-এর গুণিতক।</li>
            <li><strong>যোগফল সূত্র:</strong> প্রথম $n$ স্বাভাবিক সংখ্যা $= \\frac{n(n+1)}{2}$ | প্রথম $n$ বিজোড় সংখ্যা $= n^2$ | প্রথম $n$ জোড় সংখ্যা $= n(n+1)$।</li>
            <li><strong>সমাধান ১ (১১ দ্বারা বিভাজ্যতা):</strong> $7x25$ সংখ্যাটি ১১ দ্বারা বিভাজ্য হলে $x$-এর ক্ষুদ্রতম মান কত?<br>
              বিজোড় স্থানের যোগফল $= 7+2=9$; জোড় স্থানের যোগফল $= x+5$। পার্থক্য $(x+5)-9 = x-4 = 0 \\implies$ <strong>$x = 4$</strong> (যাচাই: $7425 \\div 11 = 675$)।</li>
            <li><strong>সমাধান ২ (একক অঙ্ক):</strong> $7^{53}$-এর একক স্থানের অঙ্ক কত?<br>
              ৭-এর চক্রাকার পর্যায় ৪ ($7, 9, 3, 1$)। $53 \\div 4$-এ ভাগশেষ <strong>১</strong> → একক অঙ্ক $7^1 =$ <strong>৭</strong>।</li>
          </ul>`
        },
        {
          heading: "2. HCF, LCM & Fractions",
          heading_bn: "২. গ.সা.গু, ল.সা.গু ও ভগ্নাংশ",
          body: `<ul>
            <li><strong>Product Rule:</strong> For two numbers $a$ and $b$, $a \\times b = \\text{HCF} \\times \\text{LCM}$.</li>
            <li><strong>Fractions:</strong> $\\text{HCF of fractions} = \\frac{\\text{HCF of numerators}}{\\text{LCM of denominators}}$; $\\text{LCM of fractions} = \\frac{\\text{LCM of numerators}}{\\text{HCF of denominators}}$.</li>
            <li><strong>Remainder Rules:</strong> Greatest number dividing $a, b, c$ leaving <em>same remainder $r$</em> $= \\text{HCF}(a-r, b-r, c-r)$. Smallest number divisible by $a, b, c$ leaving remainder $r$ $= \\text{LCM}(a, b, c) + r$.</li>
            <li><strong>Worked Example 1 (HCF × LCM):</strong> The HCF and LCM of two numbers are 12 and 240. If one number is 48, find the other.<br>
              <em>Solution:</em> Other number $= \\frac{\\text{HCF} \\times \\text{LCM}}{\\text{First number}} = \\frac{12 \\times 240}{48} =$ <strong>60</strong>.</li>
            <li><strong>Worked Example 2 (Bell / LCM):</strong> Three bells ring at intervals of 6, 8, and 12 minutes. If they ring together at 9:00 AM, when will they ring together next?<br>
              <em>Solution:</em> $\\text{LCM}(6, 8, 12) = 24$ minutes → they ring together again at <strong>9:24 AM</strong>.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>গুণফল সূত্র:</strong> দুটি সংখ্যার গুণফল = গ.সা.গু × ল.সা.গু।</li>
            <li><strong>ভগ্নাংশ:</strong> গ.সা.গু $= \\frac{\\text{লবের গ.সা.গু}}{\\text{হরের ল.সা.গু}}$; ল.সা.গু $= \\frac{\\text{লবের ল.সা.গু}}{\\text{হরের গ.সা.গু}}$।</li>
            <li><strong>ভাগশেষ সূত্র:</strong> একই ভাগশেষ $r$ রাখতে বৃহত্তম ভাজক $= \\text{HCF}(a-r, b-r, c-r)$। ক্ষুদ্রতম সংখ্যা $= \\text{LCM}(a, b, c) + r$।</li>
            <li><strong>সমাধান ১:</strong> দুটি সংখ্যার গ.সা.গু ১২ ও ল.সা.গু ২৪০। একটি সংখ্যা ৪৮ হলে অপরটি কত?<br>
              অপর সংখ্যা $= \\frac{12 \\times 240}{48} =$ <strong>৬০</strong>।</li>
            <li><strong>সমাধান ২ (ঘণ্টা):</strong> তিনটি ঘণ্টা যথাক্রমে ৬, ৮ ও ১২ মিনিট অন্তর বাজে। সকাল ৯টায় একসাথে বাজলে আবার কখন একসাথে বাজবে?<br>
              ৬, ৮ ও ১২-এর ল.সা.গু = ২৪ মিনিট → <strong>সকাল ৯:২৪টায়</strong>।</li>
          </ul>`
        },
        {
          heading: "3. Percentage, Ratio, Proportion & Partnership",
          heading_bn: "৩. শতকরা, অনুপাত, সমানুপাত ও অংশীদারি কারবার",
          body: `<ul>
            <li><strong>Must-Know Fraction Table:</strong> $50\\%=\\frac{1}{2}$, $33\\frac{1}{3}\\%=\\frac{1}{3}$, $25\\%=\\frac{1}{4}$, $20\\%=\\frac{1}{5}$, $16\\frac{2}{3}\\%=\\frac{1}{6}$, $14\\frac{2}{7}\\%=\\frac{1}{7}$, $12\\frac{1}{2}\\%=\\frac{1}{8}$, $11\\frac{1}{9}\\%=\\frac{1}{9}$, $10\\%=\\frac{1}{10}$.</li>
            <li><strong>Key Shortcuts:</strong> If price rises by $R\\%$, reduce consumption by $\\frac{R}{100+R}\\times 100\\%$ to keep expenditure constant. Net % change for successive changes $a\\%$ and $b\\%$: $a + b + \\frac{ab}{100}$.</li>
            <li><strong>Ratio &amp; Partnership:</strong> Profit share $\\propto (\\text{Capital} \\times \\text{Time})$. If $A:B = 2:3$ and $B:C = 4:5$, then $A:B:C = 8:12:15$.</li>
            <li><strong>Worked Example 1 (Price vs Consumption):</strong> Sugar price increases by 25%. By what % must a family reduce consumption so expenditure stays the same?<br>
              <em>Solution:</em> $\\frac{25}{100 + 25} \\times 100 = \\frac{25}{125} \\times 100 =$ <strong>20%</strong>.</li>
            <li><strong>Worked Example 2 (Partnership):</strong> A invests ₹10,000 for 12 months and B invests ₹15,000 for 8 months. Share a profit of ₹6,000.<br>
              <em>Solution:</em> Ratio $= (10000 \\times 12) : (15000 \\times 8) = 120000 : 120000 = 1:1$ → Each gets <strong>₹3,000</strong>.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>গুরুত্বপূর্ণ ভগ্নাংশ:</strong> $50\\%=\\frac{1}{2}$, $33\\frac{1}{3}\\%=\\frac{1}{3}$, $25\\%=\\frac{1}{4}$, $20\\%=\\frac{1}{5}$, $16\\frac{2}{3}\\%=\\frac{1}{6}$, $12\\frac{1}{2}\\%=\\frac{1}{8}$, $11\\frac{1}{9}\\%=\\frac{1}{9}$।</li>
            <li><strong>দাম ও ব্যবহার:</strong> দাম $R\\%$ বাড়লে খরচ একই রাখতে ব্যবহার কমান $= \\frac{R}{100+R}\\times 100\\%$। পরপর $a\\%$ ও $b\\%$ পরিবর্তনে মোট পরিবর্তন $= a + b + \\frac{ab}{100}$।</li>
            <li><strong>অংশীদারি কারবার:</strong> লভ্যাংশের অনুপাত $= (\\text{মূলধন} \\times \\text{সময়})$।</li>
            <li><strong>সমাধান ১:</strong> চিনির দাম ২৫% বাড়লে খরচ অপরিবর্তিত রাখতে ব্যবহার কত% কমাতে হবে?<br>
              $\\frac{25}{100+25}\\times 100 =$ <strong>২০%</strong>।</li>
            <li><strong>সমাধান ২:</strong> A ১০,০০০ টাকা ১২ মাসের জন্য ও B ১৫,০০০ টাকা ৮ মাসের জন্য বিনিয়োগ করল। ৬,০০০ টাকা লাভে কে কত পাবে?<br>
              অনুপাত $= 120000 : 120000 = 1:1$ → প্রত্যেকে <strong>৩,০০০ টাকা</strong>।</li>
          </ul>`
        },
        {
          heading: "4. Profit, Loss & Discount",
          heading_bn: "৪. লাভ, ক্ষতি ও ছাড় (Discount)",
          body: `<ul>
            <li><strong>Core Rules:</strong> Profit% / Loss% is ALWAYS calculated on <strong>Cost Price (CP)</strong>. Discount% is ALWAYS calculated on <strong>Marked Price (MP)</strong>.</li>
            <li><strong>Same SP Trick:</strong> Selling two items at the same SP, one at $+x\\%$ profit and the other at $-x\\%$ loss → ALWAYS net <strong>loss</strong> of $\\left(\\frac{x}{10}\\right)^2\\%$.</li>
            <li><strong>Dishonest Dealer:</strong> $\\text{Profit}\\% = \\frac{\\text{Error}}{\\text{True} - \\text{Error}} \\times 100$.</li>
            <li><strong>Successive Discount:</strong> Equivalent single discount of $d_1\\%$ and $d_2\\% = d_1 + d_2 - \\frac{d_1 d_2}{100}$.</li>
            <li><strong>Worked Example 1 (Same SP):</strong> Two bikes are sold at ₹50,000 each, one at 20% gain and one at 20% loss. Find net result.<br>
              <em>Solution:</em> Net loss $= (20/10)^2 = 2^2 =$ <strong>4% loss</strong>.</li>
            <li><strong>Worked Example 2 (Successive Discount):</strong> Find the single equivalent discount for 20% and 10%.<br>
              <em>Solution:</em> $20 + 10 - \\frac{20 \\times 10}{100} = 30 - 2 =$ <strong>28%</strong>.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>মূল নিয়ম:</strong> লাভ বা ক্ষতি সর্বদা <strong>ক্রয়মূল্যের (CP)</strong> ওপর এবং ছাড় সর্বদা <strong>ধার্যমূল্যের (MP)</strong> ওপর হিসাব করা হয়।</li>
            <li><strong>একই বিক্রয়মূল্য:</strong> $x\\%$ লাভ ও $x\\%$ ক্ষতিতে বিক্রি করলে সর্বদা $\\left(\\frac{x}{10}\\right)^2\\%$ <strong>ক্ষতি</strong> হয়।</li>
            <li><strong>অসাধু ব্যবসায়ী:</strong> ১ কেজির বদলে ৯০০ গ্রাম দিলে লাভ $= \\frac{100}{900}\\times 100 = 11\\frac{1}{9}\\%$।</li>
            <li><strong>পরপর ছাড়:</strong> $d_1\\%$ ও $d_2\\%$ ছাড়ের সমতুল্য একক ছাড় $= d_1 + d_2 - \\frac{d_1 d_2}{100}$।</li>
            <li><strong>সমাধান ১:</strong> দুটি বাইক ৫০,০০০ টাকায় বিক্রি করে একটিতে ২০% লাভ ও অন্যটিতে ২০% ক্ষতি হলে মোটের ওপর কী হবে?<br>
              $(20/10)^2 =$ <strong>৪% ক্ষতি</strong>।</li>
            <li><strong>সমাধান ২:</strong> ২০% ও ১০% পরপর ছাড়ের সমতুল্য একক ছাড় কত?<br>
              $20 + 10 - \\frac{20\\times 10}{100} =$ <strong>২৮%</strong>।</li>
          </ul>`
        },
        {
          heading: "5. Simple Interest (SI) & Compound Interest (CI)",
          heading_bn: "৫. সরল সুদ (SI) ও চক্রবৃদ্ধি সুদ (CI)",
          body: `<ul>
            <li><strong>Core Formulas:</strong> $SI = \\frac{P \\times R \\times T}{100}$ | $A_{CI} = P\\left(1 + \\frac{R}{100}\\right)^T$ | $CI = A_{CI} - P$.</li>
            <li><strong>SI Multiples Trick:</strong> If a sum becomes $n_1$ times in $T_1$ years and $n_2$ times in $T_2$ years, then $\\frac{T_1}{T_2} = \\frac{n_1 - 1}{n_2 - 1}$.</li>
            <li><strong>CI − SI Difference (2 Years):</strong> $\\text{Diff} = P\\left(\\frac{R}{100}\\right)^2$. <strong>3 Years:</strong> $P\\left(\\frac{R}{100}\\right)^2\\left(3 + \\frac{R}{100}\\right)$.</li>
            <li><strong>Worked Example 1 (SI Multiples):</strong> A sum doubles in 8 years at simple interest. In how many years will it triple?<br>
              <em>Solution:</em> $\\frac{8}{T_2} = \\frac{2 - 1}{3 - 1} = \\frac{1}{2} \\implies T_2 =$ <strong>16 years</strong>.</li>
            <li><strong>Worked Example 2 (CI − SI, 2 yrs):</strong> Find the difference between CI and SI on ₹5,000 at 10% p.a. for 2 years.<br>
              <em>Solution:</em> $5000 \\times \\left(\\frac{10}{100}\\right)^2 = 5000 \\times \\frac{1}{100} =$ <strong>₹50</strong>.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>মূল সূত্র:</strong> $SI = \\frac{P\\times R\\times T}{100}$ | $A_{CI} = P\\left(1+\\frac{R}{100}\\right)^T$।</li>
            <li><strong>গুণিতক শর্টকাট (SI):</strong> $\\frac{T_1}{T_2} = \\frac{n_1-1}{n_2-1}$।</li>
            <li><strong>CI − SI পার্থক্য (২ বছর):</strong> $P\\left(\\frac{R}{100}\\right)^2$।</li>
            <li><strong>সমাধান ১:</strong> কোনো আসল সরল সুদে ৮ বছরে দ্বিগুণ হয়। কত বছরে তিনগুণ হবে?<br>
              $\\frac{8}{T_2} = \\frac{2-1}{3-1} \\implies T_2 =$ <strong>১৬ বছর</strong>।</li>
            <li><strong>সমাধান ২:</strong> ৫,০০০ টাকার ১০% হারে ২ বছরের চক্রবৃদ্ধি ও সরল সুদের পার্থক্য কত?<br>
              $5000 \\times (10/100)^2 =$ <strong>৫০ টাকা</strong>।</li>
          </ul>`
        },
        {
          heading: "6. Average, Mixture & Alligation",
          heading_bn: "৬. গড়, মিশ্রণ ও অ্যালিগেশন",
          body: `<ul>
            <li><strong>Average Rule:</strong> $\\text{Average} = \\frac{\\text{Sum of observations}}{\\text{Number of observations}}$. Average of first $n$ natural numbers $= \\frac{n+1}{2}$.</li>
            <li><strong>Alligation Rule:</strong> $\\frac{\\text{Qty. of Cheaper}}{\\text{Qty. of Dearer}} = \\frac{\\text{Dearer Price} - \\text{Mean}}{\\text{Mean} - \\text{Cheaper Price}}$.</li>
            <li><strong>Mixture Replacement:</strong> After $n$ replacements of $x$ litres from total $V$, remaining pure liquid $= V\\left(1 - \\frac{x}{V}\\right)^n$.</li>
            <li><strong>Worked Example 1 (Alligation):</strong> In what ratio must rice at ₹40/kg and ₹60/kg be mixed to get a mixture worth ₹48/kg?<br>
              <em>Solution:</em> $\\frac{\\text{Cheaper}}{\\text{Dearer}} = \\frac{60 - 48}{48 - 40} = \\frac{12}{8} =$ <strong>3 : 2</strong>.</li>
            <li><strong>Worked Example 2 (Replacement):</strong> A vessel has 40 L pure milk. 4 L is removed and replaced with water twice. Find remaining milk.<br>
              <em>Solution:</em> $40\\left(1 - \\frac{4}{40}\\right)^2 = 40 \\times (0.9)^2 = 40 \\times 0.81 =$ <strong>32.4 L</strong>.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>গড়:</strong> $\\text{গড়} = \\frac{\\text{মোট যোগফল}}{\\text{সংখ্যা}}$। প্রথম $n$ স্বাভাবিক সংখ্যার গড় $= \\frac{n+1}{2}$।</li>
            <li><strong>অ্যালিগেশন:</strong> সস্তা ও দামি উপাদানের অনুপাত $= (\\text{দামি} - \\text{গড়}) : (\\text{গড়} - \\text{সস্তা})$।</li>
            <li><strong>মিশ্রণ প্রতিস্থাপন:</strong> $V$ লিটার থেকে $n$ বার $x$ লিটার তুলে জল ঢাললে অবশিষ্ট খাঁটি তরল $= V\\left(1 - \\frac{x}{V}\\right)^n$।</li>
            <li><strong>সমাধান ১:</strong> ৪০ টাকা/কেজি ও ৬০ টাকা/কেজি চাল কী অনুপাতে মেশালে গড় দাম ৪৮ টাকা/কেজি হবে?<br>
              $(60-48) : (48-40) = 12 : 8 =$ <strong>৩ : ২</strong>।</li>
            <li><strong>সমাধান ২:</strong> ৪০ লিটার খাঁটি দুধ থেকে ৪ লিটার তুলে সমপরিমাণ জল ঢালা হলো। এটি ২ বার করলে কত লিটার দুধ থাকবে?<br>
              $40\\times (0.9)^2 = 40\\times 0.81 =$ <strong>৩২.৪ লিটার</strong>।</li>
          </ul>`
        },
        {
          heading: "7. Time & Work, Pipes & Cisterns",
          heading_bn: "৭. সময়-কার্য এবং নল ও চৌবাচ্চা",
          body: `<ul>
            <li><strong>LCM Efficiency Method:</strong> Take Total Work = LCM of days. Efficiency $= \\frac{\\text{Total Work}}{\\text{Days}}$. Together (two workers): $\\frac{ab}{a+b}$ days.</li>
            <li><strong>MDH Formula:</strong> $\\frac{M_1 D_1 H_1}{W_1} = \\frac{M_2 D_2 H_2}{W_2}$ (Men × Days × Hours / Work).</li>
            <li><strong>Pipes &amp; Cisterns:</strong> Inlet efficiency is <strong>positive (+)</strong>; Outlet/leak efficiency is <strong>negative (−)</strong>.</li>
            <li><strong>Worked Example 1 (Together):</strong> A can do a job in 12 days and B in 18 days. How long will they take together?<br>
              <em>Solution:</em> LCM(12, 18) = 36 units. A = 3 units/day, B = 2 units/day. Together $= \\frac{36}{3+2} = \\frac{36}{5} =$ <strong>7.2 days ($7\\frac{1}{5}$ days)</strong>.</li>
            <li><strong>Worked Example 2 (MDH):</strong> If 12 men finish a wall in 10 days, how many days will 15 men take?<br>
              <em>Solution:</em> $12 \\times 10 = 15 \\times D_2 \\implies D_2 = \\frac{120}{15} =$ <strong>8 days</strong>.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>ল.সা.গু পদ্ধতি:</strong> মোট কাজ = দিনগুলোর ল.সা.গু। দুজনে একসাথে $= \\frac{ab}{a+b}$ দিন।</li>
            <li><strong>MDH সূত্র:</strong> $\\frac{M_1 D_1 H_1}{W_1} = \\frac{M_2 D_2 H_2}{W_2}$।</li>
            <li><strong>নল ও চৌবাচ্চা:</strong> জল ভরার নল <strong>(+)</strong>, জল খালি করার নল <strong>(−)</strong>।</li>
            <li><strong>সমাধান ১:</strong> A একটি কাজ ১২ দিনে ও B ১৮ দিনে করে। একসাথে কত দিনে করবে?<br>
              মোট কাজ = ল.সা.গু(১২, ১৮) = ৩৬ ইউনিট। একসাথে $= \\frac{36}{3+2} =$ <strong>৭.২ দিন</strong>।</li>
            <li><strong>সমাধান ২:</strong> ১২ জন লোক একটি কাজ ১০ দিনে করলে ১৫ জন লোক কত দিনে করবে?<br>
              $12\\times 10 = 15\\times D_2 \\implies D_2 =$ <strong>৮ দিন</strong>।</li>
          </ul>`
        },
        {
          heading: "8. Time, Speed, Distance, Trains, Boats & Mensuration",
          heading_bn: "৮. সময়-দূরত্ব-বেগ, ট্রেন, নৌকা-স্রোত ও পরিমিতি",
          body: `<ul>
            <li><strong>Unit Conversion:</strong> $\\text{km/h} \\times \\frac{5}{18} = \\text{m/s}$ | $\\text{m/s} \\times \\frac{18}{5} = \\text{km/h}$. Equal-distance average speed $= \\frac{2xy}{x+y}$.</li>
            <li><strong>Trains &amp; Relative Speed:</strong> Same direction: $S_1 - S_2$; Opposite direction: $S_1 + S_2$. Crossing a platform = Train length + Platform length.</li>
            <li><strong>Boats &amp; Streams:</strong> Boat speed $u = \\frac{D + U}{2}$; Stream speed $v = \\frac{D - U}{2}$ (where $D =$ downstream, $U =$ upstream).</li>
            <li><strong>Key Mensuration Formulas:</strong> Circle Area $= \\pi r^2$, Circumference $= 2\\pi r$ | Rectangle Area $= lb$ | Cube Vol $= a^3$ | Cylinder Vol $= \\pi r^2 h$ | Cone Vol $= \\frac{1}{3}\\pi r^2 h$.</li>
            <li><strong>Worked Example 1 (Train):</strong> A 150 m train travels at 54 km/h. How long does it take to cross a pole?<br>
              <em>Solution:</em> Speed $= 54 \\times \\frac{5}{18} = 15$ m/s. Time $= \\frac{150}{15} =$ <strong>10 seconds</strong>.</li>
            <li><strong>Worked Example 2 (Boat &amp; Stream):</strong> A boat goes downstream at 14 km/h and upstream at 8 km/h. Find boat speed and stream speed.<br>
              <em>Solution:</em> Boat speed $= \\frac{14+8}{2} =$ <strong>11 km/h</strong>; Stream speed $= \\frac{14-8}{2} =$ <strong>3 km/h</strong>.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>একক রূপান্তর:</strong> $\\text{km/h} \\times \\frac{5}{18} = \\text{m/s}$। সমান দূরত্বে গড় বেগ $= \\frac{2xy}{x+y}$।</li>
            <li><strong>ট্রেন ও আপেক্ষিক বেগ:</strong> একই দিকে গেলে $(S_1 - S_2)$; বিপরীত দিকে গেলে $(S_1 + S_2)$।</li>
            <li><strong>নৌকা ও স্রোত:</strong> নৌকার বেগ $= \\frac{D+U}{2}$; স্রোতের বেগ $= \\frac{D-U}{2}$।</li>
            <li><strong>পরিমিতি সূত্র:</strong> বৃত্তের ক্ষেত্রফল $= \\pi r^2$, পরিধি $= 2\\pi r$ | ঘনকের আয়তন $= a^3$ | চোঙের আয়তন $= \\pi r^2 h$ | শঙ্কুর আয়তন $= \\frac{1}{3}\\pi r^2 h$।</li>
            <li><strong>সমাধান ১ (ট্রেন):</strong> ১৫০ মিটার লম্বা একটি ট্রেন ৫৪ কিমি/ঘণ্টা বেগে গেলে একটি খুঁটি অতিক্রম করতে কত সময় নেবে?<br>
              বেগ $= 54 \\times \\frac{5}{18} = 15$ মি/সে। সময় $= \\frac{150}{15} =$ <strong>১০ সেকেন্ড</strong>।</li>
            <li><strong>সমাধান ২ (নৌকা):</strong> অনুকূলে বেগ ১৪ কিমি/ঘণ্টা ও প্রতিকূলে ৮ কিমি/ঘণ্টা হলে নৌকা ও স্রোতের বেগ কত?<br>
              নৌকা $= \\frac{14+8}{2} =$ <strong>১১ কিমি/ঘণ্টা</strong>; স্রোত $= \\frac{14-8}{2} =$ <strong>৩ কিমি/ঘণ্টা</strong>।</li>
          </ul>`
        }
      ]
    },

    // ==================== 7. ENGLISH ====================
    {
      id: "English",
      title: "English Grammar & Clerkship Part-II Descriptive",
      title_bn: "ইংরেজি ব্যাকরণ ও ডেসক্রিপটিভ গাইড",
      examTag: "Clerkship (30+50 Marks) • WBCS • Misc",
      sections: [
        {
          heading: "1. Fixed Prepositions (WBPSC Most Repeated)",
          heading_bn: "১. গুরুত্বপূর্ণ Fixed Preposition (বারবার পরীক্ষায় আসে)",
          body: `<ul>
            <li><strong>Abide by</strong> (rules) • <strong>Accede to</strong> (request) • <strong>Acquitted of</strong> (charges) • <strong>Addicted to</strong> • <strong>Adhere to</strong></li>
            <li><strong>Blind to</strong> (faults) / <strong>Blind in</strong> (one eye) • <strong>Boast of</strong> • <strong>Comply with</strong> • <strong>Congratulate on</strong></li>
            <li><strong>Deal in</strong> (goods) / <strong>Deal with</strong> (person) • <strong>Die of</strong> (disease) / <strong>Die from</strong> (overwork/wound)</li>
            <li><strong>Good at</strong> (subject) • <strong>Inferior/Senior/Junior/Superior/Prefer + to</strong> (never <em>than</em>) • <strong>Search for</strong> (look for)</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>Abide by</strong> (মেনে চলা) • <strong>Accede to</strong> (রাজি হওয়া) • <strong>Acquitted of</strong> (মুক্ত) • <strong>Congratulate on</strong> (অভিনন্দন)।</li>
            <li><strong>Deal in</strong> (ব্যবসা) / <strong>Deal with</strong> (ব্যবহার) • <strong>Die of</strong> (রোগে) / <strong>Die from</strong> (পরিশ্রমে বা আঘাতে)।</li>
            <li><strong>Senior / Junior / Superior / Inferior / Prefer</strong>-এর পর সর্বদা <strong>to</strong> বসে ('than' নয়)।</li>
          </ul>`
        },
        {
          heading: "2. Phrasal Verbs & Grammar Error Spotting Rules",
          heading_bn: "২. Phrasal Verb ও গ্রামারের প্রধান নিয়ম",
          body: `<ul>
            <li><strong>Phrasal Verbs:</strong> <em>Call off</em> (cancel), <em>Put off</em> (postpone), <em>Put out</em> (extinguish), <em>Put up with</em> (tolerate), <em>Break out</em> (spread suddenly), <em>Break into</em> (enter by force), <em>Look into</em> (investigate), <em>Look down upon</em> (despise), <em>Take after</em> (resemble), <em>Bear with</em> (tolerate).</li>
            <li><strong>Error Spotting Rules:</strong>
              <ul>
                <li><em>One of the + Plural Noun + Singular Verb</em></li>
                <li><em>Neither...nor / Either...or</em> → verb agrees with <strong>nearest subject</strong>.</li>
                <li><em>As well as / Along with</em> → verb agrees with <strong>first subject</strong>.</li>
                <li><em>No sooner...than</em> | <em>Hardly/Scarcely...when</em> | <em>Lest...should</em> (no <em>not</em>).</li>
                <li><em>It is high time + Subject + V2 (Past Indefinite)</em>.</li>
                <li>Passive voice: <em>I know him</em> → <em>He is known <strong>to</strong> me</em> (not <em>by</em>).</li>
              </ul>
            </li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>Phrasal Verb:</strong> <em>Call off</em> (বাতিল), <em>Put off</em> (স্থগিত), <em>Put out</em> (নেভানো), <em>Put up with</em> (সহ্য করা), <em>Break out</em> (প্রাদুর্ভাব), <em>Look into</em> (তদন্ত), <em>Take after</em> (দেখতে একরকম)।</li>
            <li><strong>Error Spotting:</strong> <em>One of the + Plural Noun + Singular Verb</em>; <em>No sooner...than</em>; <em>Hardly...when</em>; <em>Lest...should</em>; <em>It is high time + Subject + V2</em>; Passive-এ <em>known to me</em>।</li>
          </ul>`
        },
        {
          heading: "3. Descriptive Part-II Templates (Report, Précis & Translation)",
          heading_bn: "৩. ডেসক্রিপটিভ ফরম্যাট (Report, Précis ও Translation)",
          body: `<ul>
            <li><strong>Report Writing (150–200 words):</strong> Crisp Headline (no full stop) → <em>By a Staff Reporter</em> → <strong>Place, Date:</strong> → Objective 3rd-person Past Tense. Never use <em>I, we, you</em>.</li>
            <li><strong>Précis Writing:</strong> Add a short relevant Title. Strictly <strong>1/3rd length</strong> of original passage, in your own words, indirect speech, no examples.</li>
            <li><strong>Common Topics:</strong> Blood Donation Camp, Dengue Awareness Drive, Tree Plantation, Public Library Opening, Cyclone/Train Relief.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>Report Writing:</strong> শিরোনাম → <em>By a Staff Reporter</em> → <strong>Place, Date:</strong> → নিরপেক্ষভাবে Past Tense ও 3rd person-এ লিখুন (১৫০–২০০ শব্দ)।</li>
            <li><strong>Précis Writing:</strong> শিরোনামসহ মূল অনুচ্ছেদের ঠিক <strong>১/৩ ভাগ</strong> শব্দে নিজের ভাষায় লিখুন।</li>
          </ul>`
        }
      ]
    },

    // ==================== 8. BENGALI ====================
    {
      id: "Bengali",
      title: "বাংলা ব্যাকরণ ও প্রতিবেদন/সারাংশ গাইড",
      title_bn: "বাংলা ব্যাকরণ ও প্রতিবেদন/সারাংশ গাইড",
      examTag: "Clerkship Part-II (50 Marks) • Misc Mains • Panchayat",
      sections: [
        {
          heading: "১. সন্ধি, সমাস ও কারক-বিভক্তি",
          heading_bn: "১. সন্ধি, সমাস ও কারক-বিভক্তি",
          body: `<ul>
            <li><strong>সন্ধি:</strong> বিদ্যা + আলয় = বিদ্যালয় (স্বরসন্ধি); গো + এষণা = গবেষণা; নে + অন = নয়ন; উৎ + চারণ = উচ্চারণ (ব্যঞ্জনসন্ধি); নমঃ + কার = নমস্কার (বিসর্গ সন্ধি)।</li>
            <li><strong>সমাস:</strong> সিংহ চিহ্নিত আসন = <em>সিংহাসন</em> (মধ্যপদলোপী কর্মধারয়); হাতে খড়ি দেওয়া হয় যাতে = <em>হাতেখড়ি</em> (অলুক বহুব্রীহি); পিতা ও মাতা = <em>পিতামাতা</em> (দ্বন্দ্ব); দশ আনন যার = <em>দশানন</em> (বহুব্রীহি)।</li>
            <li><strong>কারক-বিভক্তি:</strong> 'তিলে তৈল আছে' (আধার → <strong>অধিকরণ</strong>); 'তিল থেকে তৈল হয়' / 'বাজার থেকে' (বিচ্যুতি/গ্রহণ → <strong>অপাদান</strong>); 'কলম দিয়ে লিখি' (উপায় → <strong>করণ</strong>)।</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>সন্ধি:</strong> বিদ্যা + আলয় = বিদ্যালয় (স্বরসন্ধি); গো + এষণা = গবেষণা; নে + অন = নয়ন; উৎ + চারণ = উচ্চারণ (ব্যঞ্জনসন্ধি); নমঃ + কার = নমস্কার (বিসর্গ সন্ধি)।</li>
            <li><strong>সমাস:</strong> সিংহাসন (মধ্যপদলোপী কর্মধারয়); হাতেখড়ি (অলুক বহুব্রীহি); পিতামাতা (দ্বন্দ্ব); দশানন (বহুব্রীহি)।</li>
            <li><strong>কারক:</strong> 'তিলে তৈল আছে' (অধিকরণ); 'তিল থেকে তৈল হয়' (অপাদান); 'কলম দিয়ে লিখি' (করণ)।</li>
          </ul>`
        },
        {
          heading: "২. শুদ্ধ বানান, বাগধারা, এক কথায় প্রকাশ ও বিপরীত শব্দ",
          heading_bn: "২. শুদ্ধ বানান, বাগধারা, এক কথায় প্রকাশ ও বিপরীত শব্দ",
          body: `<ul>
            <li><strong>শুদ্ধ বানান:</strong> সমীচীন (সব ঈ-কার), মুহুর্মুহু (সব উ-কার), বাল্মীকি, পিপীলিকা, সান্ত্বনা, মরীচিকা, শিরশ্ছেদ।</li>
            <li><strong>বাগধারা:</strong> ডুমুরের ফুল (অদৃশ্য বস্তু), আকাশকুসুম (অলীক কল্পনা), অগাধ জলের মাছ (খুব চালাক), গোঁফ খেজুরে (অলস), তাসের ঘর (ক্ষণস্থায়ী বস্তু)।</li>
            <li><strong>এক কথায় প্রকাশ:</strong> যিনি ন্যায়শাস্ত্র জানেন = <em>নৈয়ায়িক</em>; যা পূর্বে ছিল এখন নেই = <em>ভূতপূর্ব</em>; যা পূর্বে কখনো ঘটেনি = <em>অভূতপূর্ব</em>; যা জলে ও স্থলে চরে = <em>উভচর</em>।</li>
            <li><strong>বিপরীত শব্দ:</strong> সঞ্চয় ↔ অপচয়; আয় ↔ ব্যয়; অমৃত ↔ গরল; আকুঞ্চন ↔ প্রসারণ; অর্বাচীন ↔ প্রাচীন।</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>শুদ্ধ বানান:</strong> সমীচীন, মুহুর্মুহু, বাল্মীকি, পিপীলিকা, সান্ত্বনা, মরীচিকা, শিরশ্ছেদ।</li>
            <li><strong>বাগধারা:</strong> ডুমুরের ফুল (অদৃশ্য বস্তু), আকাশকুসুম (অলীক কল্পনা), অগাধ জলের মাছ (খুব চালাক), তাসের ঘর (ক্ষণস্থায়ী)।</li>
            <li><strong>এক কথায় প্রকাশ:</strong> নৈয়ায়িক, ভূতপূর্ব, অভূতপূর্ব, উভচর।</li>
            <li><strong>বিপরীত শব্দ:</strong> সঞ্চয় ↔ অপচয়; আয় ↔ ব্যয়; অমৃত ↔ গরল; অর্বাচীন ↔ প্রাচীন।</li>
          </ul>`
        },
        {
          heading: "৩. প্রতিবেদন, সারাংশ ও বঙ্গানুবাদ রচনার নিয়ম",
          heading_bn: "৩. প্রতিবেদন, সারাংশ ও বঙ্গানুবাদ রচনার নিয়ম",
          body: `<ul>
            <li><strong>প্রতিবেদন:</strong> শিরোনাম → <em>নিজস্ব সংবাদদাতা, স্থান, তারিখ:</em> → চলিত গদ্যে, নিরপেক্ষ ও তথ্যভিত্তিক (সাধু-চলিত মিশ্রণ বর্জনীয়)।</li>
            <li><strong>সারাংশ:</strong> মূল অংশের ১/৩ অংশে, উপমা ও উদ্ধৃতি বর্জন করে শিরোনামসহ লিখুন।</li>
            <li><strong>বঙ্গানুবাদ:</strong> আক্ষরিক অনুবাদ নয়, সহজবোধ্য ভাবানুবাদ করুন এবং Tense সঠিক রাখুন।</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>প্রতিবেদন:</strong> শিরোনাম → <em>নিজস্ব সংবাদদাতা, স্থান, তারিখ:</em> → চলিত গদ্যে, নিরপেক্ষ ও তথ্যভিত্তিক।</li>
            <li><strong>সারাংশ:</strong> মূল অংশের ১/৩ অংশে, উপমা ও উদ্ধৃতি বর্জন করে শিরোনামসহ।</li>
            <li><strong>বঙ্গানুবাদ:</strong> ভাবানুবাদ করুন এবং Tense সঠিক রাখুন।</li>
          </ul>`
        }
      ]
    },

    // ==================== 9. IDO: WB INDUSTRY, SAFETY & POLLUTION ====================
    {
      id: "IDO_Industry_Safety",
      title: "WB Industrial Scenario, MSME, Safety & Pollution Control",
      title_bn: "পশ্চিমবঙ্গের শিল্প পরিস্থিতি, MSME, নিরাপত্তা ও দূষণ নিয়ন্ত্রণ (IDO)",
      examTag: "WBPSC IDO (25 Marks: 15 Industry + 10 Safety/Pollution)",
      sections: [
        {
          heading: "1. West Bengal Industrial Scenario & MSME Clusters",
          heading_bn: "১. পশ্চিমবঙ্গের শিল্প পরিস্থিতি ও MSME ক্লাস্টার",
          body: `<ul>
            <li><strong>Major Industrial Belts:</strong> <em>Asansol–Durgapur Belt</em> (steel, coal, engineering — SAIL Durgapur, IISCO Burnpur, Chittaranjan Locomotive Works); <em>Hooghly Industrial Belt</em> (jute, cotton, chemical); <em>Haldia</em> (petrochemicals, port); <em>Siliguri–Darjeeling</em> (tea, tourism, agro-processing).</li>
            <li><strong>MSME Classification (Composite Criteria):</strong> <em>Micro:</em> Investment ≤ ₹1 Cr, Turnover ≤ ₹5 Cr; <em>Small:</em> ≤ ₹10 Cr / ≤ ₹50 Cr; <em>Medium:</em> ≤ ₹50 Cr / ≤ ₹250 Cr.</li>
            <li><strong>Key WB MSME Hubs:</strong> Bantala (Leather Complex), Kharagpur (Vidyasagar Industrial Park), Baruipur (surgical/engineering), Bankura/Bishnupur (Baluchari/terracotta), Shantipur/Dhaniakhali (handloom), Howrah (foundry &amp; light engineering).</li>
            <li><strong>State Industrial Bodies &amp; Policy:</strong> <strong>WBIDC</strong> (West Bengal Industrial Development Corporation), <strong>WBSIDCL</strong> (Small Industries), <strong>Silpa Sathi</strong> (single-window portal), <strong>West Bengal Investment Promotion Policy, 2026</strong>.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>প্রধান শিল্পাঞ্চল:</strong> <em>আসানসোল–দুর্গাপুর</em> (ইস্পাত, কয়লা, চিত্তরঞ্জন লোকোমোটিভ); <em>হুগলি</em> (পাট, বস্ত্র, রাসায়নিক); <em>হলদিয়া</em> (পেট্রোকেমিক্যাল, বন্দর); <em>শিলিগুড়ি–দার্জিলিং</em> (চা, পর্যটন)।</li>
            <li><strong>MSME শ্রেণিবিভাগ:</strong> ক্ষুদ্রতম (Micro): বিনিয়োগ ≤ ₹১ কোটি, টার্নওভার ≤ ₹৫ কোটি; ক্ষুদ্র (Small): ≤ ₹১০/৫০ কোটি; মাঝারি (Medium): ≤ ₹৫০/২৫০ কোটি।</li>
            <li><strong>রাজ্যের সংস্থা ও পোর্টাল:</strong> <strong>WBIDC</strong>, <strong>WBSIDCL</strong>, <strong>শিল্প সাথী</strong> (সিঙ্গল-উইন্ডো পোর্টাল), <strong>পশ্চিমবঙ্গ বিনিয়োগ প্রসার নীতি ২০২৬</strong>।</li>
          </ul>`
        },
        {
          heading: "2. Industrial Safety, PPE, Hazards & Pollution Control",
          heading_bn: "২. শিল্প নিরাপত্তা, PPE, দুর্ঘটনা প্রতিরোধ ও দূষণ নিয়ন্ত্রণ",
          body: `<ul>
            <li><strong>Fire Classes &amp; Extinguishers:</strong> Class A (solids: wood/paper → water); Class B (flammable liquids → foam/$CO_2$); Class C (gases); Class D (metals); Class E/Electrical ($CO_2$ / dry powder — never water).</li>
            <li><strong>PPE (Personal Protective Equipment):</strong> Helmet (head), Goggles (eyes), Earplugs (noise >85 dB), Respirator/Mask (dust/fumes), Safety harness (height >2 m), Insulated gloves &amp; boots.</li>
            <li><strong>Safety &amp; Labour Laws:</strong> Factories Act (1948), Occupational Safety, Health &amp; Working Conditions Code (2020), Hierarchy of Controls (Elimination → Substitution → Engineering → Administrative → PPE).</li>
            <li><strong>Pollution Control &amp; Renewable Energy:</strong> <strong>CPCB / WBPCB</strong>; Air Act (1981), Water Act (1974), Environment Protection Act (1986). Equipment: <em>Electrostatic Precipitator (ESP)</em> &amp; <em>Baghouse</em> (particulate matter), <em>Scrubber</em> (SO₂/gases), <em>ETP/STP</em> (effluent treatment). Energy Conservation Act (2001, <strong>BEE</strong>).</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>অগ্নিকাণ্ডের শ্রেণিবিভাগ:</strong> Class A (কাঠ/কাগজ → জল); Class B (তরল জ্বালানি → ফোম/$CO_2$); Class C (গ্যাস); Class D (ধাতু); বৈদ্যুতিক আগুন ($CO_2$/ড্রাই পাউডার — কখনোই জল নয়)।</li>
            <li><strong>PPE:</strong> হেলমেট, গগলস, ইয়ারপ্লাগ (>৮৫ ডেসিবেল), মাস্ক/রেসপিরেটর, সেফটি হার্নেস, গ্লাভস ও বুট।</li>
            <li><strong>দূষণ নিয়ন্ত্রণ ও শক্তি সংরক্ষণ:</strong> বায়ু আইন (১৯৮১), জল আইন (১৯৭৪), পরিবেশ সুরক্ষা আইন (১৯৮৬), শক্তি সংরক্ষণ আইন (২০০১, <strong>BEE</strong>)। যন্ত্রপাতি: <em>ESP</em> ও <em>ব্যাগহাউস</em> (ধূলিকণা), <em>স্ক্রাবার</em> ($SO_2$/গ্যাস), <em>ETP/STP</em> (বর্জ্য জল শোধন)।</li>
          </ul>`
        },
        {
          heading: "3. Factories Act 1948, MSMED Act 2006 & Industrial Wastewater (ETP)",
          heading_bn: "৩. কারখানা আইন ১৯৪৮, MSMED আইন ২০০৬ ও শিল্প বর্জ্য জল শোধন (ETP)",
          body: `<ul>
            <li><strong>Factories Act, 1948 (Key Sections):</strong> Applies to premises with <strong>≥10 workers</strong> (with power) or <strong>≥20 workers</strong> (without power). Health (Sec. 11–20), Safety (Sec. 21–41), Welfare (Sec. 42–50). Safety Officer mandatory if <strong>≥1,000 workers</strong> (Sec. 40B); Creche if <strong>&gt;30 women</strong> (Sec. 48); Canteen if <strong>&gt;250 workers</strong> (Sec. 46); Welfare Officer if <strong>≥500 workers</strong> (Sec. 49).</li>
            <li><strong>MSMED Act, 2006 &amp; Registration:</strong> Replaced old EM-I/II with <strong>Udyam Registration</strong> (Aadhaar + PAN based, online, free). Key bodies: <strong>SIDBI</strong> (HQ: Lucknow, 1990), <strong>KVIC</strong> (Khadi &amp; Village Industries), <strong>DIC</strong> (District Industries Centre at every district).</li>
            <li><strong>Industrial Wastewater Parameters:</strong> <strong>BOD</strong> (Biochemical Oxygen Demand — organic load, 5 days at 20°C); <strong>COD</strong> (Chemical Oxygen Demand — always ≥ BOD); <strong>TSS/TDS</strong> (suspended/dissolved solids); <strong>pH</strong> (standard discharge: 5.5–9.0).</li>
            <li><strong>ETP Treatment Stages:</strong> <em>Preliminary</em> (screening, grit chamber) → <em>Primary</em> (equalization, sedimentation/coagulation using alum) → <em>Secondary / Biological</em> (Activated Sludge Process, Trickling Filter, aeration) → <em>Tertiary</em> (activated carbon, disinfection/chlorination, RO/ZLD).</li>
            <li><strong>Hazard Standards &amp; Codes:</strong> Fire Triangle = Heat + Fuel + Oxygen. Permissible occupational noise limit = <strong>85–90 dB(A) for 8 hrs</strong>. First aid box mandatory for every <strong>150 workers</strong>; ambulance room for <strong>&gt;500 workers</strong>.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>কারখানা আইন, ১৯৪৮:</strong> বিদ্যুৎসহ <strong>≥১০ জন</strong> অথবা বিদ্যুৎ ছাড়া <strong>≥২০ জন</strong> কর্মী থাকলে প্রযোজ্য। ≥১,০০০ কর্মী হলে সেফটি অফিসার (ধারা ৪০বি); &gt;৩০ জন মহিলা কর্মী হলে ক্রেশ (ধারা ৪৮); &gt;২৫০ কর্মী হলে ক্যান্টিন (ধারা ৪৬); ≥৫০০ কর্মী হলে ওয়েলফেয়ার অফিসার (ধারা ৪৯)।</li>
            <li><strong>MSMED আইন, ২০০৬ ও সংস্থা:</strong> অনলাইন নিবন্ধন <strong>উদ্যম (Udyam)</strong> পোর্টালের মাধ্যমে। প্রধান সংস্থা: <strong>SIDBI</strong> (সদর দপ্তর: লখনউ, ১৯৯০), <strong>KVIC</strong>, প্রতিটি জেলায় <strong>DIC</strong>।</li>
            <li><strong>বর্জ্য জলের মানদণ্ড:</strong> <strong>BOD</strong> (জৈব দূষণের মাত্রা, ২০°C-এ ৫ দিন); <strong>COD</strong> (রাসায়নিক অক্সিজেন চাহিদা, সর্বদা ≥ BOD); <strong>pH</strong> (নিষ্কাশন মান: ৫.৫–৯.০)।</li>
            <li><strong>ETP শোধন ধাপ:</strong> প্রাথমিক (স্ক্রিনিং, গ্রিট) → প্রাইমারি (সেডিমেন্টেশন, ফিটকিরি/কোয়াগুলেশন) → সেকেন্ডারি/জৈবিক (Activated Sludge, এয়ারেশন) → টার্শিয়ারি (অ্যাক্টিভেটেড কার্বন, জীবাণুমুক্তকরণ, RO/ZLD)।</li>
          </ul>`
        }
      ]
    },

    // ==================== 10. REASONING / MENTAL ABILITY ====================
    {
      id: "Reasoning",
      title: "General Mental Ability & Logical Reasoning",
      title_bn: "রিজনিং ও সাধারণ মানসিক দক্ষতা",
      examTag: "WBCS Prelims (25 Marks) • WBPSC IDO (20 Marks)",
      sections: [
        {
          heading: "1. Core Reasoning Topics & Quick Rules",
          heading_bn: "১. রিজনিং-এর প্রধান অধ্যায় ও শর্টকাট সূত্র",
          body: `<ul>
            <li><strong>Alphabet Position (EJOTY):</strong> E=5, J=10, O=15, T=20, Y=25. Opposite letters sum to <strong>27</strong> (A↔Z, B↔Y, C↔X...).</li>
            <li><strong>Direction Sense:</strong> Turn Right = +90° clockwise; Turn Left = -90° anticlockwise. Shortest distance = Pythagoras theorem $\\sqrt{x^2 + y^2}$.</li>
            <li><strong>Ranking &amp; Order:</strong> Total = $(\\text{Left} + \\text{Right}) - 1$.</li>
            <li><strong>Clock &amp; Calendar:</strong> Angle between hands = $|30H - 5.5M|$. Ordinary year = 365 days (1 odd day); Leap year = 366 days (2 odd days).</li>
            <li><strong>Dice &amp; Syllogism:</strong> Opposite faces sum to 7 on a standard die. In Syllogism, use Venn diagrams carefully for <em>All / Some / No</em> statements.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>বর্ণমালার অবস্থান (EJOTY):</strong> E=5, J=10, O=15, T=20, Y=25। বিপরীত অক্ষর দুটির যোগফল সর্বদা <strong>২৭</strong>।</li>
            <li><strong>দিকনির্ণয়:</strong> ডানদিক = ৯০° ঘড়ির কাঁটার দিকে; বামদিক = ৯০° বিপরীতে। ন্যূনতম দূরত্ব = √(x² + y²)।</li>
            <li><strong>ক্রম ও অবস্থান:</strong> মোট সংখ্যা = (বাম দিকের স্থান + ডান দিকের স্থান) − ১।</li>
            <li><strong>ঘড়ি ও ক্যালেন্ডার:</strong> কাঁটা দুটির কোণ = |30H − 5.5M|। সাধারণ বছরে ১টি ও লিপ ইয়ারে ২টি অতিরিক্ত দিন (Odd day) থাকে।</li>
            <li><strong>ছক্কা (Dice):</strong> স্ট্যান্ডার্ড ডাইসে বিপরীত তলের যোগফল ৭।</li>
          </ul>`
        },
        {
          heading: "2. Series, Blood Relations, Syllogism & Seating Tricks",
          heading_bn: "২. সিরিজ, রক্তের সম্পর্ক, সিলোজিজম ও বসার বিন্যাস",
          body: `<ul>
            <li><strong>Number Series Patterns:</strong> Check differences first → second differences → square/cube ($n^2 \\pm k$, $n^3 \\pm k$) → alternate series → geometric ratio ($\\times 2 + 1$).</li>
            <li><strong>Blood Relations:</strong> Use clear symbols: Male (<code>+</code>), Female (<code>−</code>), Married couple (<code>=</code>), Siblings (<code>—</code>), Next generation (vertical arrow ↓).</li>
            <li><strong>Coding-Decoding:</strong> Common shifts (+1/+2/+3, reverse alphabet sum = 27), direct letter substitution, or word-to-word coding.</li>
            <li><strong>Seating Arrangement:</strong> Facing centre: Left = clockwise, Right = anticlockwise. Facing outward: reversed. Always place the most definite clue first.</li>
            <li><strong>Mirror &amp; Water Image:</strong> Mirror time = <strong>11:60 − given time</strong> (or 23:60 − time). Water image time ≈ <strong>18:30 − given time</strong>.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>নাম্বার সিরিজ:</strong> প্রথমে পার্থক্য দেখুন → দ্বিতীয় পার্থক্য → বর্গ/ঘন ($n^2 \\pm k$, $n^3 \\pm k$) → অল্টারনেট সিরিজ → গুণাত্মক ধারা।</li>
            <li><strong>রক্তের সম্পর্ক:</strong> চিহ্ন ব্যবহার করুন: পুরুষ (<code>+</code>), মহিলা (<code>−</code>), দম্পতি (<code>=</code>), ভাই/বোন (<code>—</code>), প্রজন্ম (↓)।</li>
            <li><strong>দর্পণ ও জল প্রতিবিম্ব:</strong> দর্পণ সময় = <strong>১১:৬০ − প্রদত্ত সময়</strong> (বা ২৩:৬০ − সময়)। জল প্রতিবিম্ব ≈ <strong>১৮:৩০ − প্রদত্ত সময়</strong>।</li>
          </ul>`
        }
      ]
    },

    // ==================== 10B. IDO: ENVIRONMENTAL ISSUES & RENEWABLE ENERGY ====================
    {
      id: "IDO_Environment",
      title: "Environmental Issues & Renewable Energy",
      title_bn: "পরিবেশগত সমস্যা ও নবীকরণযোগ্য শক্তি",
      examTag: "WBPSC IDO (15 Marks, Advt. 15/2024)",
      sections: [
        {
          heading: "1. Pollution, Climate Change & Environmental Laws in India",
          heading_bn: "১. দূষণ, জলবায়ু পরিবর্তন ও ভারতের পরিবেশ আইন",
          body: `<ul>
            <li><strong>Air Pollution &amp; AQI:</strong> Key pollutants tracked under India's National Air Quality Index (NAQI) include PM2.5, PM10, NO<sub>2</sub>, SO<sub>2</sub>, CO, O<sub>3</sub>, NH<sub>3</sub>, and Pb.</li>
            <li><strong>Greenhouse Effect &amp; Global Warming:</strong> Primary greenhouse gases — CO<sub>2</sub>, Methane (CH<sub>4</sub>), Nitrous Oxide (N<sub>2</sub>O), CFCs/HFCs, and water vapour.</li>
            <li><strong>Ozone Layer Depletion:</strong> Caused mainly by CFCs/halons in the stratosphere. Protected globally by the <strong>Montreal Protocol (1987)</strong>.</li>
            <li><strong>Key International Agreements:</strong> Stockholm Conference (1972), Earth Summit Rio (1992), Kyoto Protocol (1997), <strong>Paris Agreement (2015)</strong> (limit warming well below 2°C, aim for 1.5°C).</li>
            <li><strong>Key Indian Acts:</strong> Wildlife Protection Act (1972), Water Act (1974), Air Act (1981), <strong>Environment (Protection) Act (1986)</strong>, National Green Tribunal Act (2010).</li>
            <li><strong>Industrial Waste Management:</strong> Effluent Treatment Plants (ETPs), Common Effluent Treatment Plants (CETPs), hazardous waste disposal, and Zero Liquid Discharge (ZLD) norms regulated by <strong>CPCB</strong> and <strong>WBPCB</strong>.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>বায়ু দূষণ ও AQI:</strong> ভারতের জাতীয় বায়ু মান সূচক (NAQI)-এ PM2.5, PM10, NO<sub>2</sub>, SO<sub>2</sub>, CO, O<sub>3</sub>, NH<sub>3</sub> এবং Pb পরিমাপ করা হয়।</li>
            <li><strong>গ্রিনহাউস গ্যাস ও বিশ্ব উষ্ণায়ন:</strong> প্রধান গ্রিনহাউস গ্যাসগুলি হলো CO<sub>2</sub>, মিথেন (CH<sub>4</sub>), নাইট্রাস অক্সাইড (N<sub>2</sub>O), CFC এবং জলীয় বাষ্প।</li>
            <li><strong>ওজোন স্তর ক্ষয়:</strong> স্ট্র্যাটোস্ফিয়ারে CFC-এর কারণে ওজোন স্তর ক্ষয় হয়। এটি রক্ষার জন্য <strong>মন্ট্রিল প্রোটোকল (১৯৮৭)</strong> স্বাক্ষরিত হয়।</li>
            <li><strong>আন্তর্জাতিক পরিবেশ চুক্তি:</strong> স্টকহোম সম্মেলন (১৯৭২), রিও আর্থ সামিট (১৯৯২), কিয়োটো প্রোটোকল (১৯৯৭), <strong>প্যারিস চুক্তি (২০১৫)</strong>।</li>
            <li><strong>ভারতের প্রধান পরিবেশ আইন:</strong> বন্যপ্রাণী সংরক্ষণ আইন (১৯৭২), জল দূষণ আইন (১৯৭৪), বায়ু দূষণ আইন (১৯৮১), <strong>পরিবেশ সুরক্ষা আইন (১৯৮৬)</strong>, ন্যাশনাল গ্রিন ট্রাইব্যুনাল (NGT) আইন (২০১০)।</li>
            <li><strong>শিল্পবর্জ্য ব্যবস্থাপনা:</strong> ETP, CETP এবং Zero Liquid Discharge (ZLD) নিয়মাবলী কেন্দ্রীয় (<strong>CPCB</strong>) ও রাজ্য দূষণ নিয়ন্ত্রণ পর্ষদ (<strong>WBPCB</strong>) দ্বারা নিয়ন্ত্রিত হয়।</li>
          </ul>`
        },
        {
          heading: "2. Renewable & Non-Conventional Energy Sources",
          heading_bn: "২. নবীকরণযোগ্য ও অপ্রচলিত শক্তির উৎস",
          body: `<ul>
            <li><strong>Solar Energy:</strong> Photovoltaic (PV) cells convert sunlight directly into electricity using semiconductor materials (mainly silicon). India co-founded the <strong>International Solar Alliance (ISA)</strong>, headquartered in Gurugram.</li>
            <li><strong>Wind Energy:</strong> Kinetic energy of wind drives turbines. Leading Indian states include Gujarat, Tamil Nadu, Karnataka, and Maharashtra.</li>
            <li><strong>Hydro, Biomass &amp; Biogas:</strong> Biogas mainly contains <strong>Methane (CH<sub>4</sub>, ~55–65%)</strong> and CO<sub>2</sub> produced by anaerobic digestion of organic waste.</li>
            <li><strong>Geothermal &amp; Tidal Energy:</strong> Geothermal energy uses Earth's internal heat (e.g., Puga Valley, Ladakh). Tidal energy exploits ocean tides (e.g., Gulf of Kutch, Sundarbans potential).</li>
            <li><strong>India's Climate Targets (Panchamrit):</strong> 500 GW non-fossil fuel electricity capacity by 2030 and <strong>Net-Zero emissions by 2070</strong>.</li>
            <li><strong>West Bengal Renewable Initiatives:</strong> West Bengal Renewable Energy Development Agency (<strong>WBREDA</strong>) promotes solar parks, rooftop solar, and rural biogas projects.</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>সৌরশক্তি:</strong> ফটোভোলটাইক (PV) সেল সূর্যালোককে সরাসরি বিদ্যুতে রূপান্তরিত করে (প্রধান উপাদান সিলিকন)। <strong>ইন্টারন্যাশনাল সোলার অ্যালায়েন্স (ISA)</strong>-এর সদর দপ্তর গুরুগ্রামে।</li>
            <li><strong>বায়ুশক্তি:</strong> বায়ুর গতিশক্তি টারবাইনের মাধ্যমে বিদ্যুতে রূপান্তরিত হয়। ভারতের অগ্রণী রাজ্য: গুজরাট, তামিলনাড়ু, কর্ণাটক ও মহারাষ্ট্র।</li>
            <li><strong>জলবিদ্যুৎ, বায়োমাস ও বায়োগ্যাস:</strong> বায়োগ্যাসের প্রধান উপাদান <strong>মিথেন (CH<sub>4</sub>, প্রায় ৫৫–৬৫%)</strong> ও CO<sub>2</sub>।</li>
            <li><strong>ভূ-তাপীয় ও জোয়ার-ভাটা শক্তি:</strong> ভূ-তাপীয় শক্তি (যেমন— লাদাখের পুগা ভ্যালি) এবং জোয়ার-ভাটা শক্তি (কচ্ছ উপসাগর, সুন্দরবন অঞ্চল)।</li>
            <li><strong>ভারতের লক্ষ্যমাত্রা (পঞ্চামৃত):</strong> ২০৩০ সালের মধ্যে ৫০০ গিগাওয়াট অ-জীবাশ্ম জ্বালানি বিদ্যুৎ ক্ষমতা এবং <strong>২০৭০ সালের মধ্যে নেট-জিরো কার্বন নিঃসরণ</strong>।</li>
            <li><strong>পশ্চিমবঙ্গের উদ্যোগ:</strong> <strong>WBREDA</strong> রাজ্যে সোলার পার্ক, রুফটপ সোলার ও গ্রামীণ বায়োগ্যাস প্রকল্প পরিচালনা করে।</li>
          </ul>`
        },
        {
          heading: "3. Ecology, Biodiversity & Environmental Indicators",
          heading_bn: "৩. বাস্তুবিদ্যা, জীববৈচিত্র্য ও পরিবেশগত সূচক",
          body: `<ul>
            <li><strong>Ecosystem Basics (Tansley, 1935):</strong> Biotic (producers, consumers, decomposers) + Abiotic. <strong>Lindeman's 10% Law:</strong> Only ~10% energy transfers to the next trophic level.</li>
            <li><strong>Conservation Types:</strong> <em>In-situ</em> (National Parks, Wildlife Sanctuaries, Biosphere Reserves — e.g., <strong>Sundarbans</strong>, Neora Valley, Buxa, Jaldapara); <em>Ex-situ</em> (Zoos, Botanical Gardens, Seed Banks, Cryopreservation).</li>
            <li><strong>Ramsar Wetlands in WB:</strong> <strong>East Kolkata Wetlands (EKW)</strong> (natural sewage treatment ecosystem, designated 2002) and <strong>Sundarbans Wetland</strong> (2019).</li>
            <li><strong>Important Environmental Days:</strong> Wetlands Day (2 Feb), Forest Day (21 Mar), Water Day (22 Mar), Earth Day (22 Apr), Biodiversity Day (22 May), <strong>Environment Day (5 Jun)</strong>, Ozone Day (16 Sep).</li>
            <li><strong>Water &amp; Air Diseases:</strong> Minamata (Mercury), Itai-Itai (Cadmium), Blue Baby Syndrome / Methemoglobinemia (Nitrates), Black Foot (Arsenic), Fluorosis (Fluoride).</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>বাস্তুতন্ত্র (Tansley, ১৯৩৫):</strong> লিন্ডেম্যানের <strong>১০% সূত্র</strong> অনুযায়ী প্রতিটি পুষ্টিস্তরে প্রায় ১০% শক্তি স্থানান্তরিত হয়।</li>
            <li><strong>সংরক্ষণ পদ্ধতি:</strong> <em>ইন-সিটু</em> (সুন্দরবন, নেওড়া ভ্যালি, বক্সা, জলদাপাড়া) এবং <em>এক্স-সিটু</em> (চিড়িয়াখানা, বোটানিক্যাল গার্ডেন, সিড ব্যাংক)।</li>
            <li><strong>পশ্চিমবঙ্গের রামসার জলাভূমি:</strong> <strong>পূর্ব কলকাতা জলাভূমি (২০০২)</strong> ও <strong>সুন্দরবন জলাভূমি (২০১৯)</strong>।</li>
            <li><strong>গুরুত্বপূর্ণ দিবস:</strong> জলাভূমি দিবস (২ ফেব্রুয়ারি), জল দিবস (২২ মার্চ), বসুন্ধরা দিবস (২২ এপ্রিল), জীববৈচিত্র্য দিবস (২২ মে), <strong>পরিবেশ দিবস (৫ জুন)</strong>, ওজোন দিবস (১৬ সেপ্টেম্বর)।</li>
            <li><strong>দূষণজনিত রোগ:</strong> মিনামাটা (পারদ), ইটাই-ইটাই (ক্যাডমিয়াম), ব্লু-বেবি সিনড্রোম (নাইট্রেট), ব্ল্যাক ফুট (আর্সেনিক)।</li>
          </ul>`
        }
      ]
    },

    // ==================== 11. ELEMENTARY COMPUTER KNOWLEDGE ====================
    {
      id: "Computer",
      title: "Elementary Computer Knowledge",
      title_bn: "প্রাথমিক কম্পিউটার জ্ঞান",
      examTag: "WBPSC IDO (10 Marks) • Clerkship Typing • Misc",
      sections: [
        {
          heading: "1. Hardware, Memory, OS & Networking Essentials",
          heading_bn: "১. হার্ডওয়্যার, মেমোরি, অপারেটিং সিস্টেম ও নেটওয়ার্কিং",
          body: `<ul>
            <li><strong>Memory Units:</strong> 1 Byte = 8 Bits | 1 KB = 1024 Bytes | 1 MB = 1024 KB | 1 GB = 1024 MB | 1 TB = 1024 GB.</li>
            <li><strong>RAM vs ROM:</strong> <strong>RAM</strong> = Volatile (temporary); <strong>ROM</strong> = Non-volatile (permanent, stores <strong>BIOS</strong>). Cache memory (fastest, near CPU).</li>
            <li><strong>Input vs Output:</strong> Input: Keyboard, Mouse, Scanner, MICR, OCR. Output: Monitor, Printer, Plotter, Speaker.</li>
            <li><strong>Common Full Forms:</strong> CPU (Central Processing Unit), HTTP/HTTPS (HyperText Transfer Protocol Secure), URL (Uniform Resource Locator), DNS (Domain Name System), PDF (Portable Document Format), LAN/WAN.</li>
            <li><strong>MS Office Shortcuts:</strong> Ctrl+C (Copy), Ctrl+V (Paste), Ctrl+Z (Undo), Ctrl+Y (Redo), Ctrl+S (Save), F2 (Rename), F5 (Refresh / Slideshow).</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>মেমোরি একক:</strong> ১ বাইট = ৮ বিট | ১ KB = ১০২৪ বাইট | ১ MB = ১০২৪ KB | ১ GB = ১০২৪ MB | ১ TB = ১০২৪ GB।</li>
            <li><strong>RAM ও ROM:</strong> <strong>RAM</strong> অস্থায়ী (Volatile); <strong>ROM</strong> স্থায়ী (Non-volatile, এতে <strong>BIOS</strong> থাকে)।</li>
            <li><strong>ইনপুট ও আউটপুট:</strong> ইনপুট: কিবোর্ড, মাউস, স্ক্যানার, MICR, OCR। আউটপুট: মনিটর, প্রিন্টার, প্লটার।</li>
            <li><strong>শর্টকাট:</strong> Ctrl+C (কপি), Ctrl+V (পেস্ট), Ctrl+Z (আন্ডু), Ctrl+S (সেভ), F2 (রিনেম), F5 (রিফ্রেশ/স্লাইডশো)।</li>
          </ul>`
        },
        {
          heading: "2. Internet Protocols, Cybersecurity, Number System & MS Office",
          heading_bn: "২. ইন্টারনেট প্রোটোকল, সাইবার নিরাপত্তা, সংখ্যা পদ্ধতি ও MS Office",
          body: `<ul>
            <li><strong>OSI Model (7 Layers):</strong> Physical → Data Link → Network (IP/Router) → Transport (TCP/UDP) → Session → Presentation → Application (HTTP, FTP, SMTP, DNS).</li>
            <li><strong>Common Ports &amp; Protocols:</strong> HTTP (80), HTTPS (443), FTP (20/21), SMTP (25, send mail), POP3 (110) / IMAP (143, receive mail), DNS (53), SSH (22).</li>
            <li><strong>Cybersecurity &amp; Malware:</strong> Virus (attaches to host file), Worm (self-replicating over network), Trojan (disguised as useful software), Ransomware (encrypts files for ransom), Phishing (fraudulent login/email), Firewall (filters network traffic).</li>
            <li><strong>Number Systems:</strong> Binary (base 2: 0–1), Octal (base 8: 0–7), Decimal (base 10: 0–9), Hexadecimal (base 16: 0–9, A–F). 1 Nibble = 4 Bits.</li>
            <li><strong>MS Excel Essentials:</strong> Formulas start with <code>=</code> (<code>SUM</code>, <code>AVERAGE</code>, <code>IF</code>, <code>COUNT</code>, <code>VLOOKUP</code>). Cell reference <code>$A$1</code> is Absolute; <code>A1</code> is Relative. Default extension: <code>.xlsx</code> (Word: <code>.docx</code>, PowerPoint: <code>.pptx</code>).</li>
          </ul>`,
          body_bn: `<ul>
            <li><strong>OSI মডেল (৭টি স্তর):</strong> Physical → Data Link → Network → Transport → Session → Presentation → Application (HTTP, FTP, SMTP, DNS)।</li>
            <li><strong>প্রোটোকল ও পোর্ট:</strong> HTTP (80), HTTPS (443), FTP (20/21), SMTP (25 — ইমেল পাঠানো), POP3 (110)/IMAP (143 — ইমেল গ্রহণ), DNS (53)।</li>
            <li><strong>ম্যালওয়্যার ও নিরাপত্তা:</strong> ভাইরাস, ওয়ার্ম, ট্রোজান হর্স, র‍্যানসমওয়্যার, ফিশিং, ফায়ারওয়াল।</li>
            <li><strong>সংখ্যা পদ্ধতি:</strong> বাইনারি (বেস ২), অক্টাল (বেস ৮), ডেসিমাল (বেস ১০), হেক্সাডেসিমাল (বেস ১৬)। ১ নিবল = ৪ বিট।</li>
            <li><strong>MS Excel:</strong> সূত্র <code>=</code> দিয়ে শুরু হয়। <code>$A$1</code> হলো Absolute Reference। ফাইল এক্সটেনশন: <code>.xlsx</code>, <code>.docx</code>, <code>.pptx</code>।</li>
          </ul>`
        }
      ]
    }
  ]
};
