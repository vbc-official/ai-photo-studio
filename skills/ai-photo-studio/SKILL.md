---
name: ai-photo-studio
description: >-
  Produces studio-grade e-commerce product photography briefs, AI image-generation
  prompts, lighting setups, aspect-ratio specs, and conversion overlay layouts for
  online sellers. Activate when the user asks to create product photos, ad creatives,
  packshots, lifestyle shots, or Shopee/Lazada/TikTok Shop visuals ("tạo ảnh sản phẩm",
  "chụp ảnh quảng cáo", "tạo prompt ảnh studio", "ảnh bìa Shopee").
metadata:
  code: AI-06
  title: "AI Photo Studio"
  group: "Tiềm năng"
  priority: 1
  target_users: "Chủ shop"
  menu_categories:
    - "Trending"
    - "Popular"
    - "Design"
    - "E-commerce"
  version: "1.0.0"
---

# AI Photo Studio

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Biến mô tả sản phẩm thô thành bộ **hướng dẫn chụp/tạo ảnh sản phẩm chuẩn studio**, gồm prompt AI chi tiết, thiết lập ánh sáng, tỷ lệ khung hình theo sàn TMĐT Việt Nam (Shopee, Lazada, TikTok Shop) và bố cục chèn thông điệp chuyển đổi cao.

## Khi nào kích hoạt (When to Use)

Kích hoạt skill này khi người dùng:
- Muốn **tạo ảnh sản phẩm mới** hoặc **thay nền ảnh chụp điện thoại** thành ảnh studio/lifestyle chuyên nghiệp.
- Cần **bộ ảnh bán hàng đa góc** (packshot, flat-lay, in-use, before/after) cho gian hàng Shopee, Lazada, TikTok Shop hoặc Facebook/Instagram Ads.
- Yêu cầu **prompt tạo ảnh AI** (Midjourney, Flux, Gemini Image/Nano Banana, Seedream) giữ đúng màu sắc, chất liệu và nhận diện thương hiệu.
- Cần **khung thiết kế overlay** (giá, badge Freeship, USP, chứng nhận) mà không che khuất sản phẩm chính.

Không kích hoạt nếu người dùng chỉ muốn chỉnh sửa code website hoặc viết kịch bản video thuần túy.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Nếu người dùng chưa cung cấp đủ thông tin, chỉ hỏi tối đa **2-3 câu ngắn** hoặc áp dụng ngay **Smart Defaults** bên dưới và ghi rõ giả định:

| Tham số | Câu hỏi khai thác | Smart Default (Nếu bỏ trống) |
| :--- | :--- | :--- |
| **Sản phẩm & chất liệu** | Tên sản phẩm, chất liệu bề mặt (thủy tinh, nhám, vải, kim loại)? | Suy luận từ tên sản phẩm; mặc định bề mặt trung tính không phản xạ gắt |
| **Kênh đăng tải** | Đăng lên Shopee, Lazada, TikTok Shop hay Facebook Ads? | Shopee + TikTok Shop (`1:1` 1000x1000px & `9:16` 1080x1920px) |
| **Phong cách & ánh sáng** | Tối giản studio, lifestyle đời thường hay sang trọng? | Studio tối giản (softbox 2 đèn + rim light tách nền) |
| **Màu thương hiệu (HEX)** | Màu chủ đạo và màu phụ của shop là gì? | Tông trắng kem `#FAF8F5` + điểm nhấn đồng bộ theo bao bì |
| **Thông điệp chuyển đổi** | USP/khuyến mãi muốn chèn (Freeship, Giảm %, Bảo hành)? | 1 badge góc trên + 1 thanh USP ngắn phía dưới |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Phân tích sản phẩm & vật liệu bề mặt**
   - Xác định đặc tính phản xạ ánh sáng (chai thủy tinh cần *rim light* + *gradient fill*; vải/lụa cần *softbox* tản sáng rộng để giữ vân sợi; đồ điện tử cần *rim light* sắc nét).
   - Chốt bảng màu thương hiệu (Primary HEX, Accent HEX, Background Tone) để mọi ảnh trong bộ đồng nhất.
2. **Lập Batch Shot List (Danh sách 5-7 góc chụp chuẩn TMĐT)**
   - **Shot 1 - Hero Packshot (`1:1` 1000x1000):** Ảnh bìa chính diện, sản phẩm chiếm 65-75% khung hình, nền sạch, chừa vùng an toàn cho badge sàn.
   - **Shot 2 - Lifestyle In-Use (`3:4` hoặc `4:5`):** Sản phẩm trong bối cảnh sử dụng thực tế phù hợp tệp khách hàng Việt Nam.
   - **Shot 3 - Flat-Lay / Composition (`1:1`):** Sắp đặt từ trên xuống cùng phụ kiện/nguyên liệu cấu thành để tăng cảm nhận giá trị.
   - **Shot 4 - Detail & Texture Macro (`1:1`):** Cận cảnh chất liệu, tem nhãn, đường may hoặc kết cấu sản phẩm.
   - **Shot 5 - Ad Creative (`9:16` 1080x1920):** Bố cục dọc cho TikTok/Reels Ads với vùng trống 25% phía trên cho headline và 20% phía dưới tránh UI nút bấm.
3. **Thiết kế Setup Ánh sáng & Prompt AI**
   - Chọn cấu hình ánh sáng cụ thể: *Key Light* (45° softbox), *Fill Light* (tấm hắt sáng/bouncing card), *Rim/Back Light* (tách viền khỏi nền), và *Surface/Prop* (đá travertine, gỗ sồi, vải linen, bục acrylic).
   - Viết prompt tiếng Anh chuẩn kỹ thuật nhiếp ảnh (Subject + Material + Camera/Lens 50mm/85mm + Lighting + Color Palette + Framing) kèm **Negative Prompt** loại bỏ chữ lỗi, méo logo, thừa ngón tay, bóng đổ gắt.
