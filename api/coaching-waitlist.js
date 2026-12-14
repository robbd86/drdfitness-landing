const configured=()=>process.env.DRD_WAITLIST_ENABLED==='true' && Boolean(process.env.DRD_WAITLIST_SUPABASE_URL && process.env.DRD_WAITLIST_SERVICE_KEY);
export default async function handler(req,res){
res.setHeader('Cache-Control','no-store');
if(req.method==='GET')return res.status(200).json({enabled:configured()});
if(req.method!=='POST'){res.setHeader('Allow','GET, POST');return res.status(405).json({error:'Method not allowed'});}
if(!configured())return res.status(503).json({error:'Waitlist not open'});
const host=req.headers.host;const origin=req.headers.origin;
if(!host||origin!=='https://'+host)return res.status(403).json({error:'Origin not allowed'});
if(!String(req.headers['content-type']||'').toLowerCase().startsWith('application/json'))return res.status(415).json({error:'Invalid content type'});
try{
const raw=typeof req.body==='string'?req.body:JSON.stringify(req.body??{});
if(raw.length>2048)return res.status(413).json({error:'Request too large'});
const b=JSON.parse(raw);
if(!b||typeof b!=='object'||Array.isArray(b)||typeof b.email!=='string')return res.status(400).json({error:'Invalid data'});
if(b.website)return res.status(400).json({error:'Invalid data'});
const email=b.email.trim().toLowerCase(),name=typeof b.name==='string'?b.name.trim():'';
if(email.length>254||!/^([^@\s]+)@([^@\s]+)\.([^@\s]+)$/.test(email)||name.length>80)return res.status(400).json({error:'Invalid details'});
const url=new URL(process.env.DRD_WAITLIST_SUPABASE_URL);if(url.protocol!=='https:')return res.status(503).json({error:'Unavailable'});
const key=process.env.DRD_WAITLIST_SERVICE_KEY;
const r=await fetch(new URL('/rest/v1/drd_coaching_waitlist?on_conflict=email',url),{method:'POST',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',Prefer:'resolution=ignore-duplicates,return=minimal'},body:JSON.stringify({email,first_name:name||null,source:'coaching-site',notice_version:'2026-12-v1'}),signal:AbortSignal.timeout(8000)});
if(!r.ok)return res.status(502).json({error:'Unable to register'});
return res.status(200).json({ok:true});
}catch{return res.status(400).json({error:'Unable to register'});}
}