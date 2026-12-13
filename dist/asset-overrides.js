'use strict';
// Version 40: final art layer, loaded after ALL legacy object decorators.
// Each image comes from the user-approved illustrated reference sheet.
const illustratedItems={
 stone:       {file:'item_stone.png',    width:141,height:122,front:true,offset:8,brightness:1.16},
 mushroom:    {file:'item_mushroom.png', width:176,height:140,front:true,offset:6,brightness:1.12},
 flower:      {file:'item_flower.png',   width:120,height:116},
 bell:        {file:'item_bell.png',     width:184,height:173},
 lever:       {file:'item_lever.png',    width:157,height:112}
};
const illustratedImages={};
for(const [type,config] of Object.entries(illustratedItems)){
  const image=new Image();image.src='assets/'+config.file;
  illustratedImages[type]=image;
}
const drawObjectBeforeIllustrations=drawObject;
drawObject=function(o){
  const type=o.type==='expBell'?'bell':o.type==='expLever'?'lever':o.type;
  const config=illustratedItems[type];
  if(!config)return drawObjectBeforeIllustrations(o);
  const image=illustratedImages[type];
  // Do not fall back to the flat glyphs while the actual artwork is loading.
  if(!image.complete||!image.naturalWidth)return;
  ctx.save();
  const w=config.width,h=config.height;
  const x=o.x,y=o.y+(config.offset||0);
  ctx.globalAlpha=1;
  if(config.front){
    // Subtle contact shadow and reflected light put loose quest objects
    // clearly on the foreground plane rather than inside the painting.
    ctx.save();
    const contact=ctx.createRadialGradient(x,y-4,3,x,y-4,w*.48);
    contact.addColorStop(0,'#030b0ad0');
    contact.addColorStop(.55,'#0b16198a');
    contact.addColorStop(1,'#06141600');
    ctx.fillStyle=contact;ctx.beginPath();ctx.ellipse(x,y-2,w*.50,11,0,0,Math.PI*2);ctx.fill();
    const halo=ctx.createRadialGradient(x,y-h*.42,5,x,y-h*.42,w*.67);
    halo.addColorStop(0,'#d6e2c516');halo.addColorStop(.62,'#a7c6be10');halo.addColorStop(1,'#b5d6d000');
    ctx.fillStyle=halo;ctx.fillRect(x-w*.75,y-h*1.2,w*1.5,h*1.5);
    ctx.restore();
    // Light bounce and a very fine silhouette edge, without an icon outline.
    ctx.shadowColor='#a8c6b366';ctx.shadowBlur=10;
    ctx.shadowOffsetX=0;ctx.shadowOffsetY=0;
    ctx.filter=`brightness(${config.brightness}) contrast(1.07) saturate(1.07)`;
  }
  ctx.drawImage(image,x-w/2,y-h,w,h);
  ctx.restore();
};