4. **Quy hoạch E-commerce Conversion Overlays**
   - Chia *Safe Zone* rõ ràng: không đặt chữ lên 20% đáy (nơi Shopee/TikTok gắn nhãn giá và giỏ hàng).
   - Giới hạn tối đa 3 thành phần chữ trên 1 ảnh bìa: `1 Hook/USP ngắn (<= 6 từ)` + `1 Badge ưu đãi` + `1 Trust signal` (ví dụ: *Chính hãng / Đổi trả 15 ngày*).
5. **Xuất Prompt & Hướng dẫn hậu kỳ nhanh**
   - Nếu công cụ tạo ảnh khả dụng, ưu tiên gọi trực tiếp hoặc cung cấp prompt copy-ready để người dùng dán chạy ngay.
   - Đính kèm hướng dẫn hậu kỳ tối thiểu: cân bằng trắng (White Balance), tăng độ nét micro-contrast vùng nhãn mác, và kiểm tra hiển thị trên màn hình điện thoại (độ sáng 70%).

### Bảng Thông số Kỹ thuật Ánh sáng & Tỷ lệ Sàn TMĐT

| Hạng mục | Thông số khuyến nghị | Ghi chú áp dụng |
| :--- | :--- | :--- |
| **Shopee / Lazada Ảnh bìa** | `1:1` (`1000x1000px`, tối thiểu `800x800px`) | Sản phẩm chiếm 65-75% khung, chừa biên an toàn cho khung khuyến mãi |
| **Lookbook / Ảnh mô tả** | `3:4` (`900x1200px`) hoặc `4:5` | Phù hợp ảnh lifestyle cầm tay, người mẫu mặc thử |
| **TikTok Shop / Reels Ads** | `9:16` (`1080x1920px`) | Chừa 25% trên cho Hook Text và 20% đáy cho nút Mua hàng |
| **Softbox + Fill Light** | Key 45° + Tấm hắt sáng đối diện | Giảm bóng gắt trên bao bì giấy, vải, mỹ phẩm |
| **Rim Light (Đèn ven)** | Đặt phía sau chếch 30° | Tách viền chai thủy tinh, kim loại, sản phẩm tối màu khỏi nền |
| **Flat-Lay Overhead** | Đèn tán xạ từ trên xuống 90° | Hạn chế bóng đổ chồng chéo khi chụp nhiều phụ kiện |

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Mỗi phản hồi hoàn chỉnh phải trình bày theo đúng 5 phần sau:

1. **Tóm tắt Concept & Bảng màu (Brand Visual Spec):** Tệp khách hàng, tông màu (HEX), chất liệu chủ đạo, kênh mục tiêu.
2. **Batch Shot List (Bảng 5 góc chụp):** Cột: `STT | Loại ảnh | Tỷ lệ & Kích thước | Bố cục & Ánh sáng | Mục tiêu chuyển đổi`.
3. **Bộ Prompt AI Copy-Ready (Kèm Negative Prompt):** Tối thiểu 3 prompt hoàn chỉnh cho Hero Packshot, Lifestyle và Flat-Lay/Ad Creative.
4. **Bản thiết kế Overlay Chuyển đổi (Conversion Layer):** Vị trí đặt badge, headline, CTA và vùng an toàn (Safe Zones) cho Shopee/Lazada/TikTok Shop.
5. **Checklist Chụp/Gen Thực tế:** Gợi ý nhanh nếu chủ shop tự chụp bằng điện thoại hoặc tinh chỉnh seed/aspect ratio khi gen AI.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Trước khi gửi kết quả cho người dùng, tự kiểm tra toàn bộ các tiêu chí sau:

- [ ] **Đúng tỷ lệ sàn TMĐT:** Đã ghi rõ `1:1` (1000x1000px cho Shopee/Lazada), `3:4` (ảnh chi tiết/lookbook) và `9:16` (1080x1920px cho TikTok Shop/Reels).
- [ ] **Ánh sáng & chất liệu nhất quán:** Có chỉ định rõ kiểu đèn (*softbox*, *rim light*, *flat-lay*) và giữ đồng nhất mã màu thương hiệu xuyên suốt bộ ảnh.
- [ ] **Có Negative Prompt đầy đủ:** Loại bỏ lỗi biến dạng nhãn mác, thừa chi tiết, watermark, ánh sáng gắt.
- [ ] **Safe Zone cho Overlay:** Headline và badge không đè lên sản phẩm chính và không rơi vào vùng bị che bởi UI của sàn TMĐT.
- [ ] **Sẵn sàng dùng ngay:** Đã tham chiếu mẫu chuẩn tại [references/templates.md](./references/templates.md) để đảm bảo prompt và bảng shot list có thể copy-paste thực thi ngay.

### Mẹo Giữ Đồng Nhất Màu Thương Hiệu (Brand Color Consistency)
- Luôn khóa 1 mã màu nền (`#FAF8F5` hoặc mã HEX riêng của shop) và 1 loại bề mặt vật liệu (đá travertine, gỗ sồi hoặc vải linen) cho toàn bộ 5-7 ảnh trong cùng sản phẩm.
- Khi gen AI hàng loạt, giữ nguyên cụm mô tả ánh sáng và ống kính (`85mm lens, softbox key light at 45 degrees`) giữa các prompt để ảnh lên gian hàng Shopee/Lazada đồng bộ như chụp cùng một buổi studio.

