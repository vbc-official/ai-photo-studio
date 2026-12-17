# AI Photo Studio — Templates & Worked Example

## 1. Template Bảng Batch Shot List Chuẩn TMĐT

```markdown
| STT | Loại ảnh | Tỷ lệ & Kích thước | Setup Ánh sáng & Bối cảnh | Mục tiêu chuyển đổi |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Hero Packshot | `1:1` (1000x1000px) | Softbox 45° + Rim light tách nền, bục đá travertine, nền kem `#FAF8F5` | Thu hút click (CTR) trên trang tìm kiếm |
| 2 | Lifestyle In-Use | `3:4` (900x1200px) | Ánh sáng cửa sổ tự nhiên buổi sáng, bối cảnh bàn trang điểm/phòng khách | Giúp khách hình dung trải nghiệm thực tế |
| 3 | Flat-Lay Thành phần | `1:1` (1000x1000px) | Đèn tán xạ từ trên xuống (overhead diffused), đặt cùng nguyên liệu tự nhiên | Chứng minh độ tinh khiết & giá trị |
| 4 | Detail Macro | `1:1` (1000x1000px) | Spot light góc hẹp nhấn kết cấu/tem nhãn sắc nét | Tạo niềm tin về chất lượng gia công |
| 5 | TikTok/Reels Ad | `9:16` (1080x1920px) | Studio contrast cao, chừa 25% trên & 20% dưới cho text/UI | Tối ưu chuyển đổi từ video/ảnh dọc |
```

## 2. Template Prompt AI Copy-Ready (Packshot + Lifestyle + Negative Prompt)

### Template A — Studio Hero Packshot (`1:1`)
```text
Commercial studio product photography of [PRODUCT_DESCRIPTION], centered on a [SURFACE_MATERIAL] pedestal, [BRAND_COLOR_HEX] minimalist backdrop, softbox key light at 45 degrees, crisp rim light separating product edges from background, subtle natural contact shadow, shot on 85mm lens, f/5.6, ultra-sharp label details, 8k photorealistic advertising style --ar 1:1
```

### Template B — Lifestyle In-Use (`3:4` / `9:16`)
```text
Editorial lifestyle photography of [PRODUCT_DESCRIPTION] in a [VIETNAMESE_CONTEXT_SETTING], warm morning window sunlight casting soft organic shadows, complementary props [PROPS_LIST], shallow depth of field, shot on 50mm f/2.0, authentic skin/material texture, cohesive [BRAND_COLOR_HEX] color grading, clean upper-third negative space for headline text --ar 3:4
```

### Negative Prompt Chuẩn (Dùng chung)
```text
distorted logo, garbled text, misspelled label, extra fingers, deformed hands, harsh specular glare, plastic cheap reflection, cluttered background, watermark, low resolution, oversaturated, CGI look, floating object without shadow
```

### Template C — TikTok/Reels Ad Creative (`9:16`)
```text
High-converting vertical e-commerce ad visual of [PRODUCT_DESCRIPTION] positioned in the lower-middle third, clean negative space in the top 25 percent for bold Vietnamese headline overlay, [BRAND_COLOR_HEX] studio gradient backdrop, dynamic softbox lighting with crisp rim highlight, subtle floating droplets or natural texture props, shot on 50mm f/2.8, sharp product focus, commercial advertising photography --ar 9:16
```

### Checklist Vùng An Toàn Overlay (Safe Zone Map)
- **Top 0–15%:** Để trống hoặc đặt badge nhỏ góc trái (`CHÍNH HÃNG` / `FREESHIP`).
- **Top 15–30% (cho ảnh `9:16`):** Đặt Headline chính tối đa 6 từ, cỡ chữ lớn, độ tương phản ≥ 4.5:1.
- **Center 30–75%:** Khu vực trưng bày sản phẩm chính, tuyệt đối không để chữ đè lên tem nhãn.
- **Bottom 20%:** Giữ sạch hoàn toàn trên Shopee/TikTok Shop để không bị che bởi thanh giá, tag Flash Sale và nút Giỏ hàng.

## 3. Worked Vietnamese Example: Serum Vitamin C "Lumina Glow" (Shopee & TikTok Shop)

**Bối cảnh:** Chủ shop mỹ phẩm cần bộ ảnh ra mắt *Serum Vitamin C 30ml* (chai thủy tinh hổ phách, nắp nhỏ giọt vàng đồng, giá 289.000đ) cho gian hàng Shopee và chạy ads TikTok Shop. Tông màu thương hiệu: Vàng cam ấm `#F59E0B` & Kem sữa `#FFFBEB`.

### Bảng Shot List Đề Xuất
| STT | Loại ảnh | Tỷ lệ | Setup Ánh sáng & Đạo cụ | Overlay Chuyển đổi |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Hero Packshot | `1:1` (1000x1000) | Softbox 2 bên + rim light làm rực màu hổ phách chai serum, đặt trên bục đá trắng, 1 lát cam tươi nhỏ giọt bên cạnh | Góc trên trái: Badge `CHÍNH HÃNG`; Đáy trên vùng an toàn: `SÁNG DA SAU 14 NGÀY` |
| 2 | Flat-Lay | `1:1` (1000x1000) | Đèn overhead dịu, nền vải linen `#FFFBEB`, xếp chai serum cùng cam vàng cắt lát và giọt serum trên đĩa thủy tinh | Không chèn chữ dày, chỉ gắn tag nhỏ `Vitamin C 15% + HA` |
| 3 | Ad Creative | `9:16` (1080x1920) | Nền gradient vàng cam ấm, sản phẩm đặt ở 1/3 dưới-giữa, hiệu ứng tia nước bắn nhẹ | 25% trên: `DA XỈN MÀU? THỬ NGAY 14 NGÀY`; Tránh 20% đáy cho nút Mua ngay |

### Prompt Mẫu Đã Tùy Biến (Hero Packshot)
> **Prompt:** `Commercial studio product photography of an amber glass 30ml Vitamin C serum dropper bottle with brushed gold cap, standing on a matte cream travertine stone plinth, fresh sliced orange with glistening water droplets beside it, warm cream #FFFBEB backdrop with subtle amber #F59E0B rim glow, softbox lighting, crisp rim light illuminating the glass liquid, 85mm lens f/5.6, clean upper space for e-commerce badge, 8k photorealistic --ar 1:1`
>
> **Negative Prompt:** `distorted label, unreadable text, harsh glass glare, artificial plastic look, cluttered props, watermark, blurry edges, floating bottle`

### Checklist Tùy Biến Nhanh Khi Thay Sản Phẩm
1. Thay `[PRODUCT_DESCRIPTION]` bằng tên + chất liệu + màu sắc chính xác của sản phẩm.
2. Thay `[BRAND_COLOR_HEX]` bằng mã màu thương hiệu để nền và ánh sáng ven đồng nhất.
3. Chạy thử 2–4 biến thể ở tỷ lệ `1:1` trước, chọn góc ưng ý nhất rồi mới mở rộng sang `3:4` và `9:16`.
4. Kiểm tra chữ/nhãn mác ở độ phóng đại 100%; nếu AI làm méo chữ, dùng ảnh nền AI ghép lại ảnh sản phẩm gốc chụp rõ nét.
