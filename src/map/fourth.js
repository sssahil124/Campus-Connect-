import { build } from "./util.js";
// FOURTH FLOOR, traced from PDF page 4 (about 1064 x 1129). Quadrangle top-left (215, 305), scale 2.006.
export default build(4, [215, 305], 2.006, {
  note: "Outer edges of the side wings are cut off in the photo, so room widths there are approximate. Two left-wing cells carry no label in the sketch and are shown grey. This floor has no lifts at the bottom, as drawn.",
  uncertain: { r434: "The label 434 is struck through in the sketch. Kept as 434 for the top cell; the cell below is 433." },
  quad: [215, 305, 888, 715],
  rooms: [[405,0,118,118,248],[406,0,330,118,435],[409,0,548,118,647],[410,0,647,118,760],[411,0,760,118,877],
    [404,120,130,222,233],[403,222,130,338,278],[436,763,130,872,262],[435,872,130,968,203],
    [434,968,130,1064,215],[433,968,215,1064,330],[432,968,330,1064,430],[431,968,430,1064,538],[430,968,538,1064,640],[429,968,640,1064,750],[428,968,750,1064,855],
    [427,895,785,968,917],[426,793,740,895,862],[423,795,905,895,958],[412,118,795,203,875],[413,203,755,298,868],[416,203,903,298,958],
    [414,353,715,475,808],[425,642,718,757,762],[424,642,762,757,808]],
  fac: [["Washroom","wg-l","Girls washroom L",370,130,483,185],["Washroom","wb-l","Boys washroom L",370,235,483,278],
    ["Washroom","wg-r","Girls washroom R",627,130,735,185],["Washroom","wb-r","Boys washroom R",627,235,735,270],
    ["Lift","lift-l","Lift (left)",220,405,252,452],["Stairs","stairs-l","Stairs (left)",220,508,250,570],
    ["Lift","lift-r","Lift (right)",852,410,885,458],["Stairs","stairs-r","Stairs (right)",840,507,880,578],
    ["Stairs","stairs-bl","Stairs (lower left)",203,868,298,903],["Stairs","stairs-br","Stairs (lower right)",795,862,895,905],
    ["Study","study","Study Room",353,858,757,950]],
  shafts: [[370,185,483,235],[627,185,735,235],[353,808,475,860],[642,808,757,860]],
  corr: [[118,233,215,877],[222,278,888,305],[483,130,627,305],[888,203,968,917],[215,715,888,858],[298,860,353,905],[757,860,795,905]],
  unk: [[0,248,118,330],[0,435,118,548]],
});
