// Copied from the original site. Unverified or sample content: edit before real use.
const R=(id,name,x,y,w,h,type="Room")=>({id,floorId:"f0",name,type,x,y,w,h,info:"Position approximate, taken from a hand-drawn sketch. Verify before use.",_s:1});
const data={
buildings:[{id:"b1",name:"College building (name to be confirmed)",desc:"Ground floor drawn from a rough hand sketch."}],
floors:[{id:"f0",buildingId:"b1",name:"Ground Floor",order:0,w:100,h:108,bg:[{x:15.8,y:14.2,w:2.4,h:26.5},{x:13.8,y:40.5,w:2.8,h:52.5},{x:15.8,y:9.5,w:28,h:4.7},{x:16.6,y:40.7,w:71.3,h:3.3},{x:87.9,y:32.6,w:4.2,h:60.4},{x:13.8,y:92.6,w:63,h:6.4},{x:73.7,y:82.6,w:2.6,h:21},{x:26.3,y:82,w:3.4,h:17},{x:18.2,y:32.6,w:69,h:8.6},{x:20.4,y:98.9,w:53.4,h:5.2},{x:29.7,y:81.5,w:44,h:11}]}],
rooms:[R("quad","Quadrangle",17,44,71,39,"Open area"),R("pond","Pond",29,14.5,52,16.5,"Water"),
R("r3","Room 3",16,5.3,11,4.2),R("r2","Room 2",27,5.3,9.5,4.2),R("r1","Room 1",36.5,5.3,7.4,9),
R("r4","Room 4",7.4,5.3,8.4,9.7),R("r5","Room 5",7.4,15,8.4,9.2),R("r7","Room 7",7.4,24.2,8.4,8.7),R("r12","Room 12",7.4,32.9,8.4,7.4),R("r13","Room 13",7.4,40.3,6.4,8.9),R("r14","Room 14",7.4,49.2,6.4,10.5),R("r15","Room 15",7.4,59.7,6.4,9),R("r16","Room 16",7.4,68.7,6.4,8.7),R("r17","Room 17",7.4,77.4,6.4,6.8),R("r18","Room 18",7.4,84.2,6.4,8.4),
R("r8","Room 8",18.2,25,7.4,7.9),R("r11","Room 11",18.2,33,11.3,7.6),
R("wl-g","Girls washroom L",32,32.6,10,3,"Washroom"),R("wl-b","Boys washroom L",32,38,10,3.2,"Washroom"),R("wr-g","Girls washroom R",66.6,32.6,7.6,2.9,"Washroom"),R("wr-b","Boys washroom R",66.6,38.2,7.6,3.4,"Washroom"),
R("r42","Room 42",76.8,32.6,10,9.2),R("r41","Room 41",86.8,33,9,7),R("r40","Room 40",92,40,7.5,6),R("r39","Room 39",92,46,7.5,7),R("r38","Room 38",92,53,7.5,13),R("r37","Room 37",92,66,7.5,5),R("r36","Room 36",92,71,7.5,9),R("r35","Room 35",92,80,7.5,7),R("r34","Room 34",92,87,7.5,6),
R("r33","Room 33",84.2,90.8,7.8,6),R("r32","Room 32",76.3,85.8,7.9,11),R("r26","Room 26",64.5,86,9.2,4),R("office","Office",41,84.2,23,5.3,"Office"),R("r21","Room 21",29.7,82.1,11,3.4),R("r22","Room 22",29.7,85.5,11,3.9),
R("r19","Room 19",13.8,87.9,6,4.7),R("r20","Room 20",19.7,85.3,6.6,7.4),R("r23","Room 23",20.4,99,6.2,4.4),R("r24","Room 24",29.7,99,7.4,4.5),R("r25","Room 25",36.3,96.4,6.3,2.6),R("r27","Room 27",65.8,99,7.9,3.7),
R("entrance","Main Entrance",46.3,99,10.5,4.7,"Entrance"),R("ganesh","Ganesh Murti",57.6,96.4,2.9,2.6,"Landmark"),
R("lift-bl","Lift (bottom left)",42.6,89.7,3.7,2.9,"Lift"),R("lift-br","Lift (bottom right)",57.4,90,3.4,2.9,"Lift"),R("stairs-bl","Stairs (near Room 23)",23.4,96,3.2,3,"Stairs"),R("stairs-br","Stairs (bottom right)",76.6,97.1,2.6,2.6,"Stairs"),
R("stage","Stage",76,57.1,8.7,12.4,"Facility"),R("lift-r","Lift (right)",85,59.5,3,3,"Lift"),R("stairs-r","Stairs (right)",85,65,3,4,"Stairs"),R("lift-l","Lift (left)",16.8,57.1,3.2,2.6,"Lift"),R("stairs-l","Stairs (left)",16.8,62.9,3.7,5.3,"Stairs")],
links:[],
offices:[{id:"admin-office",name:"Administrative Office",purpose:"Sample entry. Describe what this office handles.",location:"To be added",contact:"To be added by college",issue:"General queries"},{id:"exam-cell",name:"Examination Section",purpose:"Sample entry. Describe what this office handles.",location:"To be added",contact:"To be added by college",issue:"Exam and result issues"}],
resources:[{id:"nptel",title:"NPTEL",category:"Online courses",url:"https://nptel.ac.in",desc:"Official free engineering and science courses."},{id:"swayam",title:"SWAYAM",category:"Online courses",url:"https://swayam.gov.in",desc:"Government of India platform for online courses."},{id:"ndli",title:"National Digital Library of India",category:"Library",url:"https://ndl.iitkgp.ac.in",desc:"Official digital library of educational content."}],
events:[{id:"test-notice",title:"[TEST] Library orientation for first-year students",date:"2026-12-05",place:"Quadrangle (test notice, not real)",desc:"This is a made-up notice for testing the Events page and the homepage. Delete it from the Admin tab before the real launch.",link:""},{id:"sample-event",title:"Sample announcement",date:"2026-12-01",place:"To be added",desc:"Sample entry. Admins can publish real notices from the Admin tab.",link:""}]};
// Placeholder floors: no maps supplied yet. Rename or remove once real floor plans exist.
const f0 = data.floors[0];
for (let i = 1; i <= 4; i++) data.floors.push({ id: "f" + i, name: "Floor " + i, w: f0.w, h: f0.h, bg: [] });
data.staff = [];
export default data;
