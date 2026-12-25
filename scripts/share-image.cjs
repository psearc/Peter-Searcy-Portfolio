const {createCanvas,GlobalFonts,loadImage,Path2D}=require('@napi-rs/canvas'),fs=require('fs');
GlobalFonts.registerFromPath(__dirname+'/../assets/fonts/space-grotesk.woff2','Space');
GlobalFonts.registerFromPath(__dirname+'/../assets/fonts/ibm-plex-sans.woff2','Plex');
const c=createCanvas(1200,627),g=c.getContext('2d');
g.fillStyle='#06080e';g.fillRect(0,0,1200,627);
const halo=g.createRadialGradient(930,314,0,930,314,540);
halo.addColorStop(0,'#0e1b3a');halo.addColorStop(1,'#06080e');g.fillStyle=halo;g.fillRect(0,0,1200,627);
function txt(t,x,y,s,color,font='Space',wt=500,tracking=-.035){
 g.fillStyle=color;g.font=wt+' '+s+'px '+font;g.letterSpacing=tracking*s+'px';g.fillText(t,x,y);
 return g.measureText(t).width;
}
(async()=>{
const wave=await loadImage(__dirname+'/../src/voice-wave.png');
g.drawImage(wave,500,38);
const shade=g.createLinearGradient(390,0,690,0);shade.addColorStop(0,'#06080e00');shade.addColorStop(.37,'#06080e');shade.addColorStop(1,'#06080e00');g.fillStyle=shade;g.fillRect(390,0,300,627);
const mark=fs.readFileSync(__dirname+'/../src/symbols.html','utf8').split('<symbol id="mark"')[1].split('</symbol>')[0];
g.save();g.translate(74,72);g.fillStyle='#f7f8ff';
for(const m of mark.matchAll(/ d="([^"]+)"/g))g.fill(new Path2D(m[1]),'evenodd');
g.fillStyle='#6298ff';g.beginPath();g.arc(61,30.5,3.5,0,7);g.fill();g.restore();
const n=txt('Peter Searcy',69,295,92,'#f5f7ff','Space',700,-.04);
txt('.',69+n,295,92,'#558eff','Space',700,-.04);
txt('AI Automation &',74,357,35,'#79a9ff');
txt('Digital Marketing Specialist',74,397,35,'#79a9ff');
txt('Voice agents, chatbots and workflows',75,456,26,'#c0cadb','Plex',400,-.012);
g.fillStyle='#56e0ac';g.beginPath();g.arc(82,539,5.5,0,7);g.fill();
txt('Open to full-time remote opportunities',101,546,21,'#ccd4e7','Plex',400,0);
fs.writeFileSync(__dirname+'/../og-image.png',c.toBuffer('image/png'));
})();
