import type { BookManifest } from '../types/book';

export const BOOKS_REGISTRY: BookManifest[] = [
  {
    slug: 'computer-engineering-for-babies',
    title: 'Computer Engineering for Babies',
    author: 'Chase Roberts',
    year: 2025,
    status: 'available',
    badgeText: 'Sẵn sàng tương tác',
    pageCountLabel: 'Bìa + 6 trang mạch số',
    summaryVi:
      'Cuốn sách bìa cứng huyền thoại với 2 nút bấm Arcade và đèn LED RGB giúp khám phá trực quan 6 cổng logic nền tảng của máy tính chỉ bằng thao tác bấm và quan sát.',
    topics: ['WIRE', 'NOT', 'OR', 'AND', 'XOR', 'LATCH'],
    coverAccent: '#CE2227',
    coverVariant: 'ce-babies',
  },
  {
    slug: 'computer-engineering-for-big-babies',
    title: 'Computer Engineering for Big Babies',
    author: 'Chase Roberts',
    year: 2025,
    status: 'coming-soon',
    badgeText: 'Sắp ra mắt',
    pageCountLabel: '6 công tắc gạt & Dãy LED',
    summaryVi:
      'Phần tiếp theo nâng cấp lên công tắc gạt (Rocker Switches), hệ nhị phân 4-bit, bộ ghép kênh MUX, bộ cộng nhị phân và thanh ghi bộ nhớ.',
    topics: ['SWITCHES', 'BINARY', 'MUX', 'ADDER', 'SHIFT', 'MEMORY'],
    coverAccent: '#22CBE6',
    coverVariant: 'ce-big-babies',
  },
  {
    slug: 'digital-circuits-playground',
    title: 'Baby Builds an ALU',
    author: 'Interactive STEM Series',
    year: 2026,
    status: 'coming-soon',
    badgeText: 'Đang phát triển',
    pageCountLabel: 'Mô-đun mở rộng',
    summaryVi:
      'Không gian sách tương tác tự do kết hợp các cổng AND, OR, XOR và LATCH để lắp ghép bộ cộng toàn phần (Full Adder) và đồng hồ xung nhịp.',
    topics: ['HALF ADDER', 'FULL ADDER', 'CLOCK', 'FLIP-FLOP'],
    coverAccent: '#FFC719',
    coverVariant: 'adders-lab',
  },
];

export function getBookBySlug(slug: string): BookManifest | undefined {
  return BOOKS_REGISTRY.find((b) => b.slug === slug);
}
