/* One binary search at two levels per language. Every row is tool output, not
   hand-written: rustc 1.98.1 (opt-level 2, aarch64), Node 24.17 --print-bytecode
   and Python 3.15 dis. Rows are [offset, bytes, text, source line];
   the optimiser blurs lines in Rust, so its rows are matched by address. */

export const VALUES = [3, 8, 15, 21, 29, 34, 43, 58, 62, 71, 86, 97];

export const LEVELS = {
  rust: {
    label: "Rust",
    output: "ARM64 machine code",
    origin:
      "Compiled by rustc 1.98 for ARM64. This page runs these exact bytes in a small interpreter.",
    registers: { lo: "x9", hi: "x10", mid: "x0", value: "w11" },
    source: `fn search(list: &[u32], target: u32) -> i32 {
    let mut lo = 0;
    let mut hi = list.len();
    while lo < hi {
        let mid = lo + (hi - lo) / 2;
        let value = list[mid];
        if value == target {
            return mid as i32;
        }
        if value < target {
            lo = mid + 1;
        } else {
            hi = mid;
        }
    }
    -1
}`,
    lines: {
      setup: [2, 3, 4],
      mid: [5],
      read: [6],
      equal: [7],
      found: [8],
      less: [10, 11, 12, 13, 14],
      greater: [10, 11, 12, 13, 14],
      loop: [4],
      missing: [16],
    },
    rows: [
      [0, "b40001e1", "cbz x1, 0x3c"],
      [4, "aa0003e8", "mov x8, x0"],
      [8, "d2800009", "mov x9, #0x0"],
      [12, "aa0103ea", "mov x10, x1"],
      [16, "cb09014b", "sub x11, x10, x9"],
      [20, "8b4b0520", "add x0, x9, x11, lsr #1"],
      [24, "eb01001f", "cmp x0, x1"],
      [28, "54000142", "b.hs 0x44"],
      [32, "b860790b", "ldr w11, [x8, x0, lsl #2]"],
      [36, "6b02017f", "cmp w11, w2"],
      [40, "540000c0", "b.eq 0x40"],
      [44, "9a80314a", "csel x10, x10, x0, lo"],
      [48, "9a802529", "csinc x9, x9, x0, hs"],
      [52, "eb0a013f", "cmp x9, x10"],
      [56, "54fffec3", "b.lo 0x10"],
      [60, "12800000", "mov w0, #-0x1"],
      [64, "d65f03c0", "ret"],
    ],
  },
  javascript: {
    label: "JavaScript",
    output: "V8 bytecode",
    origin: "Printed by Node 24 with --print-bytecode.",
    registers: { lo: "r0", hi: "r1", mid: "r2", value: "r3" },
    source: `function search(list, target) {
  let lo = 0;
  let hi = list.length;
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    const value = list[mid];
    if (value === target) {
      return mid;
    }
    if (value < target) {
      lo = mid + 1;
    } else {
      hi = mid;
    }
  }
  return -1;
}`,
    lines: {
      setup: [2, 3, 4],
      mid: [5],
      read: [6],
      equal: [7],
      found: [8],
      less: [10, 11],
      greater: [10, 13],
      loop: [4],
      missing: [16],
    },
    rows: [
      [0, "0c", "LdaZero", 2],
      [1, "ce", "Star0", 2],
      [2, "33 03 00 00", "GetNamedProperty a0, [0], [0]", 3],
      [6, "cd", "Star1", 3],
      [7, "0b f8", "Ldar r1", 4],
      [9, "75 f9 02", "TestLessThan r0, [2]", 4],
      [12, "a3 36", "JumpIfFalse to 66", 4],
      [14, "0b f9", "Ldar r0", 5],
      [16, "40 f8 05", "Sub r1, [5]", 5],
      [19, "55 01 04", "ShiftRightSmi [1], [4]", 5],
      [22, "3f f9 03", "Add r0, [3]", 5],
      [25, "cc", "Star2", 5],
      [26, "0b f7", "Ldar r2", 6],
      [28, "35 03 06", "GetKeyedProperty a0, [6]", 6],
      [31, "cb", "Star3", 6],
      [32, "0b 04", "Ldar a1", 7],
      [34, "74 f6 08", "TestEqualStrict r3, [8]", 7],
      [37, "a3 05", "JumpIfFalse to 42", 7],
      [39, "0b f7", "Ldar r2", 8],
      [41, "b3", "Return", 8],
      [42, "0b 04", "Ldar a1", 10],
      [44, "75 f6 09", "TestLessThan r3, [9]", 10],
      [47, "a3 0a", "JumpIfFalse to 57", 10],
      [49, "0b f7", "Ldar r2", 11],
      [51, "4b 01 0a", "AddSmi [1], [10]", 11],
      [54, "ce", "Star0", 11],
      [55, "93 07", "Jump to 62", 11],
      [57, "1b f7 f8", "Mov r2, r1", 13],
      [60, "0b f8", "Ldar r1", 13],
      [62, "92 37 00 0b", "JumpLoop to 7", 4],
      [66, "0d ff", "LdaSmi [-1]", 16],
      [68, "b3", "Return", 16],
    ],
  },
  python: {
    label: "Python",
    output: "CPython bytecode",
    origin: "Printed by the dis module in Python 3.15.",
    registers: {},
    source: `def search(values, target):
    lo = 0
    hi = len(values)
    while lo < hi:
        mid = lo + (hi - lo) // 2
        value = values[mid]
        if value == target:
            return mid
        if value < target:
            lo = mid + 1
        else:
            hi = mid
    return -1`,
    lines: {
      setup: [2, 3, 4],
      mid: [5],
      read: [6],
      equal: [7],
      found: [8],
      less: [9, 10],
      greater: [9, 12],
      loop: [4],
      missing: [13],
    },
    rows: [
      [0, "80 00", "RESUME", 1],
      [4, "5d 00", "LOAD_SMALL_INT 0", 2],
      [6, "6f 02", "STORE_FAST lo", 2],
      [8, "5b 01", "LOAD_GLOBAL len + NULL", 3],
      [18, "55 00", "LOAD_FAST_BORROW values", 3],
      [20, "32 01", "CALL 1", 3],
      [28, "6f 03", "STORE_FAST hi", 3],
      [30, "56 23", "LOAD_FAST_BORROW_LOAD_FAST_BORROW lo, hi", 4],
      [32, "36 12", "COMPARE_OP bool(<)", 4],
      [36, "63 3c", "POP_JUMP_IF_FALSE to 160", 4],
      [40, "1a 00", "NOT_TAKEN", 4],
      [42, "56 23", "LOAD_FAST_BORROW_LOAD_FAST_BORROW lo, hi", 5],
      [44, "55 02", "LOAD_FAST_BORROW lo", 5],
      [46, "2a 0a", "BINARY_OP -", 5],
      [58, "5d 02", "LOAD_SMALL_INT 2", 5],
      [60, "2a 02", "BINARY_OP //", 5],
      [72, "2a 00", "BINARY_OP +", 5],
      [84, "6f 04", "STORE_FAST mid", 5],
      [86, "56 04", "LOAD_FAST_BORROW_LOAD_FAST_BORROW values, mid", 6],
      [88, "2a 1a", "BINARY_OP []", 6],
      [100, "6f 05", "STORE_FAST value", 6],
      [102, "56 51", "LOAD_FAST_BORROW_LOAD_FAST_BORROW value, target", 7],
      [104, "36 58", "COMPARE_OP bool(==)", 7],
      [108, "63 03", "POP_JUMP_IF_FALSE to 118", 7],
      [112, "1a 00", "NOT_TAKEN", 7],
      [114, "55 04", "LOAD_FAST_BORROW mid", 8],
      [116, "21 00", "RETURN_VALUE", 8],
      [118, "56 51", "LOAD_FAST_BORROW_LOAD_FAST_BORROW value, target", 9],
      [120, "36 12", "COMPARE_OP bool(<)", 9],
      [124, "63 0c", "POP_JUMP_IF_FALSE to 152", 9],
      [128, "1a 00", "NOT_TAKEN", 9],
      [130, "55 04", "LOAD_FAST_BORROW mid", 10],
      [132, "5d 01", "LOAD_SMALL_INT 1", 10],
      [134, "2a 00", "BINARY_OP +", 10],
      [146, "6f 02", "STORE_FAST lo", 10],
      [148, "4a 3d", "JUMP_BACKWARD to 30", 10],
      [152, "53 04", "LOAD_FAST mid", 12],
      [154, "6f 03", "STORE_FAST hi", 12],
      [156, "4a 41", "JUMP_BACKWARD to 30", 12],
      [160, "50 0b", "LOAD_COMMON_CONSTANT -1", 13],
      [162, "21 00", "RETURN_VALUE", 13],
    ],
  },
};
