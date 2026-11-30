export type PageId = 'cover' | 'wire' | 'not' | 'or' | 'and' | 'xor' | 'latch';

export interface PageDefinition {
  index: number;
  id: PageId;
  shortLabel: string;
  titleText: string;
  hasRedButton: boolean;
  bgColor: string;
  strokeColor: string;
  titleColor: string;
  ledColor: string;
  ledCoreColor: string;
  ledHaloColor: string;
  pattern: 'none' | 'blueprint-ic' | 'amber-pcb' | 'green-pcb';
  leftPageBg?: string;
  formula: string;
  conceptTitleVi: string;
  explanationVi: string;
}

export const BOOK_PAGES: PageDefinition[] = [
  {
    index: 0,
    id: 'cover',
    shortLabel: 'Bìa',
    titleText: 'COVER',
    hasRedButton: false,
    bgColor: '#F6F7F9',
    strokeColor: '#18181B',
    titleColor: '#72B4D8',
    ledColor: '#FFD633',
    ledCoreColor: '#FFFBEB',
    ledHaloColor: 'rgba(255, 214, 51, 0.72)',
    pattern: 'none',
    formula: 'OUT = ¬(¬Y) = Y',
    conceptTitleVi: 'Bìa sách — Bộ đệm kép (Double Inverter)',
    explanationVi:
      'Tín hiệu từ nút Vàng đi qua 2 cổng đảo NOT liên tiếp: đảo lần 1 từ 0 thành 1 (hoặc 1 thành 0), rồi đảo lần 2 trở lại như ban đầu. Nhấn nút Vàng sẽ làm đèn sáng!',
  },
  {
    index: 1,
    id: 'wire',
    shortLabel: 'WIRE',
    titleText: 'WIRE',
    hasRedButton: false,
    bgColor: '#FF2414',
    strokeColor: '#1E1918',
    titleColor: '#FFFFFF',
    ledColor: '#FFE855',
    ledCoreColor: '#FFFFF0',
    ledHaloColor: 'rgba(255, 236, 92, 0.78)',
    pattern: 'none',
    leftPageBg: '#FF2414',
    formula: 'OUT = Y',
    conceptTitleVi: 'Dây dẫn thẳng (WIRE / Buffer)',
    explanationVi:
      'Mạch điện cơ bản nhất: dây dẫn truyền thẳng dòng điện từ nút Vàng tới đèn LED rồi xuống cực âm (Ground ⏚). Khi nhấn nút (1), mạch kín và đèn sáng; thả tay (0), đèn tắt.',
  },
  {
    index: 2,
    id: 'not',
    shortLabel: 'NOT',
    titleText: 'NOT',
    hasRedButton: false,
    bgColor: '#22CBE6',
    strokeColor: '#161A1D',
    titleColor: '#161A1D',
    ledColor: '#3BF0FF',
    ledCoreColor: '#EEFFFF',
    ledHaloColor: 'rgba(59, 240, 255, 0.85)',
    pattern: 'blueprint-ic',
    leftPageBg: '#22CBE6',
    formula: 'OUT = ¬Y',
    conceptTitleVi: 'Cổng Đảo (NOT Gate / Inverter)',
    explanationVi:
      'Cổng NOT luôn làm ngược lại tín hiệu đầu vào! Khi bạn KHÔNG bấm nút (0), ngõ ra là 1 nên đèn LED xanh tự động sáng rực. Khi nhấn nút Vàng (1), ngõ ra bị đảo về 0 và đèn tắt.',
  },
  {
    index: 3,
    id: 'or',
    shortLabel: 'OR',
    titleText: 'OR',
    hasRedButton: true,
    bgColor: '#FF1E6E',
    strokeColor: '#FFFFFF',
    titleColor: '#FFFFFF',
    ledColor: '#7AF9FF',
    ledCoreColor: '#F4FFFF',
    ledHaloColor: 'rgba(122, 249, 255, 0.82)',
    pattern: 'none',
    leftPageBg: '#FF1E6E',
    formula: 'OUT = R ∨ Y',
    conceptTitleVi: 'Cổng Hoặc (OR Gate)',
    explanationVi:
      'Chỉ cần ít nhất MỘT trong hai nút (Đỏ HOẶC Vàng, hoặc cả hai cùng lúc) được nhấn xuống, cổng OR sẽ cho dòng điện đi qua và thắp sáng đèn LED.',
  },
  {
    index: 4,
    id: 'and',
    shortLabel: 'AND',
    titleText: 'AND',
    hasRedButton: true,
    bgColor: '#FFDD00',
    strokeColor: '#1D1E20',
    titleColor: '#1D1E20',
    ledColor: '#36F372',
    ledCoreColor: '#EBFFF1',
    ledHaloColor: 'rgba(54, 243, 114, 0.82)',
    pattern: 'amber-pcb',
    leftPageBg: '#FFDD00',
    formula: 'OUT = R ∧ Y',
    conceptTitleVi: 'Cổng Và (AND Gate)',
    explanationVi:
      'Cổng AND đòi hỏi sự đồng thuận tuyệt đối: bấm lẻ từng nút sẽ không có gì xảy ra. Bạn phải nhấn giữ ĐỒNG THỜI cả nút Đỏ VÀ nút Vàng thì đèn LED mới sáng.',
  },
  {
    index: 5,
    id: 'xor',
    shortLabel: 'XOR',
    titleText: 'XOR',
    hasRedButton: true,
    bgColor: '#1E9E2B',
    strokeColor: '#0F170F',
    titleColor: '#0F170F',
    ledColor: '#FFF996',
    ledCoreColor: '#FFFFFF',
    ledHaloColor: 'rgba(255, 249, 150, 0.86)',
    pattern: 'green-pcb',
    leftPageBg: '#1E9E2B',
    formula: 'OUT = R ⊕ Y',
    conceptTitleVi: 'Cổng Hoặc Loại Trừ (XOR — Exclusive OR)',
    explanationVi:
      'Đèn chỉ sáng khi hai nút KHÁC trạng thái nhau (chỉ bấm Đỏ hoặc chỉ bấm Vàng). Nếu nhấn giữ CẢ HAI nút cùng lúc, cổng XOR loại trừ nhau và làm đèn tắt!',
  },
  {
    index: 6,
    id: 'latch',
    shortLabel: 'LATCH',
    titleText: 'LATCH',
    hasRedButton: true,
    bgColor: '#18181B',
    strokeColor: '#F5F5F7',
    titleColor: '#FFC719',
    ledColor: '#FFE042',
    ledCoreColor: '#FFFDF0',
    ledHaloColor: 'rgba(255, 224, 66, 0.84)',
    pattern: 'none',
    leftPageBg: '#18181B',
    formula: 'Q_next = (Q ∧ ¬RESET) ∨ SET',
    conceptTitleVi: 'Mạch Chốt Nhớ 1-Bit (SR Latch — Bộ nhớ máy tính)',
    explanationVi:
      'Sự kết hợp kỳ diệu của NOT, AND và OR tạo ra BỘ NHỚ! Nhấn SET (Vàng) rồi thả tay ra: ngõ ra tự vòng ngược lại nuôi cổng AND giúp đèn VẪN SÁNG (nhớ bit 1) cho tới khi bạn nhấn RESET (Đỏ) để xóa về 0.',
  },
];

