import { build } from "./util.js";
// FIFTH FLOOR, traced from PDF page 5 (about 1064 x 1147). Only the left wing is built. Page 5 has no quadrangle outline, so it is
// anchored at the corridor's inner corner (258, 318), which is the quadrangle's top-left corner on the other floors.
// Scale 1.686 comes from the washroom block being about 1.19x wider on this page than on page 4.
export default build(5, [258, 318], 1.686, {
  note: "Only the left wing is built. Everything else is an open terrace, shown hatched: restricted, no student access, with no rooms or corridors. The terrace outline is inferred from the building footprint on the other floors.",
  rooms: [[505,40,50,185,190],[506,40,190,185,343],[507,40,343,185,485],[508,40,485,185,625],[509,40,625,185,778],[510,40,778,185,960],[511,40,960,178,1078],
    [512,178,1003,340,1078],[504,190,50,335,173],[503,335,50,540,248]],
  fac: [["Washroom","wg","Girls washroom",570,50,705,122],["Washroom","wb","Boys washroom",570,172,705,248],
    ["Lift","lift","Lift",260,452,315,505],["Stairs","stairs","Stairs",258,595,312,692]],
  shafts: [[570,122,705,172]],
  corr: [[185,173,258,1003],[185,173,700,318],[185,940,345,1003]],
  terrace: [[705,50],[1155,50],[1155,1095],[345,1095],[345,940],[258,940],[258,318],[705,318]],
});
