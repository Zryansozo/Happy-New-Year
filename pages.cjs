const {chromium}=require('playwright-core'),fs=require('fs');
(async()=>{
let browser=await chromium.launch({channel:'chrome'});
let p=await browser.newPage();
let dir='C:/Users/jituc/Downloads/';
let n=0;
fs.mkdirSync('public/pages',{recursive:true});
for(const x of fs.readdirSync(dir).filter(x=>x.startsWith('SecretStory_murakami')).sort()){
let data='data:'+(x.endsWith('mp4')?'video/mp4':'image/jpeg')+';base64,'+fs.readFileSync(dir+x).toString('base64');
const [w,h,orig,inspect]=await p.evaluate(async data=>{
const v=document.createElement(data.startsWith('data:video')?'video':'img');v.muted=true;
await new Promise((ok,no)=>{v.onload=v.onloadeddata=ok;v.onerror=no;v.src=data});
if(v.videoWidth)await new Promise(ok=>{v.onseeked=ok;v.currentTime=v.duration*.45});let c=document.createElement('canvas'),w=c.width=v.videoWidth||v.width,h=c.height=v.videoHeight||v.height;
c.getContext('2d').drawImage(v,0,0);
const orig=c.toDataURL('image/webp',.97);
const d=document.createElement('canvas');d.width=455;d.height=940;d.getContext('2d').drawImage(c,w*.135,0,w*.72,h,0,0,455,940);
return [w,h,orig,d.toDataURL('image/png')];
},data);
console.log(n,x.slice(50,64),w,h);
fs.writeFileSync('public/pages/'+n+'.webp',Buffer.from(orig.split(',')[1],'base64'));
fs.writeFileSync('check-page'+n+'.png',Buffer.from(inspect.split(',')[1],'base64'));n++;
}await browser.close()
})()
