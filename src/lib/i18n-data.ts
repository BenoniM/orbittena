import type { FrameId } from "@/lib/glasses";

export type Lang = "en" | "am" | "om" | "ti";

export const LANGUAGES: { code: Lang; short: string; native: string }[] = [
  { code: "en", short: "EN", native: "English" },
  { code: "am", short: "አማ", native: "አማርኛ" },
  { code: "om", short: "OM", native: "Afaan Oromoo" },
  { code: "ti", short: "ትግ", native: "ትግርኛ" },
];

export interface Copy {
  nav: {
    home: string;
    about: string;
    services: string;
    specialists: string;
    media: string;
    contact: string;
    tryOn: string;
    appointment: string;
    skip: string;
    menu: string;
    language: string;
  };
  hero: {
    line1: string;
    line2: string;
    copy1: string;
    copy2: string;
    location: string;
    linkExam: string;
    linkSpecialist: string;
    linkKids: string;
    cta: string;
    caption: string;
  };
  home: {
    bigIdea: string;
    ideaTitle1: string;
    ideaTitle2: string;
    ideaTitle3: string;
    statement: string;
    parenthetical: string;
    storyTitle1: string;
    storyTitle2: string;
    storyP1: string;
    storyP2: string;
    storyCta: string;
    focusEyebrow: string;
    statSpecialists: string;
    statFocus: string;
    helpTitle: string;
    startHere: string;
    pickPath: string;
    paths: { title: string; text: string; to: "/services" | "/specialists" | "/faq" | "/contact" }[];
    eyeCareTitle: string;
    ourServices: string;
    toolkitTitle1: string;
    toolkitTitle2: string;
    toolkitText: string;
    toolkitTag: string;
    exploreAll: string;
    callout1: string;
    callout2: string;
    calloutSub: string;
    meetSpecialists: string;
    yourGuides: string;
    meetTeam: string;
    beforeVisit: string;
    faqTitle1: string;
    faqTitle2: string;
    allFaqs: string;
  };
  careGuide: {
    eyebrow: string;
    title: string;
    subtitle: string;
    placeholder: string;
    submit: string;
    loading: string;
    quickLabel: string;
    prompts: string[];
    nonDiagnostic: string;
    recommendedServices: string;
    matchingSpecialists: string;
    nextSteps: string;
    urgentHeading: string;
    viewService: string;
    planVisit: string;
    minCharsError: string;
    reset: string;
  };
  eyeModel: {
    eyebrow: string;
    title: string;
    subtitle: string;
    dragHint: string;
    resetView: string;
    exploreService: string;
    parts: {
      id: "cornea" | "lens" | "retina" | "optic-nerve" | "focus";
      label: string;
      role: string;
      detail: string;
      serviceSlug: string;
    }[];
  };
  tryOn: {
    eyebrow: string;
    title: string;
    description: string;
    homeEyebrow: string;
    homeTitle: string;
    homeText: string;
    homeCta: string;
    onDevice: string;
    cameraTitle: string;
    cameraHint: string;
    videoLabel: string;
    start: string;
    starting: string;
    stop: string;
    retry: string;
    save: string;
    saving: string;
    saved: string;
    tracking: string;
    findFace: string;
    unsupported: string;
    denied: string;
    noCamera: string;
    cameraError: string;
    modelError: string;
    saveError: string;
    privacyTitle: string;
    privacy: string;
    customize: string;
    shapeLabel: string;
    colorLabel: string;
    sizeLabel: string;
    resetFit: string;
    inventoryNote: string;
    styles: Record<FrameId, { name: string; description: string }>;
    colors: { ink: string; tortoise: string; gold: string };
    dock: {
      frameGroup: string;
      lensesGroup: string;
      colorLabel: string;
      clearLabel: string;
      clearSub: string;
      solidLabel: string;
      gradientLabel: string;
      colorsCount: string;
      lensNames: Record<string, string>;
    };
    tipsTitle: string;
    tips: [string, string, string];
  };
  journey: {
    title: string;
    eyebrow: string;
    steps: { name: string; caption: string; text: string }[];
  };
  footer: {
    nextStep: string;
    ready1: string;
    ready2: string;
    sub1: string;
    sub2: string;
    cta: string;
    tagline1: string;
    tagline2: string;
    explore: string;
    yourVisit: string;
    requestAppt: string;
    commonQuestions: string;
    privacyInfo: string;
    contact: string;
    toTop: string;
  };
  common: {
    learnMore: string;
    viewProfile: string;
    visitOrbit: string;
    hereForHealth: string;
    confirmDirections: string;
    googleMaps: string;
    ourApproach: string;
    seeEyes1: string;
    seeEyes2: string;
    approachText: string;
    values: [string, string, string];
    getToKnow: string;
    allServices: string;
    relatedCare: string;
    exploreOptions: string;
  };
  pages: {
    about: { eyebrow: string; title: string; description: string; teamEyebrow: string; teamTitle: string };
    services: { eyebrow: string; title: string; description: string; notice: string };
    specialists: { eyebrow: string; title: string; description: string };
    media: { eyebrow: string; title: string; description: string };
    contact: { eyebrow: string; title: string; description: string; planTitle: string; planText: string; notice: string };
    faq: { eyebrow: string; title: string; description: string };
    privacy: { eyebrow: string; title: string; description: string };
    appointment: {
      eyebrow: string;
      title: string;
      description: string;
      notice: string;
      name: string;
      phone: string;
      email: string;
      service: string;
      helpChoose: string;
      date: string;
      dateHelp: string;
      privacyNote: string;
      submit: string;
      readyTitle: string;
      readyBody: string;
      emailClinic: string;
    };
  };
  servicesText: Record<string, { name: string; description: string }>;
  faqsText: [string, string][];
}

