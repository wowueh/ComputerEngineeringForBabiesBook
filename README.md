# Interactive STEM Bookshelf — Computer Engineering for Babies

Ứng dụng web tương tác 3D (hỗ trợ cài đặt **PWA Offline** trên iPhone / iPad) mô phỏng chân thực cuốn sách bìa cứng điện tử nổi tiếng ***Computer Engineering for Babies*** của tác giả **Chase Roberts**, đồng thời thiết kế sẵn kiến trúc **Kệ Sách Tương Tác (`Book Registry`)** để mở rộng thêm nhiều đầu sách STEM trong tương lai.

## Tính năng nổi bật

- **Trang Kệ sách tương tác (`/#/`)**: Hiển thị sách dưới dạng mô hình 3D mini trên kệ gỗ, định tuyến riêng cho từng cuốn (`/#/book/computer-engineering-for-babies`).
- **Mô phỏng vật lý 3D chuẩn 7 trang gốc**:
  1. **Cover** (`¬(¬Y)` — Bộ đệm 2 cổng đảo nối tiếp)
  2. **WIRE** (`Y` — Dây dẫn thẳng, kèm dấu ấn năm xuất bản `2025`)
  3. **NOT** (`¬Y` — Cổng đảo trên nền xanh cyan in chìm sơ đồ IC/điện trở, đèn sáng mặc định)
  4. **OR** (`R ∨ Y` — Cổng Hoặc trên nền hồng cánh sen)
  5. **AND** (`R ∧ Y` — Cổng Và trên nền vàng in chìm đường mạch)
  6. **XOR** (`R ⊕ Y` — Cổng Hoặc loại trừ trên nền bo mạch PCB xanh lá và lỗ via xuyên lỗ)
  7. **LATCH** (`Q_next = (Q ∧ ¬RESET) ∨ SET` — Mạch chốt nhớ 1-bit với hồi tiếp)
- **Lỗ khoét tròn (Die-Cut) xuyên thấu thực sự**: Dùng SVG Mask cho từng mặt bìa cứng để nhìn xuyên xuống nút bấm Arcade 3D cố định, đèn LED RGB và các trang bên dưới giống hệt sách vật lý.
- **Đa phương thức nhấn nút**:
  - **Multi-touch 2 ngón tay** trên điện thoại / iPad.
  - **Phím tắt bàn phím**: Giữ phím `1`/`Q` (Nút Đỏ) và `2`/`W` (Nút Vàng) cùng lúc; `←`/`→` để lật trang.
  - **Chế độ 1 chuột**: `Shift + Click`, `Chuột phải` hoặc bật công tắc **Khóa nút (Toggle)**.
- **Âm thanh cơ học Web Audio**: Tiếng nảy microswitch của nút Arcade và tiếng lật bìa cứng mà không cần tải file âm thanh ngoài.

## Chạy cục bộ

```bash
npm install
npm run dev
```

## Build Production

```bash
npm run build
npm run preview
```
