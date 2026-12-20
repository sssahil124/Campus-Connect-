// Ground-floor geometry traced from the hand-drawn sketch (ground_floor_map_clean.jpg, 1810 x 2048 px).
// All numbers below are sketch pixels, converted to map units (100 units = sketch width).
// Room NAMES, INFO and QR codes stay in the database; this file only holds the building shape.
const K = 100 / 1810;
const u = (n) => +(n * K).toFixed(2);
const R = (x1, y1, x2, y2) => ({ x: u(x1), y: u(y1), w: u(x2 - x1), h: u(y2 - y1) });
const W = (x1, y1, x2, y2, t) => ({ x1: u(x1), y1: u(y1), x2: u(x2), y2: u(y2), t }); // t: full | low

export const ground = {
  w: 100, h: u(2048),
  // location id -> outline. Rooms not listed here (Rooms 34-41, cut off in the sketch) are drawn dashed from their database position.
  rooms: {
    quad: R(318, 835, 1668, 1565), pond: R(553, 272, 1533, 590),
    r1: R(692, 95, 825, 270), r2: R(508, 95, 692, 180), r3: R(300, 95, 508, 180),
    r4: R(143, 100, 300, 283), r5: R(140, 283, 298, 462), r7: R(140, 462, 298, 625), r8: R(345, 475, 485, 625),
    r11: R(348, 625, 558, 770), r12: R(135, 625, 295, 762), r13: R(130, 762, 262, 932), r14: R(130, 932, 262, 1135),
    r15: R(128, 1135, 262, 1300), r16: R(128, 1300, 262, 1470), r17: R(125, 1470, 262, 1600), r18: R(125, 1600, 262, 1760),
    r19: R(262, 1670, 375, 1758), r20: R(375, 1620, 500, 1760), r23: R(388, 1882, 510, 1965), r24: R(563, 1882, 705, 1965),
    r25: R(692, 1838, 812, 1882), r21: R(568, 1560, 772, 1630), r22: R(568, 1630, 772, 1700), r26: R(1225, 1635, 1397, 1710),
    r27: R(1250, 1890, 1400, 1957), r32: R(1452, 1628, 1600, 1840), r33: R(1600, 1725, 1755, 1840), r42: R(1460, 622, 1650, 795), r41: R(1650, 628, 1810, 720),
    "wl-g": R(612, 622, 800, 677), "wl-b": R(612, 722, 800, 780), "wr-g": R(1265, 620, 1410, 677), "wr-b": R(1265, 730, 1410, 795),
    office: R(772, 1632, 1225, 1700), entrance: R(880, 1765, 1095, 1970), ganesh: R(1100, 1832, 1150, 1885),
    "lift-bl": R(810, 1705, 880, 1760), "lift-br": R(1090, 1710, 1155, 1765), "stairs-bl": R(445, 1822, 510, 1882),
    "stairs-br": R(1455, 1840, 1505, 1895), stage: R(1385, 1080, 1600, 1320), "lift-r": R(1612, 1130, 1665, 1180),
    "stairs-r": R(1600, 1228, 1660, 1315), "lift-l": R(318, 1083, 382, 1133), "stairs-l": R(318, 1195, 392, 1300),
  },
  // Provenance. Rooms in `rooms` are traced from the sketch, except `partial` ones (only part of the room is on the photo).
  // Rooms 34-40 are NOT traced: the photo cuts them off and their numbers are unreadable. Their column edge (x = 1750 px) is
  // traced; their vertical position and height are inherited from older database coordinates. Shown grey and dashed.
  partial: ["r41"],
  rightWing: ["r34", "r35", "r36", "r37", "r38", "r39", "r40"],
  // Cross-marked spaces: open-to-sky ventilation shafts (walkable on the ground floor, open void on upper floors).
  shafts: [R(612, 677, 800, 722), R(1265, 677, 1410, 730), R(318, 1133, 368, 1195), R(1615, 1180, 1665, 1228),
    R(570, 1700, 810, 1765), R(1160, 1712, 1392, 1768), R(378, 1760, 500, 1822)],
  // Walkable corridors (approximate: the sketch does not outline them).
  corridors: [R(262, 775, 318, 1762), R(298, 250, 345, 775), R(300, 180, 825, 268), R(800, 622, 1265, 835), R(1410, 622, 1460, 835),
    R(1650, 795, 1810, 835), R(1668, 835, 1752, 1840), R(262, 1762, 1452, 1882)],
  // Spaces drawn in the sketch with no readable label. Shown as grey, not selectable.
  unknown: [{ ...R(1225, 1570, 1397, 1635), n: "?" }, { ...R(1155, 1832, 1245, 1885), n: "?" }],
  // Quadrangle boundary: full-height facing the office, lifts, stairs and washrooms; about 5 ft elsewhere.
  walls: [W(350, 835, 612, 835, "low"), W(612, 835, 800, 835, "full"), W(800, 835, 1265, 835, "low"), W(1265, 835, 1410, 835, "full"),
    W(1410, 835, 1635, 835, "low"), W(318, 885, 318, 1083, "low"), W(318, 1083, 318, 1300, "full"), W(318, 1300, 318, 1520, "low"),
    W(1668, 885, 1668, 1080, "low"), W(1668, 1080, 1668, 1315, "full"), W(1668, 1315, 1668, 1510, "low"),
    W(350, 1565, 568, 1565, "low"), W(568, 1565, 1400, 1565, "full"), W(1400, 1570, 1635, 1570, "low")],
  // The four corner openings into the quadrangle.
  openings: [R(318, 835, 350, 885), R(1635, 835, 1668, 885), R(318, 1520, 350, 1565), R(1635, 1510, 1668, 1575)],
};

const SY = ground.h / 108;
const WING_X = u(1750);
export const onTracedPlan = (id, floorId) => floorId === "f0" && !!ground.rooms[id]; // old database coordinates used a 100 x 108 space
export function shapeOf(r) {
  const g = r.floorId === "f0" && ground.rooms[r.id];
  if (g) return { ...g, src: ground.partial.includes(r.id) ? "partial" : "sketch" };
  const s = { x: Number(r.x) || 0, y: (Number(r.y) || 0) * SY, w: Number(r.w) || 3, h: (Number(r.h) || 3) * SY, src: "database" };
  if (r.floorId === "f0" && ground.rightWing.includes(r.id)) { s.x = WING_X; s.w = +(100 - WING_X).toFixed(2); }
  return s;
}
