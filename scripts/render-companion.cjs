const {createCanvas,loadImage,GlobalFonts}=require('/Users/devsharma/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/@napi-rs/canvas');
const fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const root=path.resolve(__dirname,'..'),out=root+'/public/video',W=1280,H=720,FPS=30,D=10;
const ff='/Users/devsharma/Documents/Codex/2026-11-27/bro-what-about-a-platofrm-where/work/video-tools/imageio_ffmpeg/binaries/ffmpeg-macos-aarch64-v7.1';
GlobalFonts.registerFromPath(root+'/public/fonts/dm-sans-600.ttf','DM');
const c=createCanvas(W,H),g=c.getContext('2d'),clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>1-(1-clamp(x))**4;
function text(s,x,y,size,color){g.fillStyle=color;g.font=`${size}px DM`;g.textAlign='center';g.fillText(s,x,y)}
function frame(t,img){const scene=Math.min(3,Math.floor(t/2.5)),u=t%2.5,beat=t%.5,ink='#25382F',cream='#FFF5DC',red='#E54832';g.fillStyle=[cream,ink,'#F7E8AC',cream][scene];g.fillRect(0,0,W,H);const fg=scene===1?cream:ink;
// Expanding graphic rings and rhythmic confetti surround the character.
for(let i=0;i<3;i++){let p=(t*.32+i/3)%1;g.strokeStyle=scene===1?'#F7E8AC':'#E54832';g.globalAlpha=(1-p)*.14;g.lineWidth=2;g.beginPath();g.arc(640,355,110+p*620,0,Math.PI*2);g.stroke()}g.globalAlpha=1;
text('unsloppy',112,60,27,fg);text('A LITTLE HELP. A LOT MORE YOU.',1010,57,15,fg);
const headlines=['Meet your little spark.','Big feeling. Little things.','Bring the unfinished.','Let’s make it yours.'];
const enter=ease(u/.45);g.save();g.translate(0,35*(1-enter));g.globalAlpha=enter;text(headlines[scene],640,143,54,fg);g.restore();
for(let i=0;i<16;i++){const a=i*Math.PI/8+t*.25,r=220+45*Math.sin(t*2+i);g.save();g.translate(640+Math.cos(a)*r*1.6,390+Math.sin(a)*r*.78);g.rotate(a+t);g.fillStyle=[red,'#D3A83B','#91AD85'][i%3];g.globalAlpha=.75;g.fillRect(-4,-10,8,20);g.restore()}
const bounce=Math.sin(Math.PI*clamp(beat/.5))*32,spin=scene===2?Math.sin(u*2.5)*.2:Math.sin(t*3)*.09;
g.save();g.translate(640,390-bounce);g.rotate(spin);const sx=1+.055*Math.cos(t*Math.PI*4),sy=1-.045*Math.cos(t*Math.PI*4);g.scale(sx,sy);g.drawImage(img,-185,-185,370,370);g.restore();
const words=[['A POST','A PHOTO'],['YOUR IDEA','HUMAN TOUCH'],['ROUGH NOTES','FRESH EYES'],['MADE HUMAN','MADE YOURS']][scene];
words.forEach((s,i)=>{g.save();g.translate(i?1000:280,390+Math.sin(t*3+i)*12);g.rotate((i?1:-1)*.08);g.fillStyle=scene===1?'#F7E8AC':'#FFFFFF';g.beginPath();g.roundRect(-110,-31,220,62,18);g.fill();text(s,0,8,21,ink);g.restore()});
text(scene===3?'Start your little thing →':'A little creative energy goes a long way.',640,652,27,fg);
// A sliding colour panel bridges each scene without flashing.
if(u>2.22&&t<7.5){g.fillStyle=red;g.fillRect(W*(1-ease((u-2.22)/.28)),0,W,H)}
}
async function main(){const img=await loadImage(root+'/public/companion-mark.png');const sr=44100,n=sr*D,a=Buffer.alloc(44+n*2);a.write('RIFF');a.writeUInt32LE(36+n*2,4);a.write('WAVEfmt ',8);a.writeUInt32LE(16,16);a.writeUInt16LE(1,20);a.writeUInt16LE(1,22);a.writeUInt32LE(sr,24);a.writeUInt32LE(sr*2,28);a.writeUInt16LE(2,32);a.writeUInt16LE(16,34);a.write('data',36);a.writeUInt32LE(n*2,40);let seed=42;
for(let i=0;i<n;i++){let t=i/sr,b=t%.5,h=t%.25;seed=(seed*1664525+1013904223)>>>0;let noise=seed/2147483648-1;let v=.35*Math.sin(2*Math.PI*(48*b+4*(1-Math.exp(-b*40))))*Math.exp(-b*20);v+=noise*.04*Math.exp(-h*110);if(Math.floor(t/.5)%2)v+=noise*.14*Math.exp(-b*35);const f=[523.25,659.25,783.99,1046.5,783.99,659.25,587.33,783.99][Math.floor(t/.25)%8];v+=.12*Math.sin(2*Math.PI*f*h)*Math.exp(-h*16);let q=t%2.5;v+=noise*.08*clamp((q-2.15)/.35);v*=Math.min(1,t/.05,(D-t)/.5);a.writeInt16LE(Math.tanh(v)*28000,44+i*2)}fs.writeFileSync('/private/tmp/unsloppy-companion.wav',a);
const p=spawn(ff,['-y','-f','rawvideo','-pix_fmt','rgba','-s',`${W}x${H}`,'-r',String(FPS),'-i','pipe:0','-i','/private/tmp/unsloppy-companion.wav','-c:v','libx264','-preset','fast','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart','-shortest',out+'/companion-spark.mp4'],{stdio:['pipe','ignore','inherit']});const done=new Promise((resolve,reject)=>p.on('exit',code=>code?reject(new Error('Encoder failed')):resolve()));for(let i=0;i<D*FPS;i++){frame(i/FPS,img);if(i===45)fs.writeFileSync(out+'/companion-spark-poster.png',c.toBuffer('image/png'));if(!p.stdin.write(c.data()))await new Promise(r=>p.stdin.once('drain',r))}p.stdin.end();await done;console.log('Rendered companion-spark.mp4')}
main().catch(e=>{console.error(e);process.exit(1)});