export interface SignalEvaluation {
  ledOn: boolean;
  nextLatchQ: boolean;
  signals: {
    redIn: boolean;
    yellowIn: boolean;
    not1Out?: boolean;
    notResetOut?: boolean;
    andOut?: boolean;
    feedbackQ?: boolean;
    output: boolean;
  };
}

export function evaluatePageCircuit(
  pageId: PageId,
  redActive: boolean,
  yellowActive: boolean,
  prevLatchQ: boolean
): SignalEvaluation {
  switch (pageId) {
    case 'cover': {
      const not1Out = !yellowActive;
      const out = !not1Out;
      return {
        ledOn: out,
        nextLatchQ: prevLatchQ,
        signals: {
          redIn: false,
          yellowIn: yellowActive,
          not1Out,
          output: out,
        },
      };
    }
    case 'wire': {
      return {
        ledOn: yellowActive,
        nextLatchQ: prevLatchQ,
        signals: {
          redIn: false,
          yellowIn: yellowActive,
          output: yellowActive,
        },
      };
    }
    case 'not': {
      const out = !yellowActive;
      return {
        ledOn: out,
        nextLatchQ: prevLatchQ,
        signals: {
          redIn: false,
          yellowIn: yellowActive,
          output: out,
        },
      };
    }
    case 'or': {
      const out = redActive || yellowActive;
      return {
        ledOn: out,
        nextLatchQ: prevLatchQ,
        signals: {
          redIn: redActive,
          yellowIn: yellowActive,
          output: out,
        },
      };
    }
    case 'and': {
      const out = redActive && yellowActive;
      return {
        ledOn: out,
        nextLatchQ: prevLatchQ,
        signals: {
          redIn: redActive,
          yellowIn: yellowActive,
          output: out,
        },
      };
    }
    case 'xor': {
      const out = redActive !== yellowActive;
      return {
        ledOn: out,
        nextLatchQ: prevLatchQ,
        signals: {
          redIn: redActive,
          yellowIn: yellowActive,
          output: out,
        },
      };
    }
    case 'latch': {
      const notResetOut = !redActive;
      const andOut = prevLatchQ && notResetOut;
      const nextQ = andOut || yellowActive;
      return {
        ledOn: nextQ,
        nextLatchQ: nextQ,
        signals: {
          redIn: redActive,
          yellowIn: yellowActive,
          notResetOut,
          andOut,
          feedbackQ: nextQ,
          output: nextQ,
        },
      };
    }
  }
}

