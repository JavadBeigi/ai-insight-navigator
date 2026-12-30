export type ArticleSeo = {
  metaTitle: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  author: string;
  readingTime: string;
  keywords: string[];
  sources: Array<{ name: string; url: string }>;
  relatedLinks?: Array<{ title: string; href: string }>;
  faqs?: Array<{ question: string; answer: string }>;
};

export const articleSeoBySlug: Record<string, ArticleSeo> = {
  "ai-agent-tool-failure-recovery": {
    metaTitle: "بازیابی خطای ابزار ایجنت هوش مصنوعی؛ راهنمای سازمانی | nexation",
    metaDescription:
      "مدیریت امن timeout، خطای 429 و قطع ابزار در AI Agent: retry محدود، idempotency، circuit breaker، checkpoint و مسیر ارجاع به اپراتور.",
    image: "https://nexation.ir/blog/ai-agent-tool-failure-recovery.svg",
    imageAlt: "ایجنت هوش مصنوعی در حال تغییر مسیر از ابزار مختل‌شده به مسیر بازیابی امن و کنترل‌شده",
    author: "تیم nexation",
    readingTime: "۱۲ دقیقه مطالعه",
    keywords: [
      "بازیابی خطای ابزار ایجنت هوش مصنوعی",
      "خطای API در AI Agent",
      "retry در ایجنت هوش مصنوعی",
      "idempotency برای ایجنت",
      "تاب‌آوری ایجنت سازمانی",
      "مدیریت خطای ابزار هوش مصنوعی",
    ],
    sources: [
      {
        name: "Microsoft — Transient fault handling",
        url: "https://learn.microsoft.com/en-us/azure/architecture/best-practices/transient-faults",
      },
      {
        name: "Microsoft — Circuit Breaker pattern",
        url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker",
      },
      {
        name: "Google Cloud — Retry strategy for Gemini API",
        url: "https://docs.cloud.google.com/gemini/platform/models/retry-strategy",
      },
      {
        name: "AWS Builders' Library — Timeouts, retries, and backoff with jitter",
        url: "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/",
      },
      {
        name: "NIST — AI RMF Core: Manage 4.1",
        url: "https://airc.nist.gov/airmf-resources/airmf/5-sec-core/",
      },
    ],
    relatedLinks: [
      {
        title: "تأیید انسانی ایجنت هوش مصنوعی",
        href: "/blog/human-in-the-loop-ai-agent-approvals",
      },
      {
        title: "ارزیابی ایجنت و KPIهای سازمانی",
        href: "/blog/ai-agent-evaluation-enterprise-kpis",
      },
      {
        title: "انتشار ایجنت؛ نسخه‌بندی و بازگشت امن",
        href: "/blog/ai-agent-release-management",
      },
      {
        title: "هویت ایجنت و معماری Zero Trust",
        href: "/blog/zero-trust-ai-agent-identity",
      },
      { title: "سنجش بلوغ AI سازمان", href: "/ai-maturity-assessment" },
    ],
    faqs: [
      {
        question: "آیا بعد از timeout می‌توان همان ابزار را دوباره اجرا کرد؟",
        answer:
          "نه همیشه. timeout فقط می‌گوید پاسخ در مهلت مقرر نرسیده و ثابت نمی‌کند عملیات مقصد انجام نشده است. ابتدا وضعیت مقصد یا idempotency key را بررسی کنید؛ اگر نتیجه نامعلوم ماند، اقدام جانبی را به‌صورت خودکار تکرار نکنید.",
      },
      {
        question: "کدام خطاها برای retry مناسب‌اند؟",
        answer:
          "فقط خطاهایی که طبق قرارداد API موقت‌اند، مانند برخی timeoutها، محدودیت نرخ یا خطاهای سرور. خطاهای ورودی و مجوز معمولاً با تکرار همان درخواست حل نمی‌شوند؛ قرارداد ارائه‌دهنده ملاک است.",
      },
      {
        question: "idempotency key در ایجنت چه کاربردی دارد؟",
        answer:
          "این کلید یک قصد تجاری را میان تلاش‌های تکراری به هم پیوند می‌دهد تا سامانه مقصد، در صورت پشتیبانی، اثر جانبی را دوباره نسازد. کلید تازه برای هر retry نباید ساخته شود.",
      },
      {
        question: "اگر نتیجهٔ ابزار همچنان نامعلوم بود چه کنیم؟",
        answer:
          "وضعیت را نامعلوم ثبت کنید، شناسه و شواهد فراخوانی را نگه دارید و بر اساس سطح ریسک به صف بررسی یا اپراتور مجاز ارجاع دهید. ایجنت نباید موفقیت یا شکست را حدس بزند.",
      },
    ],
  },
  "enterprise-ai-vendor-due-diligence": {
    metaTitle: "ارزیابی فروشنده هوش مصنوعی؛ چک‌لیست سازمانی | nexation",
    metaDescription:
      "پیش از ورود داده سازمان به ابزار AI، حریم خصوصی، نگهداری و حذف داده، دسترسی زیرپردازنده‌ها، تغییر مدل، امنیت و برنامه خروج از سرویس را بسنجید.",
    image: "https://nexation.ir/blog/enterprise-ai-vendor-due-diligence.svg",
    imageAlt: "بررسی حریم خصوصی، امنیت داده و بندهای قراردادی فروشنده هوش مصنوعی پیش از ورود داده سازمان",
    author: "تیم nexation",
    readingTime: "۹ دقیقه مطالعه",
    keywords: [
      "ارزیابی فروشنده هوش مصنوعی",
      "چک‌لیست خرید هوش مصنوعی سازمانی",
      "حریم خصوصی داده در ابزار AI",
      "امنیت فروشنده AI",
      "ارزیابی ریسک تأمین‌کننده هوش مصنوعی",
      "قرارداد هوش مصنوعی سازمانی",
    ],
    sources: [
      {
        name: "NIST — AI RMF: Generative AI Profile (AI 600-1)",
        url: "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf",
      },
      {
        name: "NIST — AI Risk Management Framework",
        url: "https://www.nist.gov/itl/ai-risk-management-framework",
      },
      {
        name: "OpenAI — Business data privacy, security, and compliance",
        url: "https://openai.com/business-data/",
      },
      {
        name: "Microsoft — Data, privacy, and security for Foundry Models",
        url: "https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy",
      },
    ],
    relatedLinks: [
      {
        title: "Shadow AI در سازمان؛ کشف ابزارهای پنهان و حاکمیت",
        href: "/blog/shadow-ai-governance-enterprise",
      },
      {
        title: "حاکمیت حافظهٔ ایجنت هوش مصنوعی",
        href: "/blog/ai-agent-memory-governance",
      },
      {
        title: "هویت ایجنت و معماری Zero Trust",
        href: "/blog/zero-trust-ai-agent-identity",
      },
      { title: "سنجش بلوغ AI سازمان", href: "/ai-maturity-assessment" },
      { title: "خدمات مشاورهٔ هوش مصنوعی", href: "/services/ai-consulting" },
    ],
    faqs: [
      {
        question: "آیا عبارت «داده برای آموزش استفاده نمی‌شود» برای ارزیابی فروشنده کافی است؟",
        answer:
          "خیر. باید محصول، نوع حساب، قابلیت‌های فعال، دورهٔ نگهداری، گزارش‌های ایمنی، زیرپردازنده‌ها و شرایط قرارداد جداگانه بررسی شوند.",
      },
      {
        question: "پایلوت ارزیابی فروشنده را با چه داده‌ای شروع کنیم؟",
        answer:
          "با دادهٔ ساختگی، ناشناس‌سازی‌شده یا کم‌حساسیت آغاز کنید و حذف داده، کنترل دسترسی و لاگ‌گیری را هم در همان پیکربندی واقعی آزمایش کنید.",
      },
      {
        question: "از فروشنده چه مدرکی برای امنیت بخواهیم؟",
        answer:
          "مدرکی بخواهید که محدودهٔ سرویس، منطقه، تاریخ و استثناهای ارزیابی را روشن کند؛ نام یک گواهی به‌تنهایی پوشش محصول مورد استفاده را ثابت نمی‌کند.",
      },
      {
        question: "آیا این چک‌لیست گواهی یا رتبه‌بندی رسمی فروشنده است؟",
        answer:
          "خیر. این راهنمای عملی Nexation بر اساس منابع عمومی است و باید با حساسیت داده، کاربرد و الزامات قراردادی هر سازمان تطبیق داده شود.",
      },
    ],
  },
  "ai-agent-release-management": {
    metaTitle: "انتشار ایجنت هوش مصنوعی در سازمان؛ نسخه‌بندی و بازگشت امن | nexation",
    metaDescription:
      "برای انتشار امن ایجنت هوش مصنوعی، نسخه مدل و ابزارها را ثبت کنید، آزمون‌های رگرسیون و اجرای آزمایشی داشته باشید و مسیر بازگشت را پیش از تولید آماده کنید.",
    image: "https://nexation.ir/blog/ai-agent-release-management.svg",
    imageAlt: "نمودار چرخه نسخه‌بندی، آزمون و انتشار مرحله‌ای ایجنت هوش مصنوعی با مسیر بازگشت امن",
    author: "تیم nexation",
    readingTime: "۱۳ دقیقه مطالعه",
    keywords: [
      "انتشار ایجنت هوش مصنوعی",
      "مدیریت نسخه AI Agent",
      "استقرار ایجنت در سازمان",
      "آزمون رگرسیون هوش مصنوعی",
      "بازگشت نسخه ایجنت",
    ],
    sources: [
      {
        name: "Microsoft — Agent development lifecycle",
        url: "https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/development-lifecycle",
      },
      {
        name: "Microsoft — Canary release for hosted agents",
        url: "https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/deploy-hosted-agent-production",
      },
      {
        name: "NIST — AI RMF Playbook: Manage",
        url: "https://airc.nist.gov/airmf-resources/playbook/manage/",
      },
      {
        name: "OpenAI — Evaluation best practices",
        url: "https://developers.openai.com/api/docs/guides/evaluation-best-practices",
      },
      {
        name: "OpenAI — Model optimization",
        url: "https://developers.openai.com/api/docs/guides/model-optimization",
      },
    ],
    relatedLinks: [
      {
        title: "ارزیابی ایجنت و KPIهای سازمانی",
        href: "/blog/ai-agent-evaluation-enterprise-kpis",
      },
      {
        title: "هویت و دسترسی Zero Trust برای ایجنت‌ها",
        href: "/blog/zero-trust-ai-agent-identity",
      },
      {
        title: "تأیید انسانی برای اقدامات ایجنت",
        href: "/blog/human-in-the-loop-ai-agent-approvals",
      },
      {
        title: "مدیریت هزینه ایجنت بر اساس نتیجه",
        href: "/blog/ai-agent-finops-cost-per-outcome",
      },
    ],
    faqs: [
      {
        question: "برای هر تغییر پرامپت باید نسخه جدید بسازیم؟",
        answer:
          "اگر تغییر می‌تواند رفتار، دسترسی، هزینه یا نتیجه ایجنت را عوض کند، آن را در نسخه ثبت کنید و آزمون مرتبط را اجرا کنید. تغییرات نگارشی کم‌اثر هم باید قابل ردیابی باشند، حتی اگر نیاز به انتشار مستقل نداشته باشند.",
      },
      {
        question: "آیا درصد ثابتی برای ترافیک canary وجود دارد؟",
        answer:
          "نه. اندازه نمونه باید با ریسک، حجم استفاده و توان تشخیص تفاوت متناسب باشد. canary یک روش کنترل انتشار است و درصدهای ثابت بدون توجه به فرایند سازمانی توصیه عمومی محسوب نمی‌شوند.",
      },
      {
        question: "اگر مدل پایه تغییر نکند ولی ابزار عوض شود، نسخه جدید لازم است؟",
        answer:
          "بله. تغییر ابزار، مجوز، طرح ورودی و خروجی، منبع بازیابی یا گردش‌کار می‌تواند رفتار ایجنت را تغییر دهد. همه اجزای مؤثر در رفتار باید بخشی از شناسنامه انتشار باشند.",
      },
      {
        question: "آیا بازگشت به نسخه قبلی همیشه مسئله را حل می‌کند؟",
        answer:
          "نه. بازگشت نرم‌افزار، اثرهای بیرونی قبلی مانند ثبت سفارش یا ارسال پیام را برنمی‌گرداند. برای عملیات جانبی، توقف اضطراری، ثبت رویداد و روش جبران اثر را جداگانه طراحی کنید.",
      },
    ],
  },
  "ai-agent-finops-cost-per-outcome": {
    metaTitle: "کنترل هزینه ایجنت هوش مصنوعی و FinOps | nexation",
    metaDescription: "هزینه AI Agent را با معیار هزینه هر کار موفق مدیریت کنید؛ مثال عددی، بودجه چندلایه، کنترل حلقه‌ها و برنامه اجرایی ۳۰روزه برای سازمان‌ها.",
    image: "https://nexation.ir/blog/ai-agent-finops-cost-per-outcome.webp",
    imageAlt: "ماشین‌حساب، دفتر هزینه و مهره‌های شیشه‌ای روی کارت‌های مراحل کار برای نمایش هزینه هر نتیجه موفق",
    author: "تیم nexation",
    readingTime: "۱۲ دقیقه مطالعه",
    keywords: ["کنترل هزینه ایجنت هوش مصنوعی", "FinOps هوش مصنوعی", "هزینه AI Agent", "هزینه هر کار موفق", "بودجه هوش مصنوعی سازمانی"],
    sources: [
      { name: "[۱] FinOps Foundation — Unit Economics", url: "https://www.finops.org/framework/capabilities/unit-economics/" },
      { name: "[۲] Microsoft — Create and manage budgets", url: "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets" },
      { name: "[۳] Microsoft — Limit LLM API token usage", url: "https://learn.microsoft.com/en-us/azure/api-management/llm-token-limit-policy" },
      { name: "[۴] Anthropic — Cost Optimization on the Claude API", url: "https://platform.claude.com/cookbook/cost-optimization-cost-optimization" },
      { name: "[۵] Anthropic — Effective context engineering for AI agents", url: "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents" },
    ],
    relatedLinks: [
      { title: "ارزیابی ایجنت و KPIهای سازمانی", href: "/blog/ai-agent-evaluation-enterprise-kpis" },
      { title: "انتخاب معماری RAG، Workflow یا AI Agent", href: "/blog/rag-fine-tuning-ai-agent-decision-framework" },
      { title: "طراحی تأیید انسانی برای ایجنت", href: "/blog/human-in-the-loop-ai-agent-approvals" },
      { title: "سنجش بلوغ هوش مصنوعی سازمان", href: "/ai-maturity-assessment" },
      { title: "طراحی و پیاده‌سازی AI Agent سازمانی", href: "/services/ai-agent-development" },
    ],
    faqs: [
      { question: "آیا انتخاب مدل ارزان‌تر همیشه هزینه ایجنت را کم می‌کند؟", answer: "خیر. اگر تلاش مجدد، شکست یا اصلاح انسانی بیشتر شود، هزینه هر نتیجه پذیرفته‌شده می‌تواند افزایش یابد. تصمیم را با ورودی و معیار پذیرش یکسان آزمایش کنید." },
      { question: "آیا هشدار بودجه مصرف را متوقف می‌کند؟", answer: "به‌خودی‌خود نه. برای نمونه، بودجه Azure Cost Management ابزار هشدار و پاسخ‌گویی مالی است. توقف مصرف به محدودیت اجرایی یا گردش‌کار کنترلی جدا نیاز دارد." },
      { question: "از کدام کاربرد شروع کنیم؟", answer: "از یک فرایند محدود با مالک مشخص، ورودی قابل‌شمارش و نتیجه قابل‌پذیرش شروع کنید. بدون این سه شرط، عدد هزینه هر کار ممکن است دقیق به نظر برسد اما برای تصمیم‌گیری مفید نباشد." },
    ],
  },
  "rag-fine-tuning-ai-agent-decision-framework": {
    metaTitle: "RAG یا Fine-tuning یا AI Agent؟ راهنمای انتخاب | nexation",
    metaDescription:
      "برای مسئله سازمانی خود RAG، Fine-tuning، Workflow یا AI Agent انتخاب کنیم؟ چارچوب تصمیم، ماتریس مقایسه، سناریو و نقشه اجرای مرحله‌ای را بخوانید.",
    image: "https://nexation.ir/blog/rag-fine-tuning-ai-agent-decision-framework.jpg",
    imageAlt: "تیم راهبرد و فناوری سازمان در حال مقایسه معماری RAG، Fine-tuning و AI Agent",
    author: "تیم nexation",
    readingTime: "۱۴ دقیقه مطالعه",
    keywords: [
      "RAG یا Fine-tuning یا AI Agent",
      "معماری هوش مصنوعی سازمانی",
      "انتخاب RAG",
      "Fine-tuning سازمانی",
      "Agentic RAG",
      "طراحی AI Agent",
    ],
    sources: [
      {
        name: "OpenAI — Model optimization",
        url: "https://developers.openai.com/api/docs/guides/model-optimization",
      },
      {
        name: "OpenAI — Retrieval and semantic search",
        url: "https://developers.openai.com/api/docs/guides/retrieval",
      },
      {
        name: "Anthropic — Building effective agents",
        url: "https://www.anthropic.com/engineering/building-effective-agents",
      },
      {
        name: "Microsoft — AI technology overview",
        url: "https://learn.microsoft.com/en-us/azure/architecture/ai-ml/ai-overview",
      },
      {
        name: "Microsoft — Develop an agentic RAG solution",
        url: "https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-agentic",
      },
      {
        name: "Google Cloud — Deploy and operate generative AI applications",
        url: "https://docs.cloud.google.com/architecture/deploy-operate-generative-ai-applications",
      },
    ],
    relatedLinks: [
      { title: "ایجنت هوش مصنوعی چیست؟ راهنمای سازمانی", href: "/blog/ai-agent-enterprise-guide" },
      {
        title: "ارزیابی ایجنت و KPIهای سازمانی",
        href: "/blog/ai-agent-evaluation-enterprise-kpis",
      },
      {
        title: "MCP چیست؟ اتصال ایجنت به ابزارهای سازمانی",
        href: "/blog/model-context-protocol-mcp-enterprise-guide",
      },
      {
        title: "تأیید انسانی ایجنت هوش مصنوعی",
        href: "/blog/human-in-the-loop-ai-agent-approvals",
      },
      { title: "سنجش بلوغ هوش مصنوعی سازمان", href: "/ai-maturity-assessment" },
    ],
    faqs: [
      {
        question: "برای اطلاعات اختصاصی سازمان RAG بهتر است یا Fine-tuning؟",
        answer:
          "اگر اطلاعات مرتب تغییر می‌کند یا باید منبع پاسخ مشخص باشد، RAG معمولاً نقطه شروع مناسب‌تری است. Fine-tuning بیشتر برای تثبیت رفتار، قالب یا یک وظیفه تخصصی با نمونه‌های باکیفیت کاربرد دارد.",
      },
      {
        question: "چه زمانی به AI Agent نیاز داریم؟",
        answer:
          "وقتی مسیر انجام کار از قبل ثابت نیست، سیستم باید بر اساس نتایج میانی ابزار و قدم بعدی را انتخاب کند و معیار پایان روشنی وجود دارد. برای فرایندهای ثابت، Workflow معمولاً قابل‌کنترل‌تر است.",
      },
      {
        question: "آیا Agentic RAG همیشه از RAG استاندارد بهتر است؟",
        answer:
          "خیر. Agentic RAG برای پرسش‌های چندمرحله‌ای و چندمنبعی انعطاف بیشتری دارد، اما هزینه، زمان پاسخ و ریسک انتخاب ابزار را افزایش می‌دهد. برای یک جست‌وجوی مستقیم، RAG استاندارد گزینه ساده‌تر است.",
      },
    ],
  },
  "human-in-the-loop-ai-agent-approvals": {
    metaTitle: "تأیید انسانی ایجنت هوش مصنوعی؛ راهنمای HITL | nexation",
    metaDescription:
      "تأیید انسانی ایجنت‌ها را کجا و چگونه اجرا کنیم؟ راهنمای مرز اختیار، صف تأیید، اعتبارسنجی دوباره، توقف امن و KPIهای HITL سازمانی.",
    image: "https://nexation.ir/blog/human-in-the-loop-ai-agent-approvals.jpg",
    imageAlt: "دست انسان در حال بررسی کنترل تأیید و توقف یک گردش‌کار خودکار در اتاق عملیات",
    author: "تیم nexation",
    readingTime: "۱۷ دقیقه مطالعه",
    keywords: [
      "تأیید انسانی ایجنت هوش مصنوعی",
      "Human-in-the-loop",
      "HITL ایجنت سازمانی",
      "مرز اختیار ایجنت",
      "تأیید اقدام ایجنت",
    ],
    sources: [
      {
        name: "NIST — AI RMF Core، Govern 3.2",
        url: "https://airc.nist.gov/airmf-resources/airmf/5-sec-core/",
      },
      {
        name: "OpenAI Agents SDK — Human-in-the-loop",
        url: "https://openai.github.io/openai-agents-python/human_in_the_loop/",
      },
      {
        name: "OpenAI Agents SDK — Guardrails",
        url: "https://openai.github.io/openai-agents-python/guardrails/",
      },
      {
        name: "Microsoft Agent Framework — Human-in-the-loop workflows",
        url: "https://learn.microsoft.com/en-us/agent-framework/workflows/human-in-the-loop",
      },
      {
        name: "Anthropic — Trustworthy agents in practice",
        url: "https://www.anthropic.com/research/trustworthy-agents",
      },
    ],
    relatedLinks: [
      { title: "هویت ایجنت و معماری Zero Trust", href: "/blog/zero-trust-ai-agent-identity" },
      { title: "ارزیابی ایجنت و KPIهای سازمانی", href: "/blog/ai-agent-evaluation-enterprise-kpis" },
      { title: "امنیت ایجنت در برابر Prompt Injection", href: "/blog/ai-agent-prompt-injection-security" },
      { title: "سنجش بلوغ AI سازمان", href: "/ai-maturity-assessment" },
    ],
    faqs: [
      {
        question: "تأیید انسانی ایجنت هوش مصنوعی در کدام نقطه لازم است؟",
        answer:
          "برای اقدام‌های حساس، تأیید باید در لایه اجرای ابزار و پیش از ایجاد اثر واقعی انجام شود؛ نه فقط به‌صورت دستور داخل Prompt.",
      },
      {
        question: "آیا همه اقدام‌های ایجنت باید تأیید شوند؟",
        answer:
          "خیر. سازمان باید اقدام‌ها را بر اساس داده، دامنه دسترسی، پیامد و برگشت‌پذیری به مجاز خودکار، نیازمند تأیید و ممنوع تقسیم کند.",
      },
      {
        question: "اگر اطلاعات پس از تأیید تغییر کند چه باید کرد؟",
        answer:
          "پیش از اجرا، پارامترها و وضعیت دوباره اعتبارسنجی شوند؛ اگر تغییر معنادار رخ داده، تأیید قبلی باطل و درخواست تازه صادر شود.",
      },
      {
        question: "در صورت پاسخ ندادن تأییدکننده چه می‌شود؟",
        answer:
          "اقدام حساس نباید خودکار اجرا شود؛ درخواست باید منقضی و در صورت نیاز به مسئول پشتیبان ارجاع شود.",
      },
    ],
  },
  "shadow-ai-governance-enterprise": {
    metaTitle: "Shadow AI در سازمان؛ راهنمای کشف و حاکمیت | nexation",
    metaDescription:
      "Shadow AI چیست و چگونه ابزارها و ایجنت‌های پنهان را مدیریت کنیم؟ راهنمای عملی موجودی AI، طبقه‌بندی ریسک، سیاست و برنامه 30 روزه.",
    image: "https://nexation.ir/blog/shadow-ai-governance-enterprise.jpg",
    imageAlt: "تیم امنیت و فناوری سازمان در حال کشف و مدیریت ابزارهای هوش مصنوعی پنهان",
    author: "تیم nexation",
    readingTime: "15 دقیقه مطالعه",
    keywords: ["Shadow AI در سازمان", "هوش مصنوعی پنهان", "حاکمیت هوش مصنوعی", "نشت داده AI", "موجودی سامانه‌های AI"],
    sources: [
      { name: "NIST — AI Risk Management Framework", url: "https://www.nist.gov/itl/ai-risk-management-framework" },
      { name: "NIST AIRC — AI RMF Core", url: "https://airc.nist.gov/airmf-resources/airmf/5-sec-core/" },
      { name: "NIST — Generative AI Profile", url: "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf" },
      { name: "Microsoft — Shadow AI in Microsoft 365 admin center", url: "https://learn.microsoft.com/en-us/microsoft-365/admin/manage/agent-shadow-ai?view=o365-worldwide" },
      { name: "Microsoft — Prevent data leak to shadow AI", url: "https://learn.microsoft.com/en-us/purview/deploymentmodels/depmod-data-leak-shadow-ai-intro" },
    ],
    relatedLinks: [
      { title: "هویت ایجنت و معماری Zero Trust", href: "/blog/zero-trust-ai-agent-identity" },
      { title: "ارزیابی ایجنت و KPIهای سازمانی", href: "/blog/ai-agent-evaluation-enterprise-kpis" },
      { title: "امنیت ایجنت در برابر Prompt Injection", href: "/blog/ai-agent-prompt-injection-security" },
      { title: "سنجش بلوغ هوش مصنوعی سازمان", href: "/ai-maturity-assessment" },
    ],
    faqs: [
      { question: "Shadow AI چیست؟", answer: "هر ابزار، مدل، API یا ایجنت هوش مصنوعی که خارج از دید، مالکیت یا کنترل رسمی سازمان استفاده شود، Shadow AI محسوب می‌شود." },
      { question: "آیا باید همه ابزارهای Shadow AI را مسدود کرد؟", answer: "خیر. استفاده‌ها باید بر اساس حساسیت داده، دامنه دسترسی و پیامد طبقه‌بندی شوند و برای نیازهای معتبر، جایگزین امن و قابل استفاده فراهم شود." },
      { question: "اولین اقدام برای کنترل Shadow AI چیست؟", answer: "ساخت موجودی بدون سرزنش از ابزارها، کاربران، داده‌ها، اتصال‌ها و مالکان، سپس اولویت‌بندی موارد پرریسک است." },
      { question: "تفاوت Shadow AI و Shadow IT چیست؟", answer: "Shadow AI زیرمجموعه‌ای پیچیده‌تر از Shadow IT است؛ زیرا علاوه بر نرم‌افزار و داده، رفتار احتمالی مدل و اختیار اقدام ایجنت نیز باید مدیریت شود." },
    ],
  },
  "ai-agent-memory-governance": {
    metaTitle: "حافظه ایجنت هوش مصنوعی؛ امنیت و حریم خصوصی | nexation",
    metaDescription:
      "حافظه ایجنت هوش مصنوعی را چگونه امن طراحی کنیم؟ راهنمای Scope، TTL، حریم خصوصی، حذف داده و مقابله با Memory Poisoning را بخوانید.",
    image: "https://nexation.ir/blog/ai-agent-memory-governance.jpg",
    imageAlt: "متخصص حاکمیت داده در حال مدیریت حافظه ایجنت هوش مصنوعی در یک محیط سازمانی",
    author: "تیم nexation",
    readingTime: "۱۷ دقیقه مطالعه",
    keywords: ["حافظه ایجنت هوش مصنوعی", "امنیت حافظه AI Agent", "Memory Governance", "Memory Poisoning", "حریم خصوصی ایجنت"],
    sources: [
      { name: "Microsoft — Manage AI memory safety in agentic systems", url: "https://learn.microsoft.com/en-us/security/zero-trust/sfi/manage-agentic-memory-safety" },
      { name: "Microsoft — AI memory and context poisoning", url: "https://learn.microsoft.com/en-us/security/zero-trust/catalog-ai-attack-techniques/ai-memory-context-poisoning" },
      { name: "Google Cloud — Set up Memory Bank", url: "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/agent-engine/memory-bank/set-up" },
      { name: "OpenAI API — Data controls and retention", url: "https://platform.openai.com/docs/models/default-usage-policies-by-endpoint" },
      { name: "NIST — Generative AI Profile", url: "https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence" },
    ],
    relatedLinks: [
      { title: "Shadow AI در سازمان؛ کشف ابزارهای پنهان و حاکمیت", href: "/blog/shadow-ai-governance-enterprise" },
      { title: "هویت ایجنت و معماری Zero Trust", href: "/blog/zero-trust-ai-agent-identity" },
      { title: "Prompt Injection چیست؟ امنیت ایجنت هوش مصنوعی", href: "/blog/ai-agent-prompt-injection-security" },
      { title: "MCP چیست؟ اتصال ایجنت به ابزارهای سازمانی", href: "/blog/model-context-protocol-mcp-enterprise-guide" },
      { title: "ارزیابی ایجنت؛ Evals و KPIهای سازمانی", href: "/blog/ai-agent-evaluation-enterprise-kpis" },
    ],
    faqs: [
      { question: "آیا تاریخچه چت همان حافظه ایجنت است؟", answer: "تاریخچه چت یکی از منابع حافظه کوتاه‌مدت است؛ حافظه ایجنت می‌تواند خلاصه‌ها، ترجیحات، واقعیت‌ها و وضعیت گردش‌کار را برای استفاده‌های بعدی نگه دارد." },
      { question: "Memory Poisoning چیست؟", answer: "آلودگی حافظه زمانی رخ می‌دهد که داده یا دستور مخرب در حافظه ماندگار شود و بعداً رفتار، بازیابی یا انتخاب ابزار ایجنت را منحرف کند." },
      { question: "آیا Vector Store باید برای هر کاربر جدا باشد؟", answer: "لزومی ندارد زیرساخت فیزیکی کاملاً جدا باشد، اما Scope و کنترل دسترسی باید پیش از جست‌وجو، جداسازی قطعی کاربر و Tenant را تضمین کند." },
      { question: "TTL مناسب برای حافظه ایجنت چقدر است؟", answer: "TTL ثابت وجود ندارد؛ باید بر اساس هدف، حساسیت، الزام قانونی و نیاز به تازگی تعیین شود و حافظه استنتاجی معمولاً عمر کوتاه‌تری داشته باشد." },
    ],
  },
  "zero-trust-ai-agent-identity": {
    metaTitle: "هویت ایجنت هوش مصنوعی و معماری Zero Trust | nexation",
    metaDescription:
      "چگونه برای ایجنت هوش مصنوعی هویت مستقل، مجوز کمینه و توکن کوتاه‌عمر بسازیم؟ معماری Zero Trust و چک‌لیست Production را بخوانید.",
    image: "https://nexation.ir/blog/zero-trust-ai-agent-identity.jpg",
    imageAlt: "کارشناس امنیت سازمانی در حال پایش هویت و دسترسی ایجنت‌های هوش مصنوعی",
    author: "تیم nexation",
    readingTime: "۱۶ دقیقه مطالعه",
    keywords: [
      "هویت ایجنت هوش مصنوعی",
      "Zero Trust برای AI Agent",
      "کمترین دسترسی",
      "امنیت ایجنت سازمانی",
      "مجوز ایجنت",
      "Agent Identity",
    ],
    sources: [
      {
        name: "NIST — SP 800-207 Zero Trust Architecture",
        url: "https://csrc.nist.gov/pubs/sp/800/207/final",
      },
      {
        name: "NIST — SP 800-207A: Access Control in Cloud-Native Applications",
        url: "https://csrc.nist.gov/pubs/sp/800/207/a/final",
      },
      {
        name: "Microsoft — Least privilege for AI agents",
        url: "https://learn.microsoft.com/en-us/security/zero-trust/sfi/least-privilege-for-ai-agents",
      },
      {
        name: "Microsoft — Secure agents: Identity, access, and data protection",
        url: "https://learn.microsoft.com/en-us/agents/center-of-excellence/secure-agents",
      },
      {
        name: "OpenAI — Workspace agents for business",
        url: "https://openai.com/business/workspace-agents/",
      },
    ],
    relatedLinks: [
      {
        title: "Shadow AI در سازمان؛ کشف ابزارهای پنهان و حاکمیت",
        href: "/blog/shadow-ai-governance-enterprise",
      },
      {
        title: "Prompt Injection چیست؟ امنیت ایجنت هوش مصنوعی",
        href: "/blog/ai-agent-prompt-injection-security",
      },
      {
        title: "MCP چیست؟ اتصال ایجنت به ابزارهای سازمانی",
        href: "/blog/model-context-protocol-mcp-enterprise-guide",
      },
      {
        title: "ارزیابی ایجنت هوش مصنوعی؛ Evals و KPIهای سازمانی",
        href: "/blog/ai-agent-evaluation-enterprise-kpis",
      },
      {
        title: "ایجنت هوش مصنوعی چیست؟ راهنمای AI Agent سازمانی",
        href: "/blog/ai-agent-enterprise-guide",
      },
    ],
    faqs: [
      {
        question: "آیا هر ایجنت سازمانی به هویت مستقل نیاز دارد؟",
        answer:
          "بله. هویت یکتا امکان انتساب عمل، محدودکردن مجوز، بازبینی و قطع دسترسی همان ایجنت را بدون اختلال در سایر عامل‌ها فراهم می‌کند.",
      },
      {
        question: "آیا نوشتن محدودیت در Prompt برای کنترل دسترسی کافی است؟",
        answer:
          "خیر. Prompt راهنمای رفتار مدل است؛ مجوز باید در Gateway، Policy Engine یا سامانه مقصد به‌صورت قطعی اجرا شود.",
      },
      {
        question: "تفاوت هویت مستقل و On-Behalf-Of چیست؟",
        answer:
          "در هویت مستقل، عامل با اختیار سرویس خود عمل می‌کند؛ در On-Behalf-Of، اختیار از کاربر می‌آید و محدودیت‌های همان کاربر باید حفظ شود.",
      },
      {
        question: "کدام عملیات ایجنت به تأیید انسانی نیاز دارد؟",
        answer:
          "ارسال بیرونی، پرداخت، حذف، تغییر مجوز، انتشار عمومی و انتقال داده حساس باید متناسب با ریسک در نقطه اثر تأیید شوند.",
      },
    ],
  },
  "model-context-protocol-mcp-enterprise-guide": {
    metaTitle: "MCP چیست؟ اتصال ایجنت به ابزارهای سازمانی | nexation",
    metaDescription:
      "پروتکل MCP چگونه ایجنت هوش مصنوعی را به داده و ابزارهای سازمانی متصل می‌کند؟ معماری، کاربرد، امنیت و نقشه راه استقرار MCP را بخوانید.",
    image: "https://nexation.ir/blog/model-context-protocol-mcp-enterprise-guide.jpg",
    imageAlt: "ایجنت هوش مصنوعی متصل از طریق MCP به داده‌ها و ابزارهای سازمانی",
    author: "تیم nexation",
    readingTime: "۱۶ دقیقه مطالعه",
    keywords: [
      "پروتکل MCP",
      "MCP چیست",
      "Model Context Protocol",
      "اتصال ایجنت هوش مصنوعی",
      "سرور MCP",
      "MCP سازمانی",
    ],
    sources: [
      {
        name: "Model Context Protocol — Architecture",
        url: "https://modelcontextprotocol.io/specification/2025-06-18/architecture",
      },
      {
        name: "Model Context Protocol — 2026-07-28 Specification",
        url: "https://blog.modelcontextprotocol.io/posts/2026-07-28/",
      },
      {
        name: "Anthropic — Introducing the Model Context Protocol",
        url: "https://www.anthropic.com/news/model-context-protocol",
      },
      {
        name: "OpenAI Agents SDK — Model context protocol",
        url: "https://openai.github.io/openai-agents-python/mcp/",
      },
      {
        name: "OWASP — MCP Security Cheat Sheet",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/MCP_Security_Cheat_Sheet.html",
      },
      {
        name: "Microsoft Learn — Secure your Azure MCP Server deployment",
        url: "https://learn.microsoft.com/en-us/azure/developer/azure-mcp-server/security",
      },
    ],
    relatedLinks: [
      {
        title: "ایجنت هوش مصنوعی چیست؟ راهنمای AI Agent سازمانی",
        href: "/blog/ai-agent-enterprise-guide",
      },
      {
        title: "Prompt Injection چیست؟ امنیت ایجنت هوش مصنوعی",
        href: "/blog/ai-agent-prompt-injection-security",
      },
      {
        title: "ارزیابی ایجنت هوش مصنوعی؛ Evals و KPIهای سازمانی",
        href: "/blog/ai-agent-evaluation-enterprise-kpis",
      },
      {
        title: "ساختار سازمانی لوزی‌شکل و نقش ایجنت‌ها",
        href: "/blog/diamond-shaped-agentic-organization",
      },
    ],
    faqs: [
      {
        question: "آیا MCP جایگزین API می‌شود؟",
        answer:
          "خیر. سرور MCP معمولاً از APIهای موجود استفاده می‌کند و آن‌ها را با قراردادی استاندارد برای برنامه‌ها و ایجنت‌های هوش مصنوعی ارائه می‌دهد.",
      },
      {
        question: "آیا MCP جایگزین RAG است؟",
        answer:
          "خیر. RAG روش بازیابی اطلاعات است؛ MCP می‌تواند دسترسی به منبع جست‌وجو یا ابزار RAG را استاندارد کند.",
      },
      {
        question: "آیا می‌توان به هر سرور عمومی MCP اعتماد کرد؟",
        answer:
          "خیر. منشأ، کد، وابستگی‌ها، رفتار شبکه و سطح دسترسی سرور باید بررسی و مجوز آن به حداقل لازم محدود شود.",
      },
      {
        question: "برای شروع پروژه MCP چند Tool کافی است؟",
        answer:
          "برای یک پایلوت سازمانی، دو یا سه ابزار محدود و پرکاربرد بهتر از یک کاتالوگ بزرگ است؛ سپس دامنه بر اساس نتایج واقعی گسترش می‌یابد.",
      },
    ],
  },
  "ai-agent-evaluation-enterprise-kpis": {
    metaTitle: "ارزیابی ایجنت هوش مصنوعی؛ Evals و KPI سازمانی | nexation",
    metaDescription:
      "چگونه آمادگی Production ایجنت هوش مصنوعی را بسنجیم؟ طراحی Evals، تحلیل مسیر اجرا، KPIهای سازمانی و معیارهای Go/No-Go را بیاموزید.",
    image: "https://nexation.ir/blog/ai-agent-evaluation-enterprise-kpis.jpg",
    imageAlt: "تیم سازمانی در حال طراحی آزمون‌ها و شاخص‌های ارزیابی ایجنت هوش مصنوعی",
    author: "تیم nexation",
    readingTime: "۱۵ دقیقه مطالعه",
    keywords: [
      "ارزیابی ایجنت هوش مصنوعی",
      "AI Agent Evals",
      "KPI ایجنت هوش مصنوعی",
      "تست ایجنت سازمانی",
      "پایش ایجنت در Production",
    ],
    sources: [
      {
        name: "NIST — AI Risk Management Framework Core",
        url: "https://airc.nist.gov/airmf-resources/airmf/5-sec-core/",
      },
      {
        name: "Anthropic — Demystifying evals for AI agents",
        url: "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents",
      },
      {
        name: "OpenAI — How evals drive the next chapter in AI for businesses",
        url: "https://openai.com/index/evals-drive-next-chapter-of-ai/",
      },
      {
        name: "Google Cloud — A methodical approach to agent evaluation",
        url: "https://cloud.google.com/blog/topics/developers-practitioners/a-methodical-approach-to-agent-evaluation",
      },
      {
        name: "Google Cloud — KPIs that matter for production AI agents",
        url: "https://cloud.google.com/transform/the-kpis-that-actually-matter-for-production-ai-agents",
      },
    ],
    relatedLinks: [
      {
        title: "ایجنت هوش مصنوعی چیست؟ راهنمای AI Agent سازمانی",
        href: "/blog/ai-agent-enterprise-guide",
      },
      {
        title: "Prompt Injection چیست؟ امنیت ایجنت هوش مصنوعی",
        href: "/blog/ai-agent-prompt-injection-security",
      },
      {
        title: "ساختار سازمانی لوزی‌شکل و نقش ایجنت‌ها",
        href: "/blog/diamond-shaped-agentic-organization",
      },
      {
        title: "MCP چیست؟ اتصال ایجنت به ابزارهای سازمانی",
        href: "/blog/model-context-protocol-mcp-enterprise-guide",
      },
      { title: "طراحی و پیاده‌سازی AI Agent سازمانی", href: "/services/ai-agent-development" },
    ],
    faqs: [
      {
        question: "چند سناریو برای شروع Eval کافی است؟",
        answer:
          "با مجموعه‌ای کوچک اما نماینده از کارهای واقعی، موارد مرزی و خطاهای پراثر شروع کنید و آن را با رخدادهای Production گسترش دهید.",
      },
      {
        question: "آیا LLM می‌تواند خودش را ارزیابی کند؟",
        answer:
          "برای برخی معیارهای کیفی بله، اما داور مدل باید rubric روشن داشته باشد و با قضاوت متخصص انسانی کالیبره شود.",
      },
      {
        question: "تفاوت KPI و Eval چیست؟",
        answer:
          "Eval رفتار ایجنت را در سناریوهای کنترل‌شده می‌سنجد؛ KPI عملکرد واقعی و اثر کسب‌وکاری آن را در طول زمان دنبال می‌کند.",
      },
      {
        question: "چه زمانی باید ایجنت را متوقف کرد؟",
        answer:
          "عبور خطای بحرانی از آستانه، نبود trace کافی، هزینه یا latency غیرعادی و رفتار کنترل‌نشده، از معیارهای توقف هستند.",
      },
    ],
  },
  "ai-agent-prompt-injection-security": {
    metaTitle: "Prompt Injection چیست؟ امنیت ایجنت هوش مصنوعی | nexation",
    metaDescription:
      "Prompt Injection چگونه ایجنت هوش مصنوعی را فریب می‌دهد؟ تفاوت حمله مستقیم و غیرمستقیم و راهکارهای محافظت از اطلاعات سازمان را بخوانید.",
    image: "https://nexation.ir/blog/ai-agent-prompt-injection-security.jpg",
    imageAlt: "کارشناسان امنیت سایبری در حال بررسی یک رخداد مربوط به ایجنت هوش مصنوعی",
    author: "تیم nexation",
    readingTime: "۱۲ دقیقه مطالعه",
    keywords: [
      "Prompt Injection",
      "امنیت ایجنت هوش مصنوعی",
      "امنیت AI Agent",
      "تزریق دستور",
      "هوش مصنوعی سازمانی",
    ],
    sources: [
      {
        name: "NIST — Artificial Intelligence Risk Management Framework: Generative AI Profile",
        url: "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf",
      },
      {
        name: "NIST — Strengthening AI Agent Hijacking Evaluations",
        url: "https://www.nist.gov/news-events/news/2025/01/technical-blog-strengthening-ai-agent-hijacking-evaluations",
      },
      {
        name: "Anthropic — Mitigating the Risk of Prompt Injections in Browser Use",
        url: "https://www.anthropic.com/research/prompt-injection-defenses",
      },
      {
        name: "OpenAI — A Practical Guide to Building AI Agents",
        url: "https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/",
      },
    ],
    relatedLinks: [
      {
        title: "ایجنت هوش مصنوعی چیست؟ راهنمای کاربرد AI Agent در سازمان‌ها",
        href: "/blog/ai-agent-enterprise-guide",
      },
      {
        title: "ارزیابی ایجنت هوش مصنوعی؛ Evals و KPIهای سازمانی",
        href: "/blog/ai-agent-evaluation-enterprise-kpis",
      },
      {
        title: "ساختار سازمانی لوزی‌شکل و نقش ایجنت‌ها",
        href: "/blog/diamond-shaped-agentic-organization",
      },
      {
        title: "MCP چیست؟ اتصال ایجنت به ابزارهای سازمانی",
        href: "/blog/model-context-protocol-mcp-enterprise-guide",
      },
    ],
  },
  "ai-agent-enterprise-guide": {
    metaTitle: "ایجنت هوش مصنوعی چیست؟ راهنمای AI Agent سازمانی | nexation",
    metaDescription:
      "ایجنت هوش مصنوعی چگونه با مدل، ابزار و داده وظایف چندمرحله‌ای را انجام می‌دهد؟ معماری، کاربردها، امنیت و مسیر استقرار AI Agent سازمانی را بخوانید.",
    image: "https://nexation.ir/blog/ai-agent-enterprise-guide.jpg",
    imageAlt: "تصویر مفهومی ایجنت هوش مصنوعی متصل به داده، اسناد، تحلیل و ابزارهای سازمانی",
    author: "تیم nexation",
    readingTime: "۱۲ دقیقه مطالعه",
    keywords: [
      "ایجنت هوش مصنوعی",
      "AI Agent",
      "ایجنت سازمانی",
      "عامل هوشمند",
      "اتوماسیون سازمانی",
      "هوش مصنوعی سازمانی",
    ],
    sources: [
      {
        name: "OpenAI — A practical guide to building AI agents",
        url: "https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/",
      },
      {
        name: "Anthropic — Building effective agents",
        url: "https://www.anthropic.com/engineering/building-effective-agents",
      },
      {
        name: "Google Cloud — What are AI agents?",
        url: "https://cloud.google.com/discover/what-are-ai-agents",
      },
      {
        name: "Google Search Central — Creating helpful, reliable, people-first content",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
      },
    ],
    relatedLinks: [
      {
        title: "امنیت Prompt Injection در ایجنت‌های هوش مصنوعی",
        href: "/blog/ai-agent-prompt-injection-security",
      },
      {
        title: "ارزیابی ایجنت هوش مصنوعی؛ Evals و KPIهای سازمانی",
        href: "/blog/ai-agent-evaluation-enterprise-kpis",
      },
      {
        title: "ساختار سازمانی لوزی‌شکل و نقش ایجنت‌ها",
        href: "/blog/diamond-shaped-agentic-organization",
      },
      {
        title: "MCP چیست؟ اتصال ایجنت به ابزارهای سازمانی",
        href: "/blog/model-context-protocol-mcp-enterprise-guide",
      },
      { title: "طراحی و پیاده‌سازی AI Agent سازمانی", href: "/services/ai-agent-development" },
    ],
  },
  "diamond-shaped-agentic-organization": {
    metaTitle: "ساختار سازمانی لوزی‌شکل و نقش ایجنت‌ها | nexation",
    metaDescription:
      "ساختار سازمانی لوزی‌شکل چگونه با تیم‌های انسان و ایجنت ساخته می‌شود؟ نقش لایه‌ها، مزایا، ریسک‌ها و نقشه راه طراحی سازمان عامل‌محور را بخوانید.",
    image: "https://nexation.ir/blog/diamond-shaped-agentic-organization.jpg",
    imageAlt: "ساختار سازمانی لوزی‌شکل با مدیران، متخصصان انسانی و شبکه ایجنت‌های هوش مصنوعی",
    author: "تیم nexation",
    readingTime: "۱۴ دقیقه مطالعه",
    keywords: [
      "ساختار سازمانی لوزی شکل",
      "سازمان عامل‌محور",
      "ایجنت هوش مصنوعی در سازمان",
      "تیم انسان و ایجنت",
      "ساختار سازمانی آینده",
      "Agentic Organization",
    ],
    sources: [
      {
        name: "PwC — Agentic AI workforce redesign",
        url: "https://www.pwc.com/us/en/tech-effect/ai-analytics/agentic-ai-workforce-redesign.html",
      },
      {
        name: "Microsoft — 2025 Work Trend Index: The Frontier Firm",
        url: "https://www.microsoft.com/en-us/worklab/work-trend-index/2025-the-year-the-frontier-firm-is-born",
      },
      {
        name: "McKinsey — The agentic organization",
        url: "https://www.mckinsey.com/capabilities/people-and-organizational-performance/our-insights/the-agentic-organization-contours-of-the-next-paradigm-for-the-ai-era",
      },
      {
        name: "Deloitte — Rethinking operating models for humans with agents",
        url: "https://www.deloitte.com/us/en/insights/topics/talent/operating-models-for-humans-ai-agents.html",
      },
      {
        name: "NIST — AI Risk Management Framework Playbook: Govern",
        url: "https://airc.nist.gov/airmf-resources/playbook/govern/",
      },
    ],
    relatedLinks: [
      {
        title: "ایجنت هوش مصنوعی چیست؟ راهنمای کاربرد AI Agent در سازمان‌ها",
        href: "/blog/ai-agent-enterprise-guide",
      },
      {
        title: "ارزیابی ایجنت هوش مصنوعی؛ Evals و KPIهای سازمانی",
        href: "/blog/ai-agent-evaluation-enterprise-kpis",
      },
      {
        title: "امنیت Prompt Injection در ایجنت‌های هوش مصنوعی",
        href: "/blog/ai-agent-prompt-injection-security",
      },
      {
        title: "MCP چیست؟ اتصال ایجنت به ابزارهای سازمانی",
        href: "/blog/model-context-protocol-mcp-enterprise-guide",
      },
    ],
    faqs: [
      {
        question: "آیا سازمان لوزی‌شکل یعنی جایگزینی کارکنان با هوش مصنوعی؟",
        answer:
          "خیر. این مدل درباره تغییر ترکیب کار است؛ ایجنت‌ها بخشی از اجرا را انجام می‌دهند و انسان‌ها روی هدف‌گذاری، قضاوت، ارتباط، حل استثنا و پاسخ‌گویی متمرکز می‌شوند.",
      },
      {
        question: "آیا همه سازمان‌ها باید لوزی‌شکل شوند؟",
        answer:
          "خیر. ساختار مناسب به صنعت، ریسک، نوع دانش، اهمیت آموزش نیروهای جوان و بلوغ داده بستگی دارد و گاهی مدل ساعت‌شنی یا شبکه‌ای مناسب‌تر است.",
      },
      {
        question: "مدیر ایجنت چه کاری انجام می‌دهد؟",
        answer:
          "مدیر یا راهبر ایجنت هدف و محدودیت را تعیین می‌کند، کار را میان عامل‌های تخصصی تقسیم می‌کند، کیفیت و هزینه را می‌سنجد و موارد پرریسک را به مسئول انسانی ارجاع می‌دهد.",
      },
      {
        question: "از کدام واحد سازمان برای اجرای آزمایشی شروع کنیم؟",
        answer:
          "یک فرایند پرتکرار، قابل اندازه‌گیری و کم‌ریسک با داده نسبتاً منظم انتخاب کنید؛ مانند گزارش‌دهی داخلی، طبقه‌بندی درخواست‌ها یا کنترل اولیه مغایرت‌ها.",
      },
    ],
  },
};
