export const languages = [
  { code: "en", label: "English", shortLabel: "EN" },
  { code: "ja", label: "Japanese", shortLabel: "日本語" },
] as const

export type Language = (typeof languages)[number]["code"]

export const defaultLanguage: Language = "en"

export type LocalizedProgram = {
  iconName: "Languages" | "Building2" | "Briefcase" | "Utensils" | "Plane"
  title: string
  href?: string
  description: string
  features: string[]
}

export type LocalizedFeature = {
  iconName: "Building2" | "Users" | "GraduationCap" | "CheckCircle"
  title: string
  description: string
}

export type LocalizedDestination = {
  name: string
  description: string
  image: string
}

export type LocalizedPartnerBenefit = {
  iconName: "Users" | "Handshake" | "Globe" | "TrendingUp"
  title: string
  description: string
}

export const dictionary = {
  en: {
    common: {
      brand: "Global Ryugaku Network",
      tagline: "Study in Japan",
      language: "Language",
    },
    nav: {
      home: [
        { name: "About", href: "#about" },
        { name: "Language Schools", href: "/language-schools" },
        { name: "Vocational Schools", href: "/vocational-schools" },
        { name: "Programs", href: "#programs" },
        { name: "Why Japan", href: "#why-study-abroad" },
        { name: "Partner", href: "#partner" },
        { name: "Contact", href: "#contact" },
      ],
      inner: [
        { name: "Home", href: "/" },
        { name: "Language Schools", href: "/language-schools" },
        { name: "Vocational Schools", href: "/vocational-schools" },
        { name: "Contact", href: "/#contact" },
      ],
      cta: "Get Started",
    },
    hero: {
      eyebrow: "Global Ryugaku Network",
      title: "Start Your Study Journey in Japan",
      description:
        "Global Ryugaku Network helps international students explore Japanese language schools, vocational schools, and universities with clear, personal guidance.",
      apply: "Apply Now",
      partner: "Partner With Us",
      imageAlt: "International students on campus",
    },
    about: {
      eyebrow: "About Us",
      title: "A More Personal Way to Explore Study in Japan",
      intro:
        "Global Ryugaku Network is currently focused on helping students explore study opportunities in Japan with clear, practical guidance.",
      body:
        "Our goal is to make the process feel more approachable, more transparent, and more personal for students planning their next step.",
      vision:
        "While our long-term vision is to build a global education network, we are starting with Japan and growing carefully over time.",
      features: [
        {
          iconName: "Building2",
          title: "Japan-Focused Network",
          description:
            "We are currently focused on building relationships with schools and education providers in Japan.",
        },
        {
          iconName: "Users",
          title: "Personalized Support",
          description:
            "We provide guidance based on each student's goals, background, and study plans.",
        },
        {
          iconName: "GraduationCap",
          title: "Practical Study Paths",
          description:
            "We focus on language schools, vocational schools, and universities in Japan.",
        },
        {
          iconName: "CheckCircle",
          title: "Application Guidance",
          description:
            "We help students understand the application process and prepare for studying in Japan.",
        },
      ] satisfies LocalizedFeature[],
    },
    destinations: {
      eyebrow: "Destinations",
      title: "Explore Study Destinations in Japan",
      description:
        "We are currently focused on Japan and helping students discover cities that match their study goals, lifestyle, and future plans.",
      items: [
        {
          name: "Tokyo",
          description:
            "A dynamic global city with a wide range of language schools, universities, and career-focused study opportunities.",
          image: "/images/Tokyo.jpg",
        },
        {
          name: "Osaka",
          description:
            "Known for its energy, accessibility, and friendly atmosphere, Osaka is a popular choice for students seeking both study and city life.",
          image: "/images/Osaka.jpg",
        },
        {
          name: "Nagoya",
          description:
            "A major industrial and education hub offering a balance between city life and affordability, with strong opportunities in engineering, manufacturing, and practical study paths.",
          image: "/images/Nagoya.jpg",
        },
        {
          name: "Kyoto",
          description:
            "A city that blends traditional culture with modern education, offering a unique environment for international students.",
          image: "/images/Kyoto.jpg",
        },
      ] satisfies LocalizedDestination[],
    },
    programs: {
      eyebrow: "Programs",
      title: "Study Paths We Focus On",
      description:
        "We currently focus on helping students explore realistic study opportunities in Japan, with plans to expand our network over time.",
      items: [
        {
          iconName: "Languages",
          title: "Language Schools",
          href: "/language-schools",
          description:
            "Japanese language programs designed to help students build fluency, confidence, and daily communication skills.",
          features: [
            "Short-term and long-term courses",
            "Multiple proficiency levels",
            "Language and cultural immersion",
          ],
        },
        {
          iconName: "Building2",
          title: "Universities",
          description:
            "Undergraduate and postgraduate study options for students who want to pursue higher education in Japan.",
          features: [
            "Bachelor's and Master's pathways",
            "Academic progression support",
            "Long-term study opportunities",
          ],
        },
        {
          iconName: "Briefcase",
          title: "Vocational Schools",
          href: "/vocational-schools",
          description:
            "Practical, career-focused education for students who want hands-on training and industry-relevant skills.",
          features: [
            "Applied learning environment",
            "Career-oriented programs",
            "Specialized study options",
          ],
        },
        {
          iconName: "Utensils",
          title: "Hospitality Education",
          description:
            "Programs suited to students interested in hospitality, service, tourism, and related professional pathways.",
          features: [
            "Hospitality-focused learning",
            "Service industry preparation",
            "Practical career direction",
          ],
        },
        {
          iconName: "Plane",
          title: "Future Global Pathways",
          description:
            "As our network grows, we plan to expand into wider international study opportunities beyond Japan.",
          features: [
            "Careful step-by-step expansion",
            "Future destination growth",
            "Long-term global vision",
          ],
        },
      ] satisfies LocalizedProgram[],
    },
    whyStudyAbroad: {
      eyebrow: "Why Study Abroad",
      title: "More Than Education",
      description:
        "Studying abroad is not only about entering a school. It is also about gaining new perspectives, developing confidence, and building a foundation for future opportunities.",
      highlights: [
        { value: "Japan", label: "Current main focus" },
        { value: "Step by step", label: "Careful network growth" },
        { value: "Personal", label: "Guidance approach" },
      ],
      benefits: [
        {
          title: "Access to New Opportunities",
          description:
            "Studying abroad can open doors to new academic, cultural, and personal experiences that are difficult to gain from staying in one place.",
        },
        {
          title: "Language and Communication Growth",
          description:
            "Living and studying in a different environment helps students improve communication skills, cultural understanding, and confidence.",
        },
        {
          title: "Personal Development",
          description:
            "Students often become more independent, adaptable, and resilient through the experience of studying in another country.",
        },
        {
          title: "Broader Career Perspective",
          description:
            "International study can help students build a wider perspective that supports future career planning and long-term goals.",
        },
      ],
    },
    partner: {
      eyebrow: "Partners",
      title: "Work With Us",
      description:
        "We are building partnerships with schools and education providers who are interested in connecting with international students.",
      benefits: [
        {
          iconName: "Users",
          title: "Access to Global Students",
          description:
            "Connect with students from different countries who are actively looking for study opportunities.",
        },
        {
          iconName: "Handshake",
          title: "Simple Collaboration",
          description:
            "We focus on building straightforward and transparent partnerships with education providers.",
        },
        {
          iconName: "Globe",
          title: "Growing Network",
          description:
            "Be part of a network that is gradually expanding beyond Japan into global education opportunities.",
        },
        {
          iconName: "TrendingUp",
          title: "Long-Term Growth",
          description:
            "Our goal is to build sustainable partnerships that grow over time, not short-term transactions.",
        },
      ] satisfies LocalizedPartnerBenefit[],
    },
    contact: {
      eyebrow: "Contact",
      title: "Contact Us",
      description:
        "We currently help students study in Japan and are expanding globally.",
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "Your email address",
      message: "Message",
      messagePlaceholder: "How can we help you?",
      send: "Send Message",
      receivedTitle: "Message received",
      receivedBody:
        "Thank you for contacting us. We will get back to you as soon as possible.",
      sendAnother: "Send another message",
      getInTouch: "Get in touch",
      currentFocusTitle: "Current focus",
      currentFocusBody:
        "We are currently focused on helping students study in Japan and expanding globally.",
      info: [
        { label: "Email", value: "info@globalryugakunetwork.com" },
        { label: "Phone", value: "+81 70-9066-5906" },
        { label: "Location", value: "Wakayama-shi, Japan" },
        { label: "Hours", value: "24 hours" },
      ],
    },
    form: {
      eyebrow: "Apply",
      title: "Start Your Journey",
      description:
        "Fill in the form and we will guide you step by step based on your study goals, timing, and current situation.",
      firstName: "First Name",
      lastName: "Last Name",
      email: "Email",
      phone: "Phone",
      phoneExample: "Example: +81 90 1234 5678",
      countryOfResidence: "Country of Residence",
      nationality: "Nationality",
      desiredCity: "Desired City",
      desiredProgram: "Desired Program",
      desiredStartDate: "Desired Start Date",
      japaneseLevel: "Japanese Level",
      budgetRange: "Budget Range",
      urgency: "Urgency",
      preferredContact: "Preferred Contact Method",
      referralCode: "Referral Code (optional)",
      referralHelp: "If someone referred you, please enter their referral code.",
      message: "Message",
      submit: "Start Your Journey",
      submitting: "Submitting...",
      submittedEyebrow: "Application Received",
      submittedTitle: "Thank you",
      submittedBody: "We will review your details and contact you soon.",
      submitAnother: "Submit Another",
      placeholders: {
        firstName: "First name",
        lastName: "Last name",
        email: "Enter your email",
        code: "Code",
        countrySearch: "Search country, ISO, or code...",
        country: "Select country",
        nationality: "Select nationality",
        desiredCity: "e.g. Tokyo, Osaka, Nagoya",
        program: "Select program",
        startDate: "Select start date",
        japaneseLevel: "Select level",
        budget: "Select budget range",
        urgency: "Select urgency",
        contactMethod: "Select contact method",
        referralCode: "Enter referral code if you have one",
        message: "Tell us about your goals or questions",
      },
      emptyCountry: "No country found.",
      emptyNationality: "No nationality found.",
      emptyPhoneCode: "No phone code found.",
      notSure: "Not Sure Yet",
      validation: {
        firstName: "Please enter your first name",
        lastName: "Please enter your last name",
        email: "Please enter your email",
        country: "Please select your country of residence",
        nationality: "Please select your nationality",
        program: "Please select a desired program",
        startDate: "Please select a desired start date",
        japaneseLevel: "Please select your Japanese level",
        phone: "Please complete both phone fields or leave both blank",
        fallback: "Submission failed. Please try again.",
      },
    },
    footer: {
      description:
        "We currently help students explore study opportunities in Japan and are building a global education network step by step.",
      navigation: "Navigation",
      contact: "Contact",
      copyright: "© 2026 Global Ryugaku Network. All rights reserved.",
      focus: "Focused on Japan, expanding globally.",
    },
    programPages: {
      languageSchools: {
        hero: {
          title: "Japanese Language Schools in Japan",
          subtitle:
            "We help students explore suitable language school options in Japan based on their goals, current Japanese level, and preferred city.",
          image:
            "https://images.unsplash.com/photo-1526481280690-7b7d5a4d2ecb?auto=format&fit=crop&w=1200&q=80",
          eyebrow: "Language Schools",
          imageAlt: "Students studying in Japan",
        },
        highlightSection: {
          title: "Why students choose language schools",
          items: [
            {
              title: "Beginner Friendly",
              description:
                "Language schools are one of the most accessible starting points for students who want to begin studying Japanese in Japan.",
            },
            {
              title: "Flexible Pathways",
              description:
                "They can support students who want to improve daily communication, prepare for JLPT, or continue toward higher education.",
            },
            {
              title: "Structured Learning",
              description:
                "Students benefit from a clear learning environment, regular classes, and immersion in Japanese daily life.",
            },
          ],
        },
        infoSections: [
          {
            title: "Who language schools are for",
            background: "slate",
            items: [
              "Students who want to start learning Japanese from beginner to advanced level.",
              "Students preparing for vocational school or university in Japan.",
              "People who want structured language study combined with life experience in Japan.",
            ],
          },
          {
            title: "Common study goals",
            background: "white",
            items: [
              "Improve speaking, listening, reading, and writing skills.",
              "Prepare for JLPT exams such as N5 to N2.",
              "Build a pathway toward further study or future work opportunities in Japan.",
            ],
          },
          {
            title: "Typical intake periods",
            background: "slate",
            items: [
              "Many language schools in Japan accept students in April, July, October, and January.",
              "The best intake depends on your timing, documents, and school availability.",
              "We help guide students toward a realistic starting period based on their situation.",
            ],
          },
        ],
        cta: {
          title: "Ask About Language School Options",
          subtitle:
            "Tell us your study goals, preferred city, and current Japanese level so we can guide you toward a suitable next step.",
        },
      },
      vocationalSchools: {
        hero: {
          title: "Vocational Schools in Japan",
          subtitle:
            "We help students explore practical and career-focused education in Japan, including fields such as hospitality, business, IT, design, and other specialized pathways.",
          image:
            "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
          eyebrow: "Vocational Schools",
          imageAlt: "Students in a practical learning environment",
        },
        highlightSection: {
          title: "Why students choose vocational schools",
          items: [
            {
              title: "Career Focused",
              description:
                "Vocational schools are suited to students who want practical training connected to real industries and job skills.",
            },
            {
              title: "Hands-On Learning",
              description:
                "Many students prefer vocational education because it is more applied and skill-based than a purely academic path.",
            },
            {
              title: "Specialized Direction",
              description:
                "These schools can help students move toward focused industries such as hospitality, business, IT, design, and service fields.",
            },
          ],
        },
        infoSections: [
          {
            title: "Who vocational schools are for",
            background: "slate",
            items: [
              "Students who want practical skills for a specific career path.",
              "Students interested in hands-on learning rather than purely academic study.",
              "People aiming to build expertise in industries such as hospitality, IT, business, design, and service-related work.",
            ],
          },
          {
            title: "Common study fields",
            background: "white",
            items: [
              "Hospitality and tourism.",
              "Business and management.",
              "Information technology and digital skills.",
              "Design, creative fields, and other specialized training areas.",
            ],
          },
          {
            title: "Important things to know",
            background: "slate",
            items: [
              "Vocational schools often require a clearer career goal than language schools.",
              "Some programs may expect a higher level of Japanese ability depending on the course.",
              "We help students understand which pathways may be realistic based on their background and goals.",
            ],
          },
        ],
        cta: {
          title: "Ask About Vocational School Pathways",
          subtitle:
            "Tell us your interests, study goals, and Japanese level so we can help you explore realistic vocational options in Japan.",
        },
      },
    },
  },
  ja: {
    common: {
      brand: "Global Ryugaku Network",
      tagline: "日本留学サポート",
      language: "言語",
    },
    nav: {
      home: [
        { name: "私たちについて", href: "#about" },
        { name: "日本語学校", href: "/language-schools" },
        { name: "専門学校", href: "/vocational-schools" },
        { name: "進学プログラム", href: "#programs" },
        { name: "日本を選ぶ理由", href: "#why-study-abroad" },
        { name: "提携について", href: "#partner" },
        { name: "お問い合わせ", href: "#contact" },
      ],
      inner: [
        { name: "ホーム", href: "/" },
        { name: "日本語学校", href: "/language-schools" },
        { name: "専門学校", href: "/vocational-schools" },
        { name: "お問い合わせ", href: "/#contact" },
      ],
      cta: "相談する",
    },
    hero: {
      eyebrow: "Global Ryugaku Network",
      title: "日本留学への第一歩をここから",
      description:
        "Global Ryugaku Networkは、日本語学校、専門学校、大学への進学を目指す留学生に、わかりやすく一人ひとりに合わせたサポートを提供します。",
      apply: "今すぐ相談する",
      partner: "提携について",
      imageAlt: "キャンパスにいる留学生",
    },
    about: {
      eyebrow: "私たちについて",
      title: "日本留学をもっと身近で安心できるものに",
      intro:
        "Global Ryugaku Networkは、日本で学びたい学生が自分に合った進路を見つけられるよう、実践的でわかりやすい情報を提供しています。",
      body:
        "留学準備の流れをより透明で、相談しやすく、一人ひとりに合ったものにすることを大切にしています。",
      vision:
        "将来的には世界につながる教育ネットワークを目指しながら、まずは日本留学に集中して丁寧に広げています。",
      features: [
        {
          iconName: "Building2",
          title: "日本に特化したネットワーク",
          description:
            "日本の学校や教育機関との関係づくりを中心に進めています。",
        },
        {
          iconName: "Users",
          title: "個別サポート",
          description:
            "学生の目標、背景、学習計画に合わせて案内します。",
        },
        {
          iconName: "GraduationCap",
          title: "現実的な進学ルート",
          description:
            "日本語学校、専門学校、大学などの進路を中心にサポートします。",
        },
        {
          iconName: "CheckCircle",
          title: "出願準備の案内",
          description:
            "出願の流れを理解し、日本で学ぶ準備を進められるよう支援します。",
        },
      ] satisfies LocalizedFeature[],
    },
    destinations: {
      eyebrow: "留学先",
      title: "日本の留学先を探す",
      description:
        "学習目標、生活スタイル、将来の計画に合う都市を見つけられるよう、日本を中心にサポートしています。",
      items: [
        {
          name: "東京",
          description:
            "語学学校、大学、キャリアにつながる学びの選択肢が豊富な国際都市です。",
          image: "/images/Tokyo.jpg",
        },
        {
          name: "大阪",
          description:
            "活気があり、交通の便もよく、親しみやすい雰囲気で、学びと都市生活の両方を求める学生に人気です。",
          image: "/images/Osaka.jpg",
        },
        {
          name: "名古屋",
          description:
            "産業と教育の拠点で、都市の便利さと生活費のバランスが取りやすく、実践的な学びにも向いています。",
          image: "/images/Nagoya.jpg",
        },
        {
          name: "京都",
          description:
            "伝統文化と現代的な教育環境が共存し、留学生にとって独自の学びの環境があります。",
          image: "/images/Kyoto.jpg",
        },
      ] satisfies LocalizedDestination[],
    },
    programs: {
      eyebrow: "プログラム",
      title: "主な進学ルート",
      description:
        "現在は日本での現実的な進学機会を中心に案内し、今後ネットワークを広げていく予定です。",
      items: [
        {
          iconName: "Languages",
          title: "日本語学校",
          href: "/language-schools",
          description:
            "日本語力、日常会話、学習への自信を伸ばすための日本語プログラムです。",
          features: [
            "短期・長期コース",
            "さまざまな日本語レベルに対応",
            "言語と文化を体験できる環境",
          ],
        },
        {
          iconName: "Building2",
          title: "大学",
          description:
            "日本で高等教育を目指す学生向けの学部・大学院進学の選択肢です。",
          features: [
            "学部・大学院への進学ルート",
            "学習計画のサポート",
            "長期的な留学の選択肢",
          ],
        },
        {
          iconName: "Briefcase",
          title: "専門学校",
          href: "/vocational-schools",
          description:
            "実践的なスキルや業界につながる学びを重視した、キャリア志向の教育です。",
          features: [
            "実践的な学習環境",
            "キャリアにつながるプログラム",
            "専門分野に特化した学び",
          ],
        },
        {
          iconName: "Utensils",
          title: "ホスピタリティ教育",
          description:
            "ホテル、サービス、観光などの分野に関心がある学生に向いたプログラムです。",
          features: [
            "ホスピタリティ分野の学び",
            "サービス業界への準備",
            "実践的なキャリア形成",
          ],
        },
        {
          iconName: "Plane",
          title: "将来の海外進学ルート",
          description:
            "ネットワークの成長に合わせて、日本以外の留学機会にも広げていく予定です。",
          features: [
            "段階的なネットワーク拡大",
            "将来的な留学先の追加",
            "長期的なグローバルビジョン",
          ],
        },
      ] satisfies LocalizedProgram[],
    },
    whyStudyAbroad: {
      eyebrow: "留学の価値",
      title: "学びだけではない経験",
      description:
        "留学は学校に入ることだけではありません。新しい視点、自信、将来の可能性につながる土台を育てる経験です。",
      highlights: [
        { value: "日本", label: "現在の主な対象" },
        { value: "一歩ずつ", label: "丁寧なネットワーク拡大" },
        { value: "個別対応", label: "サポートの姿勢" },
      ],
      benefits: [
        {
          title: "新しい機会へのアクセス",
          description:
            "留学は、同じ場所にいるだけでは得にくい学び、文化、人との出会いを広げます。",
        },
        {
          title: "語学力とコミュニケーション力の成長",
          description:
            "異なる環境で生活し学ぶことで、言語力、異文化理解、自信を伸ばせます。",
        },
        {
          title: "自立と成長",
          description:
            "海外で学ぶ経験を通して、自立心、柔軟性、困難に向き合う力が育ちます。",
        },
        {
          title: "広いキャリア視点",
          description:
            "国際的な学びは、将来のキャリアや長期的な目標を考えるうえで広い視点を与えてくれます。",
        },
      ],
    },
    partner: {
      eyebrow: "パートナー",
      title: "提携について",
      description:
        "留学生とのつながりを求める学校や教育機関とのパートナーシップを築いています。",
      benefits: [
        {
          iconName: "Users",
          title: "海外学生との接点",
          description:
            "留学先を探しているさまざまな国の学生とつながる機会をつくります。",
        },
        {
          iconName: "Handshake",
          title: "わかりやすい協力体制",
          description:
            "教育機関との透明でシンプルなパートナーシップを大切にしています。",
        },
        {
          iconName: "Globe",
          title: "成長するネットワーク",
          description:
            "日本から世界へ、少しずつ広がる教育ネットワークの一部になれます。",
        },
        {
          iconName: "TrendingUp",
          title: "長期的な成長",
          description:
            "短期的な取引ではなく、継続的に育つパートナーシップを目指します。",
        },
      ] satisfies LocalizedPartnerBenefit[],
    },
    contact: {
      eyebrow: "お問い合わせ",
      title: "お問い合わせ",
      description:
        "現在は日本留学を中心にサポートし、将来的に世界へ広げていきます。",
      name: "お名前",
      namePlaceholder: "お名前",
      email: "メール",
      emailPlaceholder: "メールアドレス",
      message: "メッセージ",
      messagePlaceholder: "ご相談内容をご記入ください",
      send: "送信する",
      receivedTitle: "メッセージを受け取りました",
      receivedBody:
        "お問い合わせありがとうございます。できるだけ早くご連絡いたします。",
      sendAnother: "別のメッセージを送る",
      getInTouch: "連絡先",
      currentFocusTitle: "現在の対象",
      currentFocusBody:
        "現在は日本留学を中心にサポートし、将来的に世界へ広げていきます。",
      info: [
        { label: "メール", value: "info@globalryugakunetwork.com" },
        { label: "電話", value: "+81 70-9066-5906" },
        { label: "所在地", value: "和歌山市, 日本" },
        { label: "受付時間", value: "24時間" },
      ],
    },
    form: {
      eyebrow: "相談フォーム",
      title: "留学相談を始める",
      description:
        "目標、希望時期、現在の状況に合わせて、次のステップをご案内します。",
      firstName: "名",
      lastName: "姓",
      email: "メール",
      phone: "電話番号",
      phoneExample: "例: +81 90 1234 5678",
      countryOfResidence: "居住国",
      nationality: "国籍",
      desiredCity: "希望都市",
      desiredProgram: "希望プログラム",
      desiredStartDate: "希望開始時期",
      japaneseLevel: "日本語レベル",
      budgetRange: "予算",
      urgency: "相談の緊急度",
      preferredContact: "希望連絡方法",
      referralCode: "紹介コード（任意）",
      referralHelp: "紹介者がいる場合は紹介コードを入力してください。",
      message: "メッセージ",
      submit: "相談を送信する",
      submitting: "送信中...",
      submittedEyebrow: "送信完了",
      submittedTitle: "ありがとうございます",
      submittedBody: "内容を確認し、近日中にご連絡いたします。",
      submitAnother: "もう一度送信する",
      placeholders: {
        firstName: "名",
        lastName: "姓",
        email: "メールアドレス",
        code: "国番号",
        countrySearch: "国名、ISO、国番号で検索...",
        country: "国を選択",
        nationality: "国籍を選択",
        desiredCity: "例: 東京、大阪、名古屋",
        program: "プログラムを選択",
        startDate: "開始時期を選択",
        japaneseLevel: "レベルを選択",
        budget: "予算を選択",
        urgency: "緊急度を選択",
        contactMethod: "連絡方法を選択",
        referralCode: "紹介コードがあれば入力してください",
        message: "目標や質問をご記入ください",
      },
      emptyCountry: "該当する国が見つかりません。",
      emptyNationality: "該当する国籍が見つかりません。",
      emptyPhoneCode: "該当する国番号が見つかりません。",
      notSure: "まだ決まっていない",
      validation: {
        firstName: "名を入力してください",
        lastName: "姓を入力してください",
        email: "メールアドレスを入力してください",
        country: "居住国を選択してください",
        nationality: "国籍を選択してください",
        program: "希望プログラムを選択してください",
        startDate: "希望開始時期を選択してください",
        japaneseLevel: "日本語レベルを選択してください",
        phone: "電話番号を入力する場合は国番号と番号の両方を入力してください",
        fallback: "送信に失敗しました。もう一度お試しください。",
      },
    },
    footer: {
      description:
        "現在は日本での留学機会を中心にサポートし、世界につながる教育ネットワークを一歩ずつ築いています。",
      navigation: "ナビゲーション",
      contact: "お問い合わせ",
      copyright: "© 2026 Global Ryugaku Network. All rights reserved.",
      focus: "日本を中心に、世界へ広げています。",
    },
    programPages: {
      languageSchools: {
        hero: {
          title: "日本の日本語学校",
          subtitle:
            "目標、現在の日本語レベル、希望都市に合わせて、日本語学校の選択肢を一緒に探します。",
          image:
            "https://images.unsplash.com/photo-1526481280690-7b7d5a4d2ecb?auto=format&fit=crop&w=1200&q=80",
          eyebrow: "日本語学校",
          imageAlt: "日本で学ぶ学生",
        },
        highlightSection: {
          title: "日本語学校が選ばれる理由",
          items: [
            {
              title: "初心者にも始めやすい",
              description:
                "日本語学校は、日本で日本語を学び始めたい学生にとって入り口になりやすい選択肢です。",
            },
            {
              title: "柔軟な進路",
              description:
                "日常会話、JLPT対策、進学準備など、目的に合わせた学びにつなげられます。",
            },
            {
              title: "体系的な学習環境",
              description:
                "定期的な授業と日本での生活を通して、実践的に学習できます。",
            },
          ],
        },
        infoSections: [
          {
            title: "日本語学校に向いている人",
            background: "slate",
            items: [
              "初級から上級まで日本語を学びたい学生。",
              "専門学校や大学への進学準備をしたい学生。",
              "日本での生活体験と体系的な語学学習を組み合わせたい人。",
            ],
          },
          {
            title: "よくある学習目標",
            background: "white",
            items: [
              "話す、聞く、読む、書く力を伸ばす。",
              "JLPT N5からN2などの試験に備える。",
              "日本での進学や将来の仕事につながる土台を作る。",
            ],
          },
          {
            title: "主な入学時期",
            background: "slate",
            items: [
              "多くの日本語学校では4月、7月、10月、1月の入学時期があります。",
              "最適な入学時期は準備状況、書類、学校の空き状況によって変わります。",
              "状況に合わせて現実的な開始時期を一緒に考えます。",
            ],
          },
        ],
        cta: {
          title: "日本語学校について相談する",
          subtitle:
            "学習目標、希望都市、現在の日本語レベルを教えていただければ、次のステップをご案内します。",
        },
      },
      vocationalSchools: {
        hero: {
          title: "日本の専門学校",
          subtitle:
            "ホスピタリティ、ビジネス、IT、デザインなど、実践的でキャリアにつながる日本の専門教育を一緒に探します。",
          image:
            "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
          eyebrow: "専門学校",
          imageAlt: "実践的な環境で学ぶ学生",
        },
        highlightSection: {
          title: "専門学校が選ばれる理由",
          items: [
            {
              title: "キャリアにつながる学び",
              description:
                "専門学校は、仕事に結びつく実践的なスキルを学びたい学生に向いています。",
            },
            {
              title: "実践重視",
              description:
                "座学だけでなく、手を動かして学ぶ実践的な教育を重視する学生に合っています。",
            },
            {
              title: "専門分野を深められる",
              description:
                "ホスピタリティ、ビジネス、IT、デザイン、サービス分野など、目的に沿った分野へ進めます。",
            },
          ],
        },
        infoSections: [
          {
            title: "専門学校に向いている人",
            background: "slate",
            items: [
              "特定のキャリアに向けた実践的なスキルを身につけたい学生。",
              "学術中心よりも実践的な学びに関心がある学生。",
              "ホスピタリティ、IT、ビジネス、デザイン、サービス分野などを目指す人。",
            ],
          },
          {
            title: "主な学習分野",
            background: "white",
            items: [
              "ホスピタリティ・観光。",
              "ビジネス・マネジメント。",
              "IT・デジタルスキル。",
              "デザイン、クリエイティブ分野、その他の専門分野。",
            ],
          },
          {
            title: "知っておきたいこと",
            background: "slate",
            items: [
              "専門学校では、日本語学校よりも明確なキャリア目標が求められることがあります。",
              "コースによっては、より高い日本語力が必要になる場合があります。",
              "背景や目標に合わせて、現実的な進路を一緒に確認します。",
            ],
          },
        ],
        cta: {
          title: "専門学校の進路について相談する",
          subtitle:
            "興味のある分野、学習目標、日本語レベルを教えていただければ、現実的な選択肢をご案内します。",
        },
      },
    },
  },
} as const

export function getDictionary(language: Language) {
  return dictionary[language] ?? dictionary[defaultLanguage]
}
