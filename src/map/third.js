import { build } from "./util.js";
// THIRD FLOOR, traced from PDF page 3 (about 1109 x 1092). Quadrangle top-left (183, 268), scale 1.909.
export default build(3, [183, 268], 1.909, {
  note: "Outer edges of the side wings are cut off in the photo, so room widths there are approximate. The central bottom space has no label in the sketch and is shown grey.",
  uncertain: {
    r324: "The sketch labels two stacked rooms 325. The sequence implies the lower one is 324, but the label itself is unclear.",
    r326: "Handwritten 3 looks like 8 here (reads 826). Taken as 326 from the sequence.",
    r332: "Handwritten 3 looks like 8 here (reads 832). Taken as 332 from the sequence.",
  },
  quad: [183, 268, 890, 715],
  rooms: [[305,0,92,95,185],[306,0,185,95,308],[307,0,308,95,413],[308,0,413,95,527],[309,0,527,95,635],[310,0,635,95,757],[311,0,757,95,858],
    [304,95,92,195,170],[303,198,92,315,232],[335,767,92,893,255],[334,893,92,993,207],
    [333,993,92,1100,313],[332,993,313,1100,420],[331,993,420,1100,537],[330,993,537,1100,643],[329,993,643,1100,755],[328,993,755,1100,878],
    [327,905,795,990,878],[326,805,755,905,865],[323,805,905,900,962],[312,95,790,175,925],[313,178,740,283,870],[316,175,915,278,965],
    [317,320,915,378,962],[318,380,915,445,962],[321,620,918,680,962],[322,683,918,748,962],
    [314,320,733,445,760],[315,320,760,445,810],[319,445,790,625,862],[325,625,733,750,762],[324,625,762,750,812]],
  fac: [["Washroom","wg-l","Girls washroom L",348,92,462,152],["Washroom","wb-l","Boys washroom L",348,200,462,242],
    ["Washroom","wg-r","Girls washroom R",613,92,730,150],["Washroom","wb-r","Boys washroom R",613,205,730,252],
    ["Lift","lift-l","Lift (left)",185,392,222,440],["Stairs","stairs-l","Stairs (left)",185,493,230,563],
    ["Lift","lift-r","Lift (right)",858,410,890,452],["Stairs","stairs-r","Stairs (right)",862,490,890,562],
    ["Lift","lift-bl","Lift (bottom left)",400,810,445,862],["Lift","lift-br","Lift (bottom right)",625,812,655,860],
    ["Stairs","stairs-bl","Stairs (lower left)",175,870,283,915],["Stairs","stairs-br","Stairs (lower right)",805,865,898,905]],
  shafts: [[348,152,462,200],[613,150,730,205],[320,810,400,865],[655,812,750,862]],
  corr: [[95,170,183,925],[195,232,890,268],[462,92,613,268],[890,207,993,878],[183,700,890,865],[283,865,805,905]],
  unk: [[445,903,615,962]],
});