export interface TruthTableRow {
  inputs: string[];
  output: string;
  note?: string;
  isActive: boolean;
}

export interface TruthTableSpec {
  headers: string[];
  rows: TruthTableRow[];
}

export function getTruthTable(
  pageId: PageId,
  redActive: boolean,
  yellowActive: boolean,
  latchQ: boolean
): TruthTableSpec {
  const b = (v: boolean) => (v ? '1 (Nhấn)' : '0 (Nhả)');
  const led = (v: boolean) => (v ? '1 — SÁNG' : '0 — TẮT');

  if (pageId === 'cover' || pageId === 'wire') {
    return {
      headers: ['Nút Vàng (Y)', 'Đèn LED (OUT)'],
      rows: [
        { inputs: [b(false)], output: led(false), isActive: !yellowActive },
        { inputs: [b(true)], output: led(true), isActive: yellowActive },
      ],
    };
  }

  if (pageId === 'not') {
    return {
      headers: ['Nút Vàng (Y)', 'Đèn LED (¬Y)'],
      rows: [
        { inputs: [b(false)], output: led(true), isActive: !yellowActive },
        { inputs: [b(true)], output: led(false), isActive: yellowActive },
      ],
    };
  }

  if (pageId === 'or' || pageId === 'and' || pageId === 'xor') {
    const combos: [boolean, boolean][] = [
      [false, false],
      [false, true],
      [true, false],
      [true, true],
    ];
    return {
      headers: ['Nút Đỏ (R)', 'Nút Vàng (Y)', `Đèn LED (${pageId.toUpperCase()})`],
      rows: combos.map(([r, y]) => {
        const out =
          pageId === 'or' ? r || y : pageId === 'and' ? r && y : r !== y;
        return {
          inputs: [b(r), b(y)],
          output: led(out),
          isActive: redActive === r && yellowActive === y,
        };
      }),
    };
  }

  // LATCH
  return {
    headers: ['RESET (Đỏ)', 'SET (Vàng)', 'Trạng thái Q (LED)'],
    rows: [
      {
        inputs: ['0 (Nhả)', '0 (Nhả)'],
        output: latchQ ? 'Giữ Q = 1 (SÁNG)' : 'Giữ Q = 0 (TẮT)',
        isActive: !redActive && !yellowActive,
      },
      {
        inputs: ['0 (Nhả)', '1 (Nhấn)'],
        output: 'Ghi Q ← 1 (SÁNG)',
        isActive: !redActive && yellowActive,
      },
      {
        inputs: ['1 (Nhấn)', '0 (Nhả)'],
        output: 'Xóa Q ← 0 (TẮT)',
        isActive: redActive && !yellowActive,
      },
      {
        inputs: ['1 (Nhấn)', '1 (Nhấn)'],
        output: 'Ưu tiên SET = 1 (SÁNG)',
        isActive: redActive && yellowActive,
      },
    ],
  };
}
