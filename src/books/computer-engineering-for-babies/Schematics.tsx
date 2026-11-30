import React from 'react';
import type { PageDefinition, SignalEvaluation } from './logicEngine';

interface PageSchematicProps {
  page: PageDefinition;
  evaluation: SignalEvaluation;
  showSignalFlow: boolean;
}

function GroundSymbol({ stroke }: { stroke: string }) {
  return (
    <g stroke={stroke} strokeWidth="7.5" strokeLinecap="round">
      <line x1="875" y1="486" x2="875" y2="582" />
      <line x1="840" y1="582" x2="910" y2="582" />
      <line x1="852" y1="602" x2="898" y2="602" />
      <line x1="864" y1="622" x2="886" y2="622" />
    </g>
  );
}

export const PageSchematic: React.FC<PageSchematicProps> = ({
  page,
  evaluation,
  showSignalFlow,
}) => {
  const baseStroke = page.strokeColor;
  const activeColor =
    page.id === 'or' || page.id === 'latch'
      ? '#FFE44D'
      : page.id === 'not'
        ? '#FFFFFF'
        : '#00F5FF';

  const wireStyle = (isHigh: boolean | undefined) => {
    if (!showSignalFlow || !isHigh) {
      return { stroke: baseStroke };
    }
    return {
      stroke: activeColor,
      filter: `drop-shadow(0 0 8px ${activeColor})`,
    };
  };

  const s = evaluation.signals;

  return (
    <svg
      className="page-schematic-svg"
      viewBox="0 0 1000 950"
      role="img"
      aria-label={`Sơ đồ mạch trang ${page.titleText}`}
    >
      {/* Page 0: COVER */}
      {page.id === 'cover' && (
        <>
          <g className="cover-typography" fontFamily="'Source Code Pro', monospace">
            <text
              x="62"
              y="128"
              fontSize="74"
              fontWeight="800"
              letterSpacing="2"
              fill="#72B4D8"
            >
              COMPUTER
            </text>
            <text
              x="62"
              y="214"
              fontSize="74"
              fontWeight="800"
              letterSpacing="2"
              fill="#72B4D8"
            >
              ENGINEERING
            </text>
            <text
              x="62"
              y="302"
              fontSize="74"
              fontWeight="800"
              letterSpacing="2"
              fill="#CE2227"
            >
              FOR BABIES
            </text>
            <text
              x="928"
              y="894"
              textAnchor="end"
              fontSize="37"
              fontWeight="600"
              letterSpacing="1"
              fill="#72B4D8"
            >
              Chase Roberts
            </text>
          </g>

          <g
            fill="none"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Input from Yellow Button */}
            <line
              x1="344"
              y1="515"
              x2="390"
              y2="515"
              style={wireStyle(s.yellowIn)}
            />
            {/* First NOT Gate */}
            <polygon
              points="390,452 390,578 498,515"
              stroke={baseStroke}
              fill={page.bgColor}
            />
            <circle
              cx="517"
              cy="515"
              r="17"
              stroke={baseStroke}
              fill={page.bgColor}
            />
            {/* Step-up wire between inverters */}
            <polyline
              points="535,515 576,515 576,448 618,448"
              style={wireStyle(s.not1Out)}
            />
            {/* Second NOT Gate */}
            <polygon
              points="618,385 618,511 726,448"
              stroke={baseStroke}
              fill={page.bgColor}
            />
            <circle
              cx="745"
              cy="448"
              r="17"
              stroke={baseStroke}
              fill={page.bgColor}
            />
            {/* Output to LED */}
            <line
              x1="763"
              y1="448"
              x2="841"
              y2="448"
              style={wireStyle(s.output)}
            />
          </g>
          <GroundSymbol stroke={baseStroke} />
        </>
      )}

      {/* Page 1: WIRE */}
      {page.id === 'wire' && (
        <>
          <g
            fill="none"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline
              points="344,515 612,515 612,448 841,448"
              style={wireStyle(s.output)}
            />
          </g>
          <GroundSymbol stroke={baseStroke} />
          <text
            x="555"
            y="822"
            textAnchor="middle"
            fontFamily="'Source Code Pro', monospace"
            fontSize="106"
            fontWeight="800"
            letterSpacing="10"
            fill={page.titleColor}
          >
            WIRE
          </text>
        </>
      )}

      {/* Page 2: NOT */}
      {page.id === 'not' && (
        <>
          <g
            fill="none"
            strokeWidth="8.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline
              points="344,515 470,515 470,448 556,448"
              style={wireStyle(s.yellowIn)}
            />
            <polygon
              points="556,368 556,528 704,448"
              stroke={baseStroke}
              fill="rgba(34, 203, 230, 0.75)"
            />
            <circle
              cx="726"
              cy="448"
              r="20"
              stroke={baseStroke}
              fill="rgba(34, 203, 230, 0.9)"
            />
            <line
              x1="747"
              y1="448"
              x2="841"
              y2="448"
              style={wireStyle(s.output)}
            />
          </g>
          <GroundSymbol stroke={baseStroke} />
          <text
            x="555"
            y="822"
            textAnchor="middle"
            fontFamily="'Source Code Pro', monospace"
            fontSize="106"
            fontWeight="800"
            letterSpacing="10"
            fill={page.titleColor}
          >
            NOT
          </text>
        </>
      )}

      {/* Page 3: OR */}
      {page.id === 'or' && (
        <>
          <g
            fill="none"
            strokeWidth="8.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline
              points="344,205 424,205 424,392 536,392"
              style={wireStyle(s.redIn)}
            />
            <line
              x1="344"
              y1="515"
              x2="532"
              y2="515"
              style={wireStyle(s.yellowIn)}
            />
            <path
              d="M 512 360 Q 568 448 512 536 Q 638 536 710 448 Q 638 360 512 360 Z"
              stroke={baseStroke}
              fill={page.bgColor}
            />
            <line
              x1="710"
              y1="448"
              x2="841"
              y2="448"
              style={wireStyle(s.output)}
            />
          </g>
          <GroundSymbol stroke={baseStroke} />
          <text
            x="545"
            y="822"
            textAnchor="middle"
            fontFamily="'Source Code Pro', monospace"
            fontSize="108"
            fontWeight="800"
            letterSpacing="10"
            fill={page.titleColor}
          >
            OR
          </text>
        </>
      )}

      {/* Page 4: AND */}
      {page.id === 'and' && (
        <>
          <g
            fill="none"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline
              points="344,205 424,205 424,392 524,392"
              style={wireStyle(s.redIn)}
            />
            <line
              x1="344"
              y1="515"
              x2="524"
              y2="515"
              style={wireStyle(s.yellowIn)}
            />
            <path
              d="M 524 360 H 618 A 88 88 0 0 1 618 536 H 524 Z"
              stroke={baseStroke}
              fill="rgba(255, 221, 0, 0.85)"
            />
            <line
              x1="706"
              y1="448"
              x2="841"
              y2="448"
              style={wireStyle(s.output)}
            />
          </g>
          <GroundSymbol stroke={baseStroke} />
          <text
            x="545"
            y="822"
            textAnchor="middle"
            fontFamily="'Source Code Pro', monospace"
            fontSize="106"
            fontWeight="800"
            letterSpacing="10"
            fill={page.titleColor}
          >
            AND
          </text>
        </>
      )}

      {/* Page 5: XOR */}
      {page.id === 'xor' && (
        <>
          <g
            fill="none"
            strokeWidth="8.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline
              points="344,205 424,205 424,392 512,392"
              style={wireStyle(s.redIn)}
            />
            <line
              x1="344"
              y1="515"
              x2="510"
              y2="515"
              style={wireStyle(s.yellowIn)}
            />
            {/* Exclusive-OR outer shield curve */}
            <path
              d="M 492 360 Q 548 448 492 536"
              stroke={baseStroke}
              fill="none"
            />
            <path
              d="M 520 360 Q 576 448 520 536 Q 642 536 714 448 Q 642 360 520 360 Z"
              stroke={baseStroke}
              fill="rgba(30, 158, 43, 0.72)"
            />
            <line
              x1="714"
              y1="448"
              x2="841"
              y2="448"
              style={wireStyle(s.output)}
            />
          </g>
          <GroundSymbol stroke={baseStroke} />
          <text
            x="545"
            y="822"
            textAnchor="middle"
            fontFamily="'Source Code Pro', monospace"
            fontSize="106"
            fontWeight="800"
            letterSpacing="10"
            fill={page.titleColor}
          >
            XOR
          </text>
        </>
      )}

      {/* Page 6: LATCH */}
      {page.id === 'latch' && (
        <>
          <g
            fontFamily="'Source Code Pro', monospace"
            fontWeight="700"
            fontSize="33"
            letterSpacing="2"
            fill="#FFC719"
          >
            <text x="140" y="354">
              RESET
            </text>
            <text x="164" y="666">
              SET
            </text>
          </g>

          <g
            fill="none"
            strokeWidth="6.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* RESET -> NOT gate */}
            <line
              x1="344"
              y1="205"
              x2="384"
              y2="205"
              style={wireStyle(s.redIn)}
            />
            <polygon
              points="384,166 384,244 452,205"
              stroke={baseStroke}
              fill={page.bgColor}
            />
            <circle
              cx="465"
              cy="205"
              r="11.5"
              stroke={baseStroke}
              fill={page.bgColor}
            />

            {/* NOT output -> bottom input of AND gate */}
            <polyline
              points="477,205 504,205 504,414 570,414"
              style={wireStyle(s.notResetOut)}
            />

            {/* Feedback loop from OR output -> top input of AND gate */}
            <polyline
              points="814,448 814,310 536,310 536,364 570,364"
              style={wireStyle(s.feedbackQ)}
            />

            {/* AND Gate */}
            <path
              d="M 570 342 H 628 A 46 46 0 0 1 628 434 H 570 Z"
              stroke={baseStroke}
              fill={page.bgColor}
            />

            {/* AND output -> top input of OR gate */}
            <polyline
              points="674,388 696,388 696,426 724,426"
              style={wireStyle(s.andOut)}
            />

            {/* SET (Yellow) -> bottom input of OR gate */}
            <polyline
              points="344,515 554,515 554,474 724,474"
              style={wireStyle(s.yellowIn)}
            />

            {/* OR Gate */}
            <path
              d="M 710 404 Q 740 449 710 494 Q 768 494 804 448 Q 768 404 710 404 Z"
              stroke={baseStroke}
              fill={page.bgColor}
            />

            {/* OR output -> LED */}
            <line
              x1="804"
              y1="448"
              x2="841"
              y2="448"
              style={wireStyle(s.output)}
            />
          </g>

          <GroundSymbol stroke={baseStroke} />
          <text
            x="575"
            y="822"
            textAnchor="middle"
            fontFamily="'Source Code Pro', monospace"
            fontSize="102"
            fontWeight="800"
            letterSpacing="10"
            fill={page.titleColor}
          >
            LATCH
          </text>
        </>
      )}
    </svg>
  );
};
