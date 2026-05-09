export type Locale = "en" | "zh";

export type Product = {
  id: string;
  color: string;
  category: string;
  moq: string;
  imageSeed: string;
  image?: string;
  en: {
    name: string;
    tagline: string;
    specs: string[];
  };
  zh: {
    name: string;
    tagline: string;
    specs: string[];
  };
};

export const products: Product[] = [
  {
    id: "classic-rainbow",
    color: "#ff5a5f",
    category: "Classic",
    moq: "500 pcs",
    imageSeed: "rainbow",
    image: "/client-assets/05-optimized-output/orange-tangle-product.webp",
    en: {
      name: "Orange Tangle Twist",
      tagline: "Glossy hero style based on the first real product reference.",
      specs: ["Gloss finish", "Retail display ready", "Hero SKU candidate"]
    },
    zh: {
      name: "橙色 Tangle 扭扭乐",
      tagline: "基于第一张真实参考图整理的主推产品款。",
      specs: ["亮面质感", "适合零售展示", "可作为首页主推 SKU"]
    }
  },
  {
    id: "pastel-loop",
    color: "#77c7f2",
    category: "Classic",
    moq: "500 pcs",
    imageSeed: "pastel",
    en: {
      name: "Pastel Loop",
      tagline: "Soft colorway for family, school, and kids stores.",
      specs: ["Pastel palette", "Rounded edges", "Age 3+"]
    },
    zh: {
      name: "马卡龙圆环款",
      tagline: "柔和配色，适合家庭、学校和儿童门店。",
      specs: ["马卡龙色系", "圆润边角", "适合 3 岁以上"]
    }
  },
  {
    id: "glow-mini",
    color: "#22c55e",
    category: "Glow",
    moq: "800 pcs",
    imageSeed: "glow",
    en: {
      name: "Glow Mini Twist",
      tagline: "Compact glow edition for party packs and seasonal sets.",
      specs: ["Glow detail", "Pocket size", "Party pack option"]
    },
    zh: {
      name: "迷你发光扭扭乐",
      tagline: "小尺寸发光款，适合派对包和节日套装。",
      specs: ["发光细节", "口袋尺寸", "可做派对套装"]
    }
  },
  {
    id: "neon-spin",
    color: "#f97316",
    category: "Glow",
    moq: "800 pcs",
    imageSeed: "neon",
    en: {
      name: "Neon Spin",
      tagline: "High-contrast color blocking for eye-catching displays.",
      specs: ["Neon colors", "Shelf display", "OEM logo area"]
    },
    zh: {
      name: "霓虹旋转款",
      tagline: "高对比撞色，适合货架展示和促销陈列。",
      specs: ["霓虹配色", "陈列友好", "预留 OEM 标识位"]
    }
  },
  {
    id: "animal-buddy",
    color: "#facc15",
    category: "Character",
    moq: "1000 pcs",
    imageSeed: "animal",
    en: {
      name: "Buddy Character Twist",
      tagline: "Character-inspired shape for themed toy collections.",
      specs: ["Character shell", "Custom colors", "Retail blister"]
    },
    zh: {
      name: "伙伴造型扭扭乐",
      tagline: "角色化外形，适合主题玩具系列。",
      specs: ["角色外壳", "颜色可定制", "支持吸塑包装"]
    }
  },
  {
    id: "space-orbit",
    color: "#6366f1",
    category: "Character",
    moq: "1000 pcs",
    imageSeed: "space",
    en: {
      name: "Space Orbit Twist",
      tagline: "Space-themed edition for science kits and gift boxes.",
      specs: ["Orbit motif", "Metallic finish option", "Gift set ready"]
    },
    zh: {
      name: "星轨主题扭扭乐",
      tagline: "太空主题款，适合科普礼盒和礼品渠道。",
      specs: ["星轨图案", "可选金属质感", "支持套装"]
    }
  },
  {
    id: "desk-focus",
    color: "#14b8a6",
    category: "Focus",
    moq: "500 pcs",
    imageSeed: "focus",
    en: {
      name: "Desk Focus Twist",
      tagline: "Quiet fidget motion for office, study, and promo gifts.",
      specs: ["Quiet motion", "Desk friendly", "Logo printing"]
    },
    zh: {
      name: "桌面专注款",
      tagline: "安静解压，适合办公、学习和企业礼品。",
      specs: ["低噪转动", "桌面友好", "支持印 LOGO"]
    }
  },
  {
    id: "travel-pop",
    color: "#ec4899",
    category: "Focus",
    moq: "500 pcs",
    imageSeed: "travel",
    en: {
      name: "Travel Pop Twist",
      tagline: "Lightweight travel format for checkout and impulse sales.",
      specs: ["Lightweight", "Hang card", "Mixed colors"]
    },
    zh: {
      name: "旅行便携款",
      tagline: "轻量便携，适合收银台和冲动购买场景。",
      specs: ["轻量设计", "支持挂卡", "混色出货"]
    }
  },
  {
    id: "gift-tube",
    color: "#0ea5e9",
    category: "Gift",
    moq: "600 pcs",
    imageSeed: "tube",
    en: {
      name: "Gift Tube Set",
      tagline: "Premium tube packaging for boutique and holiday gifting.",
      specs: ["Tube packaging", "3-piece set", "Retail barcode"]
    },
    zh: {
      name: "礼品筒套装",
      tagline: "精致筒装，适合精品店和节日礼品。",
      specs: ["筒装包装", "3 件套", "支持零售条码"]
    }
  },
  {
    id: "party-box",
    color: "#ef4444",
    category: "Gift",
    moq: "1000 pcs",
    imageSeed: "party",
    en: {
      name: "Party Box Mix",
      tagline: "Bulk mixed-color set for events and party suppliers.",
      specs: ["Bulk pack", "Mixed designs", "Event friendly"]
    },
    zh: {
      name: "派对混盒彩盒",
      tagline: "多色混装，适合活动和派对供应商。",
      specs: ["大包装", "多款混装", "适合活动渠道"]
    }
  },
  {
    id: "clear-crystal",
    color: "#8b5cf6",
    category: "Premium",
    moq: "600 pcs",
    imageSeed: "crystal",
    en: {
      name: "Crystal Clear Twist",
      tagline: "Transparent premium finish for higher perceived value.",
      specs: ["Clear shell", "Premium finish", "Display tray"]
    },
    zh: {
      name: "水晶透明款",
      tagline: "透明质感提升价值感，适合中高端渠道。",
      specs: ["透明外壳", "高级质感", "支持展示托盘"]
    }
  },
  {
    id: "soft-touch",
    color: "#84cc16",
    category: "Premium",
    moq: "600 pcs",
    imageSeed: "soft",
    en: {
      name: "Soft Touch Twist",
      tagline: "Matte tactile finish designed for stress-relief positioning.",
      specs: ["Matte touch", "Comfort grip", "Custom packaging"]
    },
    zh: {
      name: "亲肤磨砂款",
      tagline: "磨砂触感，适合减压玩具定位。",
      specs: ["亲肤磨砂", "舒适握感", "包装可定制"]
    }
  },
  {
    id: "edu-count",
    color: "#06b6d4",
    category: "Learning",
    moq: "800 pcs",
    imageSeed: "edu",
    en: {
      name: "Learning Count Twist",
      tagline: "Number and color cues for educational toy programs.",
      specs: ["Number marks", "Color learning", "School set"]
    },
    zh: {
      name: "数字启蒙款",
      tagline: "数字和颜色提示，适合启蒙教育场景。",
      specs: ["数字标识", "颜色认知", "学校套装"]
    }
  },
  {
    id: "ocean-wave",
    color: "#2563eb",
    category: "Learning",
    moq: "800 pcs",
    imageSeed: "ocean",
    en: {
      name: "Ocean Wave Twist",
      tagline: "Calm ocean palette for sensory and learning ranges.",
      specs: ["Ocean colors", "Smooth rotation", "Sensory range"]
    },
    zh: {
      name: "海洋波纹款",
      tagline: "海洋色系，适合感统和启蒙产品线。",
      specs: ["海洋配色", "顺滑转动", "感统系列"]
    }
  },
  {
    id: "custom-oem",
    color: "#fb7185",
    category: "OEM",
    moq: "1200 pcs",
    imageSeed: "oem",
    en: {
      name: "Custom OEM Program",
      tagline: "Reserved slot for buyer-specific colors, packaging, and logo.",
      specs: ["Custom mold option", "Logo area", "Packaging design"]
    },
    zh: {
      name: "OEM 定制款",
      tagline: "为采购商预留颜色、包装和 LOGO 定制空间。",
      specs: ["可评估开模", "预留 LOGO 位", "包装设计支持"]
    }
  }
];

