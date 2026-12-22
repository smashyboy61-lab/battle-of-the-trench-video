import fs from 'fs';
const html = fs.readFileSync('index.html','utf8');
const mc = html.match(/const cues = \[([\s\S]*?)\];/);
const cues = [];
for(const ln of mc[1].split(/\n/)){
  const mm = ln.match(/\{id:'([^']+)',s:([\d.]+),e:([\d.]+),\s*ar:'([^']*)',\s*en:'((?:[^'\\]|\\.)*)',\s*sp:'([^']+)',\s*scene:'([^']+)'\}/);
  if(mm) cues.push({id:mm[1],start:+mm[2],end:+mm[3],arabic:mm[4],english:mm[5],speaker:mm[6],scene:mm[7]});
}
const ms = html.match(/const shots = \[([\s\S]*?)\];/);
const shots = [];
for(const ln of ms[1].split(/\n/)){
  const mm = ln.match(/\{\s*id:'([^']+)',\s*s:([\d.]+),\s*e:([\d.]+)\s*\}/);
  if(mm) shots.push({id:mm[1],start:+mm[2],end:+mm[3]});
}
const bubbles = [
  {id:'A',speaker:'amr',start:55.5,end:74.0,text:'Do not be hasty. A man has come to answer your call, and he is not weak: a man of firm purpose and insight, and truth is what saves all who triumph.'},
  {id:'B',speaker:'amr',start:80.5,end:94.0,text:'You have uncles older than you.'},
  {id:'C',speaker:'ali',start:105.5,end:118.0,text:'Ali, son of Abu Talib.'},
  {id:'D',speaker:'ali',start:128.5,end:149.0,text:'I hope to make the mourning women wail at your funeral, with a blow that leaves a wide wound, remembered whenever battles shake men.'},
];
const timeline = {
  version: 1,
  title: 'The Trench - Battle of the Trench (Ghazwat al-Khandaq)',
  duration: 173.0,
  fps: 30,
  resolution: '1080x1920',
  shots,
  cues,
  bubbles,
  people: ['Ali ibn Abi Talib','Amr ibn Abd Wudd','Prophet Muhammad ﷺ','companions (aniconic)'],
};
fs.writeFileSync('timeline.json', JSON.stringify(timeline,null,2));
console.log('wrote timeline.json', cues.length, 'cues', shots.length, 'shots');