/* Decodes and runs the few ARM64 instructions rustc emits for the search in
   data/search-levels.js. 64-bit registers hold plain numbers: every value in
   that program is a small index or a u32. */

const reg = (word, at) => (word >>> at) & 31;
const signed = (value, bits) => (value << (32 - bits)) >> (32 - bits);

const CONDITIONS = {
  0: (f) => f.zero,
  2: (f) => f.carry,
  3: (f) => !f.carry,
};

function execute(word, m) {
  const { x, flags } = m;
  const d = reg(word, 0);
  const n = reg(word, 5);
  const o = reg(word, 16);
  const is = (mask, bits) => (word & mask) >>> 0 === bits;
  const jump = () => {
    m.pc += signed((word >>> 5) & 0x7ffff, 19) * 4;
  };
  const condition = (code) => {
    const test = CONDITIONS[code];
    if (!test) throw new Error(`Unsupported condition ${code}`);
    return test(flags);
  };

  if (is(0xffffffff, 0xd65f03c0)) {
    m.done = true;
    return;
  } // ret
  if (is(0xff000000, 0xb4000000) && x[d] === 0) return jump(); // cbz, taken
  if (is(0xff000010, 0x54000000) && condition(word & 15)) return jump(); // b.cond, taken

  if (is(0xff000000, 0xb4000000) || is(0xff000010, 0x54000000)) {
    /* not taken */
  } else if (is(0xffe0ffe0, 0xaa0003e0))
    x[d] = x[o]; // mov register
  else if (is(0xffe00000, 0xd2800000))
    x[d] = (word >>> 5) & 0xffff; // mov #imm
  else if (is(0xffe00000, 0x12800000))
    x[d] = ~((word >>> 5) & 0xffff) >>> 0; // mov w, #-imm
  else if (is(0xffe0fc00, 0xcb000000))
    x[d] = x[n] - x[o]; // sub
  else if (is(0xffe00000, 0x8b400000))
    x[d] = x[n] + (x[o] >>> ((word >>> 10) & 63)); // add, lsr
  else if (is(0x7fe0fc1f, 0x6b00001f)) {
    // cmp
    flags.zero = x[n] === x[o];
    flags.carry = x[n] >= x[o];
  } else if (is(0xffe0fc00, 0xb8607800))
    x[d] = m.memory[(x[n] + x[o] * 4) / 4]; // ldr w, lsl #2
  else if (is(0xffe00c00, 0x9a800000))
    x[d] = condition((word >>> 12) & 15) ? x[n] : x[o]; // csel
  else if (is(0xffe00c00, 0x9a800400))
    x[d] = condition((word >>> 12) & 15) ? x[n] : x[o] + 1; // csinc
  else throw new Error(`Unsupported instruction ${word.toString(16)}`);
  m.pc += 4;
}

/* The source statement each address belongs to. */
const statement = (pc) =>
  pc < 0x10
    ? "setup"
    : pc < 0x18
      ? "mid"
      : pc < 0x24
        ? "read"
        : pc < 0x2c
          ? "equal"
          : pc < 0x34
            ? "narrow"
            : pc < 0x3c
              ? "loop"
              : "return";

/* Runs the program and returns one step per source statement, with the
   addresses it executed and the variables afterwards. */
export function traceSearch(rows, values, target) {
  const words = new Map(
    rows.map(([offset, bytes]) => [offset, parseInt(bytes, 16)]),
  );
  const m = {
    pc: 0,
    done: false,
    memory: values,
    flags: {},
    x: new Array(32).fill(0),
  };
  m.x[1] = values.length;
  m.x[2] = target;

  const steps = [];
  let executed = 0;
  while (!m.done) {
    const at = statement(m.pc);
    const addresses = [];
    while (!m.done && statement(m.pc) === at) {
      if (++executed > 1000) throw new Error("Program did not return");
      addresses.push(m.pc);
      const word = words.get(m.pc);
      if (word === undefined) throw new Error(`No instruction at ${m.pc}`);
      execute(word, m);
    }
    const before = steps.at(-1);
    const step = {
      statement: at,
      addresses,
      executed,
      lo: m.x[9],
      hi: m.x[10],
      mid: null,
      value: null,
    };
    if (["mid", "read", "equal", "narrow"].includes(at)) step.mid = m.x[0];
    if (["read", "equal", "narrow"].includes(at)) step.value = m.x[11];
    if (at === "narrow")
      step.statement = step.lo > before.lo ? "less" : "greater";
    if (at === "return") {
      step.result = m.x[0] | 0;
      step.statement = step.result < 0 ? "missing" : "found";
      if (step.result >= 0) {
        step.mid = before.mid;
        step.value = before.value;
      }
    }
    steps.push(step);
  }
  return steps;
}
