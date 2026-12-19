// Regenerate supabase/seed.sql from src/data.js:  node scripts/make-seed.mjs
import data from "../src/data.js";
import fs from "fs";
const ins = (table, cols, rows) => `insert into ${table} (${cols}) select ${cols} from json_populate_recordset(null::${table}, '${JSON.stringify(rows).replace(/'/g, "''")}') on conflict do nothing;\n`;
let sql = "-- Sample content. Locations are marked unverified until checked on campus.\n";
sql += ins("floors", "id,name,w,h,bg,sort", data.floors.map((f, i) => ({ ...f, sort: i })));
sql += ins("locations", "id,floor_id,name,type,x,y,w,h,info,verified", data.rooms.map((r) => ({ ...r, floor_id: r.floorId, verified: false })));
sql += ins("offices", "id,name,purpose,location,contact,issue", data.offices);
sql += ins("resources", "id,title,category,description,url", data.resources.map((r) => ({ ...r, description: r.desc })));
sql += ins("events", "id,title,date,description,place", data.events.map((e) => ({ ...e, description: e.desc })));
fs.writeFileSync(new URL("../supabase/seed.sql", import.meta.url), sql);
