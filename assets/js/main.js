/* ==========================================================================
   Paper Archive — 纸间档案 · interactions
   Vanilla JS only: theme, language, hash router, sticky-note filter, copy,
   project dossiers with article links. All copy data lives in this file.
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var VIEW_IDS = ['home', 'works', 'practice', 'skills', 'about'];

  /* ---------- UI microcopy ---------- */
  var UI = {
    zh: {
      copy: '复制',
      copied: '已复制',
      copyFail: '复制失败，请手动选择文本后复制。',
      filter: {
        all: '全部 · 9 件',
        research: '仅看研究 · 2 篇学术论文',
        works: '仅看作品 · 7 组作品'
      },
      titles: {
        home: '王伯文 · 纸间档案｜个人作品集',
        works: '研究与作品 · 王伯文｜纸间档案',
        practice: '实践经历 · 王伯文｜纸间档案',
        skills: '技能 · 王伯文｜纸间档案',
        about: '关于我 · 王伯文｜纸间档案'
      },
      desc: '王伯文（Wang Bowen）的个人作品集：北京语言大学汉学与中国学本科生，学术研究、公众号排版与撰稿、学生工作、志愿服务与联系方式。',
      detail: {
        overview: '摘要 / OVERVIEW',
        contribution: '我的工作 / CONTRIBUTION',
        links: '相关文章 / LINKS',
        facts: '项目信息 / FACTS',
        tags: '关键词 / KEYWORDS'
      }
    },
    en: {
      copy: 'Copy',
      copied: 'Copied',
      copyFail: 'Copy failed — please select the text and copy it manually.',
      filter: {
        all: 'All work · 9 items',
        research: 'Research only · 2 papers',
        works: 'Works only · 7 projects'
      },
      titles: {
        home: 'Wang Bowen · Paper Archive — Portfolio',
        works: 'Research & Works · Wang Bowen — Paper Archive',
        practice: 'Practice & Service · Wang Bowen — Paper Archive',
        skills: 'Skills · Wang Bowen — Paper Archive',
        about: 'About & Contact · Wang Bowen — Paper Archive'
      },
      desc: 'Portfolio of Wang Bowen — undergraduate in Sinology and Chinese Studies at Beijing Language and Culture University: research, WeChat editorial work, student leadership, volunteering and contact details.',
      detail: {
        overview: 'Overview',
        contribution: 'My contribution',
        links: 'Links',
        facts: 'Project facts',
        tags: 'Keywords'
      }
    }
  };

  /* ---------- Dossiers for papers & projects (opened from cards) ----------
     Each dossier may carry a shared `links` array:
     { url, date, zh, en, srcZh, srcEn } — rendered in both languages.        */
  var DETAILS = {
    /* ================= RESEARCH ================= */
    r1: {
      zh: {
        kicker: 'COURSE PAPER · 01 — 国际关系课程论文',
        title: 'Women Peacekeepers as Proof of Responsibility',
        alt: 'Identity Construction in China’s Official Discourse at the United Nations (2015–2025)',
        overview: [
          '论文全题为 Women Peacekeepers as Proof of Responsibility: Identity Construction in China’s Official Discourse at the United Nations (2015–2025)（维和女兵作为责任的证明：中国在联合国官方话语中的身份建构，2015—2025）。自联合国安理会第 2242 号决议呼吁制定战略、在五年内将维和行动军警队伍中的女性人数“翻倍”，并推出《2018—2028 年军警人员性别均等战略》以来，女性参与维和已成为联合国框架内的重要规范。在这一框架下，中国成为安理会常任理事国中最大的出兵国，这一地位在《中国军队参与联合国维和行动 30 年》中被特别强调；与此同时，中国维和人员中女性所占的比例仍然很小。',
          '一方面，中国官方发言人通过派遣更多维和人员展现负责任大国的形象；另一方面，女性在维和人员中的比例依然偏低。这一状况说明，国家身份是在与国际规范和实践的互动中被建构的，因此建构主义的视角至关重要。既有研究（如谢与荣格）考察了中国对规范的再解释以及性别化的权力关系，却留下了一个尚未回答的问题：官方话语究竟如何围绕维和女兵、在时间进程中建构身份。',
          '由此，本文的问题是：在联合国维和行动的框架内，2015—2025 年中国关于维和女兵的官方话语如何将中国描绘成一个负责任的大国？研究假设是：中国的官方话语主要通过“关怀”这一特征塑造维和女兵的形象，并借这一形象把中国建构为负责任、富有同情心且不具威胁性的大国，而女性在中国军队派出的维和人员中仍只占很小的比例。',
          '论文分四步展开：先看官方话语如何描绘维和女兵，再看这种描绘如何服务于“负责任大国”的身份；随后将官方数字与联合国部署数据相对照；最后讨论理论限度并检验假设。'
        ],
        contributions: [
          '独立完成选题、英文文献梳理与研究设计，全部以英文材料阅读并用英文写作',
          '以 2015—2025 年中国官方关于维和女兵的表述为对象，进行内容分析',
          '将官方表述与联合国维和部署数据横向对比，检验“关怀”形象与女性实际比例之间的落差',
          '论文按“话语描绘—身份建构—数据对照—理论反思”四步结构展开并检验假设'
        ],
        facts: [
          ['角色', '第一作者 / 独立完成'],
          ['类型', '国际关系（IR）课程论文'],
          ['方法', '内容分析 · 横向对比'],
          ['材料', '英文文献与官方表述']
        ],
        tags: ['国际关系', '建构主义', '身份建构', '维和行动', '性别与安全']
      },
      en: {
        kicker: 'COURSE PAPER · 01 — INTERNATIONAL RELATIONS',
        title: 'Women Peacekeepers as Proof of Responsibility',
        alt: '中国在联合国官方话语中的身份建构（2015—2025）',
        overview: [
          'Full title: Women Peacekeepers as Proof of Responsibility: Identity Construction in China’s Official Discourse at the United Nations (2015–2025). The United Nations continues to promote women’s participation in peacekeeping through Security Council Resolution 2242 — which calls for a strategy to “double the numbers of women in military and police contingents of UN peacekeeping operations over the next five years” — and the Uniformed Gender Parity Strategy 2018–2028. Within this framework, China has emerged as the largest troop contributor among permanent members of the Security Council, a status highlighted in China’s Armed Forces: 30 Years of UN Peacekeeping Operations. At the same time, the proportion of women among Chinese peacekeeping personnel is still very small.',
          'In UN peacekeeping, Chinese spokespeople display a responsible-great-power image by dispatching more personnel; on the other hand, the share of women among those personnel remains low. This situation indicates that national identity is constructed through interaction with international norms and practices, so a constructivist view is crucial. Existing scholarship examines China’s normative reinterpretation and gendered power dynamics — Xie and Jung, for instance — but leaves open how official discourse constructs identity specifically around female peacekeepers over time.',
          'The paper therefore asks: how does China’s official discourse on female peacekeepers between 2015 and 2025, within the framework of UN peacekeeping operations, portray China as a responsible great power? It hypothesises that China’s official discourse mainly shapes the image of female peacekeepers through the characteristic of “caring”, and uses this image to construct China as a responsible, compassionate and non-threatening great power, while women still account for a very small proportion of Chinese military contingents.',
          'The paper moves in four steps: how official discourse portrays female peacekeepers; how that portrayal feeds a “responsible great power” identity; official figures set against UN deployment data; and, finally, theoretical limits and the test of the hypothesis.'
        ],
        contributions: [
          'Developed the research question, literature review and design independently; read only English-language sources and wrote the paper in English',
          'Applied content analysis to official Chinese statements on female peacekeepers from 2015 to 2025',
          'Set official statements against UN deployment data to test the gap between the “caring” image and women’s actual share',
          'Structured the argument in four steps — portrayal, identity, data comparison, theoretical reflection — and tested the hypothesis'
        ],
        facts: [
          ['Role', 'First author · independent'],
          ['Type', 'International Relations course paper'],
          ['Methods', 'Content analysis · cross-case comparison'],
          ['Sources', 'English-language literature and official statements']
        ],
        tags: ['International relations', 'Constructivism', 'Identity construction', 'Peacekeeping', 'Gender and security']
      }
    },
    r2: {
      zh: {
        kicker: 'COURSE PAPER · 02 — 比较文学 · 撰写中',
        title: '华兹华斯《孤独的收割者》与白居易《琵琶行》比较研究',
        alt: 'Wordsworth’s “The Solitary Reaper” and Bai Juyi’s “Pipa Xing”: A Comparative Study',
        overview: [
          '这是目前正在撰写的一篇比较文学课程论文。一边是 1805 年华兹华斯的抒情短诗：苏格兰高地的少女一边收割，一边用盖尔语歌唱，路过的旅人听不懂歌词，却停住了脚步；一边是白居易贬谪江州时写下的歌行：浔阳江头的琵琶女，把半生身世弹进一曲琵琶，诗人“座中泣下谁最多”。',
          '两位诗人都听不懂眼前女子的语言或曲调，却都从中听见了自己的处境：一个听见了遥远的、不可翻译的异乡，一个听见了“同是天涯沦落人”的自己。论文拟从叙事视角（旁观的旅人与被述说的乐人）、声音意象（歌声与琵琶如何被文字转写）与文化语境（浪漫主义的孤独与中唐士人的迁谪）三个层面展开比较。',
          '目前已完成问题意识的确定、两首诗原文与主要英译、中英研究文献的细读，以及比较框架的搭建；下一步将完成双语对照细读与注释，并整理成文。'
        ],
        contributions: [
          '确定问题意识与文本范围：细读两首诗原文、主要英译与研究文献',
          '梳理两首诗在“声音—他者—自我”三个维度上的可比性，搭建比较框架',
          '论文撰写中，计划完成双语对照细读与注释'
        ],
        facts: [
          ['状态', '撰写中（2026— ）'],
          ['类型', '比较文学课程论文'],
          ['文本', '《孤独的收割者》·《琵琶行》'],
          ['方法', '文本细读 · 比较研究']
        ],
        tags: ['比较文学', '华兹华斯', '白居易', '声音与抒情', '跨文化阅读']
      },
      en: {
        kicker: 'COURSE PAPER · 02 — COMPARATIVE LITERATURE / IN PROGRESS',
        title: 'Wordsworth’s “The Solitary Reaper” and Bai Juyi’s “Pipa Xing”: A Comparative Study',
        alt: '华兹华斯《孤独的收割者》与白居易《琵琶行》比较研究',
        overview: [
          'A comparative literature paper currently in progress. On one side, Wordsworth’s lyric of 1805: a young woman in the Scottish Highlands reaps and sings in Gaelic at the same time; a passing traveller cannot understand the words, yet stops to listen. On the other, the ballad Bai Juyi wrote in exile at Jiangzhou: a pipa player at the head of the river pours half a life into a single tune while the poet, in his own words, weeps the most among all the company.',
          'Neither poet understands the language or the tune before him, yet both hear his own situation in it: one overhears a distant, untranslatable elsewhere; the other meets a fellow exile. The paper compares the two across narrative perspective (the traveller who watches, the musician who is spoken of), sound imagery (how song and pipa are rendered in words) and cultural context (Romantic solitude on one hand, the displacement of a mid-Tang scholar-official on the other).',
          'The question and the comparative frame are now in place, together with a close reading of both poems, their major English translations and the relevant secondary literature. Next come a bilingual annotated close reading and the finished draft.'
        ],
        contributions: [
          'Framed the question and the textual scope: close reading of both poems alongside major translations and secondary literature',
          'Mapped the grounds of comparison across voice, otherness and the self, and built a shared comparative frame',
          'Writing in progress; a bilingual annotated close reading is planned'
        ],
        facts: [
          ['Status', 'In progress (2026— )'],
          ['Type', 'Comparative literature course paper'],
          ['Texts', '“The Solitary Reaper” · “Pipa Xing”'],
          ['Methods', 'Close reading · comparative study']
        ],
        tags: ['Comparative literature', 'Wordsworth', 'Bai Juyi', 'Voice and lyric', 'Cross-cultural reading']
      }
    },

    /* ================= WORKS ================= */
    w1: {
      links: [
        { url: 'https://mp.weixin.qq.com/s/gKx9MK1Mgxl7PkvzJ3pN1Q', date: '2026.03.21', zh: '深化校际合作，共谋学科发展——玉溪师范学院文学院一行到访我院交流座谈', en: 'Deepening inter-school cooperation: Yuxi Normal University’s School of Chinese visits the school', srcZh: '汉学与中国学学院', srcEn: 'School of Sinology and Chinese Studies' },
        { url: 'https://mp.weixin.qq.com/s/Iw89QZwo8kqp-ikh0MZa0Q', date: '2026.03.31', zh: '邵杨：跨越山海，做文明互鉴的架桥人', en: 'Shao Yang: bridging civilisations across mountain and sea', srcZh: '汉学与中国学学院', srcEn: 'School of Sinology and Chinese Studies' },
        { url: 'https://mp.weixin.qq.com/s/ot2wO4a6Ksw0tG-za0RzuA', date: '2026.04.10', zh: '三个关键词解读汉学发展现状，中国新闻社专访汉学与中国学学院院长徐宝锋教授', en: 'Three keywords on the state of Sinology: China News Service interviews Prof. Xu Baofeng', srcZh: '汉学与中国学学院', srcEn: 'School of Sinology and Chinese Studies' },
        { url: 'https://mp.weixin.qq.com/s/C48PzdeZvzQYI5Y-8zElRg', date: '2026.04.27', zh: '衣冠承礼韵 华服润中外——我院与中戏数字戏剧系联动共推中华服饰文化传播', en: 'Robes and ritual: a joint programme on Chinese dress culture with the Central Academy of Drama', srcZh: '汉学与中国学学院', srcEn: 'School of Sinology and Chinese Studies' },
        { url: 'https://mp.weixin.qq.com/s/19LDf1z6LK-tNPpiQoECBw', date: '2026.04.30', zh: '以案为鉴知敬畏 忠诚履职守初心——学院师生赴石景山区反腐倡廉警示教育基地实地研学', en: 'Learning from cases: faculty and students visit a Shijingshan integrity-education base', srcZh: '汉学与中国学学院', srcEn: 'School of Sinology and Chinese Studies' },
        { url: 'https://mp.weixin.qq.com/s/oyL3kc04h-sESA1DmxSV2A', date: '2026.05.19', zh: '徐宝锋教授应邀出席卢布尔雅那大学东亚系成立30周年庆典并发表主旨演讲', en: 'Prof. Xu Baofeng speaks at the 30th anniversary of Ljubljana’s Department of Asian Studies', srcZh: '汉学与中国学学院', srcEn: 'School of Sinology and Chinese Studies' },
        { url: 'https://mp.weixin.qq.com/s/_33O0Ek62wzq79vzeePMOA', date: '2026.10.22', zh: '我院师生受邀参加“从身边故事到世界视野”中国青年作家国际推介会', en: 'From nearby stories to a world horizon: young Chinese writers’ international showcase', srcZh: '汉学与中国学学院', srcEn: 'School of Sinology and Chinese Studies' },
        { url: 'https://mp.weixin.qq.com/s/8o6bZbqWbrN_ZWQsCSbppg', date: '2026.12.11', zh: '人民日报 | 罗书文：互敬互助，是全人类共同的美德', en: 'People’s Daily | Luo Shuwen: mutual respect and mutual help are a shared human virtue', srcZh: '汉学与中国学学院', srcEn: 'School of Sinology and Chinese Studies' },
        { url: 'https://mp.weixin.qq.com/s/Xqxn3fzLcDGDS5hKXlPlTA', date: '2026.12.23', zh: '学术讲座丨艾朗诺：编纂苏东坡双语新选本的挑战与发现', en: 'Lecture: Ronald Egan on the challenges of compiling a bilingual Su Dongpo anthology', srcZh: '汉学与中国学学院', srcEn: 'School of Sinology and Chinese Studies' }
      ],
      zh: {
        kicker: 'PROJECT · 01 — 公众号排版 / 学院新闻',
        title: '汉学与中国学学院公众号 · 新闻稿排版',
        alt: 'WeChat news layout · School of Sinology and Chinese Studies',
        overview: [
          '作为汉学与中国学学院汉学融媒新媒体部副部长，我负责学院公众号的新闻稿排版工作。公众号的日常内容包括来访交流、师者故事、学术讲座与学院活动，我的任务是把编辑交来的文字与图片，排成适合手机阅读的版面。',
          '从标题层级、导语字号、图注与引文卡片，到整篇的留白与配色，我尽量让每一条推送都保持统一的气质：宋体为骨，留白为气，图片与文字之间留有呼吸。同时根据稿件类型——座谈交流、人物故事、讲座纪要、活动报道——调整版式的节奏。',
          '以下 9 篇推送由我完成排版，于 2026 年 3 月至 12 月发布于北京语言大学汉学与中国学学院公众号。'
        ],
        contributions: [
          '负责学院公众号新闻稿排版：标题层级、正文版式、图片与图注、配色与留白',
          '根据稿件类型调整版式节奏：座谈交流、人物故事、讲座纪要、活动报道',
          '与撰稿同学协作，完成发布前的预览与校对'
        ],
        facts: [
          ['角色', '汉学融媒新媒体部 副部长 · 排版'],
          ['产出', '9 篇推送（2026.03 — 2026.12）'],
          ['平台', '北京语言大学汉学与中国学学院 公众号'],
          ['工具', '秀米']
        ],
        tags: ['公众号排版', '秀米', '新闻稿', '学院公众号']
      },
      en: {
        kicker: 'PROJECT · 01 — WECHAT EDITORIAL / SCHOOL NEWS',
        title: 'WeChat News Layout · School of Sinology and Chinese Studies',
        alt: '汉学与中国学学院公众号 · 新闻稿排版',
        overview: [
          'As deputy head of Hanyuan Media, the new-media team of the School of Sinology and Chinese Studies, I am responsible for laying out news posts on the school’s WeChat account. Its daily fare ranges from visits and exchanges to teacher stories, academic lectures and school events; my task is to turn the text and pictures handed over by editors into pages that read well on a phone.',
          'From headline hierarchy, standfirst sizes, captions and pull-quote cards to the white space and colour of the whole page, I try to keep a consistent character across every post — serif bones, airy margins, and room to breathe between image and text — while adjusting the rhythm to each genre: symposia and visits, profiles, lecture notes, event reports.',
          'The nine posts below were laid out by me and published on the WeChat account of the School of Sinology and Chinese Studies, Beijing Language and Culture University, between March and December 2026.'
        ],
        contributions: [
          'News layout for the school’s WeChat account: headline hierarchy, body typography, images and captions, colour and white space',
          'Adjusted the layout rhythm to genre: visits, profiles, lecture notes and event reports',
          'Worked with the writers on preview and proofreading before publication'
        ],
        facts: [
          ['Role', 'Deputy head, Hanyuan Media · layout'],
          ['Output', '9 published posts (Mar – Dec 2026)'],
          ['Platform', 'WeChat: School of Sinology and Chinese Studies, BLCU'],
          ['Tools', 'Xiumi']
        ],
        tags: ['WeChat layout', 'Xiumi', 'News writing', 'School account']
      }
    },
    w2: {
      links: [
        { url: 'https://mp.weixin.qq.com/s/CLRhet63QXi_VDLi7J8IDA', date: '2026.09.30', zh: '在差异之间理解彼此，在日常生活中重新认识自己', en: 'Understanding each other across difference, and relearning oneself in everyday life', srcZh: '汉学与中国学学院 · 汉学融媒', srcEn: 'School of Sinology and Chinese Studies · Hanyuan Media' },
        { url: 'https://mp.weixin.qq.com/s/GTlLyb_Xyxw72bvnSEMLGQ', date: '2026.12.01', zh: '走进欧洲课堂：布鲁塞尔圣路易斯法语鲁汶大学交换学习纪实', en: 'Inside European classrooms: notes from an exchange at UCLouvain Saint-Louis Bruxelles', srcZh: '汉学与中国学学院 · 汉学融媒', srcEn: 'School of Sinology and Chinese Studies · Hanyuan Media' }
      ],
      zh: {
        kicker: 'PROJECT · 02 — 公众号撰稿 / 交换观察',
        title: '圣路易斯鲁汶大学交换观察（两篇）',
        alt: 'Exchange dispatches from UCLouvain Saint-Louis Bruxelles',
        overview: [
          '2026 年夏天，我作为“世界汉学与中国学国际人才实验班”第一批赴海外交流的本科生，前往比利时布鲁塞尔，在圣路易斯鲁汶大学（UCLouvain Saint-Louis Bruxelles）开始为期一年的交换学习。',
          '交换期间，我为学院公众号撰写并排版了两篇观察稿。第一篇写于交换的第一个月，从课堂、文化与日常三个方面记录“在差异之间理解彼此”；第二篇写于 2026 年 12 月，系统梳理了选课机制、课堂模式、自主阅读与课外学术资源。两篇稿件的文字、图片与排版均由我完成，由学院“汉学融媒”出品。'
        ],
        contributions: [
          '独立完成两篇交换观察稿的选题、写作、配图与排版',
          '分别于 2026.09.30 与 2026.12.01 在学院公众号发布',
          '以交换生的第一手经验，向学院师生介绍欧洲高校的课程体系与课堂文化'
        ],
        facts: [
          ['角色', '撰稿 / 排版（图文）'],
          ['篇目', '2 篇（2026.09.30 · 2026.12.01）'],
          ['发布', '北京语言大学汉学与中国学学院 公众号'],
          ['出品', '汉学融媒']
        ],
        tags: ['交换观察', '公众号撰稿', '跨文化', '布鲁塞尔']
      },
      en: {
        kicker: 'PROJECT · 02 — WECHAT WRITING / EXCHANGE DISPATCHES',
        title: 'Exchange Dispatches from UCLouvain Saint-Louis Bruxelles',
        alt: '圣路易斯鲁汶大学交换观察（两篇）',
        overview: [
          'In the summer of 2026 I went to Brussels as one of the first undergraduates from the International Talent Experimental Class in World Sinology and Chinese Studies to study abroad, starting a year’s exchange at UCLouvain Saint-Louis Bruxelles.',
          'During the exchange I wrote and laid out two dispatches for the school’s WeChat account. The first, written in the first month, records how one learns to understand others across difference in the classroom, in culture and in everyday life. The second, written in December 2026, sets out the course-selection process, teaching formats, independent reading and academic resources beyond the classroom. Text, pictures and layout are all mine; the series is produced by Hanyuan Media.'
        ],
        contributions: [
          'Pitched, wrote, illustrated and laid out both dispatches independently',
          'Published on the school’s WeChat account on 30 Sep and 1 Dec 2026',
          'Used first-hand exchange experience to introduce European course systems and classroom cultures to fellow students'
        ],
        facts: [
          ['Role', 'Writing · layout · photos'],
          ['Posts', '2 dispatches (30 Sep · 1 Dec 2026)'],
          ['Published by', 'WeChat: School of Sinology and Chinese Studies, BLCU'],
          ['Produced by', 'Hanyuan Media']
        ],
        tags: ['Exchange observations', 'WeChat writing', 'Cross-cultural', 'Brussels']
      }
    },
    w3: {
      links: [
        { url: 'https://mp.weixin.qq.com/s/YPg6GltHIzASh_yIFDhm5A', date: '2026.07.20', zh: '北京人文论坛｜从中亚视角重思中华文明的世界阐释——专访哈萨克斯坦中国研究中心主任阿迪力·考肯诺夫', en: 'Beijing Forum on Humanities | Rethinking the world interpretation of Chinese civilisation from Central Asia — interview with Adil Kaukenov', srcZh: 'CCTSS 公众号', srcEn: 'CCTSS on WeChat' },
        { url: 'https://mp.weixin.qq.com/s/R48GONNECS9f8PLL76l19Q', date: '2026.07.21', zh: '北京人文论坛｜从中亚视角重思中华文明的世界阐释——专访哈萨克斯坦中国研究中心主任阿迪力·考肯诺夫', en: 'Beijing Forum on Humanities | Rethinking the world interpretation of Chinese civilisation from Central Asia — interview with Adil Kaukenov', srcZh: '汉学与中国学学院 公众号', srcEn: 'School of Sinology and Chinese Studies on WeChat' }
      ],
      zh: {
        kicker: 'PROJECT · 03 — 学术专访 / 北京人文论坛',
        title: '北京人文论坛学术专访：阿迪力·考肯诺夫',
        alt: 'Interview with Adil Kaukenov at the Beijing Forum on Humanities',
        overview: [
          '2026 年 5 月，北京人文论坛在北京语言大学举行。在“中华文明的世界阐释”分论坛上，来自哈萨克斯坦的阿迪力·考肯诺夫（Adil Kaukenov）走上讲台，用流利的中文讲述中亚汉学两千年的知识谱系。',
          '作为哈萨克斯坦中国研究中心主任，阿迪力处在“亚洲和欧洲中间”的位置，用他自己的话说，承担着“文明的交流之桥”的角色。我对他进行了专访：从哈萨克斯坦汉学的“三大支柱”、中亚视角的“中间性”，到中哈免签背后的“互相相信”，再到汉学如何从少数人的深研走向多数人的理解。',
          '专访稿先后于 2026 年 7 月 20 日、21 日由 CCTSS 公众号与北京语言大学汉学与中国学学院公众号刊发。'
        ],
        contributions: [
          '独立完成采访提纲、现场采访与专访稿撰写',
          '在论坛期间与阿迪力·考肯诺夫面对面交流，整理录音并完成全文',
          '专访稿由 CCTSS 与学院公众号刊发，文末注明由 25 级本科生王伯文采写'
        ],
        facts: [
          ['角色', '采访 / 撰稿'],
          ['对象', '阿迪力·考肯诺夫（Adil Kaukenov）· 哈萨克斯坦中国研究中心主任'],
          ['场合', '北京人文论坛（2026.05）'],
          ['发布', 'CCTSS（07.20）· 学院公众号（07.21）']
        ],
        tags: ['学术专访', '中亚汉学', '北京人文论坛', '跨文化对话']
      },
      en: {
        kicker: 'PROJECT · 03 — ACADEMIC INTERVIEW / BEIJING FORUM ON HUMANITIES',
        title: 'Beijing Forum on Humanities Interview: Adil Kaukenov',
        alt: '北京人文论坛学术专访：阿迪力·考肯诺夫',
        overview: [
          'In May 2026 the Beijing Forum on Humanities was held at Beijing Language and Culture University. At the sub-forum “World Interpretations of Chinese Civilisation”, Adil Kaukenov from Kazakhstan took the floor and, in fluent Chinese, traced the two-thousand-year intellectual genealogy of Central Asian Sinology.',
          'As director of Kazakhstan’s China Research Centre, Adil stands “between Asia and Europe” — in his own words, a “bridge of civilisational exchange”. I interviewed him about the “three pillars” of Sinology in Kazakhstan, the “in-betweenness” of a Central Asian perspective, the mutual trust behind the China–Kazakhstan visa exemption, and how Sinology might move from the deep study of a few to the understanding of many.',
          'The interview was published by CCTSS on 20 July 2026 and by the WeChat account of the School of Sinology and Chinese Studies on 21 July 2026.'
        ],
        contributions: [
          'Drafted the interview plan, conducted the interview on site and wrote the full text independently',
          'Talked with Adil Kaukenov face to face during the forum and produced the transcript and final copy',
          'Published by CCTSS and by the school’s WeChat account, credited to Wang Bowen, Class of 2025'
        ],
        facts: [
          ['Role', 'Interviewer · writer'],
          ['Subject', 'Adil Kaukenov, Director of the China Research Centre, Kazakhstan'],
          ['Occasion', 'Beijing Forum on Humanities (May 2026)'],
          ['Published', 'CCTSS (20 Jul) · school account (21 Jul)']
        ],
        tags: ['Academic interview', 'Central Asian Sinology', 'Beijing Forum on Humanities', 'Cross-cultural dialogue']
      }
    },
    w4: {
      zh: {
        kicker: 'PROJECT · 04 — 学生工作 / 海报设计',
        title: '模拟联合国社团 · 学术常规化与学术沙龙海报设计',
        alt: 'Model UN Society — Academic Sessions & Salon Poster Design',
        overview: [
          '作为北京语言大学模拟联合国社团公关部干事，我为社团的学术常规化活动与学术沙龙设计了海报。',
          '三套海报分别对应第一次学术常规化活动、第三次学术常规化活动与学术沙龙：以统一的字体与色块系统区分不同主题，同时让它们一眼可辨地属于同一个社团。'
        ],
        contributions: [
          '设计第一次、第三次学术常规化活动海报各 1 套',
          '设计学术沙龙海报 1 套',
          '同时承担社团日常公关与外宣工作'
        ],
        facts: [
          ['角色', '公关部干事 / 海报设计'],
          ['产出', '3 套活动海报'],
          ['类型', '学术常规化 ×2 · 学术沙龙 ×1'],
          ['社团', '北京语言大学模拟联合国社团']
        ],
        tags: ['模拟联合国', '海报设计', '学生社团', '学术活动']
      },
      en: {
        kicker: 'PROJECT · 04 — STUDENT WORK / POSTER DESIGN',
        title: 'Model UN Society — Academic Sessions & Salon Poster Design',
        alt: '模拟联合国社团 · 学术常规化与学术沙龙海报设计',
        overview: [
          'As a public relations officer of the Model United Nations Society at Beijing Language and Culture University, I designed the posters for the society’s regular academic sessions and its academic salon.',
          'The three posters — for the first and third regular academic sessions and for the salon — share one typographic and colour system by which each theme is set apart, while letting all three read at a glance as the same society.'
        ],
        contributions: [
          'Designed the poster for the first regular academic session',
          'Designed the poster for the third regular academic session',
          'Designed the poster for the academic salon and handled routine PR for the society'
        ],
        facts: [
          ['Role', 'PR officer · poster design'],
          ['Output', '3 event posters'],
          ['Type', '2 regular sessions · 1 academic salon'],
          ['Society', 'Model United Nations Society, BLCU']
        ],
        tags: ['Model United Nations', 'Poster design', 'Student society', 'Academic events']
      }
    },
    w5: {
      zh: {
        kicker: 'PROJECT · 05 — 学生工作 / 迎新晚会场控',
        title: '外国语言文化学院迎新晚会 · 场控',
        alt: 'School of Foreign Languages and Cultures Welcome Gala — Run-of-Show Control',
        overview: [
          '在外语学院的迎新晚会上，我担任场控。',
          '场控的工作不在台前：核对节目顺序与出场时间，协调舞台上下的话筒、道具与灯光提示，处理节目之间的转场与临时调整，让整台晚会按照流程单顺利推进。'
        ],
        contributions: [
          '负责晚会现场流程与节目转场',
          '与主持人、演员及后台各组对接出场与道具安排'
        ],
        facts: [
          ['角色', '场控'],
          ['场合', '外国语言文化学院迎新晚会'],
          ['职责', '现场流程 · 舞台调度 · 节目转场']
        ],
        tags: ['场控', '迎新晚会', '活动执行', '学生工作']
      },
      en: {
        kicker: 'PROJECT · 05 — STUDENT WORK / RUN-OF-SHOW CONTROL',
        title: 'School of Foreign Languages and Cultures Welcome Gala — Run-of-Show Control',
        alt: '外国语言文化学院迎新晚会 · 场控',
        overview: [
          'I worked as run-of-show (stage) control for the welcome gala of the School of Foreign Languages and Cultures.',
          'The job sits off stage: checking the running order and entrance times, coordinating mics, props and lighting cues between front and back of house, and handling transitions and last-minute changes so that the evening moves along the running sheet.'
        ],
        contributions: [
          'Kept the live programme and act-to-act transitions on schedule',
          'Liaised with hosts, performers and backstage teams on entrances and props'
        ],
        facts: [
          ['Role', 'Run-of-show control'],
          ['Occasion', 'Welcome Gala, School of Foreign Languages and Cultures'],
          ['Scope', 'Live programme · stage cues · transitions']
        ],
        tags: ['Run of show', 'Welcome gala', 'Event operations', 'Student work']
      }
    },
    w6: {
      zh: {
        kicker: 'PROJECT · 06 — 自媒体账号 / 小红书 · 抖音',
        title: '自媒体账号「江天暮雨」',
        alt: '“Jiangtian Muyu” — Self-Media Channel',
        overview: [
          '「江天暮雨」是我在小红书和抖音更新的自媒体账号，主要记录在比利时交换期间的生活与经历。',
          '从拍摄、剪辑到封面设计，全部由我一个人完成。它像一本公开的交换日记：布鲁塞尔的街道与天气、课堂内外的见闻，以及一个人在异国生活时的手忙脚乱与小小发现。'
        ],
        contributions: [
          '独立负责拍摄、剪辑、封面设计与发布',
          '在小红书与抖音同步更新交换生活记录',
          '自主完成选题与账号视觉风格规划'
        ],
        facts: [
          ['角色', '主理人 / 拍摄 · 剪辑 · 封面'],
          ['平台', '小红书 · 抖音'],
          ['内容', '比利时交换期间的生活与经历'],
          ['制作', '一人独立完成']
        ],
        tags: ['自媒体', '小红书', '抖音', '视频剪辑', '交换生活']
      },
      en: {
        kicker: 'PROJECT · 06 — SELF-MEDIA / XIAOHONGSHU · DOUYIN',
        title: '“Jiangtian Muyu” — Self-Media Channel',
        alt: '自媒体账号「江天暮雨」',
        overview: [
          'Jiangtian Muyu is my self-media channel on Xiaohongshu and Douyin, mainly recording life and experiences during my exchange in Belgium.',
          'Shooting, editing and cover design are all done by me alone. It works like a public exchange diary: streets and weather in Brussels, what happens inside and outside the classroom, and the small scrambles and small discoveries of living alone in another country.'
        ],
        contributions: [
          'Sole responsibility for shooting, editing, cover design and publishing',
          'Posted exchange-life records on both Xiaohongshu and Douyin',
          'Set topics and shaped the channel’s visual style independently'
        ],
        facts: [
          ['Role', 'Founder · shooting · editing · covers'],
          ['Platforms', 'Xiaohongshu · Douyin'],
          ['Content', 'Life and experiences during the exchange in Belgium'],
          ['Production', 'Solo']
        ],
        tags: ['Self-media', 'Xiaohongshu', 'Douyin', 'Video editing', 'Exchange life']
      }
    },
    w7: {
      zh: {
        kicker: 'PROJECT · 07 — 微信公众号 / 随笔',
        title: '微信公众号「野渡春风」',
        alt: '“Yedu Chunfeng” — A Personal WeChat Blog',
        overview: [
          '「野渡春风」是我的个人微信公众号，主要记录生活中的文字性思考。',
          '读到韦应物那句“野渡无人舟自横”，大概就能明白“野渡”二字的意思：不被安排的自在。这里不追热点，也不设栏目，只收录读书、行走与日常里那些值得停下来写一写的念头。'
        ],
        contributions: [
          '独立完成选题、写作、编辑与排版',
          '持续更新生活随笔与读书笔记'
        ],
        facts: [
          ['角色', '主笔 / 编辑 · 排版'],
          ['类型', '个人微信公众号'],
          ['内容', '生活中的文字性思考'],
          ['形式', '随笔 · 读书 · 日常']
        ],
        tags: ['微信公众号', '随笔', '文字', '日常记录']
      },
      en: {
        kicker: 'PROJECT · 07 — WECHAT BLOG / ESSAYS',
        title: '“Yedu Chunfeng” — A Personal WeChat Blog',
        alt: '微信公众号「野渡春风」',
        overview: [
          'Yedu Chunfeng is my personal WeChat blog, mainly recording textual reflections on life.',
          'The name comes from a line by the Tang poet Wei Yingwu — an untended ferry and a boat lying across the current in spring rain. It is not arranged for you; it simply lies there. This blog chases no trending topics and keeps no columns: it only collects thoughts worth pausing over from reading, walking and everyday life.'
        ],
        contributions: [
          'Sole responsibility for topics, writing, editing and layout',
          'Regular posts of personal essays and reading notes'
        ],
        facts: [
          ['Role', 'Writer · editor · layout'],
          ['Type', 'Personal WeChat official account'],
          ['Content', 'Textual reflections on everyday life'],
          ['Form', 'Essays · reading · daily life']
        ],
        tags: ['WeChat blog', 'Essay', 'Writing', 'Everyday notes']
      }
    }
  };

  /* ---------- Helpers ---------- */
  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (e) {}
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function escapeHTML(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  function viewFromHash() {
    var raw = (window.location.hash || '').replace(/^#\/?/, '');
    return VIEW_IDS.indexOf(raw) !== -1 ? raw : 'home';
  }

  /* ---------- State ---------- */
  var state = {
    theme: root.dataset.theme === 'dark' ? 'dark' : 'light',
    lang: root.dataset.lang === 'en' ? 'en' : 'zh',
    view: 'home',
    filter: 'all',
    detailId: null
  };
  var pendingFilter = null;

  /* ---------- DOM shortcuts ---------- */
  var grid = $('#workGrid');
  var filterButtons = $$('.sticky[data-filter]');
  var filterStatus = $('#filterStatus');
  var filterReset = $('#filterReset');
  var cards = $$('.entry-card', grid);
  var toast = $('#toast');
  var detailDialog = $('#detailDialog');
  var detailContent = $('#detailContent');
  var detailClose = $('#detailClose');
  var copyTimers = new WeakMap();
  var toastTimer = null;
  var themeTimer = null;
  var detailOpener = null;

  /* ---------- Theme ---------- */
  function setTheme(theme, options) {
    options = options || {};
    theme = theme === 'dark' ? 'dark' : 'light';
    var changed = state.theme !== theme;
    state.theme = theme;

    if (changed && options.animate !== false && !reduceMotion.matches) {
      root.classList.add('is-theme-animating');
      window.clearTimeout(themeTimer);
      themeTimer = window.setTimeout(function () { root.classList.remove('is-theme-animating'); }, 480);
    }
    root.dataset.theme = theme;

    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#43494E' : '#EBF3F7');

    $$('.seg--theme').forEach(function (seg) { seg.dataset.active = theme; });
    $$('[data-theme-btn]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.themeBtn === theme));
    });

    if (options.persist !== false) store('wbw-theme', theme);
  }

  /* ---------- Language ---------- */
  function updateMeta() {
    var ui = UI[state.lang];
    document.title = ui.titles[state.view] || ui.titles.home;
    var desc = $('meta[name="description"]');
    if (desc) desc.setAttribute('content', ui.desc);
  }

  function updateCopyButton(btn, copied) {
    var lang = state.lang;
    var suffix = capitalize(lang);
    var label = copied ? btn.dataset['done' + suffix] : btn.dataset['label' + suffix];
    if (!label) return;
    btn.setAttribute('aria-label', label);
    btn.classList.toggle('is-copied', copied);
    var text = btn.querySelector('.copy-text');
    if (text) text.textContent = copied ? UI[lang].copied : UI[lang].copy;
  }

  function applyLanguage(lang, options) {
    options = options || {};
    state.lang = lang === 'en' ? 'en' : 'zh';
    var l = state.lang;

    root.dataset.lang = l;
    root.lang = l === 'zh' ? 'zh-CN' : 'en';

    $$('[data-zh]').forEach(function (el) {
      el.textContent = l === 'zh' ? el.dataset.zh : el.dataset.en;
    });
    $$('[data-zh-aria]').forEach(function (el) {
      el.setAttribute('aria-label', l === 'zh' ? el.dataset.zhAria : el.dataset.enAria);
    });
    $$('[data-zh-alt]').forEach(function (el) {
      el.setAttribute('alt', l === 'zh' ? el.dataset.zhAlt : el.dataset.enAlt);
    });
    $$('[data-zh-title]').forEach(function (el) {
      el.setAttribute('title', l === 'zh' ? el.dataset.zhTitle : el.dataset.enTitle);
    });

    $$('.seg--lang').forEach(function (seg) { seg.dataset.active = l; });
    $$('[data-lang-btn]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.langBtn === l));
    });

    $$('.copy-btn').forEach(function (btn) {
      updateCopyButton(btn, btn.classList.contains('is-copied'));
    });

    hideToast(true);
    updateFilterUI(false);
    updateMeta();

    if (detailDialog.open && state.detailId) renderDetail(state.detailId);

    if (options.persist !== false) store('wbw-lang', l);
  }

  /* ---------- View router ---------- */
  function setActiveNav(view) {
    $$('[data-nav]').forEach(function (link) {
      if (link.dataset.nav === view) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  function showView(view, options) {
    options = options || {};
    if (VIEW_IDS.indexOf(view) === -1) view = 'home';
    state.view = view;

    VIEW_IDS.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.hidden = id !== view;
    });
    setActiveNav(view);
    updateMeta();

    if (options.scroll !== false) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }

    if (options.animate !== false && !reduceMotion.matches) {
      var active = document.getElementById(view);
      if (!active) return;
      var sheet = active.querySelector('.sheet');
      var under = active.querySelector('.under-sheet');
      var tuck = active.querySelector('.tuck-dock');
      if (sheet && sheet.animate) {
        sheet.animate(
          [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 420, easing: 'cubic-bezier(.2, .8, .2, 1)' }
        );
      }
      if (under && under.animate) {
        under.animate(
          [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 460, delay: 80, easing: 'cubic-bezier(.2, .8, .2, 1)', fill: 'backwards' }
        );
      }
      if (tuck && tuck.animate) {
        tuck.animate(
          [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 460, delay: 140, easing: 'cubic-bezier(.2, .8, .2, 1)', fill: 'backwards' }
        );
      }
    }
  }

  function handleRoute() {
    var raw = (window.location.hash || '').replace(/^#\/?/, '');
    if (!raw) raw = VIEW_IDS[0]; /* back to a bare URL (# stripped by history) lands on the index sheet */
    if (VIEW_IDS.indexOf(raw) === -1) return;
    var jump = pendingFilter;
    pendingFilter = null;
    showView(raw, { scroll: true });
    if (raw === 'works') {
      var target = jump || 'all';
      if (state.filter !== target) {
        state.filter = target;
        updateFilterUI(true);
      }
    }
  }

  /* ---------- Sticky-note filter ---------- */
  function updateFilterUI(animate) {
    var l = state.lang;
    var f = state.filter;

    filterButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.filter === f));
    });
    grid.dataset.filter = f;
    filterStatus.textContent = UI[l].filter[f];
    filterReset.hidden = f === 'all';

    cards.forEach(function (card) {
      var show = f === 'all' || card.dataset.kind === f;
      if (show) {
        if (card.hidden) {
          card.hidden = false;
          if (animate && !reduceMotion.matches && card.animate) {
            card.animate(
              [{ opacity: 0, transform: 'translateY(14px) scale(.985)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }],
              { duration: 340, easing: 'cubic-bezier(.2, .8, .2, 1)' }
            );
          }
        }
      } else {
        card.hidden = true;
      }
    });
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.dataset.filter;
      state.filter = state.filter === f ? 'all' : f;
      updateFilterUI(true);
    });
  });
  filterReset.addEventListener('click', function () {
    state.filter = 'all';
    updateFilterUI(true);
  });

  /* ---------- Toast ---------- */
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { hideToast(false); }, 2300);
  }
  function hideToast(immediate) {
    if (!toast) return;
    window.clearTimeout(toastTimer);
    toast.classList.remove('is-visible');
    if (immediate) toast.textContent = '';
  }

  /* ---------- Copy to clipboard ---------- */
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.left = '0';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove();
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return legacyCopy(text); }
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  function handleCopy(btn) {
    var text = btn.dataset.copy || '';
    copyText(text).then(function (ok) {
      if (!ok) {
        showToast(UI[state.lang].copyFail);
        return;
      }
      var suffix = capitalize(state.lang);
      updateCopyButton(btn, true);
      showToast(btn.dataset['done' + suffix] || UI[state.lang].copied);
      window.clearTimeout(copyTimers.get(btn));
      copyTimers.set(btn, window.setTimeout(function () {
        updateCopyButton(btn, false);
      }, 2000));
    });
  }

  /* ---------- Modal helpers ---------- */
  function syncModalLock() {
    root.classList.toggle('has-modal', !!(detailDialog && detailDialog.open));
  }

  function closeOnBackdrop(dialog) {
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close();
    });
  }

  /* ---------- Project / paper dossier ---------- */
  function renderLinks(links, labels) {
    if (!links || !links.length) return '';
    var items = links.map(function (link, index) {
      var label = state.lang === 'zh' ? link.zh : link.en;
      var source = state.lang === 'zh' ? link.srcZh : link.srcEn;
      var meta = [link.date, source].filter(Boolean).join(' · ');
      return '<li><a href="' + escapeHTML(link.url) + '" target="_blank" rel="noopener noreferrer">' +
        '<span class="detail-link__no" aria-hidden="true">' + pad2(index + 1) + '</span>' +
        '<span class="detail-link__body">' +
          '<span class="detail-link__label">' + escapeHTML(label) + '</span>' +
          '<span class="detail-link__meta">' + escapeHTML(meta) + '</span>' +
        '</span>' +
        '<span class="detail-link__arrow" aria-hidden="true">↗</span>' +
      '</a></li>';
    }).join('');
    return '<h3 class="detail-h">' + escapeHTML(labels.links) + '</h3>' +
      '<ul class="detail-links">' + items + '</ul>';
  }

  function renderDetail(id) {
    var entry = DETAILS[id];
    if (!entry) return;
    var data = entry[state.lang];
    var labels = UI[state.lang].detail;
    if (!data) return;

    var facts = data.facts.map(function (row) {
      return '<div><dt>' + escapeHTML(row[0]) + '</dt><dd>' + escapeHTML(row[1]) + '</dd></div>';
    }).join('');
    var points = data.contributions.map(function (item) {
      return '<li>' + escapeHTML(item) + '</li>';
    }).join('');
    var paragraphs = data.overview.map(function (item) {
      return '<p>' + escapeHTML(item) + '</p>';
    }).join('');
    var tags = data.tags.map(function (tag) {
      return '<li>' + escapeHTML(tag) + '</li>';
    }).join('');
    var links = renderLinks(entry.links, labels);

    detailContent.innerHTML =
      '<p class="detail-kicker">' + escapeHTML(data.kicker) + '</p>' +
      '<h2 class="detail-title" id="detailTitle">' + escapeHTML(data.title) + '</h2>' +
      '<p class="detail-alt">' + escapeHTML(data.alt) + '</p>' +
      '<div class="detail-grid">' +
        '<div class="detail-main">' +
          '<h3 class="detail-h">' + escapeHTML(labels.overview) + '</h3>' +
          paragraphs +
          '<h3 class="detail-h">' + escapeHTML(labels.contribution) + '</h3>' +
          '<ul class="detail-list">' + points + '</ul>' +
          links +
        '</div>' +
        '<aside class="detail-side">' +
          '<h3 class="detail-h">' + escapeHTML(labels.facts) + '</h3>' +
          '<dl class="detail-facts">' + facts + '</dl>' +
          '<h3 class="detail-h">' + escapeHTML(labels.tags) + '</h3>' +
          '<ul class="detail-tags">' + tags + '</ul>' +
        '</aside>' +
      '</div>';
  }

  function openDetail(id, opener) {
    if (!DETAILS[id]) return;
    state.detailId = id;
    renderDetail(id);
    if (!detailDialog.open) detailDialog.showModal();
    detailOpener = opener || null;
    syncModalLock();
    detailContent.scrollTop = 0;
  }

  $$('[data-detail]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openDetail(btn.dataset.detail, btn);
    });
  });
  detailClose.addEventListener('click', function () { detailDialog.close(); });
  closeOnBackdrop(detailDialog);
  detailDialog.addEventListener('close', function () {
    syncModalLock();
    if (detailOpener) detailOpener.focus({ preventScroll: true });
    detailOpener = null;
  });

  /* ---------- Global click delegation ---------- */
  document.addEventListener('click', function (event) {
    var copyBtn = event.target.closest('.copy-btn');
    if (copyBtn) { handleCopy(copyBtn); return; }

    var jumpLink = event.target.closest('[data-jump-filter]');
    if (jumpLink) pendingFilter = jumpLink.dataset.jumpFilter || 'all';

    var topBtn = event.target.closest('[data-to-top]');
    if (topBtn) {
      window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      return;
    }

    var hashLink = event.target.closest('a[href^="#"]');
    if (hashLink) {
      var id = hashLink.getAttribute('href').slice(1);
      if (VIEW_IDS.indexOf(id) !== -1 && id === state.view) {
        event.preventDefault();
        if (id === 'works' && state.filter !== 'all' && !hashLink.hasAttribute('data-jump-filter')) {
          state.filter = 'all';
          updateFilterUI(true);
        }
        window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
        if (jumpLink) {
          var wanted = pendingFilter;
          pendingFilter = null;
          if (state.filter !== wanted) { state.filter = wanted; updateFilterUI(true); }
        }
      }
    }
  });

  /* ---------- Control bindings ---------- */
  $$('[data-theme-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.dataset.themeBtn !== state.theme) setTheme(btn.dataset.themeBtn);
    });
  });
  $$('[data-lang-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.dataset.langBtn !== state.lang) applyLanguage(btn.dataset.langBtn);
    });
  });

  window.addEventListener('hashchange', handleRoute);

  /* ---------- Boot ---------- */
  state.view = viewFromHash();
  setTheme(state.theme, { persist: false, animate: false });
  applyLanguage(state.lang, { persist: false });
  showView(state.view, { scroll: true, animate: false });
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
})();
