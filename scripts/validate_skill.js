#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-photo-studio",
  "title": "AI Photo Studio - Create studio product photos and ad creatives | Tạo ảnh sản phẩm và ảnh quảng cáo",
  "description": "Create studio product photos and ad creatives. Tạo ảnh sản phẩm và ảnh quảng cáo. Target: Online Sellers / Chủ shop.",
  "prompts": [
    "Muốn tạo ảnh sản phẩm mới hoặc thay nền ảnh chụp điện thoại thành ảnh studio/lifestyle chuyên nghiệp",
    "Cần bộ ảnh bán hàng đa góc (packshot, flat-lay, in-use, before/after) cho gian hàng Shopee, Lazada, TikTok Shop hoặc Facebook/Instagram Ads",
    "Yêu cầu prompt tạo ảnh AI (Midjourney, Flux, Gemini Image/Nano Banana, Seedream) giữ đúng màu sắc, chất liệu và nhận diện thương hiệu"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