export const translations: Record<Lang, Copy> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      specialists: "Specialists",
      media: "Media",
      contact: "Contact",
      tryOn: "Try Glasses",
      appointment: "Request an Appointment",
      skip: "Skip to content",
      menu: "Open menu",
      language: "Language",
    },
    hero: {
      line1: "Clear",
      line2: "Vision.",
      copy1: "Thoughtful specialist eye care.",
      copy2: "For your eyes. For your life.",
      location: "Orbit Eye Center, Addis Ababa.",
      linkExam: "Eye Examinations",
      linkSpecialist: "Specialist Treatment",
      linkKids: "Children’s Eye Care",
      cta: "How We Help",
      caption: "(Clarity, in focus)",
    },
    home: {
      bigIdea: "The Big Idea",
      ideaTitle1: "Your vision matters.",
      ideaTitle2: "How you care for it",
      ideaTitle3: "makes a difference.",
      statement: "Care that looks closer.",
      parenthetical: "(Thoughtful Care)",
      storyTitle1: "Clear vision is about",
      storyTitle2: "more than your eyes.",
      storyP1: "It’s about reading, working, learning, and the people you want to see. Eye care starts with understanding what matters to you.",
      storyP2: "At Orbit Eye Center in Shola Megenagna, Addis Ababa, comprehensive eye examinations and specialist assessment bring together care for everyday vision needs and more complex eye conditions.",
      storyCta: "Explore the Orbit Approach",
      focusEyebrow: "Our Focus",
      statSpecialists: "Specialists listed by Orbit",
      statFocus: "Focus — your eye health",
      helpTitle: "How We Help",
      startHere: "Start Here",
      pickPath: "Pick Your Path",
      paths: [
        { title: "Looking for eye care?", text: "Find the service that fits your needs", to: "/services" },
        { title: "Meet your specialist", text: "Get to know the people behind your care", to: "/specialists" },
        { title: "Planning your visit?", text: "Answers before your appointment", to: "/faq" },
        { title: "Something else?", text: "Let’s start the conversation", to: "/contact" },
      ],
      eyeCareTitle: "Eye Care",
      ourServices: "Our Services",
      toolkitTitle1: "Look beyond",
      toolkitTitle2: "the everyday.",
      toolkitText: "Every eye-care need is different. We help you find a starting point, understand your options, and talk about the next steps that are right for you.",
      toolkitTag: "(A Clearer Outlook)",
      exploreAll: "Explore All Services",
      callout1: "Clear Vision.",
      callout2: "Thoughtful Care.",
      calloutSub: "A personal perspective on eye health.",
      meetSpecialists: "Meet Our Specialists",
      yourGuides: "Your Guides",
      meetTeam: "Meet the Team",
      beforeVisit: "Before Your Visit",
      faqTitle1: "A little clarity.",
      faqTitle2: "A clearer way forward.",
      allFaqs: "All Common Questions",
    },
    careGuide: {
      eyebrow: "AI Care Guide",
      title: "Not sure where to start?",
      subtitle: "Describe what you’re experiencing or looking for. Our AI guide suggests relevant Orbit services and practical next steps — without diagnosing.",
      placeholder: "For example: I have blurry vision when reading at night, or I want a routine eye check for my 7-year-old child...",
      submit: "Find Matching Services",
      loading: "Reviewing Orbit services...",
      quickLabel: "Common starting points:",
      prompts: [
        "Blurry distance vision and frequent headaches while working",
        "Routine eye check for my child who squints at the board",
        "Diabetic eye check and retinal screening",
        "Family history of glaucoma — I want an eye pressure check",
      ],
      nonDiagnostic: "Guidance only — not a medical diagnosis. Only an eye clinician can examine and diagnose your eyes.",
      recommendedServices: "Suggested Orbit services",
      matchingSpecialists: "Relevant specialists",
      nextSteps: "Practical next steps",
      urgentHeading: "Prompt in-person care advised",
      viewService: "View service",
      planVisit: "Plan a visit",
      minCharsError: "Please share a few words about your eye-care needs (at least 5 characters).",
      reset: "Ask another question",
    },
    eyeModel: {
      eyebrow: "Interactive 3D Anatomy",
      title: "See how your eye brings the world into focus.",
      subtitle: "Drag to rotate the 3D eye model or select a structure below to understand how Orbit’s specialist services care for each part.",
      dragHint: "Drag to rotate 3D model",
      resetView: "Reset angle",
      exploreService: "Explore related service",
      parts: [
        {
          id: "cornea",
          label: "Cornea",
          role: "Clear front window",
          detail: "The transparent dome at the front of the eye bends incoming light first and protects the inner eye.",
          serviceSlug: "cornea-care",
        },
        {
          id: "lens",
          label: "Crystalline Lens",
          role: "Fine-focusing lens",
          detail: "Adjusts shape to focus near and distant objects. Clouding of this lens is assessed in cataract care.",
          serviceSlug: "cataract-care",
        },
        {
          id: "retina",
          label: "Retina",
          role: "Light-sensing layer",
          detail: "Lines the back of the eye and converts light into signals. Detailed scans like OCT help specialists view it clearly.",
          serviceSlug: "retina-care",
        },
        {
          id: "optic-nerve",
          label: "Optic Nerve",
          role: "Visual pathway",
          detail: "Carries visual information from the retina to the brain. Glaucoma care focuses on monitoring eye pressure and nerve health.",
          serviceSlug: "glaucoma-care",
        },
        {
          id: "focus",
          label: "Visual Focus",
          role: "Clarity & alignment",
          detail: "How light focuses on the retina determines sharpness — assessed through comprehensive exams, glasses, and pediatric care.",
          serviceSlug: "eye-examinations",
        },
      ],
    },
    tryOn: {
      eyebrow: "Private virtual try-on",
      title: "Try on glasses with your camera",
      description: "Explore different glasses shapes with on-device AI face tracking. Your camera video is not uploaded, and every style is a general preview rather than clinic inventory.",
      homeEyebrow: "Virtual glasses try-on",
      homeTitle: "A new look, right from your phone.",
      homeText: "Use your camera to compare frame shapes with AI-guided alignment. Your video stays on your device.",
      homeCta: "Try on glasses",
      onDevice: "On-device AI",
      cameraTitle: "See a new shape on you",
      cameraHint: "Allow camera access, center your face in good light, then turn gently left and right.",
      videoLabel: "Live front-camera glasses preview",
      start: "Start camera",
      starting: "Starting camera and AI tracking…",
      stop: "Stop camera",
      retry: "Try again",
      save: "Save preview",
      saving: "Saving…",
      saved: "Preview saved",
      tracking: "180° head tracking aligned to your eyes",
      findFace: "Center your face to align the frames",
      unsupported: "This browser does not support camera try-on. Try a current browser or visit Orbit for frame fitting.",
      denied: "Camera access is blocked. Allow it in your browser settings, then try again.",
      noCamera: "No camera was found. You can try another device or visit Orbit for frame fitting.",
      cameraError: "The camera or AI tracker could not start. Check your connection and try again.",
      modelError: "Face tracking paused. Retry to restart the camera and AI tracker.",
      saveError: "This preview could not be saved. Please try again.",
      privacyTitle: "Your preview stays private.",
      privacy: "Camera video and saved previews stay on your device. Orbit does not receive or store them.",
      customize: "Make it yours",
      shapeLabel: "Choose a frame shape",
      colorLabel: "Choose a frame color",
      sizeLabel: "Frame size",
      resetFit: "Reset size",
      inventoryNote: "General shape previews only—not frames currently stocked by Orbit. Ask the clinic about available frames and professional fitting.",
      styles: {
        rectangle: { name: "Rectangle", description: "Clean lines with a structured, everyday look." },
        round: { name: "Round", description: "Curved lenses with a softer, classic character." },
        "cat-eye": { name: "Cat-eye", description: "Lifted outer corners for a distinctive silhouette." },
        aviator: { name: "Aviator", description: "A wider top line with a gently tapered lower rim." },
        square: { name: "Square", description: "Bold, balanced rims with a modern, defined outline." },
        browline: { name: "Browline", description: "A stronger upper rim with a lighter metal lower edge." },
        oval: { name: "Oval", description: "Slim, gently curved rims for a lighter classic look." },
        geometric: { name: "Geometric", description: "Soft hexagonal lenses with a contemporary angular character." },
      },
      colors: { ink: "Dark ink", tortoise: "Warm brown", gold: "Soft gold" },
      dock: {
        frameGroup: "Frame",
        lensesGroup: "Lenses",
        colorLabel: "Color",
        clearLabel: "Clear",
        clearSub: "Everyday",
        solidLabel: "Solid tint",
        gradientLabel: "Gradient tint",
        colorsCount: "{count} colors",
        lensNames: {
          everyday: "Everyday",
          smoke: "Smoke",
          espresso: "Espresso",
          navy: "Navy",
          peach: "Soft peach",
          mist: "Light mist",
          slate: "Slate",
          plum: "Plum",
          steel: "Steel blue",
          rose: "Dusty rose",
          seafoam: "Seafoam",
          sky: "Sky blue",
        },
      },
      tipsTitle: "For a clearer preview",
      tips: [
        "Find even, natural light and remove your current glasses.",
        "Hold your phone at eye level, look ahead, then turn slowly left and right.",
        "Try each shape, adjust the size, then save only the previews you choose.",
      ],
    },
    journey: {
      title: "How It Works",
      eyebrow: "The Process",
      steps: [
        { name: "Connect", caption: "Request an appointment", text: "Tell the clinic what you need and your preferred date. Your request is the first step, not a confirmed booking." },
        { name: "Confirm", caption: "Clinic confirmation", text: "The clinic confirms the arrangements for your visit. Ask about the location, preparation, and availability before travelling." },
        { name: "Examine", caption: "Consultation and examination", text: "Meet your clinician, talk about your concerns, and discuss the examinations recommended for your eyes." },
        { name: "Understand", caption: "Your next steps", text: "Discuss the findings, care options, and recommended follow-up with your clinician." },
      ],
    },
    footer: {
      nextStep: "Your next step",
      ready1: "Ready to bring your",
      ready2: "vision into focus?",
      sub1: "Thoughtful specialist care.",
      sub2: "A conversation about your eyes.",
      cta: "Let’s Talk",
      tagline1: "Specialist eye care in Addis Ababa.",
      tagline2: "Clarity, in focus.",
      explore: "Explore",
      yourVisit: "Your visit",
      requestAppt: "Request an appointment",
      commonQuestions: "Common questions",
      privacyInfo: "Privacy information",
      contact: "Contact",
      toTop: "To Top",
    },
    common: {
      learnMore: "Learn More",
      viewProfile: "View Profile",
      visitOrbit: "Visit Orbit",
      hereForHealth: "Here for your eye health.",
      confirmDirections: "Please confirm the exact building, appointment availability, and opening hours with the clinic before travelling.",
      googleMaps: "Find Orbit on Google Maps",
      ourApproach: "Our Approach",
      seeEyes1: "See the eyes.",
      seeEyes2: "Understand the person.",
      approachText: "Understanding your concerns, explaining your options, and planning your next steps are all part of thoughtful eye care.",
      values: ["Focused specialist assessment", "A conversation about your care", "Clear, individual next steps"],
      getToKnow: "Get to know Orbit",
      allServices: "All services",
      relatedCare: "Related care",
      exploreOptions: "Explore your options",
    },
    pages: {
      about: {
        eyebrow: "About Orbit",
        title: "A closer look. A human approach.",
        description: "Orbit Eye Center brings together general ophthalmology and focused specialist care in Addis Ababa, with services for adults and children.",
        teamEyebrow: "Our specialists",
        teamTitle: "The people behind your care.",
      },
      services: {
        eyebrow: "Our services",
        title: "The right care. A clearer outlook.",
        description: "Explore everyday eye care, specialist treatment, and diagnostic services. Your clinician will help you understand the options that fit your needs.",
        notice: "The services below reflect Orbit’s original website. Please confirm specific procedures and current availability with the clinic.",
      },
      specialists: {
        eyebrow: "Our specialists",
        title: "Expertise with a personal perspective.",
        description: "Meet the four specialists listed by Orbit Eye Center. Explore their areas of care and find the right starting point for your visit.",
      },
      media: {
        eyebrow: "Media & gallery",
        title: "Eye care, in perspective.",
        description: "A visual collection from Orbit’s original website. These images illustrate areas of eye care; they are not independently verified as photographs of the clinic’s facilities.",
      },
      contact: {
        eyebrow: "Contact Orbit",
        title: "Your next step starts here.",
        description: "Reach out with questions about your eye care, your visit, or the service that is right for you.",
        planTitle: "Plan your appointment",
        planText: "Choose the service you need, or ask for help choosing. Your preferred date must be confirmed by the clinic.",
        notice: "Online appointment delivery is not yet connected. The phone number and opening hours on the original website need confirmation and are not displayed here. Use the listed email to contact the clinic.",
      },
      faq: {
        eyebrow: "Common questions",
        title: "A little clarity before your visit.",
        description: "Practical information to help you take your next step with confidence.",
      },
      privacy: {
        eyebrow: "Privacy information",
        title: "Your information deserves care.",
        description: "This notice explains the current website experience. A clinic-approved privacy policy is still required before online appointment delivery is enabled.",
      },
      appointment: {
        eyebrow: "Request an appointment",
        title: "A clearer outlook starts here.",
        description: "Choose the care you need and a preferred date. Your appointment is only confirmed when the clinic contacts you.",
        notice: "Online requests are not yet connected to the clinic. This form does not send or reserve an appointment. Please use the listed clinic email to arrange your visit directly.",
        name: "Your name",
        phone: "Phone number",
        email: "Email (optional)",
        service: "Service",
        helpChoose: "Help me choose",
        date: "Preferred date",
        dateHelp: "Addis Ababa time · Requires clinic confirmation",
        privacyNote: "Your details stay on this page and are not sent or saved. Please avoid including medical information.",
        submit: "Review appointment details",
        readyTitle: "Your details are ready, but have not been sent.",
        readyBody: "No appointment has been requested or booked. Please contact the clinic to arrange your visit.",
        emailClinic: "Email the clinic",
      },
    },
    servicesText: {
      "eye-examinations": { name: "Eye examinations", description: "A clearer picture of your vision and overall eye health." },
      "prescription-glasses": { name: "Glasses & contact lenses", description: "Vision correction that fits your eyes and everyday life." },
      "cataract-care": { name: "Cataract care", description: "Specialist assessment and guidance on your treatment options." },
      "retina-care": { name: "Retina care", description: "Focused care for the delicate structures at the back of your eye." },
      "glaucoma-care": { name: "Glaucoma care", description: "Assessment and ongoing support for your optic nerve health." },
      "pediatric-eye-care": { name: "Children’s eye care", description: "Thoughtful, child-focused care for growing eyes." },
      "cornea-care": { name: "Cornea & external eye care", description: "Assessment of conditions affecting the eye’s surface." },
      oculoplasty: { name: "Oculoplasty", description: "Specialist assessment of the eyelids and structures around the eye." },
      "diagnostic-imaging": { name: "Diagnostic imaging", description: "Detailed imaging to support an informed diagnosis." },
      "laser-procedures": { name: "Lasers & minor procedures", description: "Individual assessment for appropriate ophthalmic procedures." },
    },
    faqsText: [
      ["How can I request an appointment?", "Visit the appointment page to choose the care you need. Online requests are not yet connected to the clinic, so please contact the clinic directly to confirm a visit."],
      ["What should I bring to my visit?", "Bring your current glasses or contact lenses, a list of medications, and any previous eye examination records. Ask the clinic whether any additional documents are needed."],
      ["Do you offer children’s eye care?", "Yes. The clinic lists pediatric ophthalmology and a pediatric and neuro ophthalmology sub specialist."],
      ["Where is Orbit Eye Center?", "The clinic’s published location is Shola Megenagna, Addis Ababa, Ethiopia. Confirm the exact building and directions with the clinic before travelling."],
      ["Is my preferred date a confirmed appointment?", "No. A preferred date is a request only. Your visit must be confirmed by the clinic. All appointment dates refer to Addis Ababa time."],
    ],
  },

  am: {
    nav: {
      home: "መነሻ",
      about: "ስለ እኛ",
      services: "አገልግሎቶች",
      specialists: "ስፔሻሊስቶች",
      media: "ሚዲያ",
      contact: "አድራሻ",
      tryOn: "መነጽር ይሞክሩ",
      appointment: "ቀጠሮ ይጠይቁ",
      skip: "ወደ ዋናው ይዘት ይሂዱ",
      menu: "ሜኑ ክፈት",
      language: "ቋንቋ",
    },
    hero: {
      line1: "ጥራት ያለው",
      line2: "እይታ።",
      copy1: "ጥንቃቄ የተሞላበት የዓይን ስፔሻሊስት እንክብካቤ።",
      copy2: "ለዓይንዎ። ለሕይወትዎ።",
      location: "ኦርቢት የዓይን ማዕከል፣ አዲስ አበባ።",
      linkExam: "የዓይን ምርመራ",
      linkSpecialist: "የስፔሻሊስት ሕክምና",
      linkKids: "የሕፃናት የዓይን እንክብካቤ",
      cta: "እንዴት እንረዳለን",
      caption: "(ግልጽ እይታ፣ በትኩረት)",
    },
    home: {
      bigIdea: "ዋናው ዓላማ",
      ideaTitle1: "እይታዎ ዋጋ አለው።",
      ideaTitle2: "እንዴት እንደሚንከባከቡት",
      ideaTitle3: "ትልቅ ለውጥ ያመጣል።",
      statement: "በቅርበት የሚመለከት እንክብካቤ።",
      parenthetical: "(ጥንቃቄ የተሞላበት እንክብካቤ)",
      storyTitle1: "ግልጽ እይታ",
      storyTitle2: "ከዓይን ብቻ በላይ ነው።",
      storyP1: "ስለ ማንበብ፣ መስራት፣ መማር እና ማየት ስለሚፈልጓቸው ሰዎች ነው። የዓይን እንክብካቤ የሚጀምረው ለእርስዎ አስፈላጊ የሆነውን በመረዳት ነው።",
      storyP2: "ከሙሉ የዓይን ምርመራ እስከ ልዩ የስፔሻሊስት ግምገማ፣ ኦርቢት ለዕለት ተዕለት እና ለተወሳሰቡ የዓይን ፍላጎቶች እንክብካቤን ያቀርባል።",
      storyCta: "የኦርቢትን አቀራረብ ይመልከቱ",
      focusEyebrow: "ትኩረታችን",
      statSpecialists: "በኦርቢት የተዘረዘሩ ስፔሻሊስቶች",
      statFocus: "ትኩረት — የዓይንዎ ጤና",
      helpTitle: "እንዴት እንረዳለን",
      startHere: "ከዚህ ይጀምሩ",
      pickPath: "መንገድዎን ይምረጡ",
      paths: [
        { title: "የዓይን እንክብካቤ ይፈልጋሉ?", text: "ለፍላጎትዎ የሚስማማውን አገልግሎት ያግኙ", to: "/services" },
        { title: "ስፔሻሊስትዎን ያግኙ", text: "ከእንክብካቤዎ ጀርባ ያሉትን ባለሙያዎች ይወቁ", to: "/specialists" },
        { title: "ጉብኝትዎን እያቀዱ ነው?", text: "ከቀጠሮዎ በፊት የሚያስፈልጉ መልሶች", to: "/faq" },
        { title: "ሌላ ጥያቄ አለዎት?", text: "ውይይቱን እንጀምር", to: "/contact" },
      ],
      eyeCareTitle: "የዓይን እንክብካቤ",
      ourServices: "አገልግሎቶቻችን",
      toolkitTitle1: "ከዕለት ተዕለት",
      toolkitTitle2: "ባሻገር ይመልከቱ።",
      toolkitText: "የእያንዳንዱ ሰው የዓይን ፍላጎት የተለየ ነው። ትክክለኛውን መነሻ እንዲያገኙ እና ቀጣይ እርምጃዎችን እንዲረዱ እንረዳዎታለን።",
      toolkitTag: "(ግልጽ ዕይታ)",
      exploreAll: "ሁሉንም አገልግሎቶች ይመልከቱ",
      callout1: "ጥራት ያለው እይታ።",
      callout2: "ጥንቃቄ የተሞላበት እንክብካቤ።",
      calloutSub: "ለዓይንዎ ጤና የግል ትኩረት።",
      meetSpecialists: "ስፔሻሊስቶቻችንን ያግኙ",
      yourGuides: "መሪዎችዎ",
      meetTeam: "ቡድኑን ይመልከቱ",
      beforeVisit: "ከጉብኝትዎ በፊት",
      faqTitle1: "ትንሽ ግልጽነት።",
      faqTitle2: "የተሻለ ቀጣይ እርምጃ።",
      allFaqs: "ሁሉም የተለመዱ ጥያቄዎች",
    },
    careGuide: {
      eyebrow: "የAI እንክብካቤ መመሪያ",
      title: "ከየት እንደሚጀምሩ እርግጠኛ አይደሉም?",
      subtitle: "የዓይንዎን ፍላጎት ወይም ምልክት ይግለጹ። የAI መመሪያችን ምርመራ ሳያደርግ ተዛማጅ የኦርቢት አገልግሎቶችን እና ቀጣይ እርምጃዎችን ይጠቁማል።",
      placeholder: "ለምሳሌ፡ ማታ ሳነብ እይታዬ ይደበዝዛል፣ ወይም ለ7 ዓመት ልጄ የዓይን ምርመራ እፈልጋለሁ...",
      submit: "ተዛማጅ አገልግሎቶችን አግኝ",
      loading: "የኦርቢት አገልግሎቶችን በመፈተሽ ላይ...",
      quickLabel: "የተለመዱ መነሻዎች፡",
      prompts: [
        "በርቀት ማየት ይደበዝዛል እና ስሰራ ራስ ምታት ያጋጥመኛል",
        "ሰሌዳ ሲመለከት ዓይኑን ለሚጨፍን ልጄ መደበኛ ምርመራ",
        "የስኳር ሕመም የዓይን እና የሬቲና ምርመራ",
        "በቤተሰብ የግላኮማ ታሪክ ስላለ የዓይን ግፊት ምርመራ እፈልጋለሁ",
      ],
      nonDiagnostic: "መመሪያ ብቻ ነው — የሕክምና ምርመራ አይደለም። ዓይንዎን መመርመር እና መወሰን የሚችለው የዓይን ሐኪም ብቻ ነው።",
      recommendedServices: "የተጠቆሙ የኦርቢት አገልግሎቶች",
      matchingSpecialists: "ተዛማጅ ስፔሻሊስቶች",
      nextSteps: "ተግባራዊ ቀጣይ እርምጃዎች",
      urgentHeading: "አስቸኳይ በአካል የሚደረግ ምርመራ ይመከራል",
      viewService: "አገልግሎቱን ይመልከቱ",
      planVisit: "ጉብኝት ያቅዱ",
      minCharsError: "እባክዎ ስለ ዓይን እንክብካቤ ፍላጎትዎ በአጭሩ ይግለጹ (ቢያንስ 5 ፊደላት)።",
      reset: "ሌላ ጥያቄ ይጠይቁ",
    },
    eyeModel: {
      eyebrow: "ተفاعላዊ 3D የዓይን አወቃቀር",
      title: "ዓይንዎ ዓለምን እንዴት በግልጽ እንደሚያሳይ ይመልከቱ።",
      subtitle: "የ3D የዓይን ሞዴሉን በመጎተት ያሽከርክሩ ወይም ከታች ያሉትን ክፍሎች በመምረጥ የኦርቢት አገልግሎቶችን ይረዱ።",
      dragHint: "ለማሽከርከር ይጎትቱ",
      resetView: "ማዕዘን መልስ",
      exploreService: "ተዛማጅ አገልግሎት ይመልከቱ",
      parts: [
        { id: "cornea", label: "ኮርኒያ", role: "ግልጽ የፊት መስኮት", detail: "በዓይን ፊት የሚገኘው ግልጽ ክፍል ብርሃንን በመጀመሪያ ያጠፍና የውስጥ ዓይንን ይጠብቃል።", serviceSlug: "cornea-care" },
        { id: "lens", label: "የዓይን ሌንስ", role: "የትኩረት ማስተካከያ", detail: "ቅርብ እና ሩቅ ነገሮችን በግልጽ ለማየት ይስተካከላል። የሌንስ መደብዘዝ በሞራ (ካታራክት) ሕክምና ይታያል።", serviceSlug: "cataract-care" },
        { id: "retina", label: "ሬቲና", role: "ብርሃን ተቀባይ ንብርብር", detail: "በዓይን ጀርባ የሚገኝ ሲሆን ብርሃንን ወደ ምልክት ይቀይራል። እንደ OCT ያሉ ምርመራዎች በዝርዝር ለማየት ይረዳሉ።", serviceSlug: "retina-care" },
        { id: "optic-nerve", label: "ኦፕቲክ ነርቭ", role: "የእይታ መተላለፊያ", detail: "የእይታ መረጃን ከሬቲና ወደ አንጎል ያስተላልፋል። የግላኮማ እንክብካቤ የዓይን ግፊትን እና ነርቭን ይከታተላል።", serviceSlug: "glaucoma-care" },
        { id: "focus", label: "የእይታ ትኩረት", role: "ጥራት እና አሰላለፍ", detail: "ብርሃን በሬቲና ላይ እንዴት እንደሚያርፍ ጥራትን ይወስናል — በምርመራ፣ በመነጽር እና በሕፃናት እንክብካቤ ይገመገማል።", serviceSlug: "eye-examinations" },
      ],
    },
    tryOn: {
      eyebrow: "የግል የመነጽር ሙከራ",
      title: "በካሜራዎ መነጽር ይሞክሩ",
      description: "የመነጽር ቅርጾችን በሞባይልዎ ላይ በሚሰራ AI የፊት ክትትል ያነፃፅሩ። የካሜራ ቪዲዮዎ አይላክም፤ እነዚህ ቅርጾች አጠቃላይ ምሳሌዎች እንጂ በክሊኒኩ ያለ ክምችት አይደሉም።",
      homeEyebrow: "የመነጽር ሙከራ በካሜራ",
      homeTitle: "አዲስ መልክ፣ በስልክዎ ላይ።",
      homeText: "በAI እገዛ የሚስተካከሉ የመነጽር ቅርጾችን በካሜራዎ ያነፃፅሩ። ቪዲዮዎ በመሣሪያዎ ላይ ይቆያል።",
      homeCta: "መነጽር ይሞክሩ",
      onDevice: "በመሣሪያዎ ላይ AI",
      cameraTitle: "አዲስ ቅርጽ በእርስዎ ላይ ይመልከቱ",
      cameraHint: "የካሜራ ፍቃድ ይስጡ፣ በአንፃፃሪ ብርሃን ፊትዎን በመካከል ያድርጉ፣ ከዚያ በቀስታ ወደ ግራ እና ቀኝ ይሽከረከሩ።",
      videoLabel: "ቀጥታ የፊት ካሜራ የመነጽር ምሳሌ",
      start: "ካሜራ ጀምር",
      starting: "ካሜራ እና AI ክትትል በመጀመር ላይ…",
      stop: "ካሜራ አቁም",
      retry: "እንደገና ይሞክሩ",
      save: "ምስሉን አስቀምጥ",
      saving: "በማስቀመጥ ላይ…",
      saved: "ምስሉ ተቀምጧል",
      tracking: "የ180° ርእስ ክትትል ከዓይኖችዎ ጋር ተስተካክሏል",
      findFace: "መነጽሩ እንዲስተካከል ፊትዎን በመካከል ያድርጉ",
      unsupported: "ይህ አሳሽ የካሜራ ሙከራን አይደግፍም። ዘመናዊ አሳሽ ይጠቀሙ ወይም ለመነጽር ማስተካከያ ኦርቢት ይጎብኙ።",
      denied: "የካሜራ ፍቃድ ታግዷል። በአሳሽ ቅንብሮች ውስጥ ይፍቀዱ እና እንደገና ይሞክሩ።",
      noCamera: "ካሜራ አልተገኘም። ሌላ መሣሪያ ይሞክሩ ወይም ለመነጽር ማስተካከያ ኦርቢት ይጎብኙ።",
      cameraError: "ካሜራው ወይም AI ክትትል መጀመር አልቻለም። ኢንተርኔትዎን ያረጋግጡ እና እንደገና ይሞክሩ።",
      modelError: "የፊት ክትትል ቆሟል። ካሜራውን እና AI ክትትልን ለማደስ እንደገና ይሞክሩ።",
      saveError: "ይህ ምስል ሊቀመጥ አልቻለም። እባክዎ እንደገና ይሞክሩ።",
      privacyTitle: "ምስልዎ የግል ነው።",
      privacy: "የካሜራ ቪዲዮ እና የተቀመጡ ምስሎች በመሣሪያዎ ላይ ይቆያሉ። ኦርቢት አይቀበላቸውም ወይም አያከማቻቸውም።",
      customize: "እንደ እርስዎ ያድርጉ",
      shapeLabel: "የመነጽር ቅርጽ ይምረጡ",
      colorLabel: "የመነጽር ቀለም ይምረጡ",
      sizeLabel: "የመነጽር መጠን",
      resetFit: "መጠን መልስ",
      inventoryNote: "እነዚህ አጠቃላይ የቅርጽ ምሳሌዎች ብቻ ናቸው—በኦርቢት የሚገኙ መነጽሮች አይደሉም። ስለሚገኙ መነጽሮች እና ሙያዊ ማስተካከያ ክሊኒኩን ይጠይቁ።",
      styles: {
        rectangle: { name: "አራት ማዕዘን", description: "ንጹህ መስመሮች እና ለዕለት ተዕለት አጠቃቀም ምቹ መልክ።" },
        round: { name: "ክብ", description: "ከፈጠሩ ክብ ሌንሶች እና ክላሲክ መልክ።" },
        "cat-eye": { name: "ካት-አይ", description: "የውጭ ማዕዘኖቹ ወደ ላይ ተነስተው ልዩ መልክ ይሰጣሉ።" },
        aviator: { name: "አቪያተር", description: "ሰፊ የላይኛ መስመር እና ወደ ታች የሚጠብ ክፍል።" },
        square: { name: "ካሬ", description: "ደማቅ እና ሚዛናዊ ክፍሎች፣ ዘመናዊ ግልጽ መልክ።" },
        browline: { name: "ብራውላይን", description: "ጠንካራ የላይኛ ክፍል እና ቀላል የብረት የታችኛ ዳር።" },
        oval: { name: "ኦቫል", description: "ቀጭን፣ ቀስት ያሉ ክፍሎች ቀላል ክላሲክ መልክ ይሰጣሉ።" },
        geometric: { name: "ጂዎሜትሪክ", description: "ለስላሳ ስድስት ማዕዘን ሌንሶች እና ዘመናዊ መልክ።" },
      },
      colors: { ink: "ጥቁር", tortoise: "ሙቅ ቡናማ", gold: "ለስላሳ ወርቃማ" },
      dock: {
        frameGroup: "ፍሬም",
        lensesGroup: "ሌንሶች",
        colorLabel: "ቀለም",
        clearLabel: "ግልጽ",
        clearSub: "የዕለት ተዕለት",
        solidLabel: "ሙሉ ጥላ",
        gradientLabel: "ቅልቅል ጥላ",
        colorsCount: "{count} ቀለሞች",
        lensNames: {
          everyday: "የዕለት ተዕለት",
          smoke: "ጭስ ጥቁር",
          espresso: "ቡናማ",
          navy: "ሰማያዊ",
          peach: "ፒች",
          mist: "ቀላል ግልጽ",
          slate: "ግራጫ",
          plum: "ወይን ጠጅ",
          steel: "ብረታማ ሰማያዊ",
          rose: "ሮዝ",
          seafoam: "ባሕር አረንጓዴ",
          sky: "ሰማይ ሰማያዊ",
        },
      },
      tipsTitle: "ለጥሩ ምሳሌ",
      tips: [
        "አንፃፃሪ ተፈጥሯዊ ብርሃን ይፈልጉ እና የአሁኑን መነጽርዎን ያውጡ።",
        "ስልክዎን በዓይን ደረጃ ይይዙ፣ ቀጥ ብለው ይመልከቱ፣ ከዚያ በቀስታ ወደ ግራ እና ቀኝ ይሽከረከሩ።",
        "እያንዳንዱን ቅርጽ ይሞክሩ፣ መጠኑን ያስተካክሉ እና የሚፈልጉትን ምስል ብቻ ያስቀምጡ።",
      ],
    },
    journey: {
      title: "እንዴት ይሰራል",
      eyebrow: "ሂደቱ",
      steps: [
        { name: "ይገናኙ", caption: "ቀጠሮ ይጠይቁ", text: "የሚፈልጉትን አገልግሎት እና የሚመርጡትን ቀን ለክሊኒኩ ያሳውቁ። ጥያቄው የመጀመሪያ ደረጃ እንጂ የተረጋገጠ ቀጠሮ አይደለም።" },
        { name: "ያረጋግጡ", caption: "የክሊኒክ ማረጋገጫ", text: "ክሊኒኩ የጉብኝትዎን ዝግጅት ያረጋግጣል። ከመጓዝዎ በፊት አድራሻውን፣ ዝግጅቱን እና ሰዓቱን ይጠይቁ።" },
        { name: "ይመርመሩ", caption: "ምክክር እና ምርመራ", text: "ሐኪምዎን ያግኙ፣ ስጋትዎን ይነጋገሩ እና ለዓይንዎ የሚመከሩ ምርመራዎችን ይወያዩ።" },
        { name: "ይረዱ", caption: "ቀጣይ እርምጃዎችዎ", text: "ውጤቱን፣ የሕክምና አማራጮችን እና ቀጣይ ክትትልን ከሐኪምዎ ጋር ይወያዩ።" },
      ],
    },
    footer: {
      nextStep: "ቀጣይ እርምጃዎ",
      ready1: "እይታዎን በግልጽ",
      ready2: "ለመመልከት ዝግጁ ነዎት?",
      sub1: "ጥንቃቄ የተሞላበት የስፔሻሊስት እንክብካቤ።",
      sub2: "ስለ ዓይንዎ ውይይት።",
      cta: "እንነጋገር",
      tagline1: "በአዲስ አበባ የስፔሻሊስት የዓይን እንክብካቤ።",
      tagline2: "ግልጽ እይታ፣ በትኩረት።",
      explore: "ያስሱ",
      yourVisit: "ጉብኝትዎ",
      requestAppt: "ቀጠሮ ይጠይቁ",
      commonQuestions: "የተለመዱ ጥያቄዎች",
      privacyInfo: "የግላዊነት መረጃ",
      contact: "አድራሻ",
      toTop: "ወደ ላይ",
    },
    common: {
      learnMore: "ተጨማሪ ይወቁ",
      viewProfile: "መገለጫ ይመልከቱ",
      visitOrbit: "ኦርቢትን ይጎብኙ",
      hereForHealth: "ለዓይንዎ ጤና ከጎንዎ ነን።",
      confirmDirections: "እባክዎ ከመጓዝዎ በፊት ትክክለኛውን ሕንፃ፣ የቀጠሮ መኖር እና የስራ ሰዓት ከክሊኒኩ ጋር ያረጋግጡ።",
      googleMaps: "ኦርቢትን በGoogle Maps ያግኙ",
      ourApproach: "አቀራረባችን",
      seeEyes1: "ዓይንን መመልከት።",
      seeEyes2: "ሰውን መረዳት።",
      approachText: "ስጋትዎን መረዳት፣ አማራጮችዎን ማስረዳት እና ቀጣይ እርምጃዎችን ማቀድ የጥንቃቄ የዓይን እንክብካቤ አካል ናቸው።",
      values: ["ትኩረት ያደረገ የስፔሻሊስት ግምገማ", "ስለ እንክብካቤዎ ግልጽ ውይይት", "ግልጽ እና ግላዊ ቀጣይ እርምጃዎች"],
      getToKnow: "ኦርቢትን ይወቁ",
      allServices: "ሁሉም አገልግሎቶች",
      relatedCare: "ተዛማጅ እንክብካቤ",
      exploreOptions: "አማራጮችዎን ያስሱ",
    },
    pages: {
      about: {
        eyebrow: "ስለ ኦርቢት",
        title: "ቅርብ እይታ። ሰብዓዊ አቀራረብ።",
        description: "ኦርቢት የዓይን ማዕከል በአዲስ አበባ ለአዋቂዎች እና ለሕፃናት አጠቃላይ እና ልዩ የዓይን ስፔሻሊስት አገልግሎቶችን ያጣምራል።",
        teamEyebrow: "ስፔሻሊስቶቻችን",
        teamTitle: "ከእንክብካቤዎ ጀርባ ያሉ ባለሙያዎች።",
      },
      services: {
        eyebrow: "አገልግሎቶቻችን",
        title: "ትክክለኛ እንክብካቤ። ግልጽ ዕይታ።",
        description: "የዕለት ተዕለት የዓይን እንክብካቤ፣ የስፔሻሊስት ሕክምና እና የምርመራ አገልግሎቶችን ያስሱ።",
        notice: "ከታች ያሉት አገልግሎቶች የኦርቢትን የመጀመሪያ ድረ-ገጽ ያንፀባርቃሉ። እባክዎ ዝርዝር አገልግሎቶችን ከክሊኒኩ ያረጋግጡ።",
      },
      specialists: {
        eyebrow: "ስፔሻሊስቶቻችን",
        title: "ባለሙያነት ከግል ትኩረት ጋር።",
        description: "በኦርቢት የዓይን ማዕከል የተዘረዘሩትን አራት ስፔሻሊስቶች ይወቁ እና ለጉብኝትዎ ትክክለኛውን መነሻ ያግኙ።",
      },
      media: {
        eyebrow: "ሚዲያ እና ጋለሪ",
        title: "የዓይን እንክብካቤ፣ በዕይታ።",
        description: "ከኦርቢት የመጀመሪያ ድረ-ገጽ የተወሰዱ ምስሎች። የዓይን እንክብካቤ ዘርፎችን ለማሳየት ያገለግላሉ።",
      },
      contact: {
        eyebrow: "ኦርቢትን ያግኙ",
        title: "ቀጣይ እርምጃዎ ከዚህ ይጀምራል።",
        description: "ስለ ዓይን እንክብካቤዎ፣ ጉብኝትዎ ወይም ለእርስዎ የሚስማማ አገልግሎት ጥያቄዎች ካሉዎት ያግኙን።",
        planTitle: "ቀጠሮዎን ያቅዱ",
        planText: "የሚፈልጉትን አገልግሎት ይምረጡ ወይም እንድንረዳዎት ይጠይቁ። የሚመርጡት ቀን በክሊኒኩ መረጋገጥ አለበት።",
        notice: "የመስመር ላይ ቀጠሮ አገልግሎት ገና አልተገናኘም። ክሊኒኩን በተዘረዘረው ኢሜይል ያግኙ።",
      },
      faq: {
        eyebrow: "የተለመዱ ጥያቄዎች",
        title: "ከጉብኝትዎ በፊት ትንሽ ግልጽነት።",
        description: "ቀጣይ እርምጃዎን በልበ ሙሉነት ለመውሰድ የሚረዱ ተግባራዊ መረጃዎች።",
      },
      privacy: {
        eyebrow: "የግላዊነት መረጃ",
        title: "መረጃዎ ጥንቃቄ ይገባዋል።",
        description: "ይህ ማስታወቂያ የአሁኑን ድረ-ገጽ አሰራር ያብራራል።",
      },
      appointment: {
        eyebrow: "ቀጠሮ ይጠይቁ",
        title: "ግልጽ ዕይታ ከዚህ ይጀምራል።",
        description: "የሚፈልጉትን አገልግሎት እና የሚመርጡትን ቀን ይምረጡ። ቀጠሮዎ የሚረጋገጠው ክሊኒኩ ሲያገኝዎት ብቻ ነው።",
        notice: "የመስመር ላይ ጥያቄዎች ገና ከክሊኒኩ ጋር አልተገናኙም። ይህ ቅጽ ቀጠሮ አይልክም። እባክዎ ክሊኒኩን በኢሜይል ያግኙ።",
        name: "ስምዎ",
        phone: "ስልክ ቁጥር",
        email: "ኢሜይል (አማራጭ)",
        service: "አገልግሎት",
        helpChoose: "እንድመርጥ እርዱኝ",
        date: "የሚመርጡት ቀን",
        dateHelp: "የአዲስ አበባ ሰዓት · የክሊኒክ ማረጋገጫ ያስፈልጋል",
        privacyNote: "መረጃዎ በዚህ ገጽ ላይ ብቻ ይቆያል፤ አይላክም ወይም አይቀመጥም።",
        submit: "የቀጠሮ ዝርዝር ይፈትሹ",
        readyTitle: "ዝርዝርዎ ተዘጋጅቷል፣ ነገር ግን አልተላከም።",
        readyBody: "ምንም ቀጠሮ አልተጠየቀም ወይም አልተያዘም። ጉብኝትዎን ለማዘጋጀት ክሊኒኩን ያግኙ።",
        emailClinic: "ለክሊኒኩ ኢሜይል ይላኩ",
      },
    },
    servicesText: {
      "eye-examinations": { name: "የዓይን ምርመራ", description: "ስለ እይታዎ እና አጠቃላይ የዓይን ጤናዎ ግልጽ ምስል።" },
      "prescription-glasses": { name: "መነጽር እና ኮንታክት ሌንስ", description: "ለዓይንዎ እና ለዕለት ተዕለት ሕይወትዎ የሚስማማ የእይታ ማስተካከያ።" },
      "cataract-care": { name: "የሞራ (ካታራክት) ሕክምና", description: "የስፔሻሊስት ግምገማ እና ስለ ሕክምና አማራጮች መመሪያ።" },
      "retina-care": { name: "የሬቲና እንክብካቤ", description: "በዓይንዎ ጀርባ ላሉ ስስ ክፍሎች ልዩ እንክብካቤ።" },
      "glaucoma-care": { name: "የግላኮማ እንክብካቤ", description: "ለኦፕቲክ ነርቭ ጤናዎ ግምገማ እና ቀጣይ ክትትል።" },
      "pediatric-eye-care": { name: "የሕፃናት የዓይን እንክብካቤ", description: "ለሚያድጉ ዓይኖች ጥንቃቄ የተሞላበት የሕፃናት እንክብካቤ።" },
      "cornea-care": { name: "የኮርኒያ እና የውጭ ዓይን እንክብካቤ", description: "የዓይን ገጽታን የሚነኩ ሁኔታዎች ግምገማ።" },
      oculoplasty: { name: "ኦኩሎፕላስቲ", description: "የዓይን ሽፋሽፍት እና ዙሪያ ክፍሎች የስፔሻሊስት ግምገማ።" },
      "diagnostic-imaging": { name: "የምርመራ ምስል (OCT / ስካን)", description: "ትክክለኛ ግምገማን የሚደግፍ ዝርዝር ምስል።" },
      "laser-procedures": { name: "ሌዘር እና አነስተኛ ሕክምናዎች", description: "ለተገቢ የዓይን ሕክምናዎች ግላዊ ግምገማ።" },
    },
    faqsText: [
      ["ቀጠሮ እንዴት መጠየቅ እችላለሁ?", "የሚፈልጉትን አገልግሎት ለመምረጥ የቀጠሮ ገጹን ይጎብኙ። የመስመር ላይ ጥያቄ ገና ስላልተገናኘ ጉብኝት ለማረጋገጥ ክሊኒኩን በቀጥታ ያግኙ።"],
      ["ወደ ጉብኝቴ ምን ይዤ ልምጣ?", "የአሁኑን መነጽርዎን ወይም ኮንታክት ሌንስዎን፣ የመድኃኒት ዝርዝር እና የቀድሞ የዓይን ምርመራ መዝገቦችን ይዘው ይምጡ።"],
      ["የሕፃናት የዓይን እንክብካቤ አለ?", "አዎ። ክሊኒኩ የሕፃናት እና የነርቭ የዓይን ስፔሻሊስት አገልግሎት ይሰጣል።"],
      ["ኦርቢት የዓይን ማዕከል የት ይገኛል?", "የክሊኒኩ አድራሻ ሾላ መገናኛ፣ አዲስ አበባ፣ ኢትዮጵያ ነው። ከመጓዝዎ በፊት ትክክለኛውን ሕንፃ ያረጋግጡ።"],
      ["የመረጥኩት ቀን የተረጋገጠ ቀጠሮ ነው?", "አይደለም። የተመረጠው ቀን ጥያቄ ብቻ ነው፤ በክሊኒኩ መረጋገጥ አለበት። ሁሉም ቀኖች በአዲስ አበባ ሰዓት ናቸው።"],
    ],
  },

  om: {
    nav: {
      home: "Fuula Jalqabaa",
      about: "Waa’ee Keenya",
      services: "Tajaajiloota",
      specialists: "Ogeeyyii",
      media: "Miidiyaa",
      contact: "Quunnamtii",
      tryOn: "Fuullee Yaali",
      appointment: "Beellama Gaafadhu",
      skip: "Gara qabiyyee ijoo darbi",
      menu: "Meenuu bani",
      language: "Afaan",
    },
    hero: {
      line1: "Mul’ata",
      line2: "Qulqulluu.",
      copy1: "Kunuunsa ijaa ogeeyyii yaadaa fi of-eeggannoon.",
      copy2: "Ija keetiif. Jireenya keetiif.",
      location: "Giddugala Ijaa Orbit, Finfinnee.",
      linkExam: "Qorannoo Ijaa",
      linkSpecialist: "Yaala Ogeessaa",
      linkKids: "Kunuunsa Ijaa Daa’immanii",
      cta: "Akkamitti Gargaarra",
      caption: "(Qulqullina, xiyyeeffannoon)",
    },
    home: {
      bigIdea: "Yaada Ijoo",
      ideaTitle1: "Mul’anni kee gatii qaba.",
      ideaTitle2: "Akkamitti akka kunuunsitu",
      ideaTitle3: "garaagarummaa fida.",
      statement: "Kunuunsa dhiyeenyatti ilaalu.",
      parenthetical: "(Kunuunsa Yaadaa)",
      storyTitle1: "Mul’anni qulqulluun",
      storyTitle2: "ija qofa caalaa dha.",
      storyP1: "Waa’ee dubbisuu, hojjechuu, barachuu fi namoota arguu barbaadduuti. Kunuunsi ijaa waan siif barbaachisaa ta’e hubachuun jalqaba.",
      storyP2: "Qorannoo guutuu irraa hanga madaallii ogeessa addaatti, Orbit fedhii mul’ataa guyyaa guyyaa fi dhimmoota walxaxaa walitti fida.",
      storyCta: "Mala Orbit Ilaali",
      focusEyebrow: "Xiyyeeffannoo Keenya",
      statSpecialists: "Ogeeyyii Orbit keessatti tarreeffaman",
      statFocus: "Xiyyeeffannoo — fayyaa ija keetii",
      helpTitle: "Akkamitti Gargaarra",
      startHere: "Asii Jalqabi",
      pickPath: "Karaa Kee Filadhu",
      paths: [
        { title: "Kunuunsa ijaa barbaaddaa?", text: "Tajaajila fedhii keetiif malu argadhu", to: "/services" },
        { title: "Ogeessa kee baradhu", text: "Namoota kunuunsa kee duuba jiran beeki", to: "/specialists" },
        { title: "Daawwannaa karoorfattaa?", text: "Deebiiwwan beellama duraa", to: "/faq" },
        { title: "Waan biraa jiraa?", text: "Marii haa jalqabnu", to: "/contact" },
      ],
      eyeCareTitle: "Kunuunsa Ijaa",
      ourServices: "Tajaajiloota Keenya",
      toolkitTitle1: "Guyyaa guyyaa",
      toolkitTitle2: "ol ilaali.",
      toolkitText: "Fedhiin kunuunsa ijaa nama hundaaf adda. Jalqaba sirrii argachuu fi tarkaanfii itti aanu hubachuuf si gargaarra.",
      toolkitTag: "(Ilaalcha Qulqulluu)",
      exploreAll: "Tajaajiloota Hunda Ilaali",
      callout1: "Mul’ata Qulqulluu.",
      callout2: "Kunuunsa Yaadaa.",
      calloutSub: "Ilaalcha dhuunfaa fayyaa ijaa irratti.",
      meetSpecialists: "Ogeeyyii Keenya Baradhu",
      yourGuides: "Qajeelchitoota Kee",
      meetTeam: "Garee Ilaali",
      beforeVisit: "Daawwannaa Dura",
      faqTitle1: "Ifa xiqqoo.",
      faqTitle2: "Karaa qulqulluu fuulduraa.",
      allFaqs: "Gaaffilee Baratamoo Hunda",
    },
    careGuide: {
      eyebrow: "Qajeelcha AI Kunuunsa Ijaa",
      title: "Eessaa akka jalqabdu hin beektuu?",
      subtitle: "Waan sitti dhaga’amu ykn barbaaddu ibsi. Qajeelchi AI keenya osoo qorannoo yaalaa hin kennin tajaajiloota Orbit wal-siman fi tarkaanfii itti aanu siif eera.",
      placeholder: "Fakkeenyaaf: Galgala yeroon dubbisu mul’anni koo ni hurra’a, ykn mucaa koo waggaa 7f qorannoo ijaa barbaada...",
      submit: "Tajaajiloota Wal-siman Barbaadi",
      loading: "Tajaajiloota Orbit sakatta’aa jira...",
      quickLabel: "Jalqabbii baratamoo:",
      prompts: [
        "Fagoo arguun hurra’uu fi yeroo hojii mataa dhukkubbii",
        "Mucaa koo gabatee ilaaluuf ija micciirratuuf qorannoo ijaa",
        "Qorannoo ijaa dhukkuba sukkaaraa fi retina",
        "Seenaa maatii gilookoomaa qaba — dhiibbaa ijaa safarsiisuu barbaada",
      ],
      nonDiagnostic: "Qajeelcha qofa — qorannoo yaalaa miti. Ija kee qoratee murteessuu kan danda’u ogeessa ijaa qofa.",
      recommendedServices: "Tajaajiloota Orbit gorfaman",
      matchingSpecialists: "Ogeeyyii wal-qabatan",
      nextSteps: "Tarkaanfiiwwan qabatamoo itti aanan",
      urgentHeading: "Dafanii qaamaan yaalamuun gorfama",
      viewService: "Tajaajila ilaali",
      planVisit: "Daawwannaa karoorfadhu",
      minCharsError: "Maaloo waa’ee fedhii kunuunsa ija keetii jechoota muraasa barreessi.",
      reset: "Gaaffii biraa gaafadhu",
    },
    eyeModel: {
      eyebrow: "Qaama Ijaa 3D Wal-quunnamaa",
      title: "Iji kee akkamitti addunyaa ifatti akka argu ilaali.",
      subtitle: "Moodeela 3D harkisuun naannessi ykn qaama gadii filachuun tajaajiloonni Orbit akkamitti akka kunuunsan hubadhu.",
      dragHint: "Naannessuuf harkisi",
      resetView: "Kofa deebisi",
      exploreService: "Tajaajila wal-qabatu ilaali",
      parts: [
        { id: "cornea", label: "Koorniyaa", role: "Foddaa fuulduraa qulqulluu", detail: "Qaamni ifaa fuuldura ijaa ifa seenu jalqaba qajeelchee keessa ijaa eega.", serviceSlug: "cornea-care" },
        { id: "lens", label: "Leensii Ijaa", role: "Xiyyeeffannoo sirreessituu", detail: "Waan dhiyoo fi fagoo ifatti arguuf boca jijjiira. Duumessa’uun isaa yaala kaataaraaktii keessatti ilaalama.", serviceSlug: "cataract-care" },
        { id: "retina", label: "Reetiinaa", role: "Baqqaana ifa fudhatu", detail: "Duuba ijaa uwwisee ifa gara mallattootti jijjiira. Suuraan OCT ogeeyyiin sirriitti akka ilaalan gargaara.", serviceSlug: "retina-care" },
        { id: "optic-nerve", label: "Narvii Ooptikii", role: "Karaa mul’ataa", detail: "Odeeffannoo mul’ataa reetiinaa irraa gara sammuutti geessa. Kunuunsi gilookoomaa dhiibbaa ijaa fi fayyaa narvii hordofa.", serviceSlug: "glaucoma-care" },
        { id: "focus", label: "Xiyyeeffannoo Mul’ataa", role: "Qulqullinaa fi qindoomina", detail: "Akkaataan ifni reetiinaa irratti qubatu qulqullina murteessa — qorannoo, fuullee fi kunuunsa daa’immaniin madaalama.", serviceSlug: "eye-examinations" },
      ],
    },
    tryOn: {
      eyebrow: "Yaalii fuullee dhuunfaa",
      title: "Kaameraa keetiin fuullee yaali",
      description: "Bocoota fuullee AI ija hordofu, meeshaa kee irratti hojjetuun bira gaafi. Viidiyaan kaameraa kee hin ergamuu; boconni kun fakkeenya waliigalaa malee kuusaa kilinikaa miti.",
      homeEyebrow: "Yaalii fuullee kaameraan",
      homeTitle: "Boca haaraa, bilbila kee irraa.",
      homeText: "Kaameraa keetiin bocoota fuullee, AI’n sirreessuun bira gaafi. Viidiyaan kee meeshaa kee irra tura.",
      homeCta: "Fuullee yaali",
      onDevice: "AI meeshaa kee irratti",
      cameraTitle: "Boca haaraa of irratti ilaali",
      cameraHint: "Hayyama kaameraa kenni, ifa gaarii keessatti fuula kee gidduugaleessi, sana booda salphaatti gara bitaa fi mirgaatti naaneeffi.",
      videoLabel: "Yaalii fuullee kaameraa fuulduraa kallattiin",
      start: "Kaameraa jalqabi",
      starting: "Kaameraan fi hordoffiin AI jalqabaa jiru…",
      stop: "Kaameraa dhaabi",
      retry: "Irra deebi’ii yaali",
      save: "Fakkeenya olkaa’i",
      saving: "Olkaa’aa jira…",
      saved: "Fakkeenyi olkaa’ame",
      tracking: "Hordoffiin mataa 180° ija keetiin sirreeffame",
      findFace: "Fuullee sirreessuuf fuula kee gidduugaleessi",
      unsupported: "Ittin kun yaalii kaameraa hin deeggaru. Itti ammayyaa fayyadami ykn fuullee sirreessuuf Orbit daawwadhu.",
      denied: "Hayyamni kaameraa dhorkame. Qindaa’ina itti keessatti hayyami, sana booda irra deebi’ii yaali.",
      noCamera: "Kaameraan hin argamne. Meeshaa biraa yaali ykn fuullee sirreessuuf Orbit daawwadhu.",
      cameraError: "Kaameraan ykn hordoffiin AI jalqabu hin dandeenye. Walqabata kee mirkaneeffatii irra deebi’ii yaali.",
      modelError: "Hordoffiin fuulaa dhaabbate. Kaameraa fi AI haaromsuuf irra deebi’ii yaali.",
      saveError: "Fakkeenyi kun olkaa’uu hin dandeenye. Maaloo irra deebi’ii yaali.",
      privacyTitle: "Fakkeenyi kee dhuunfaadha.",
      privacy: "Viidiyaan kaameraa fi fakkeenyonni olkaa’aman meeshaa kee irra turu. Orbit hin fudhatu ykn hin kuusuu.",
      customize: "Ofii kee godhi",
      shapeLabel: "Boca fuullee filadhu",
      colorLabel: "Halluu fuullee filadhu",
      sizeLabel: "Hammi fuullee",
      resetFit: "Hamma deebisi",
      inventoryNote: "Kun fakkeenya bocaa qofa—fuullee amma Orbit keessa jiran miti. Fuullee jiran fi sirreessuu ogeessaa kilinikaa gaafadhu.",
      styles: {
        rectangle: { name: "Rektaangilaa", description: "Sarara qulqulluu fi boca guyyaa guyyaatiif mijatu." },
        round: { name: "Geengoo", description: "Leensii geengoo fi boca kilaasikaa laafaa." },
        "cat-eye": { name: "Cat-eye", description: "Golli alaa ol ka’ee boca addaa kenna." },
        aviator: { name: "Aviator", description: "Sarara olkaa’aa bal’aa fi gadi gadiin laaffatu." },
        square: { name: "Skuweerii", description: "Daangaa jabaa fi madaalawaa, boca ammayyaa ifa qabu." },
        browline: { name: "Browline", description: "Gafti olkaa’aa jabaa fi daangaan gadi aa sibiila salphaa." },
        oval: { name: "Ovaalii", description: "Daangaa salphaa fi geengoo boca kilaasikaa salphaa kennu." },
        geometric: { name: "Jiyoometirii", description: "Leensii heksaagoonii laafaa fi boca ammayyaa." },
      },
      colors: { ink: "Gurraacha", tortoise: "Buna magariisa", gold: "Warqee laafaa" },
      dock: {
        frameGroup: "Fureemii",
        lensesGroup: "Leensota",
        colorLabel: "Halluu",
        clearLabel: "Ifaa",
        clearSub: "Guyyaa guyyaa",
        solidLabel: "Dukkana guutuu",
        gradientLabel: "Dukkana jijjiiramaa",
        colorsCount: "Halluu {count}",
        lensNames: {
          everyday: "Guyyaa guyyaa",
          smoke: "Gurraacha",
          espresso: "Buna",
          navy: "Cuquliisa",
          peach: "Piichii",
          mist: "Ifaa laafaa",
          slate: "Daalachaa",
          plum: "Pilaamii",
          steel: "Cuquliisa sibiilaa",
          rose: "Roozii",
          seafoam: "Magariisa galaanaa",
          sky: "Cuquliisa samii",
        },
      },
      tipsTitle: "Fakkeenya ifaafi",
      tips: [
        "Ifa uumamaa walqixa barbaaduu fi fuullee kee amma jiru baasi.",
        "Bilbila kee sadarkaa ijaa qabi, kallattiin ilaali, sana booda salphaatti gara bitaa fi mirgaatti naaneeffi.",
        "Boca hunda yaali, hamma sirreessi, fakkeenya filatte qofa olkaa’i.",
      ],
    },
    journey: {
      title: "Akkamitti Hojjeta",
      eyebrow: "Adeemsa",
      steps: [
        { name: "Quunnami", caption: "Beellama gaafadhu", text: "Waan barbaadduu fi guyyaa filatte kilinikatti himi. Gaaffiin kee tarkaanfii jalqabaati malee beellama mirkanaa’e miti." },
        { name: "Mirkaneessi", caption: "Mirkaneessa kilinikaa", text: "Kilinikni qophii daawwannaa keetii mirkaneessa. Osoo hin imalaan dura bakka, qophii fi yeroo gaafadhu." },
        { name: "Qoratami", caption: "Marii fi qorannoo", text: "Ogeessa kee quunnami, yaaddoo kee ibsi, qorannoo ija keetiif gorfamu irratti mari’adhu." },
        { name: "Hubadhu", caption: "Tarkaanfii itti aanu", text: "Bu’aa qorannoo, filannoowwan yaalaa fi hordoffii itti aanu ogeessa kee waliin mari’adhu." },
      ],
    },
    footer: {
      nextStep: "Tarkaanfii itti aanu",
      ready1: "Mul’ata kee ifatti",
      ready2: "fiduuf qophiidhaa?",
      sub1: "Kunuunsa ogeeyyii yaadaan.",
      sub2: "Marii waa’ee ija keetii.",
      cta: "Haa Dubbannu",
      tagline1: "Kunuunsa ijaa ogeeyyii Finfinneetti.",
      tagline2: "Qulqullina, xiyyeeffannoon.",
      explore: "Sakatta’i",
      yourVisit: "Daawwannaa kee",
      requestAppt: "Beellama gaafadhu",
      commonQuestions: "Gaaffilee baratamoo",
      privacyInfo: "Odeeffannoo iccitii",
      contact: "Quunnamtii",
      toTop: "Gara Oliitti",
    },
    common: {
      learnMore: "Dabalata Bari",
      viewProfile: "Seenaa Ilaali",
      visitOrbit: "Orbit Daawwadhu",
      hereForHealth: "Fayyaa ija keetiif as jirra.",
      confirmDirections: "Maaloo osoo hin imalaan dura gamoo sirrii, argama beellamaa fi sa’aatii hojii kilinika irraa mirkaneessi.",
      googleMaps: "Orbit Google Maps irratti argadhu",
      ourApproach: "Mala Keenya",
      seeEyes1: "Ija ilaaluu.",
      seeEyes2: "Nama hubachuu.",
      approachText: "Yaaddoo kee hubachuu, filannoowwan kee ibsuu fi tarkaanfii itti aanu karoorfachuu hundi qaama kunuunsa ijaa yaadaati.",
      values: ["Madaallii ogeessa xiyyeeffataa", "Marii ifa waa’ee kunuunsa keetii", "Tarkaanfii dhuunfaa qulqulluu"],
      getToKnow: "Orbit Baradhu",
      allServices: "Tajaajiloota hunda",
      relatedCare: "Kunuunsa wal-qabatu",
      exploreOptions: "Filannoowwan kee sakatta’i",
    },
    pages: {
      about: {
        eyebrow: "Waa’ee Orbit",
        title: "Ilaalcha dhiyoo. Mala namoomaa.",
        description: "Giddugallii Ijaa Orbit Finfinneetti kunuunsa waliigalaa fi ogeeyyii addaa ga’eessotaa fi daa’immaniif walitti fida.",
        teamEyebrow: "Ogeeyyii keenya",
        teamTitle: "Namoota kunuunsa kee duuba jiran.",
      },
      services: {
        eyebrow: "Tajaajiloota keenya",
        title: "Kunuunsa sirrii. Mul’ata qulqulluu.",
        description: "Kunuunsa ijaa guyyaa guyyaa, yaala ogeessaa fi tajaajila qorannoo sakatta’i.",
        notice: "Tajaajiloonni gadii marsariitii Orbit duraa calaqqisiisu. Maaloo argama tajaajilaa kilinika irraa mirkaneessi.",
      },
      specialists: {
        eyebrow: "Ogeeyyii keenya",
        title: "Ogummaa ilaalcha dhuunfaa waliin.",
        description: "Ogeeyyii afur Giddugala Ijaa Orbit keessatti tarreeffaman baradhu.",
      },
      media: {
        eyebrow: "Miidiyaa fi gaalarii",
        title: "Kunuunsa ijaa, ilaalchaan.",
        description: "Kuusaa suuraa marsariitii Orbit duraa irraa argame.",
      },
      contact: {
        eyebrow: "Orbit Quunnami",
        title: "Tarkaanfiin kee itti aanu asii jalqaba.",
        description: "Gaaffii waa’ee kunuunsa ijaa, daawwannaa ykn tajaajila siif maluuf nu quunnami.",
        planTitle: "Beellama kee karoorfadhu",
        planText: "Tajaajila barbaaddu filadhu. Guyyaan filatte kilinikaan mirkanaa’uu qaba.",
        notice: "Ergaan beellamaa toora intarneetii ammaaf hin walqabanne. Maaloo imeelii kilinikaa fayyadami.",
      },
      faq: {
        eyebrow: "Gaaffilee baratamoo",
        title: "Daawwannaa dura ifa xiqqoo.",
        description: "Odeeffannoo qabatamaa tarkaanfii itti aanu ofitti amanamummaan fudhachuuf gargaaru.",
      },
      privacy: {
        eyebrow: "Odeeffannoo iccitii",
        title: "Odeeffannoon kee kunuunsa mala.",
        description: "Beeksisi kun haala marsariitii ammaa ibsa.",
      },
      appointment: {
        eyebrow: "Beellama gaafadhu",
        title: "Ilaalchi qulqulluun asii jalqaba.",
        description: "Kunuunsa barbaadduu fi guyyaa filadhu. Beellamni kee kan mirkanaa’u kilinikni yoo si quunname qofa.",
        notice: "Gaaffiin toora intarneetii ammaaf kilinika waliin hin walqabanne. Unki kun beellama hin ergu. Maaloo imeelii kilinikaa fayyadami.",
        name: "Maqaa kee",
        phone: "Lakkoofsa bilbilaa",
        email: "Imeelii (dirqama miti)",
        service: "Tajaajila",
        helpChoose: "Akkan filadhu na gargaari",
        date: "Guyyaa filatamu",
        dateHelp: "Sa’aatii Finfinnee · Mirkaneessa kilinikaa barbaachisa",
        privacyNote: "Odeeffannoon kee fuula kana qofa irratti hafa; hin ergamu, hin kuufamus.",
        submit: "Bal’ina beellamaa ilaali",
        readyTitle: "Bal’inni kee qophaa’eera, garuu hin ergamne.",
        readyBody: "Beellamni tokkollee hin qabamne. Daawwannaa kee qindeessuuf kilinika quunnami.",
        emailClinic: "Kilinikaaf imeelii ergi",
      },
    },
    servicesText: {
      "eye-examinations": { name: "Qorannoo ijaa", description: "Fakkii qulqulluu mul’ataa fi fayyaa ija keetii." },
      "prescription-glasses": { name: "Fuullee fi koontaaktii leensii", description: "Sirreeffama mul’ataa ijaa fi jireenya guyyaa guyyaaf malu." },
      "cataract-care": { name: "Kunuunsa kaataaraaktii", description: "Madaallii ogeessaa fi qajeelfama filannoo yaalaa." },
      "retina-care": { name: "Kunuunsa reetiinaa", description: "Kunuunsa xiyyeeffataa qaamolee duuba ijaatiif." },
      "glaucoma-care": { name: "Kunuunsa gilookoomaa", description: "Madaallii fi deeggarsa itti fufiinsa qabu fayyaa narvii ooptikiif." },
      "pediatric-eye-care": { name: "Kunuunsa ijaa daa’immanii", description: "Kunuunsa yaadaa daa’imman irratti xiyyeeffate." },
      "cornea-care": { name: "Kunuunsa koorniyaa fi alaa", description: "Madaallii haala fuula ijaa miidhanii." },
      oculoplasty: { name: "Okuuloopilaastii", description: "Madaallii ogeessaa qola ijaa fi naannoo isaa." },
      "diagnostic-imaging": { name: "Suuraa qorannoo (OCT)", description: "Suuraa bal’aa qorannoo sirrii deeggaru." },
      "laser-procedures": { name: "Lezarii fi yaala xixiqqoo", description: "Madaallii dhuunfaa adeemsa yaala ijaa sirriif." },
    },
    faqsText: [
      ["Akkamitti beellama gaafachuu danda’a?", "Fuula beellamaa daawwachuun tajaajila barbaaddu filadhu. Gaaffiin intarneetii ammaaf waan hin walqabanneef kilinika kallattiin quunnami."],
      ["Daawwannaa kootti maal fiduun qaba?", "Fuullee ykn koontaaktii leensii ammaa, tarree qorichootaa fi galmee qorannoo ijaa duraa fidi."],
      ["Kunuunsa ijaa daa’immanii ni kennituu?", "Eeyyee. Kilinikni ogeessa ijaa daa’immanii fi narvii ni qaba."],
      ["Giddugalli Ijaa Orbit eessatti argama?", "Bakki kilinikaa Shoolaa Maganaanyaa, Finfinnee, Itoophiyaa dha. Osoo hin imalaan dura gamoo sirrii mirkaneessi."],
      ["Guyyaan ani filadhe beellama mirkanaa’aa dhaa?", "Lakki. Guyyaan filatame gaaffii qofa; kilinikaan mirkanaa’uu qaba. Guyyoonni hundi sa’aatii Finfinneetiin lakkaa’amu."],
    ],
  },

  ti: {
    nav: {
      home: "መበገሲ",
      about: "ብዛዕባና",
      services: "ኣገልግሎታት",
      specialists: "ስፔሻሊስታት",
      media: "ሚድያ",
      contact: "ኣድራሻ",
      tryOn: "መነጽር ፈትኑ",
      appointment: "ቆጸራ ሕተቱ",
      skip: "ናብ ዋና ትሕዝቶ ሕለፍ",
      menu: "ሜኑ ክፈት",
      language: "ቋንቋ",
    },
    hero: {
      line1: "ንጹር",
      line2: "ርኣይ።",
      copy1: "ጥንቃቐ ዝተመልኦ ናይ ዓይኒ ስፔሻሊስት ክንክን።",
      copy2: "ንዓይንኹም። ንህይወትኩም።",
      location: "ኦርቢት ማእከል ዓይኒ፣ ኣዲስ ኣበባ።",
      linkExam: "መርመራ ዓይኒ",
      linkSpecialist: "ሕክምና ስፔሻሊስት",
      linkKids: "ክንክን ዓይኒ ቆልዑ",
      cta: "ከመይ ንሕግዝ",
      caption: "(ንጹርነት፣ ብትኹረት)",
    },
    home: {
      bigIdea: "ዋና ሓሳብ",
      ideaTitle1: "ርኣይኩም ዋጋ ኣለዎ።",
      ideaTitle2: "ከመይ ከም እትከናኸንዎ",
      ideaTitle3: "ዓቢ ለውጢ የምጽእ።",
      statement: "ብቐረባ ዝርኢ ክንክን።",
      parenthetical: "(ጥንቁቕ ክንክን)",
      storyTitle1: "ንጹር ርኣይ",
      storyTitle2: "ካብ ዓይኒ ጥራይ ንላዕሊ እዩ።",
      storyP1: "ብዛዕባ ምንባብ፣ ምስራሕ፣ ምምሃርን ክትርእይዎም እትደልዩ ሰባትን እዩ። ክንክን ዓይኒ ንዓኹም ኣገዳሲ ዝኾነ ብምርዳእ ይጅምር።",
      storyP2: "ካብ ምሉእ መርመራ ዓይኒ ክሳብ ፍሉይ ገምጋም ስፔሻሊስት፣ ኦርቢት ንመዓልታዊን ዝተሓላለኹን ድሌታት ዓይኒ ክንክን የቕርብ።",
      storyCta: "ኣገባብ ኦርቢት ርኣዩ",
      focusEyebrow: "ትኹረትና",
      statSpecialists: "ብኦርቢት ዝተዘርዘሩ ስፔሻሊስታት",
      statFocus: "ትኹረት — ጥዕና ዓይንኹም",
      helpTitle: "ከመይ ንሕግዝ",
      startHere: "ካብዚ ጀምሩ",
      pickPath: "መንገድኹም ምረጹ",
      paths: [
        { title: "ክንክን ዓይኒ ትደልዩ ዶ?", text: "ንደሌትኩም ዝሰማማዕ ኣገልግሎት ርኸቡ", to: "/services" },
        { title: "ስፔሻሊስትኩም ፍለጡ", text: "ድሕሪ ክንክንኩም ዘለዉ ክኢላታት ፍለጡ", to: "/specialists" },
        { title: "ምብጻሕኩም ትምድቡ ዶ?", text: "ቅድሚ ቆጸራኹም ዘድልዩ መልስታት", to: "/faq" },
        { title: "ካልእ ሕቶ ኣለኩም ዶ?", text: "ዝርርብ ንጀምር", to: "/contact" },
      ],
      eyeCareTitle: "ክንክን ዓይኒ",
      ourServices: "ኣገልግሎታትና",
      toolkitTitle1: "ካብ መዓልታዊ",
      toolkitTitle2: "ንላዕሊ ርኣዩ።",
      toolkitText: "ድሌት ክንክን ዓይኒ ናይ ነፍሲ ወከፍ ሰብ ዝተፈላለየ እዩ። ትኽክለኛ መበገሲ ክትረኽቡን ቀጻሊ ስጉምቲ ክትርድኡን ንሕግዘኩም።",
      toolkitTag: "(ንጹር ኣረኣእያ)",
      exploreAll: "ኩሎም ኣገልግሎታት ርኣዩ",
      callout1: "ንጹር ርኣይ።",
      callout2: "ጥንቁቕ ክንክን።",
      calloutSub: "ንጥዕና ዓይንኹም ውልቃዊ ትኹረት።",
      meetSpecialists: "ስፔሻሊስታትና ርኸቡ",
      yourGuides: "መራሕትኹም",
      meetTeam: "ጉጅለ ርኣዩ",
      beforeVisit: "ቅድሚ ምብጻሕኩም",
      faqTitle1: "ንእሽቶ ንጹርነት።",
      faqTitle2: "ዝነጸረ ቀጻሊ መንገዲ።",
      allFaqs: "ኩሎም ልሙዳት ሕቶታት",
    },
    careGuide: {
      eyebrow: "AI መምርሒ ክንክን ዓይኒ",
      title: "ካበይ ከም እትጅምሩ ርግጸኛ ኣይኮንኩምን ዶ?",
      subtitle: "ዝስምዓኩም ወይ እትደልይዎ ግለጹ። መምርሒ AI ናትና ሕክምናዊ ምርመራ ከይገበረ ዝሰማምዑ ኣገልግሎታት ኦርቢትን ቀጻሊ ስጉምትታትን ይሕብር።",
      placeholder: "ንኣብነት፡ ምሸት ከንብብ ከለኹ ርኣየይ ይድብዝዝ፣ ወይ ንወዲ 7 ዓመት ውላደይ መርመራ ዓይኒ እደሊ...",
      submit: "ዝሰማምዑ ኣገልግሎታት ድለ",
      loading: "ኣገልግሎታት ኦርቢት ይፍተሽ ኣሎ...",
      quickLabel: "ልሙዳት መበገሲታት፡",
      prompts: [
        "ርሑቕ ምርኣይ ይድብዝዝን ክሰርሕ ከለኹ ርእሲ ሕማም የጋጥመኒ",
        "ሰሌዳ ክርኢ ከሎ ዓይኑ ዝጨምቕ ውላደይ መደበኛ መርመራ",
        "ናይ ሽኮር ሕማም መርመራ ዓይንን ሬቲናን",
        "ኣብ ስድራ ታሪኽ ግላኮማ ስለዘሎ ጸቕጢ ዓይኒ ክምርመር እደሊ",
      ],
      nonDiagnostic: "መምርሒ ጥራይ እዩ — ሕክምናዊ ምርመራ ኣይኮነን። ዓይንኹም ክምርምርን ክውስንን ዝኽእል ሓኪም ዓይኒ ጥራይ እዩ።",
      recommendedServices: "ዝተሓበሩ ኣገልግሎታት ኦርቢት",
      matchingSpecialists: "ዝምልከቶም ስፔሻሊስታት",
      nextSteps: "ተግባራዊ ቀጻሊ ስጉምትታት",
      urgentHeading: "ህጹጽ ብኣካል ዝግበር መርመራ ይምከር",
      viewService: "ኣገልግሎት ርኣዩ",
      planVisit: "ምብጻሕ ምድቡ",
      minCharsError: "በጃኹም ብዛዕባ ድሌት ክንክን ዓይንኹም ብሓጺሩ ግለጹ።",
      reset: "ካልእ ሕቶ ሕተቱ",
    },
    eyeModel: {
      eyebrow: "ተفاعላዊ 3D ኣቃውማ ዓይኒ",
      title: "ዓይንኹም ንዓለም ከመይ ብንጹር ከም ዝርኢ ርኣዩ።",
      subtitle: "ነቲ 3D ሞዴል ብምስሓብ ኣዙርዎ ወይ ካብ ታሕቲ ክፋል ብምምራጽ ኣገልግሎታት ኦርቢት ተረድኡ።",
      dragHint: "ንምዝዋር ስሓቡ",
      resetView: "ኩርናዕ ምለስ",
      exploreService: "ዝምልከት ኣገልግሎት ርኣዩ",
      parts: [
        { id: "cornea", label: "ኮርኒያ", role: "ንጹር ናይ ቅድሚት መስኮት", detail: "ኣብ ቅድሚት ዓይኒ ዝርከብ ንጹር ክፋል ብርሃን ኣቐዲሙ የዐርን ውሽጢ ዓይኒ ይከላኸልን።", serviceSlug: "cornea-care" },
        { id: "lens", label: "ሌንስ ዓይኒ", role: "መስተኻኸሊ ትኹረት", detail: "ቀረባን ርሑቕን ብንጹር ንምርኣይ ቅርጹ የስተኻኽል። ምድብዛዙ ኣብ ሕክምና ካታራክት ይርአ።", serviceSlug: "cataract-care" },
        { id: "retina", label: "ሬቲና", role: "ብርሃን ተቐባሊ ንብርብር", detail: "ኣብ ድሕሪት ዓይኒ ዝርከብ ኮይኑ ብርሃን ናብ ምልክት ይቕይር። ከም OCT ዝኣመሰሉ ምስልታት ብዝርዝር ንምርኣይ ይሕግዙ።", serviceSlug: "retina-care" },
        { id: "optic-nerve", label: "ኦፕቲክ ነርቭ", role: "መተሓላለፊ ርኣይ", detail: "ሓበሬታ ርኣይ ካብ ሬቲና ናብ ሓንጎል የመሓላልፍ። ክንክን ግላኮማ ጸቕጢ ዓይንን ጥዕና ነርቭን ይከታተል።", serviceSlug: "glaucoma-care" },
        { id: "focus", label: "ትኹረት ርኣይ", role: "ንጹርነትን ኣሰላልፋን", detail: "ብርሃን ኣብ ሬቲና ከመይ ከም ዝዓርፍ ንጹርነት ይውስን — ብመርመራ፣ መነጽርን ክንክን ቆልዑን ይግምገም።", serviceSlug: "eye-examinations" },
      ],
    },
    tryOn: {
      eyebrow: "ብሕታውነት ዝተሓለወለ መፈተኒ መነጽር",
      title: "ብካሜራኹም መነጽር ፈትኑ",
      description: "ዝተፈላለዩ ቅርጽታት መነጽር ብAI ክትትል ገጽ፣ ኣብ መሳርሒኹም ብዝሰርሕ፣ ኣነፃፅሩ። ቪድዮ ካሜራኹም ኣይተላእከን፤ እዞም ቅርጽታት ሓፈሻዊ ኣብነታት እዮም፣ ኣብ ክሊኒክ ዘሎ ክምችት ኣዮምን።",
      homeEyebrow: "መፈተኒ መነጽር ብካሜራ",
      homeTitle: "ሓዳስ ቅርጺ፣ ብተለፎንኩም።",
      homeText: "ብካሜራኹም ቅርጽታት መነጽር፣ AI ብምስታኻኽል፣ ኣነፃፅሩ። ቪድዮኹም ኣብ መሳርሒኹም ይጸንሕ።",
      homeCta: "መነጽር ፈትኑ",
      onDevice: "AI ኣብ መሳርሒኹም",
      cameraTitle: "ሓዳስ ቅርጺ ኣብ ገጽኹም ርኣዩ",
      cameraHint: "ፍቓድ ካሜራ ሃቡ፣ ኣብ ጽቡቕ ብርሃን ገጽኹም ኣብ ማእከል ገብሩ፣ ድሕሪኡ ብቑርንዲ ናብ ጸጋምን የማንን ዝውሩ።",
      videoLabel: "ቀጥታዊ መፈተኒ መነጽር ናይ ቅድሚት ካሜራ",
      start: "ካሜራ ጀምር",
      starting: "ካሜራን ክትትል AIን ይጅምር ኣሎ…",
      stop: "ካሜራ ደቅስ",
      retry: "እንደገና ፈትን",
      save: "ኣብነት ዓቅብ",
      saving: "ይዓቀብ ኣሎ…",
      saved: "ኣብነት ተዓቂቡ",
      tracking: "ክትትል ርእሲ 180° ምስ ዓይንኹም ተመሳሳሊ",
      findFace: "መነጽሩ ክስተኻኸል ገጽኹም ኣብ ማእከል ገብሩ",
      unsupported: "እዚ መዝረቢ መፈተኒ ካሜራ ኣይድግፍን። ዘመናዊ መዝረቢ ጥቀሙ ወይ ንመነጽር ምስታኻኸል ኦርቢት ምጽኡ።",
      denied: "ፍቓድ ካሜራ ተኸልኪሉ። ኣብ መስተኻኻሊ መዝረቢ ፍቀዱሉ እሞ እንደገና ፈትኑ።",
      noCamera: "ካሜራ ኣይተረኽበን። ካልእ መሳርሒ ፈትኑ ወይ ንመነጽር ምስታኻኸል ኦርቢት ምጽኡ።",
      cameraError: "ካሜራ ወይ ክትትል AI ክጅምር ኣይከኣለን። ኢንተርኔትኩም መርምሩ እሞ እንደገና ፈትኑ።",
      modelError: "ክትትል ገጽ ቆይሙ። ካሜራን AIን ንምሕዳስ እንደገና ፈትኑ።",
      saveError: "እዚ ኣብነት ክዓቀብ ኣይከኣለን። በጃኹም እንደገና ፈትኑ።",
      privacyTitle: "ኣብነትኩም ብሕታዊ እዩ።",
      privacy: "ቪድዮ ካሜራን ዝተዓቀቡ ኣብነታትን ኣብ መሳርሒኹም ይጸንሑ። ኦርቢት ኣይቕበለንን ኣይዓቅበንን።",
      customize: "ከም እትደልይዎ ገብሩ",
      shapeLabel: "ቅርጺ መነጽር ምረጹ",
      colorLabel: "ሕብሪ መነጽር ምረጹ",
      sizeLabel: "ዓቀን መነጽር",
      resetFit: "ዓቀን ምለስ",
      inventoryNote: "ሓፈሻዊ ኣብነታት ቅርጺ ጥራይ—ኣብ ኦርቢት ዘለዉ መነጽር ኣዮምን። ብዛዕባ ዘለዉ መነጽርን ሞያዊ ምስታኻኸልን ንክሊኒክ ሕተቱ።",
      styles: {
        rectangle: { name: "ራክታንግል", description: "ንጹህ መስመራትን ንመዓልታዊ ኣጠቓቕማ ዝመቸ ቅርጽን።" },
        round: { name: "ክብ", description: "ክብ ሌንሳትን ለስላሳ ክላሲካዊ ቅርጽን።" },
        "cat-eye": { name: "ካት-ኣይ", description: "ደጋፍቲ መዝንታት ናብ ላዕሊ ተልዒለም ፍሉይ ቅርጺ ይህቡ።" },
        aviator: { name: "ኣቪያተር", description: "ሰፊሕ ላዕለዋይ መስመርን ናብ ታሕቲ ዝጸበበ ክፍልን።" },
        square: { name: "ካሬ", description: "ሓያልን ሚዛናውን መስመራት ብዘመናዊ ግልጺ ቅርጺ።" },
        browline: { name: "ብራውላይን", description: "ሓያል ላዕለዋይ መስመርን ቀሊል ብረታዊ ታሕተዋይ ደራርን።" },
        oval: { name: "ኦቫል", description: "ቀጺን ለስላሳ ክብ መስመራት ቀሊል ክላሲካዊ ቅርጺ ይህቡ።" },
        geometric: { name: "ጂዎሜትሪክ", description: "ለስላሳ ሽዱሽተ መዝንታት ሌንሳትን ዘመናዊ ቅርጽን።" },
      },
      colors: { ink: "ጸሊም", tortoise: "ዕንበባ ቡናዊ", gold: "ለስላሳ ወርቃዊ" },
      dock: {
        frameGroup: "ፍሬም",
        lensesGroup: "ሌንሳት",
        colorLabel: "ሕብሪ",
        clearLabel: "ንጹር",
        clearSub: "መዓልታዊ",
        solidLabel: "ምሉእ ጽላሎት",
        gradientLabel: "ተቀላቓሊ ጽላሎት",
        colorsCount: "{count} ሕብርታት",
        lensNames: {
          everyday: "መዓልታዊ",
          smoke: "ጸሊም",
          espresso: "ቡናዊ",
          navy: "ሰማያዊ",
          peach: "ፒች",
          mist: "ቀሊል ንጹር",
          slate: "ሓሙኽሽታይ",
          plum: "ፕላም",
          steel: "ብረታዊ ሰማያዊ",
          rose: "ሮዝ",
          seafoam: "ባሕሪ ሓምላይ",
          sky: "ሰማይ ሰማያዊ",
        },
      },
      tipsTitle: "ንጽቡቕ ኣብነት",
      tips: [
        "ተኸዳሉ ተፈጥሯዊ ብርሃን ድህሰሱ እሞ ዘለኹምዎ መነጽር ኣወግዱ።",
        "ተለፎንኹም ኣብ ደረጃ ዓይኒ ሒዝኩም ቀጥነኛ ርኣዩ፣ ድሕሪኡ ብቑርንዲ ናብ ጸጋምን የማንን ዝውሩ።",
        "ነፍሲ ወከፍ ቅርጺ ፈትኑ፣ ዓቀኑ ኣስተኻኽሉ፣ ዝደለኹሞ ኣብነት ጥራይ ዓቅቡ።",
      ],
    },
    journey: {
      title: "ከመይ ይሰርሕ",
      eyebrow: "ከይዲ",
      steps: [
        { name: "ተራኸቡ", caption: "ቆጸራ ሕተቱ", text: "እትደልይዎ ኣገልግሎትን እትመርጽዎ ዕለትን ንክሊኒክ ሓብሩ። እዚ ሕቶ ቀዳማይ ስጉምቲ እምበር ዝተረጋገጸ ቆጸራ ኣይኮነን።" },
        { name: "ኣረጋግጹ", caption: "ምርግጋጽ ክሊኒክ", text: "ክሊኒክ ምድላው ምብጻሕኩም የረጋግጽ። ቅድሚ ምጓዓዝኩም ኣድራሻ፣ ምድላውን ሰዓትን ሕተቱ።" },
        { name: "ተመርመሩ", caption: "ምኽክርን መርመራን", text: "ሓኪምኩም ርኸቡ፣ ሻቕሎትኩም ተዛረቡን ንዓይንኹም ዝምከሩ መርመራታት ተመያየጡን።" },
        { name: "ተረድኡ", caption: "ቀጻሊ ስጉምትታትኩም", text: "ውጽኢት፣ ኣማራጺታት ሕክምናን ቀጻሊ ክትትልን ምስ ሓኪምኩም ተመያየጡ።" },
      ],
    },
    footer: {
      nextStep: "ቀጻሊ ስጉምትኹም",
      ready1: "ርኣይኩም ናብ ንጹርነት",
      ready2: "ንምምጻእ ድሉዋት ዶ?",
      sub1: "ጥንቁቕ ክንክን ስፔሻሊስት።",
      sub2: "ዝርርብ ብዛዕባ ዓይንኹም።",
      cta: "ንዘራረብ",
      tagline1: "ክንክን ዓይኒ ስፔሻሊስት ኣብ ኣዲስ ኣበባ።",
      tagline2: "ንጹርነት፣ ብትኹረት።",
      explore: "ዳህስሱ",
      yourVisit: "ምብጻሕኩም",
      requestAppt: "ቆጸራ ሕተቱ",
      commonQuestions: "ልሙዳት ሕቶታት",
      privacyInfo: "ሓበሬታ ብሕትውና",
      contact: "ኣድራሻ",
      toTop: "ናብ ላዕሊ",
    },
    common: {
      learnMore: "ተወሳኺ ፍለጡ",
      viewProfile: "መግለጺ ርኣዩ",
      visitOrbit: "ኦርቢት በጽሑ",
      hereForHealth: "ንጥዕና ዓይንኹም ኣብዚ ኣለና።",
      confirmDirections: "በጃኹም ቅድሚ ምጓዓዝኩም ትኽክለኛ ህንጻ፣ ቆጸራን ሰዓታት ስራሕን ምስ ክሊኒክ ኣረጋግጹ።",
      googleMaps: "ኦርቢት ኣብ Google Maps ርኸቡ",
      ourApproach: "ኣገባብና",
      seeEyes1: "ዓይኒ ምርኣይ።",
      seeEyes2: "ሰብ ምርዳእ።",
      approachText: "ሻቕሎትኩም ምርዳእ፣ ኣማራጺታትኩም ምብራህን ቀጻሊ ስጉምቲ ምምዳብን ኣካል ጥንቁቕ ክንክን ዓይኒ እዮም።",
      values: ["ትኹረት ዝገበረ ገምጋም ስፔሻሊስት", "ንጹር ዝርርብ ብዛዕባ ክንክንኩም", "ንጹርን ውልቃውን ቀጻሊ ስጉምቲ"],
      getToKnow: "ኦርቢት ፍለጡ",
      allServices: "ኩሎም ኣገልግሎታት",
      relatedCare: "ዝምልከት ክንክን",
      exploreOptions: "ኣማራጺታትኩም ዳህስሱ",
    },
    pages: {
      about: {
        eyebrow: "ብዛዕባ ኦርቢት",
        title: "ቀረባ ርኣይ። ሰብኣዊ ኣገባብ።",
        description: "ኦርቢት ማእከል ዓይኒ ኣብ ኣዲስ ኣበባ ንዓበይትን ቆልዑን ሓፈሻውን ፍሉይን ክንክን ዓይኒ የጣምር።",
        teamEyebrow: "ስፔሻሊስታትና",
        teamTitle: "ድሕሪ ክንክንኩም ዘለዉ ክኢላታት።",
      },
      services: {
        eyebrow: "ኣገልግሎታትና",
        title: "ትኽክለኛ ክንክን። ንጹር ኣረኣእያ።",
        description: "መዓልታዊ ክንክን ዓይኒ፣ ሕክምና ስፔሻሊስትን ኣገልግሎት መርመራን ዳህስሱ።",
        notice: "ኣብ ታሕቲ ዘለዉ ኣገልግሎታት ካብ ቀዳማይ መርበብ ሓበሬታ ኦርቢት ዝተወስዱ እዮም። ምስ ክሊኒክ ኣረጋግጹ።",
      },
      specialists: {
        eyebrow: "ስፔሻሊስታትና",
        title: "ክእለት ምስ ውልቃዊ ትኹረት።",
        description: "ኣብ ኦርቢት ማእከል ዓይኒ ዝተዘርዘሩ ኣርባዕተ ስፔሻሊስታት ፍለጡ።",
      },
      media: {
        eyebrow: "ሚድያን ጋለሪን",
        title: "ክንክን ዓይኒ፣ ብኣረኣእያ።",
        description: "ካብ ቀዳማይ መርበብ ሓበሬታ ኦርቢት ዝተኣከቡ ምስልታት።",
      },
      contact: {
        eyebrow: "ኦርቢት ርኸቡ",
        title: "ቀጻሊ ስጉምትኹም ካብዚ ይጅምር።",
        description: "ብዛዕባ ክንክን ዓይንኹም፣ ምብጻሕኩም ወይ ዝሰማማዕ ኣገልግሎት ሕቶታት እንተለኩም ርኸቡና።",
        planTitle: "ቆጸራኹም ምድቡ",
        planText: "እትደልይዎ ኣገልግሎት ምረጹ። እትመርጽዎ ዕለት ብክሊኒክ ክረጋገጽ ኣለዎ።",
        notice: "ናይ መስመር ቆጸራ ገና ኣይተራኸበን። በጃኹም ኢሜይል ክሊኒክ ተጠቐሙ።",
      },
      faq: {
        eyebrow: "ልሙዳት ሕቶታት",
        title: "ቅድሚ ምብጻሕኩም ንእሽቶ ንጹርነት።",
        description: "ቀጻሊ ስጉምትኹም ብርእሰ-ምትእምማን ንምውሳድ ዝሕግዝ ሓበሬታ።",
      },
      privacy: {
        eyebrow: "ሓበሬታ ብሕትውና",
        title: "ሓበሬታኹም ክንክን ይግብኦ።",
        description: "እዚ መፍለጢ ናይ ሕጂ ኣሰራርሓ መርበብ ሓበሬታ የብርህ።",
      },
      appointment: {
        eyebrow: "ቆጸራ ሕተቱ",
        title: "ንጹር ኣረኣእያ ካብዚ ይጅምር።",
        description: "እትደልይዎ ክንክንን ዕለትን ምረጹ። ቆጸራኹም ዝረጋገጽ ክሊኒክ ምስ ረኸበኩም ጥራይ እዩ።",
        notice: "ናይ መስመር ሕቶታት ገና ምስ ክሊኒክ ኣይተራኸቡን። እዚ ቅጽ ቆጸራ ኣይልእኽን። በጃኹም ኢሜይል ክሊኒክ ተጠቐሙ።",
        name: "ስምኩም",
        phone: "ቁጽሪ ስልኪ",
        email: "ኢሜይል (ኣማራጺ)",
        service: "ኣገልግሎት",
        helpChoose: "ክመርጽ ሓግዙኒ",
        date: "እትመርጽዎ ዕለት",
        dateHelp: "ሰዓት ኣዲስ ኣበባ · ምርግጋጽ ክሊኒክ የድሊ",
        privacyNote: "ሓበሬታኹም ኣብዚ ገጽ ጥራይ ይጸንሕ፤ ኣይልኣኽን ኣይዕቀብን።",
        submit: "ዝርዝር ቆጸራ ፈትሹ",
        readyTitle: "ዝርዝርኩም ተዳልዩ ኣሎ፣ ግን ኣይተላእከን።",
        readyBody: "ዋላ ሓደ ቆጸራ ኣይተሓዘን። ምብጻሕኩም ንምድላው ክሊኒክ ርኸቡ።",
        emailClinic: "ንክሊኒክ ኢሜይል ልኣኹ",
      },
    },
    servicesText: {
      "eye-examinations": { name: "መርመራ ዓይኒ", description: "ንጹር ምስሊ ብዛዕባ ርኣይኩምን ሓፈሻዊ ጥዕና ዓይንኹምን።" },
      "prescription-glasses": { name: "መነጽርን ኮንታክት ሌንስን", description: "ንዓይንኹምን መዓልታዊ ህይወትኩምን ዝሰማማዕ ምስትኽኻል ርኣይ።" },
      "cataract-care": { name: "ክንክን ካታራክት", description: "ገምጋም ስፔሻሊስትን መምርሒ ኣማራጺታት ሕክምናን።" },
      "retina-care": { name: "ክንክን ሬቲና", description: "ንረቂቕ ክፋላት ድሕሪት ዓይኒ ፍሉይ ክንክን።" },
      "glaucoma-care": { name: "ክንክን ግላኮማ", description: "ንጥዕና ኦፕቲክ ነርቭኩም ገምጋምን ቀጻሊ ደገፍን።" },
      "pediatric-eye-care": { name: "ክንክን ዓይኒ ቆልዑ", description: "ንዝዓብዩ ዓይንታት ጥንቁቕ ናይ ቆልዑ ክንክን።" },
      "cornea-care": { name: "ክንክን ኮርኒያን ግዳማዊ ዓይንን", description: "ገምጋም ንገጽ ዓይኒ ዝትንክፉ ኩነታት።" },
      oculoplasty: { name: "ኦኩሎፕላስቲ", description: "ገምጋም ስፔሻሊስት ናይ ሽፋሽፍትን ዙርያ ዓይንን።" },
      "diagnostic-imaging": { name: "ምስሊ መርመራ (OCT)", description: "ንዝተረድአ መርመራ ዝድግፍ ዝርዝር ምስሊ።" },
      "laser-procedures": { name: "ሌዘርን ንኣሽቱ ሕክምናታትን", description: "ንግቡእ ሕክምና ዓይኒ ውልቃዊ ገምጋም።" },
    },
    faqsText: [
      ["ቆጸራ ከመይ ክሓትት እኽእል?", "እትደልይዎ ኣገልግሎት ንምምራጽ ገጽ ቆጸራ በጽሑ። ናይ መስመር ሕቶ ገና ስለዘይተራኸበ ክሊኒክ ብቐጥታ ርኸቡ።"],
      ["ናብ ምብጻሐይ እንታይ ሒዘ ክመጽእ?", "ናይ ሕጂ መነጽርኩም ወይ ኮንታክት ሌንስኩም፣ ዝርዝር መድሓኒታትን ናይ ቀደም መዝገብ መርመራ ዓይንን ሒዝኩም ምጹ።"],
      ["ክንክን ዓይኒ ቆልዑ ትህቡ ዶ?", "እወ። ክሊኒክ ናይ ቆልዑን ነርቭን ዓይኒ ስፔሻሊስት ኣለዎ።"],
      ["ኦርቢት ማእከል ዓይኒ ኣበይ ይርከብ?", "ኣድራሻ ክሊኒክ ሾላ መገናኛ፣ ኣዲስ ኣበባ፣ ኢትዮጵያ እዩ። ቅድሚ ምጓዓዝኩም ትኽክለኛ ህንጻ ኣረጋግጹ።"],
      ["ዝመረጽክዎ ዕለት ዝተረጋገጸ ቆጸራ ድዩ?", "ኣይኮነን። ዝተመርጸ ዕለት ሕቶ ጥራይ እዩ፤ ብክሊኒክ ክረጋገጽ ኣለዎ። ኩሎም ዕለታት ብሰዓት ኣዲስ ኣበባ እዮም።"],
    ],
  },
};