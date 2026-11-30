import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import {
  BOOK_PAGES,
  evaluatePageCircuit,
  type PageDefinition,
} from './logicEngine';
import { PageBackgroundPattern } from './Patterns';
import { PageSchematic } from './Schematics';
import { LearningDrawer } from './LearningDrawer';
import './BookSimulator.css';

interface BookSimulatorProps {
  onBackToShelf: () => void;
}

type InputMode = 'momentary' | 'toggle';

/**
 * Generates an inline SVG mask data-URI in 1000x950 space so die-cut circular holes
 * scale seamlessly across every viewport without flattening parent preserve-3d.
 */
function buildCutoutMaskUrl(
  face: 'front' | 'back',
  hasTopHole: boolean,
  hasLedHole: boolean
): string {
  const cxBtn = face === 'front' ? 240 : 760;
  const cxLed = face === 'front' ? 875 : 125;
  const circles: string[] = [
    `<circle cx='${cxBtn}' cy='515' r='104' fill='black'/>`,
  ];
  if (hasTopHole) {
    circles.push(`<circle cx='${cxBtn}' cy='205' r='104' fill='black'/>`);
  }
  if (hasLedHole) {
    circles.push(`<circle cx='${cxLed}' cy='448' r='34' fill='black'/>`);
  }
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1000 950' preserveAspectRatio='none'><defs><mask id='m'><rect width='1000' height='950' fill='white'/>${circles.join('')}</mask></defs><rect width='1000' height='950' fill='black' mask='url(#m)'/></svg>`;
  return `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`;
}

const MASKS = {
  front1Btn: buildCutoutMaskUrl('front', false, true),
  front2Btn: buildCutoutMaskUrl('front', true, true),
  back1Btn: buildCutoutMaskUrl('back', false, false),
  back2Btn: buildCutoutMaskUrl('back', true, false),
};

function CutoutBevelRings({
  face,
  hasTopHole,
  rimColor,
}: {
  face: 'front' | 'back';
  hasTopHole: boolean;
  rimColor: string;
}) {
  const cxBtn = face === 'front' ? 240 : 760;
  return (
    <svg
      className="cutout-rim-svg"
      viewBox="0 0 1000 950"
      aria-hidden="true"
    >
      <circle
        cx={cxBtn}
        cy="515"
        r="105.5"
        fill="none"
        stroke={rimColor}
        strokeWidth="5"
      />
      {hasTopHole && (
        <circle
          cx={cxBtn}
          cy="205"
          r="105.5"
          fill="none"
          stroke={rimColor}
          strokeWidth="5"
        />
      )}
      {face === 'front' && (
        <circle
          cx="875"
          cy="448"
          r="35.2"
          fill="none"
          stroke={rimColor}
          strokeWidth="4"
        />
      )}
    </svg>
  );
}

export const BookSimulator: React.FC<BookSimulatorProps> = ({
  onBackToShelf,
}) => {
  const [pageIndex, setPageIndex] = useState<number>(0);
  const [animatingSheet, setAnimatingSheet] = useState<number | null>(null);
  const [inputMode, setInputMode] = useState<InputMode>('momentary');
  const [soundOn, setSoundOn] = useState<boolean>(() => soundEngine.isEnabled());
  const [showSignalFlow, setShowSignalFlow] = useState<boolean>(false);
  const [showLearningDrawer, setShowLearningDrawer] = useState<boolean>(false);

  // Active button states from multiple input channels (multi-touch pointers, keyboard, pin/toggle)
  const [redPointers, setRedPointers] = useState<number>(0);
  const [yellowPointers, setYellowPointers] = useState<number>(0);
  const [redKeyHeld, setRedKeyHeld] = useState<boolean>(false);
  const [yellowKeyHeld, setYellowKeyHeld] = useState<boolean>(false);
  const [redPinned, setRedPinned] = useState<boolean>(false);
  const [yellowPinned, setYellowPinned] = useState<boolean>(false);

  // 1-bit SR Latch state Q
  const [latchQ, setLatchQ] = useState<boolean>(false);

  const redPointerSet = useRef<Set<number>>(new Set());
  const yellowPointerSet = useRef<Set<number>>(new Set());
  const flipTimerRef = useRef<number | null>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  const currentPage: PageDefinition = BOOK_PAGES[pageIndex];

  const rawRedPressed = redPointers > 0 || redKeyHeld || redPinned;
  const redActive = currentPage.hasRedButton ? rawRedPressed : false;
  const yellowActive = yellowPointers > 0 || yellowKeyHeld || yellowPinned;

  // Evaluate combinational + sequential (Latch) output
  const evaluation = useMemo(
    () =>
      evaluatePageCircuit(
        currentPage.id,
        redActive,
        yellowActive,
        latchQ
      ),
    [currentPage.id, redActive, yellowActive, latchQ]
  );

  // Synchronize Latch memory state Q whenever SET/RESET changes on LATCH page
  useEffect(() => {
    if (currentPage.id === 'latch' && evaluation.nextLatchQ !== latchQ) {
      setLatchQ(evaluation.nextLatchQ);
    }
  }, [currentPage.id, evaluation.nextLatchQ, latchQ]);

  const clearTemporaryHolds = useCallback(() => {
    redPointerSet.current.clear();
    yellowPointerSet.current.clear();
    setRedPointers(0);
    setYellowPointers(0);
    setRedPinned(false);
    setYellowPinned(false);
  }, []);

  const goToPage = useCallback(
    (targetIdx: number) => {
      const clamped = Math.max(0, Math.min(BOOK_PAGES.length - 1, targetIdx));
      if (clamped === pageIndex) return;

      // Determine top-most moving sheet for clean Z-elevation during 3D turn
      const movingSheet = clamped > pageIndex ? clamped - 1 : clamped;
      setAnimatingSheet(movingSheet);
      if (flipTimerRef.current) {
        window.clearTimeout(flipTimerRef.current);
      }
      flipTimerRef.current = window.setTimeout(() => {
        setAnimatingSheet(null);
      }, 680);

      soundEngine.playPageFlip();
      clearTemporaryHolds();
      if (BOOK_PAGES[clamped].id === 'latch') {
        setLatchQ(false);
      }
      setPageIndex(clamped);
    },
    [pageIndex, clearTemporaryHolds]
  );

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
    };
  }, []);

  // Keyboard support: [1]/[Q]/[R] for Red, [2]/[W]/[Y] for Yellow, [ArrowLeft]/[ArrowRight] for Pages
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      const key = e.key.toLowerCase();
      if ((key === '1' || key === 'q' || key === 'r') && currentPage.hasRedButton) {
        setRedKeyHeld(true);
        soundEngine.playArcadePress('red');
      } else if (key === '2' || key === 'w' || key === 'y') {
        setYellowKeyHeld(true);
        soundEngine.playArcadePress('yellow');
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToPage(pageIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToPage(pageIndex - 1);
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (key === '1' || key === 'q' || key === 'r') {
        setRedKeyHeld((prev) => {
          if (prev) soundEngine.playArcadeRelease('red');
          return false;
        });
      } else if (key === '2' || key === 'w' || key === 'y') {
        setYellowKeyHeld((prev) => {
          if (prev) soundEngine.playArcadeRelease('yellow');
          return false;
        });
      }
    };

    const onBlur = () => {
      setRedKeyHeld(false);
      setYellowKeyHeld(false);
      redPointerSet.current.clear();
      yellowPointerSet.current.clear();
      setRedPointers(0);
      setYellowPointers(0);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, [currentPage.hasRedButton, goToPage, pageIndex]);

  // Multi-touch + Shift-click/Right-click pin + Toggle mode handlers
  const handleButtonPointerDown = (
    which: 'red' | 'yellow',
    e: React.PointerEvent<HTMLButtonElement>
  ) => {
    e.stopPropagation();
    if (which === 'red' && !currentPage.hasRedButton) return;

    // Right-click handled by onContextMenu
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    const useToggle =
      (inputMode === 'toggle' && currentPage.id !== 'latch') || e.shiftKey;

    if (useToggle) {
      if (which === 'red') {
        setRedPinned((prev) => {
          const next = !prev;
          if (next) soundEngine.playArcadePress('red');
          else soundEngine.playArcadeRelease('red');
          return next;
        });
      } else {
        setYellowPinned((prev) => {
          const next = !prev;
          if (next) soundEngine.playArcadePress('yellow');
          else soundEngine.playArcadeRelease('yellow');
          return next;
        });
      }
      return;
    }

    // Momentary press with pointer capture for reliable multi-touch
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if synthetic event
    }

    const setRef = which === 'red' ? redPointerSet : yellowPointerSet;
    const wasEmpty = setRef.current.size === 0;
    setRef.current.add(e.pointerId);

    if (which === 'red') {
      setRedPointers(setRef.current.size);
      if (wasEmpty && !redPinned) soundEngine.playArcadePress('red');
    } else {
      setYellowPointers(setRef.current.size);
      if (wasEmpty && !yellowPinned) soundEngine.playArcadePress('yellow');
    }
  };

  const handleButtonPointerUpOrCancel = (
    which: 'red' | 'yellow',
    e: React.PointerEvent<HTMLButtonElement>
  ) => {
    e.stopPropagation();
    const setRef = which === 'red' ? redPointerSet : yellowPointerSet;
    if (!setRef.current.has(e.pointerId)) return;

    setRef.current.delete(e.pointerId);
    const nowEmpty = setRef.current.size === 0;

    if (which === 'red') {
      setRedPointers(setRef.current.size);
      if (nowEmpty && !redPinned) soundEngine.playArcadeRelease('red');
    } else {
      setYellowPointers(setRef.current.size);
      if (nowEmpty && !yellowPinned) soundEngine.playArcadeRelease('yellow');
    }
  };

  const handleButtonContextMenu = (
    which: 'red' | 'yellow',
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.preventDefault();
    e.stopPropagation();
    if (which === 'red' && !currentPage.hasRedButton) return;

    if (which === 'red') {
      setRedPinned((prev) => {
        const next = !prev;
        if (next) soundEngine.playArcadePress('red');
        else soundEngine.playArcadeRelease('red');
        return next;
      });
    } else {
      setYellowPinned((prev) => {
        const next = !prev;
        if (next) soundEngine.playArcadePress('yellow');
        else soundEngine.playArcadeRelease('yellow');
        return next;
      });
    }
  };

  // Native keyboard Space/Enter support on focused HTML <button>
  const handleButtonKeyDown = (
    which: 'red' | 'yellow',
    e: React.KeyboardEvent<HTMLButtonElement>
  ) => {
    if (e.repeat) return;
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      if (inputMode === 'toggle' && currentPage.id !== 'latch') {
        if (which === 'red') {
          setRedPinned((p) => {
            if (!p) soundEngine.playArcadePress('red');
            else soundEngine.playArcadeRelease('red');
            return !p;
          });
        } else {
          setYellowPinned((p) => {
            if (!p) soundEngine.playArcadePress('yellow');
            else soundEngine.playArcadeRelease('yellow');
            return !p;
          });
        }
      } else {
        if (which === 'red') {
          setRedKeyHeld(true);
          soundEngine.playArcadePress('red');
        } else {
          setYellowKeyHeld(true);
          soundEngine.playArcadePress('yellow');
        }
      }
    }
  };

  const handleButtonKeyUp = (
    which: 'red' | 'yellow',
    e: React.KeyboardEvent<HTMLButtonElement>
  ) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      if (inputMode === 'momentary' || currentPage.id === 'latch') {
        if (which === 'red') {
          setRedKeyHeld(false);
          soundEngine.playArcadeRelease('red');
        } else {
          setYellowKeyHeld(false);
          soundEngine.playArcadeRelease('yellow');
        }
      }
    }
  };

  // Horizontal swipe gesture on the book surface to flip pages
  const onBookSurfacePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    swipeStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const onBookSurfacePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!swipeStartRef.current) return;
    const dx = e.clientX - swipeStartRef.current.x;
    const dy = e.clientY - swipeStartRef.current.y;
    swipeStartRef.current = null;
    if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) goToPage(pageIndex + 1);
      else goToPage(pageIndex - 1);
    }
  };

  const toggleSound = () => {
    const next = !soundOn;
    soundEngine.setEnabled(next);
    setSoundOn(next);
    if (next) soundEngine.playArcadeRelease('yellow');
  };

  const toggleInputMode = () => {
    const next: InputMode = inputMode === 'momentary' ? 'toggle' : 'momentary';
    setInputMode(next);
    if (next === 'momentary') {
      setRedPinned(false);
      setYellowPinned(false);
    }
  };

  const sheets = BOOK_PAGES.slice(0, 6); // Sheets 0..5 flip; Page 6 (LATCH) is printed on the base board!
  const baseBoardPage = BOOK_PAGES[6];
  const baseBoardEval =
    currentPage.id === 'latch'
      ? evaluation
      : evaluatePageCircuit('latch', false, false, latchQ);

  return (
    <div className="reader-shell">
      {/* Top Bar */}
      <header className="reader-topbar">
        <div className="reader-topbar__left">
          <button
            type="button"
            className="shelf-back-btn"
            onClick={onBackToShelf}
          >
            <span aria-hidden="true">←</span>
            <span>Kệ sách</span>
          </button>
          <div className="reader-book-heading">
            <h1 className="reader-book-heading__title" lang="en">
              Computer Engineering for Babies
            </h1>
            <span className="reader-book-heading__sub">
              Trang {pageIndex + 1}/{BOOK_PAGES.length} ·{' '}
              <strong>{currentPage.shortLabel}</strong>
            </span>
          </div>
        </div>

        <div className="reader-topbar__controls" role="toolbar" aria-label="Công cụ mô phỏng">
          <button
            type="button"
            className={`tool-chip ${inputMode === 'toggle' ? 'tool-chip--active' : ''}`}
            aria-pressed={inputMode === 'toggle'}
            onClick={toggleInputMode}
          >
            <span>{inputMode === 'toggle' ? '📌 Chế độ: Khóa nút (1 chuột)' : '👆 Chế độ: Nhấn giữ'}</span>
          </button>

          <button
            type="button"
            className={`tool-chip ${showSignalFlow ? 'tool-chip--active' : ''}`}
            aria-pressed={showSignalFlow}
            onClick={() => setShowSignalFlow((v) => !v)}
          >
            <span>⚡ Dòng điện 0/1</span>
          </button>

          <button
            type="button"
            className={`tool-chip ${showLearningDrawer ? 'tool-chip--active' : ''}`}
            aria-pressed={showLearningDrawer}
            onClick={() => setShowLearningDrawer((v) => !v)}
          >
            <span>📊 Giải thích &amp; Bảng chân trị</span>
          </button>

          <button
            type="button"
            className={`tool-chip tool-chip--icon ${soundOn ? 'tool-chip--active' : ''}`}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Âm thanh cơ học: Đang bật' : 'Âm thanh cơ học: Đang tắt'}
            onClick={toggleSound}
          >
            <span aria-hidden="true">{soundOn ? '🔊' : '🔇'}</span>
          </button>
        </div>
      </header>

      {/* Main Wooden Tabletop & 3D Board Book */}
      <main id="main-content" className="wood-tabletop" tabIndex={-1}>
        <div
          className={`book-viewport ${pageIndex === 0 ? 'book-viewport--closed' : 'book-viewport--open'}`}
          onPointerDown={onBookSurfacePointerDown}
          onPointerUp={onBookSurfacePointerUp}
        >
          <div className="book-spread">
            {/* Left Page Base Shadow (only visible when book is open: pageIndex > 0) */}
            <div
              className={`left-stack-shadow ${pageIndex > 0 ? 'is-visible' : ''}`}
              aria-hidden="true"
            />

            {/* Right Fixed Base Board (Page 6: LATCH + Stationary Hardware Chassis) */}
            <div className="right-chassis">
              {/* Stacked cardboard edge depth underneath the right side */}
              <div className="right-page-thickness" aria-hidden="true" />

              {/* LATCH Surface printed on the fixed base board */}
              <div
                className="base-board-surface"
                style={{ backgroundColor: baseBoardPage.bgColor }}
              >
                <PageSchematic
                  page={baseBoardPage}
                  evaluation={baseBoardEval}
                  showSignalFlow={showSignalFlow && currentPage.id === 'latch'}
                />
              </div>

              {/* Center Book Spine Crease */}
              <div className="spine-crease" aria-hidden="true" />

              {/* Stationary Physical Hardware Layer (Red Arcade Button, Yellow Arcade Button, RGB LED) */}
              <div className="hardware-layer">
                {/* TOP RED ARCADE BUTTON at (24%, 21.58%) */}
                <div className="button-well button-well--red">
                  <button
                    type="button"
                    className={`arcade-plunger arcade-plunger--red ${
                      redActive ? 'is-pressed' : ''
                    } ${redPinned ? 'is-pinned' : ''}`}
                    disabled={!currentPage.hasRedButton}
                    aria-label={
                      currentPage.id === 'latch'
                        ? 'Nút Đỏ RESET (Phím 1)'
                        : 'Nút Arcade Đỏ (Phím 1)'
                    }
                    aria-pressed={
                      inputMode === 'toggle' ? redPinned : undefined
                    }
                    onPointerDown={(e) => handleButtonPointerDown('red', e)}
                    onPointerUp={(e) => handleButtonPointerUpOrCancel('red', e)}
                    onPointerCancel={(e) =>
                      handleButtonPointerUpOrCancel('red', e)
                    }
                    onContextMenu={(e) => handleButtonContextMenu('red', e)}
                    onKeyDown={(e) => handleButtonKeyDown('red', e)}
                    onKeyUp={(e) => handleButtonKeyUp('red', e)}
                  >
                    <span className="arcade-plunger__gloss" aria-hidden="true" />
                    {redPinned && (
                      <span className="pin-badge" aria-hidden="true">
                        📌
                      </span>
                    )}
                  </button>
                </div>

                {/* BOTTOM YELLOW ARCADE BUTTON at (24%, 54.21%) */}
                <div className="button-well button-well--yellow">
                  <button
                    type="button"
                    className={`arcade-plunger arcade-plunger--yellow ${
                      yellowActive ? 'is-pressed' : ''
                    } ${yellowPinned ? 'is-pinned' : ''}`}
                    aria-label={
                      currentPage.id === 'latch'
                        ? 'Nút Vàng SET (Phím 2)'
                        : 'Nút Arcade Vàng (Phím 2)'
                    }
                    aria-pressed={
                      inputMode === 'toggle' ? yellowPinned : undefined
                    }
                    onPointerDown={(e) => handleButtonPointerDown('yellow', e)}
                    onPointerUp={(e) =>
                      handleButtonPointerUpOrCancel('yellow', e)
                    }
                    onPointerCancel={(e) =>
                      handleButtonPointerUpOrCancel('yellow', e)
                    }
                    onContextMenu={(e) => handleButtonContextMenu('yellow', e)}
                    onKeyDown={(e) => handleButtonKeyDown('yellow', e)}
                    onKeyUp={(e) => handleButtonKeyUp('yellow', e)}
                  >
                    <span className="arcade-plunger__gloss" aria-hidden="true" />
                    {yellowPinned && (
                      <span className="pin-badge" aria-hidden="true">
                        📌
                      </span>
                    )}
                  </button>
                </div>

                {/* RGB DIFFUSED LED at (87.5%, 47.16%) */}
                <div
                  className={`led-socket ${evaluation.ledOn ? 'is-lit' : ''}`}
                  role="status"
                  aria-live="polite"
                  aria-label={
                    evaluation.ledOn ? 'Đèn LED đang sáng' : 'Đèn LED đang tắt'
                  }
                  style={
                    {
                      '--led-color': currentPage.ledColor,
                      '--led-core': currentPage.ledCoreColor,
                      '--led-halo': currentPage.ledHaloColor,
                    } as React.CSSProperties
                  }
                >
                  <div className="led-dome">
                    <span className="led-die-pins" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                  </div>
                </div>
              </div>

              {/* Ambient LED Light Spill Over the Active Page Around (87.5%, 47.16%) */}
              <div
                className={`led-page-glow ${evaluation.ledOn ? 'is-lit' : ''}`}
                aria-hidden="true"
                style={
                  {
                    '--led-halo': currentPage.ledHaloColor,
                  } as React.CSSProperties
                }
              />
            </div>

            {/* Subtle Left-Page Click Zone to Flip Back When Open */}
            {pageIndex > 0 && (
              <button
                type="button"
                className="left-page-hit-area"
                onClick={() => goToPage(pageIndex - 1)}
                aria-label={`Lật lại trang trước (${BOOK_PAGES[pageIndex - 1].shortLabel})`}
              />
            )}

            {/* 6 Flipping 3D Cardboard Sheets (Sheets 0..5) */}
            <div className="sheets-3d-stage" aria-hidden={false}>
              {sheets.map((sheetPage, idx) => {
                const isFlipped = idx < pageIndex;
                const isAnimating = animatingSheet === idx;
                const nextSpreadPage = BOOK_PAGES[idx + 1];

                // Compute exact Z-elevation so neither left stack nor right stack ever Z-fights
                const zPx = isAnimating
                  ? 32
                  : isFlipped
                    ? (idx + 1) * 2.4
                    : (7 - idx) * 2.4;
                const zIndex = isAnimating
                  ? 40
                  : isFlipped
                    ? 10 + idx
                    : 20 - idx;

                const frontMask = sheetPage.hasRedButton
                  ? MASKS.front2Btn
                  : MASKS.front1Btn;
                const backMask = sheetPage.hasRedButton
                  ? MASKS.back2Btn
                  : MASKS.back1Btn;

                const sheetEval =
                  idx === pageIndex
                    ? evaluation
                    : evaluatePageCircuit(sheetPage.id, false, false, latchQ);

                return (
                  <div
                    key={sheetPage.id}
                    className={`book-sheet ${isFlipped ? 'is-flipped' : ''} ${
                      isAnimating ? 'is-animating' : ''
                    }`}
                    style={{
                      zIndex,
                      transform: `translateZ(${zPx}px) rotateY(${
                        isFlipped ? -180 : 0
                      }deg)`,
                    }}
                  >
                    {/* FRONT FACE (Right-hand active page before flipping) */}
                    <div
                      className="sheet-face sheet-face--front"
                      style={{
                        backgroundColor: sheetPage.bgColor,
                        WebkitMaskImage: frontMask,
                        maskImage: frontMask,
                      }}
                    >
                      <PageBackgroundPattern
                        pattern={sheetPage.pattern}
                        idPrefix={`front-${sheetPage.id}`}
                      />
                      <PageSchematic
                        page={sheetPage}
                        evaluation={sheetEval}
                        showSignalFlow={showSignalFlow && idx === pageIndex}
                      />
                      <CutoutBevelRings
                        face="front"
                        hasTopHole={sheetPage.hasRedButton}
                        rimColor="rgba(0, 0, 0, 0.28)"
                      />
                      <div className="sheet-spine-shading" aria-hidden="true" />
                    </div>

                    {/* BACK FACE (Left-hand spread page after flipping -180deg) */}
                    <div
                      className="sheet-face sheet-face--back"
                      aria-hidden="true"
                      style={{
                        backgroundColor:
                          nextSpreadPage.leftPageBg || nextSpreadPage.bgColor,
                        WebkitMaskImage: backMask,
                        maskImage: backMask,
                      }}
                    >
                      <PageBackgroundPattern
                        pattern={nextSpreadPage.pattern}
                        idPrefix={`back-${sheetPage.id}`}
                      />
                      {idx === 0 && (
                        <span className="edition-year-stamp" lang="en">
                          2025
                        </span>
                      )}
                      <CutoutBevelRings
                        face="back"
                        hasTopHole={sheetPage.hasRedButton}
                        rimColor="rgba(0, 0, 0, 0.32)"
                      />
                      <div
                        className="sheet-spine-shading sheet-spine-shading--back"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Page Selector & Keyboard/Multi-touch Guide */}
        <nav className="page-dock" aria-label="Chọn trang trong sách">
          <button
            type="button"
            className="dock-arrow-btn"
            disabled={pageIndex === 0}
            onClick={() => goToPage(pageIndex - 1)}
            aria-label="Trang trước"
          >
            ←
          </button>

          <div className="dock-tabs">
            {BOOK_PAGES.map((p) => {
              const active = p.index === pageIndex;
              return (
                <button
                  key={p.id}
                  type="button"
                  className={`dock-tab ${active ? 'dock-tab--active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => goToPage(p.index)}
                >
                  <span
                    className="dock-tab__swatch"
                    style={{ backgroundColor: p.bgColor }}
                    aria-hidden="true"
                  />
                  <span lang={p.index === 0 ? 'vi' : 'en'}>{p.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="dock-arrow-btn"
            disabled={pageIndex === BOOK_PAGES.length - 1}
            onClick={() => goToPage(pageIndex + 1)}
            aria-label="Trang tiếp theo"
          >
            →
          </button>
        </nav>

        <p className="interaction-hint">
          {currentPage.hasRedButton ? (
            <>
              💡 <strong>Mẹo bấm 2 nút cùng lúc:</strong> Chạm 2 ngón tay trên điện thoại/iPad, giữ
              phím <kbd>1</kbd> + <kbd>2</kbd> trên bàn phím, hoặc <kbd>Shift + Click</kbd> /{' '}
              <kbd>Chuột phải</kbd> (hay bật <em>Khóa nút</em>) để giữ một nút.
            </>
          ) : (
            <>
              💡 Nhấn giữ <strong>Nút Vàng</strong> (hoặc phím <kbd>2</kbd>) để kiểm tra mạch{' '}
              <strong lang="en">{currentPage.shortLabel}</strong> · Vuốt ngang hoặc bấm{' '}
              <kbd>←</kbd> <kbd>→</kbd> để lật trang.
            </>
          )}
        </p>

        {showLearningDrawer && (
          <LearningDrawer
            page={currentPage}
            redActive={redActive}
            yellowActive={yellowActive}
            latchQ={latchQ}
          />
        )}
      </main>
    </div>
  );
};
