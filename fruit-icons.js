// Vector icons drawn locally; no fonts, network images, or emoji dependencies.
export const FRUITS=['사과','오렌지','레몬','배','복숭아','딸기','포도','수박','바나나','체리'];
export const fruitOpacity=(food,time=0)=>food.amount>0||food.depletedAt==null?1:Math.max(0,Math.min(1,1-(time-food.depletedAt)/300));
export const fruitHoles=food=>Math.floor((1-Math.max(0,food.amount)/food.max)*16);
function ellipse(c,x,y,rx,ry,color,angle=0){c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,angle,0,Math.PI*2);c.fill();}
function stem(c,x=0,y=-17){c.strokeStyle='#8a6940';c.lineWidth=3;c.beginPath();c.moveTo(x,y+5);c.quadraticCurveTo(x-2,y-5,x+3,y-9);c.stroke();ellipse(c,x+8,y-4,8,3,'#8ac56e',-.4);}
export function paintFruit(c,type){
 switch(type){
 case 0: ellipse(c,-8,0,15,20,'#ed6567',-.2);ellipse(c,8,0,15,20,'#df4957',.2);stem(c);break;
 case 1: ellipse(c,0,0,23,22,'#ef9a38');ellipse(c,-7,-7,8,11,'#ffc268',-.5);stem(c);break;
 case 2: ellipse(c,0,0,27,17,'#ecd95c',-.35);ellipse(c,-10,-6,9,3,'#fff5a6',-.35);stem(c,12,-12);break;
 case 3: ellipse(c,0,7,21,18,'#bdcc69');ellipse(c,0,-9,12,17,'#cddb7b');stem(c,0,-23);break;
 case 4: ellipse(c,-8,1,16,21,'#f6b087');ellipse(c,8,1,16,21,'#ee8b87');c.strokeStyle='#d97878';c.lineWidth=1.5;c.beginPath();c.moveTo(0,-13);c.quadraticCurveTo(8,2,0,19);c.stroke();stem(c);break;
 case 5: c.fillStyle='#ed5b70';c.beginPath();c.moveTo(-22,-12);c.quadraticCurveTo(-26,4,0,27);c.quadraticCurveTo(26,4,22,-12);c.closePath();c.fill();for(let y=-8;y<18;y+=8)for(let x=-12;x<=12;x+=8)if(Math.abs(x)<20-y*.6)ellipse(c,x,y,1,2,'#ffe6a1');for(let x=-12;x<=12;x+=8)ellipse(c,x,-14,11,3,'#77b96b',x*.05);break;
 case 6: for(const [x,y] of [[-12,-11],[4,-13],[15,-4],[-16,3],[0,2],[10,12],[-7,15],[1,25]]){ellipse(c,x,y,9,9,'#a383d0');ellipse(c,x-2,y-3,3,2,'#d0b9eb');}stem(c,0,-20);break;
 case 7: c.fillStyle='#79b77d';c.beginPath();c.moveTo(-27,-15);c.lineTo(27,-15);c.arc(0,-15,27,0,Math.PI);c.fill();c.fillStyle='#ec7d84';c.beginPath();c.moveTo(-22,-14);c.lineTo(22,-14);c.arc(0,-14,22,0,Math.PI);c.fill();for(const [x,y] of [[-12,-7],[0,-3],[12,-7],[-5,5],[7,5]])ellipse(c,x,y,1.5,2.5,'#533f4d');break;
 case 8: c.fillStyle='#f1d373';c.beginPath();c.moveTo(-23,-17);c.bezierCurveTo(-23,26,14,35,25,-12);c.bezierCurveTo(9,9,-4,14,-17,-20);c.closePath();c.fill();c.strokeStyle='#b58e42';c.lineWidth=2;c.stroke();break;
 case 9: c.strokeStyle='#90b56d';c.lineWidth=2;c.beginPath();c.moveTo(-12,7);c.quadraticCurveTo(-10,-13,7,-26);c.quadraticCurveTo(7,-6,13,10);c.stroke();ellipse(c,-12,9,12,13,'#c84d64');ellipse(c,13,13,12,13,'#e06071');ellipse(c,-15,5,3,4,'#f1a6ad');ellipse(c,10,9,3,4,'#f1a6ad');break;
 }
}
const cache=new Map();
export function drawFruit(ctx,food,time){const holes=fruitHoles(food),key=food.type+':'+holes;let icon=cache.get(key);if(!icon){icon=document.createElement('canvas');icon.width=80;icon.height=80;const c=icon.getContext('2d');c.translate(40,40);paintFruit(c,food.type);c.globalCompositeOperation='destination-out';for(let i=0;i<holes;i++){const a=i*2.39996,r=5+Math.sqrt(i)*4;c.beginPath();c.arc(Math.cos(a)*r,Math.sin(a)*r,2.5+(i%3)*.7,0,7);c.fill();}cache.set(key,icon);}ctx.save();ctx.globalAlpha=fruitOpacity(food,time);ctx.drawImage(icon,food.x-40,food.y-40);ctx.restore();}
