/* Small GIF89a encoder. No dependency, generated on demand from the local atlas. */
(() => {
  const src=new URL('nyx-anime.webp',document.currentScript.src).href;
  const cache=new Map();let imagePromise;
  function image(){return imagePromise??=new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=src})}
  function encode(frames,w,h,delay=13){
    const bytes=[],byte=x=>bytes.push(x&255),word=x=>{byte(x);byte(x>>8)},str=s=>{for(const ch of s)byte(ch.charCodeAt(0))};
    str('GIF89a');word(w);word(h);byte(0xf7);byte(0);byte(0);
    for(let i=0;i<256;i++){byte(Math.round(((i>>5)&7)*255/7));byte(Math.round(((i>>2)&7)*255/7));byte((i&3)*85)}
    byte(0x21);byte(0xff);byte(11);str('NETSCAPE2.0');byte(3);byte(1);word(0);byte(0);
    for(const data of frames){
      byte(0x21);byte(0xf9);byte(4);byte(4);word(delay);byte(0);byte(0);
      byte(0x2c);word(0);word(0);word(w);word(h);byte(0);byte(8);
      const stream=[];let bits=0,n=0;
      function code(v){bits|=v<<n;n+=9;while(n>=8){stream.push(bits&255);bits>>>=8;n-=8}}
      for(let i=0;i<data.length;i++){if(i%200===0)code(256);code(data[i])}code(257);if(n)stream.push(bits&255);
      for(let i=0;i<stream.length;i+=255){const block=stream.slice(i,i+255);byte(block.length);bytes.push(...block)}byte(0);
    }byte(0x3b);return new Uint8Array(bytes);
  }
  async function build(index){
    try{
      const img=await image(),size=80,canvas=document.createElement('canvas');canvas.width=size;canvas.height=size;
      const ctx=canvas.getContext('2d',{willReadFrequently:true});if(!ctx)return null;
      const frames=[],s=img.naturalHeight,colors=['#f99bd5','#c59aff','#6be2b0','#ff718c','#ffe099'];
      for(let k=0;k<8;k++){
        const t=k*Math.PI/4;ctx.fillStyle='#1c1328';ctx.fillRect(0,0,size,size);ctx.save();ctx.translate(40,40-4*Math.sin(t));
        ctx.rotate((index===1||index===4?.055:.11)*Math.sin(t));const scale=.91+.035*Math.cos(t);ctx.scale(scale,scale);ctx.drawImage(img,index*s,0,s,s,-40,-40,80,80);ctx.restore();
        ctx.fillStyle=colors[index];for(let n=0;n<3;n++){const a=t+n*2.094;const x=40+34*Math.cos(a),y=40+34*Math.sin(a);ctx.globalAlpha=.65+.3*Math.cos(t+n);ctx.beginPath();ctx.moveTo(x,y-3);ctx.lineTo(x+2,y);ctx.lineTo(x,y+3);ctx.lineTo(x-2,y);ctx.closePath();ctx.fill()}ctx.globalAlpha=1;
        const rgba=ctx.getImageData(0,0,size,size).data,indices=new Uint8Array(size*size);for(let p=0;p<indices.length;p++){let q=p*4;indices[p]=(rgba[q]&224)|((rgba[q+1]&224)>>3)|(rgba[q+2]>>6)}frames.push(indices);
      }
      return URL.createObjectURL(new Blob([encode(frames,size,size)],{type:'image/gif'}));
    }catch{return null}
  }
  window.nyxMotion={get(index){if(!Number.isInteger(index)||index<0||index>4)return Promise.resolve(null);if(!cache.has(index))cache.set(index,build(index));return cache.get(index)},encode};
  window.addEventListener('pagehide',e=>{if(!e.persisted){for(const p of cache.values())p.then(url=>{if(url)URL.revokeObjectURL(url)});cache.clear()}});
})();