export const copy = {
  en: {
    nav: ["Products", "3D View", "Inquiry"],
    heroEyebrow: "Wholesale twist toys for overseas buyers",
    heroTitle: "Twist toys buyers remember",
    heroBody:
      "A polished wholesale showcase for fast browsing, tactile product motion, and one clear inquiry path.",
    primaryCta: "Send wholesale inquiry",
    secondaryCta: "Explore the range",
    trust: ["15 wholesale SKUs", "Bilingual catalog", "3D product motion", "Smart inquiry flow"],
    productsTitle: "Product Lineup",
    productsBody:
      "A clean starter catalog for the first 15 wholesale styles. Categories, logo, brand colors, and final product media can be replaced from the CMS in the next phase.",
    experienceTitle: "A product page that feels alive.",
    experienceBody:
      "The page is designed around motion: the product responds to scrolling, buyers can drag the 3D view, and product cards behave like a polished catalog rather than a static brochure.",
    experienceItems: [
      "Mouse-follow 3D hero",
      "Scroll-led product storytelling",
      "Mobile-first inquiry path",
      "Premium but playful catalog cards"
    ],
    threeTitle: "See the twist in motion.",
    threeBody:
      "The featured orange product responds to page scrolling and mouse movement, giving buyers a more tangible view before they send an inquiry.",
    serviceTitle: "Smart Inquiry Flow",
    serviceBody:
      "AI chat answers common wholesale questions first, then pushes buyers into a short lead form for follow-up.",
    formTitle: "Wholesale Inquiry",
    formBody: "Send basic sourcing details. The demo saves submissions locally under data/leads.json.",
    submit: "Submit inquiry",
    name: "Name",
    email: "Email",
    company: "Company",
    country: "Country / Region",
    quantity: "Estimated quantity",
    message: "Message",
    chatTitle: "AI wholesale assistant",
    chatPlaceholder: "Ask about MOQ, packaging, OEM, lead time...",
    chatSend: "Send",
    footer: "Prototype for overseas wholesale twist toy inquiries."
  },
  zh: {
    nav: ["产品", "3D 展示", "询盘"],
    heroEyebrow: "面向海外买家的扭扭乐批发网站",
    heroTitle: "一起玩扭扭乐",
    heroBody:
      "借鉴现代购物 App 的大胆产品页：快速浏览、可感知的产品动效，以及清晰直接的批发询盘路径。",
    primaryCta: "发送批发询盘",
    secondaryCta: "浏览系列",
    trust: ["15 个批发 SKU", "中英双语目录", "3D 产品动效", "智能询盘流程"],
    productsTitle: "产品系列",
    productsBody:
      "为 15 个批发款式准备的清爽产品目录。分类、Logo、品牌色和最终产品素材，都可以在下一阶段接入 CMS 后由客户替换。",
    experienceTitle: "让产品页自己有生命力。",
    experienceBody:
      "页面围绕动态产品体验设计：3D 产品跟随鼠标和滚动变化，买家可以拖拽查看，产品卡片也更像高级目录而不是静态宣传单。",
    experienceItems: ["鼠标跟随 3D 首屏", "滚动式产品叙事", "手机端优先询盘路径", "高级但有玩具感的目录卡片"],
    threeTitle: "让真实产品动起来。",
    threeBody:
      "主推橙色产品会跟随页面滚动和鼠标移动改变角度，让海外买家在询盘前更直观地感受产品。",
    serviceTitle: "智能询盘流程",
    serviceBody:
      "AI 客服先回答 MOQ、包装、OEM、交期等常见问题，再引导海外买家留下联系方式。",
    formTitle: "批发询盘",
    formBody: "提交采购基础信息。当前演示会把留资保存到 data/leads.json。",
    submit: "提交询盘",
    name: "姓名",
    email: "邮箱",
    company: "公司",
    country: "国家 / 地区",
    quantity: "预计采购数量",
    message: "留言",
    chatTitle: "AI 批发客服",
    chatPlaceholder: "询问 MOQ、包装、OEM、交期等...",
    chatSend: "发送",
    footer: "海外批发扭扭乐询盘网站原型。"
  }
};
