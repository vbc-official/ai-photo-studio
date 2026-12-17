# AI Photo Studio

> **EN:** Create studio product photos and ad creatives | **VI:** Tạo ảnh sản phẩm và ảnh quảng cáo
> **Target Users / Đối tượng:** Online Sellers / Chủ shop | **Group:** Priority #1 (AI Photo Studio) | **Categories:** `Trending, Popular, Design, E-commerce`

Create studio product photos and ad creatives. Tạo ảnh sản phẩm và ảnh quảng cáo.

---

## When to Use / Khi nào sử dụng

- Muốn **tạo ảnh sản phẩm mới** hoặc **thay nền ảnh chụp điện thoại** thành ảnh studio/lifestyle chuyên nghiệp.
- Cần **bộ ảnh bán hàng đa góc** (packshot, flat-lay, in-use, before/after) cho gian hàng Shopee, Lazada, TikTok Shop hoặc Facebook/Instagram Ads.
- Yêu cầu **prompt tạo ảnh AI** (Midjourney, Flux, Gemini Image/Nano Banana, Seedream) giữ đúng màu sắc, chất liệu và nhận diện thương hiệu.
- Cần **khung thiết kế overlay** (giá, badge Freeship, USP, chứng nhận) mà không che khuất sản phẩm chính.

## Workflow / Quy trình thực hiện

1. Bảng Thông số Kỹ thuật Ánh sáng & Tỷ lệ Sàn TMĐT

## Inside This Skill / Tài liệu bên trong

- [skills/ai-photo-studio/SKILL.md](./skills/ai-photo-studio/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-photo-studio/references/templates.md](./skills/ai-photo-studio/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-photo-studio.git
```

### Antigravity (Plugin)
Copy `ai-photo-studio/` into your plugins directory / Chép thư mục `ai-photo-studio/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-photo-studio\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-photo-studio/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-photo-studio/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-photo-studio/SKILL.md` and bilingual templates in `skills/ai-photo-studio/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Muốn tạo ảnh sản phẩm mới hoặc thay nền ảnh chụp điện thoại thành ảnh studio/lifestyle chuyên nghiệp"*
- *"Cần bộ ảnh bán hàng đa góc (packshot, flat-lay, in-use, before/after) cho gian hàng Shopee, Lazada, TikTok Shop hoặc Facebook/Instagram Ads"*
- *"Yêu cầu prompt tạo ảnh AI (Midjourney, Flux, Gemini Image/Nano Banana, Seedream) giữ đúng màu sắc, chất liệu và nhận diện thương hiệu"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
