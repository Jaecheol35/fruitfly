import {shelterAt,avoidStructures,addStructure,addPredator,updatePredators,escapeVector} from './ecology.js';
import {createBrain} from './generated/brain.js';
export class Colony {
 constructor(seed=42,count=48){this.seed=seed;this.rng=seed>>>0;this.time=0;this.flies=[];this.young=[];this.food=[];this.events=[];this.history=[];this.nextId=1;this.births=0;this.deaths=0;this.cap=240;this.reproduction=true;this.regrow=false;this.cohesion=.35;this.structures=[];this.predators=[];this.predation=0;this.addFood(250,270);this.addFood(760,470);for(let i=0;i<5;i++){for(let tries=0;tries<30;tries++){if(this.addStructure(100+this.random()*800,100+this.random()*440,i%2===0?'shelter':'rock'))break;}}for(let i=0;i<count;i++)this.addFly(100+this.random()*800,100+this.random()*440);}
 random(){this.rng=(Math.imul(1664525,this.rng)+1013904223)>>>0;return this.rng/4294967296;}
 addFood(x,y){if(this.food.length>=99||this.structures.some(s=>Math.hypot(s.x-x,s.y-y)<s.r+30))return false;this.food.push({x,y,amount:600,max:600,type:Math.floor(this.random()*10)});return true;}
 addStructure(x,y,kind='shelter'){return addStructure(this,x,y,kind);}
 addPredator(x,y){return addPredator(this,x,y);}
 addFly(x,y,generation=1){if(this.flies.length+this.young.length>=this.cap)return;const f={id:this.nextId++,x,y,angle:this.random()*Math.PI*2,sex:this.random()<.5?'F':'M',energy:65+this.random()*25,flightAbility:.9+this.random()*.2,age:0,cooldown:15+this.random()*20,generation,state:'탐색',trail:[],brain:createBrain(()=>this.random())};avoidStructures(this,f);this.flies.push(f);return f;}
 event(text){this.events.unshift({time:this.time,text});this.events.length=Math.min(8,this.events.length);}
 step(dt=.1){this.time+=dt;for(const food of this.food)if(this.regrow&&food.amount>0)food.amount=Math.min(food.max,food.amount+dt*1.8);
  for(const f of this.flies){f.age+=dt;f.cooldown-=dt;f.energy-=dt*.25;let target=null,best=Infinity;for(const food of this.food){const d=Math.hypot(food.x-f.x,food.y-f.y);if(food.amount>0&&d<best){best=d;target=food;}}
   f.hidden=!!shelterAt(this,f);const escape=escapeVector(this,f);const hiding=f.hidden&&this.predators.some(p=>Math.hypot(p.x-f.x,p.y-f.y)<210);const b=f.brain;b.stimulate.dangerOdor=!!escape;b.drives.fear=escape?1:0;b.drives.hunger=1-f.energy/100;b.stimulate.foodNearby=best<340;b.stimulate.foodContact=best<26;b.update();
   f.state='탐색';if(hiding){f.state='은신';}else if(!escape&&target&&best<26&&f.energy<97){const eaten=Math.min(target.amount,dt*3);target.amount-=eaten;f.energy=Math.min(100,f.energy+eaten*3);f.state='섭식';}
   else {let ax=Math.cos(f.angle),ay=Math.sin(f.angle);if(target&&best<340){const attraction=.8+(1-f.energy/100)*2;ax+=(target.x-f.x)/best*attraction;ay+=(target.y-f.y)/best*attraction;f.state='먹이 추적';}
    let nx=0,ny=0,n=0;for(const other of this.flies){if(other===f)continue;const dx=other.x-f.x,dy=other.y-f.y,d=Math.hypot(dx,dy);if(d<65){nx+=dx;ny+=dy;n++;}if(d<12&&d>0){ax-=dx/d*1.5;ay-=dy/d*1.5;}}
    if(n){ax+=nx/n/65*this.cohesion;ay+=ny/n/65*this.cohesion;}
    if(escape){const d=Math.hypot(escape.x,escape.y)||1;ax=escape.x/d*5;ay=escape.y/d*5;f.state='도주';}
    const desired=Math.atan2(ay,ax),diff=Math.atan2(Math.sin(desired-f.angle),Math.cos(desired-f.angle));const motor=(b.accumWalkRight-b.accumWalkLeft)*.0008;
    f.angle+=diff*Math.min(1,dt*3)+(this.random()-.5)*dt*2+Math.max(-.2,Math.min(.2,motor))*dt;
    const speed=(escape?58:20+Math.min(30,(b.accumWalkLeft+b.accumWalkRight)*.06))*f.flightAbility;f.x+=Math.cos(f.angle)*speed*dt;f.y+=Math.sin(f.angle)*speed*dt;
    if(f.x<20||f.x>980){f.angle=Math.PI-f.angle;f.x=Math.max(20,Math.min(980,f.x));}if(f.y<20||f.y>620){f.angle=-f.angle;f.y=Math.max(20,Math.min(620,f.y));}}
   avoidStructures(this,f);f.hidden=!!shelterAt(this,f);
   if(Math.floor(this.time*5)!==Math.floor((this.time-dt)*5)){f.trail.push([f.x,f.y]);if(f.trail.length>25)f.trail.shift();}
   if(!escape&&!hiding&&this.reproduction&&f.sex==='F'&&f.cooldown<=0&&f.energy>65&&best<65&&this.flies.length+this.young.length<this.cap){const mate=this.flies.find(m=>m.sex==='M'&&m.energy>55&&m.cooldown<=0&&Math.hypot(m.x-f.x,m.y-f.y)<50);if(mate){f.cooldown=55;mate.cooldown=20;f.energy-=15;this.young.push({x:f.x,y:f.y,age:0,generation:f.generation+1});this.event('산란 · #'+f.id+' → '+(f.generation+1)+'세대');}}
  }
  for(const food of this.food)if(food.amount<=0&&food.depletedAt==null)food.depletedAt=this.time;
  this.food=this.food.filter(food=>food.depletedAt==null||this.time-food.depletedAt<300-1e-8);
  for(const egg of [...this.young]){egg.age+=dt;if(egg.age>=36){this.young.splice(this.young.indexOf(egg),1);const fly=this.addFly(egg.x,egg.y,egg.generation);if(fly){this.births++;this.event('성충 우화 · #'+fly.id);}}}
  updatePredators(this,dt);
  this.flies=this.flies.filter(f=>{if(f.energy<=0||f.age>480){this.deaths++;return false;}return true;});
  if(Math.floor(this.time)!==Math.floor(this.time-dt)){this.history.push({time:this.time,adults:this.flies.length,young:this.young.length});if(this.history.length>180)this.history.shift();}
 }
}
