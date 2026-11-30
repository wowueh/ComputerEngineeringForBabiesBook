import assert from 'node:assert/strict';
import {
  BOOK_PAGES,
  evaluatePageCircuit,
  getTruthTable,
} from '../src/books/computer-engineering-for-babies/logicEngine.ts';

console.log('Running Computer Engineering for Babies circuit unit tests...');

assert.equal(BOOK_PAGES.length, 7, 'Must have Cover + 6 logic pages');

// 1. Cover: Double Inverter !(!Y) = Y
assert.equal(evaluatePageCircuit('cover', false, false, false).ledOn, false);
assert.equal(evaluatePageCircuit('cover', false, true, false).ledOn, true);

// 2. WIRE: Y
assert.equal(evaluatePageCircuit('wire', false, false, false).ledOn, false);
assert.equal(evaluatePageCircuit('wire', false, true, false).ledOn, true);

// 3. NOT: !Y (LED ON by default when unpressed!)
assert.equal(evaluatePageCircuit('not', false, false, false).ledOn, true);
assert.equal(evaluatePageCircuit('not', false, true, false).ledOn, false);

// 4. OR: R || Y
assert.equal(evaluatePageCircuit('or', false, false, false).ledOn, false);
assert.equal(evaluatePageCircuit('or', true, false, false).ledOn, true);
assert.equal(evaluatePageCircuit('or', false, true, false).ledOn, true);
assert.equal(evaluatePageCircuit('or', true, true, false).ledOn, true);

// 5. AND: R && Y
assert.equal(evaluatePageCircuit('and', false, false, false).ledOn, false);
assert.equal(evaluatePageCircuit('and', true, false, false).ledOn, false);
assert.equal(evaluatePageCircuit('and', false, true, false).ledOn, false);
assert.equal(evaluatePageCircuit('and', true, true, false).ledOn, true);

// 6. XOR: R !== Y
assert.equal(evaluatePageCircuit('xor', false, false, false).ledOn, false);
assert.equal(evaluatePageCircuit('xor', true, false, false).ledOn, true);
assert.equal(evaluatePageCircuit('xor', false, true, false).ledOn, true);
assert.equal(evaluatePageCircuit('xor', true, true, false).ledOn, false);

// 7. SR LATCH: Q_next = (Q && !RESET) || SET
let q = false;
// Idle (0,0) -> stays 0
q = evaluatePageCircuit('latch', false, false, q).nextLatchQ;
assert.equal(q, false);
// Press SET (R=0, S=1) -> latches to 1
q = evaluatePageCircuit('latch', false, true, q).nextLatchQ;
assert.equal(q, true);
// Release SET (R=0, S=0) -> REMEMBERS 1!
q = evaluatePageCircuit('latch', false, false, q).nextLatchQ;
assert.equal(q, true);
// Press RESET (R=1, S=0) -> clears to 0
q = evaluatePageCircuit('latch', true, false, q).nextLatchQ;
assert.equal(q, false);
// Release RESET (R=0, S=0) -> stays 0
q = evaluatePageCircuit('latch', false, false, q).nextLatchQ;
assert.equal(q, false);

// Truth table active row check
const xorTable = getTruthTable('xor', true, false, false);
assert.equal(xorTable.rows.filter((r) => r.isActive).length, 1);

console.log('✅ All 7 pages Boolean & SR Latch truth-table assertions passed!');
