import { NextRequest, NextResponse } from "next/server";

function buildReply(message: string, locale: "en" | "zh") {
  const text = message.toLowerCase();
  const isZh = locale === "zh";

  if (text.includes("moq") || text.includes("minimum") || text.includes("起订") || text.includes("最小")) {
    return isZh
      ? "常规款建议 MOQ 500 件起，发光款、角色款或 OEM 定制通常 800-1200 件起。你可以在询盘表里留下目标数量，我们会按款式给报价。"
      : "Regular styles usually start from 500 pcs. Glow, character, or OEM programs are commonly 800-1200 pcs. Share your target quantity in the inquiry form and we can quote by style.";
  }

  if (text.includes("oem") || text.includes("logo") || text.includes("pack") || text.includes("定制") || text.includes("包装")) {
    return isZh
      ? "可以预留 OEM 能力：颜色、LOGO、包装、混装套装都可作为下一步确认项。正式生产前建议先确认包装图、目标市场和数量。"
      : "OEM can cover colors, logo placement, packaging, and mixed sets. Before production, confirm packaging artwork, target market, and order quantity.";
  }

  if (text.includes("sample") || text.includes("lead time") || text.includes("delivery") || text.includes("样品") || text.includes("交期")) {
    return isZh
      ? "样品和交期需要按款式确认。一般建议先提交目标款式、国家和数量，销售再回复样品安排和预计交期。"
      : "Samples and lead time depend on the selected style. Send the target SKU, country, and quantity so sales can reply with sample arrangement and estimated delivery.";
  }

  if (text.includes("3d") || text.includes("model") || text.includes("模型")) {
    return isZh
      ? "网站已预留 3D 展示位。当前用程序化模型演示，后续可用 AI/建模生成 GLB 文件后替换，并保留手机端静态图降级。"
      : "The site is 3D-ready. This prototype uses a procedural model; later we can replace it with AI/modeling-generated GLB assets and keep a mobile fallback image.";
  }

  return isZh
    ? "我可以先帮你确认 MOQ、OEM 包装、样品、交期和产品分类。为了让销售继续跟进，建议提交下方询盘表，留下邮箱、国家和预计采购数量。"
    : "I can help with MOQ, OEM packaging, samples, lead time, and product categories. To continue with sales follow-up, please submit the inquiry form with email, country, and estimated quantity.";
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as { message?: string; locale?: "en" | "zh" };
  const locale = body.locale === "zh" ? "zh" : "en";
  const reply = buildReply(body.message ?? "", locale);

  return NextResponse.json({ reply });
}
