import fs from 'fs';
const html = fs.readFileSync('index.html','utf8');
// extract the cues array block
const m = html.match(/const cues = \[([\s\S]*?)\];/);
if(!m){ console.error('cues not found'); process.exit(1); }
// parse each cue object line
const lines = m[1].split(/\n/);
const cues = [];
for(const ln of lines){
  const mm = ln.match(/\{id:'([^']+)',s:([\d.]+),e:([\d.]+),\s*ar:'([^']*)',\s*en:'([^']*)'/);
  if(mm){
    cues.push({id:mm[1], s:parseFloat(mm[2]), e:parseFloat(mm[3]), ar:mm[4], en:mm[5]});
  }
}
console.log('parsed', cues.length, 'cues');
function pad(n){ return String(n).padStart(2,'0'); }
function fmtSrt(t){
  const h=Math.floor(t/3600); const m=Math.floor((t%3600)/60); const s=Math.floor(t%60);
  const ms=Math.round((t-Math.floor(t))*1000);
  return `${pad(h)}:${pad(m)}:${pad(s)},${String(ms).padStart(3,'0')}`;
}
function fmtVtt(t){
  const h=Math.floor(t/3600); const m=Math.floor((t%3600)/60); const s=Math.floor(t%60);
  const ms=Math.round((t-Math.floor(t))*1000);
  return `${pad(h)}:${pad(m)}:${pad(s)}.${String(ms).padStart(3,'0')}`;
}
// Arabic SRT
let ar = '';
cues.forEach((c,i)=>{ ar += `${i+1}\n${fmtSrt(c.s)} --> ${fmtSrt(c.e)}\n${c.ar}\n\n`; });
fs.writeFileSync('trench-captions-ar.srt', ar);
// English SRT
let en = '';
cues.forEach((c,i)=>{ en += `${i+1}\n${fmtSrt(c.s)} --> ${fmtSrt(c.e)}\n${c.en}\n\n`; });
fs.writeFileSync('trench-captions-en.srt', en);
// Bilingual VTT
let vtt = 'WEBVTT\n\n';
cues.forEach((c,i)=>{ vtt += `${i+1}\n${fmtVtt(c.s)} --> ${fmtVtt(c.e)}\n${c.ar}\n${c.en}\n\n`; });
fs.writeFileSync('trench-captions-bilingual.vtt', vtt);
console.log('done');