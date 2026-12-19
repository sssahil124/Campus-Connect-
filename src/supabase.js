import { createClient } from "@supabase/supabase-js";
import data from "./data.js";

const url = import.meta.env.VITE_SUPABASE_URL, key = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const supabase = url && key ? createClient(url, key) : null; // anon key only; never the service-role key

// Replace sample content with database content (only tables that have rows).
export async function hydrate() {
  if (!supabase) return;
  const get = async (t) => { const { data: d, error } = await supabase.from(t).select("*"); return error ? null : d; };
  const [floors, locs, links, offices, res, events, staff] = await Promise.all(["floors", "locations", "links", "offices", "resources", "events", "staff"].map(get));
  if (!floors?.length || !locs?.length) return; // database not ready: keep the demo data
  data.floors = floors.sort((a, b) => a.sort - b.sort);
  data.rooms = locs.map((l) => ({ ...l, floorId: l.floor_id }));
  data.links = links || [];
  data.offices = offices || [];
  data.resources = (res || []).map((r) => ({ ...r, desc: r.description }));
  data.events = (events || []).map((e) => ({ ...e, desc: e.description }));
  data.staff = staff || [];
}

// A scanned code -> location id. Without a database (demo mode) the code is the room id.
export async function resolveQr(code) {
  if (!code) return null;
  if (!supabase) return code;
  const { data: row } = await supabase.from("qr_codes").select("location_id").eq("code", code).eq("active", true).maybeSingle();
  return row ? row.location_id : null;
}
