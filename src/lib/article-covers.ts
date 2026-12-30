const articleCovers: Record<string, { src: string; alt: string }> = {
  "ai-agent-tool-failure-recovery": {
    src: "/blog/ai-agent-tool-failure-recovery.svg",
    alt: "ایجنت هوش مصنوعی در حال تغییر مسیر از ابزار مختل‌شده به مسیر بازیابی امن و کنترل‌شده",
  },
  "enterprise-ai-vendor-due-diligence": {
    src: "/blog/enterprise-ai-vendor-due-diligence.svg",
    alt: "بررسی حریم خصوصی، امنیت داده و بندهای قراردادی فروشنده هوش مصنوعی پیش از ورود داده سازمان",
  },
  "ai-agent-release-management": {
    src: "/blog/ai-agent-release-management.svg",
    alt: "نمودار چرخه نسخه‌بندی، آزمون و انتشار مرحله‌ای ایجنت هوش مصنوعی با مسیر بازگشت امن",
  },
  "ai-agent-finops-cost-per-outcome": {
    src: "/blog/ai-agent-finops-cost-per-outcome.webp",
    alt: "ماشین‌حساب، دفتر هزینه و مهره‌های شیشه‌ای روی کارت‌های مراحل کار برای نمایش هزینه هر نتیجه موفق",
  },
  "rag-fine-tuning-ai-agent-decision-framework": {
    src: "/blog/rag-fine-tuning-ai-agent-decision-framework.jpg",
    alt: "تیم راهبرد و فناوری سازمان در حال مقایسه معماری RAG، Fine-tuning و AI Agent",
  },
  "human-in-the-loop-ai-agent-approvals": {
    src: "/blog/human-in-the-loop-ai-agent-approvals.jpg",
    alt: "دست انسان در حال بررسی گردش‌کار ایجنت هوش مصنوعی و انتخاب تأیید یا توقف",
  },
  "shadow-ai-governance-enterprise": {
    src: "/blog/shadow-ai-governance-enterprise.jpg",
    alt: "تیم امنیت و فناوری سازمان در حال شناسایی و مدیریت ابزارهای هوش مصنوعی پنهان",
  },
  "ai-agent-memory-governance": {
    src: "/blog/ai-agent-memory-governance.jpg",
    alt: "متخصص حاکمیت داده در حال مدیریت حافظه ایجنت هوش مصنوعی در یک محیط سازمانی",
  },
  "zero-trust-ai-agent-identity": {
    src: "/blog/zero-trust-ai-agent-identity.jpg",
    alt: "کارشناس امنیت سازمانی در حال پایش هویت و دسترسی ایجنت‌های هوش مصنوعی",
  },
  "model-context-protocol-mcp-enterprise-guide": {
    src: "/blog/model-context-protocol-mcp-enterprise-guide.jpg",
    alt: "ایجنت هوش مصنوعی متصل از طریق MCP به داده‌ها و ابزارهای سازمانی",
  },
  "ai-agent-evaluation-enterprise-kpis": {
    src: "/blog/ai-agent-evaluation-enterprise-kpis.jpg",
    alt: "تیم سازمانی در حال طراحی آزمون‌ها و شاخص‌های ارزیابی ایجنت هوش مصنوعی",
  },
  "ai-agent-prompt-injection-security": {
    src: "/blog/ai-agent-prompt-injection-security.jpg",
    alt: "کارشناسان امنیت سایبری در حال بررسی یک رخداد مربوط به ایجنت هوش مصنوعی",
  },
};

export function getArticleCover(slug: string) {
  return articleCovers[slug] ?? null;
}
