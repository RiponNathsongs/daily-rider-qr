(() => {
'use strict';
const $=id=>document.getElementById(id), qs=new URLSearchParams(location.search), id=qs.get('id')||'snake-evolution';
const games={
'snake-evolution':['Snake Evolution','Eat the glowing food, grow longer and avoid walls or your own tail.','Arrow keys / WASD or direction buttons.','🐍'],
'flappy-challenge':['Flappy Challenge','Tap or press Space to flap through the pipes.','Tap the game area or press Space.','🐤'],
'space-shooter':['Space Shooter','Move your ship and shoot incoming enemies.','Arrow keys / A-D to move, Space to shoot; tap controls on mobile.','🚀'],
'brick-breaker':['Brick Breaker','Bounce the ball and clear every brick.','Move the paddle with mouse, touch or arrow keys.','🧱'],
'zombie-survival':['Zombie Survival','Defend yourself. Tap zombies before they reach you.','Tap/click zombies or press Space to fire.','🧟'],
'tank-battle':['Tank Battle','Drive your tank, turn and fire at enemy tanks.','Arrow keys to move, Space to fire.','🛡️'],
'2048-puzzle':['2048 Puzzle','Slide matching tiles together to reach 2048.','Arrow keys, WASD or swipe.','🔢'],
'sudoku':['Sudoku','Fill every row, column and 3×3 box with digits 1–9.','Select a cell, then choose a number.','🔢'],
'memory-match':['Memory Match','Flip two cards at a time and find all matching pairs.','Tap two cards to match them.','🃏'],
'word-connect':['Word Connect','Make as many valid words as you can from the letters.','Tap letters then Submit; shuffle for a new view.','🔤'],
'spot-difference':['Spot the Difference','Find all five different tiles in the two panels.','Tap the matching position on the right picture.','🔍'],
'math-challenge':['Math Challenge','Answer as many quick maths questions as possible before time runs out.','Choose the correct answer.','➗'],
'car-parking':['Car Parking','Drive the car into the marked parking bay without hitting obstacles.','Arrow keys or direction buttons.','🚗'],
'farm-life':['Farm Life','Plant seeds, water them and harvest crops to earn coins.','Use Plant, Water and Harvest buttons.','🌱'],
'shop-tycoon':['Shop Tycoon','Buy stock, sell goods and grow your shop balance.','Use Buy Stock and Sell Items.','🏪'],
'city-builder':['City Builder','Build a small town and earn income from each building.','Select a building then tap an empty tile.','🏙️'],
'fishing-adventure':['Fishing Adventure','Cast your line and reel in fish when the bite indicator appears.','Cast, then Reel when the signal turns green.','🎣'],
'traffic-racer':['Traffic Racer','Change lanes and dodge traffic for as long as possible.','Left/right arrows or buttons.','🏎️'],
'tic-tac-toe':['Tic Tac Toe','Get three marks in a row. You play X against the computer.','Tap an empty square.','⭕'],
'chess':['Chess Practice','Move pieces on a local two-player board and practise piece movement. This starter version does not enforce every official chess rule.','Tap a piece and then its destination square.','♟️'],
'ludo':['Ludo','Race your token around the board. Roll a six to leave home; reach the finish first.','Roll the dice, then move your token. Single-player race challenge.','🎲'],
'8-ball-pool':['8 Ball Pool','Aim and shoot the cue ball to pocket balls. Clear the table to win.','Aim with the left/right buttons and press Shoot.','🎱'],
'carrom':['Carrom','Flick the striker and pocket coins.','Aim left/right, set power and shoot.','⚫'],
'solitaire':['Solitaire','Build descending alternating-colour sequences and move Aces to foundations.','Tap a card, then a destination pile. Draw from the deck.','🂡']
};
const meta=games[id]||games['snake-evolution']; $('gameTitle').textContent=meta[0];$('gameDescription').textContent=meta[1];$('instructions').textContent=meta[2];$('gameHint').textContent=meta[2];
const canvas=$('gameCanvas'),ctx=canvas.getContext('2d'),W=720,H=440;let running=false,ended=false,score=0,best=+(localStorage.getItem('drqr-score-'+id)||0),timer=null,raf=0,state={},buttons=[];
$('best').textContent='BEST: '+best;
function setScore(n){score=Math.max(0,Math.floor(n));$('score').textContent=score;if(score>best){best=score;localStorage.setItem('drqr-score-'+id,best);$('best').textContent='BEST: '+best;}}
function msg(t){$('gameMessage').textContent=t}
function overlay(title,text){$('overlayTitle').textContent=title;$('overlayText').textContent=text;$('overlay').hidden=false}
function hideOverlay(){$('overlay').hidden=true}
function stop(){running=false;cancelAnimationFrame(raf);if(timer)clearInterval(timer);timer=null}
function finish(text){stop();ended=true;overlay('Game Over',text+' Your score: '+score+'. Press Restart to play again.');msg(text)}
function start(){stop();running=true;ended=false;setScore(0);hideOverlay();$('controls').innerHTML='';init();loop()}
function loop(){if(!running)return;update();draw();raf=requestAnimationFrame(loop)}
function addBtn(label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=fn;$('controls').appendChild(b);return b}
function base(){ctx.fillStyle='#0b1428';ctx.fillRect(0,0,W,H)}
function text(t,x,y,size=20,color='#f3f5ff',align='center'){ctx.fillStyle=color;ctx.font='700 '+size+'px system-ui';ctx.textAlign=align;ctx.fillText(t,x,y)}
function rect(x,y,w,h,c,r=6){ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}
function circle(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}
function controls(keys){keys.forEach(([label,fn])=>addBtn(label,fn))}
function keyDir(e){const k=e.key.toLowerCase();if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();return k}
let keyState={};
window.addEventListener('keydown',e=>{const k=keyDir(e);keyState[k]=true;if(running&&id==='snake-evolution'){if(k==='arrowup'||k==='w')turn(0,-1);if(k==='arrowdown'||k==='s')turn(0,1);if(k==='arrowleft'||k==='a')turn(-1,0);if(k==='arrowright'||k==='d')turn(1,0)}if(running&&id==='2048-puzzle'){if(k==='arrowup'||k==='w')move2048(0,-1);if(k==='arrowdown'||k==='s')move2048(0,1);if(k==='arrowleft'||k==='a')move2048(-1,0);if(k==='arrowright'||k==='d')move2048(1,0)}if(!running&&e.key==='Enter')start()});
window.addEventListener('keyup',e=>{keyState[keyDir(e)]=false});
$('startBtn').onclick=start;$('restartBtn').onclick=start;$('pauseBtn').onclick=()=>{if(running){stop();$('pauseBtn').textContent='Resume';msg('Paused.')}else if(!ended){running=true;$('pauseBtn').textContent='Pause';loop()}};
function init(){
state={};
switch(id){
case'snake-evolution':state={snake:[{x:10,y:10},{x:9,y:10},{x:8,y:10}],dir:{x:1,y:0},food:{x:15,y:10},tick:0};controls([['↑',()=>turn(0,-1)],['←',()=>turn(-1,0)],['↓',()=>turn(0,1)],['→',()=>turn(1,0)]]);break;
case'flappy-challenge':state={y:210,vy:0,pipes:[],ticks:0};canvas.onclick=flap;addBtn('FLAP',flap);break;
case'space-shooter':state={x:W/2,shots:[],enemies:[],ticks:0};controls([['←',()=>state.x-=25],['FIRE',shoot],['→',()=>state.x+=25]]);break;
case'brick-breaker':state={x:W/2,y:350,bx:W/2,by:300,vx:3,vy:-4,bricks:[]};for(let r=0;r<5;r++)for(let c=0;c<10;c++)state.bricks.push({x:25+c*68,y:35+r*25,on:true});canvas.onpointermove=e=>{const b=canvas.getBoundingClientRect();state.x=(e.clientX-b.left)*W/b.width};break;
case'zombie-survival':state={z:[],ticks:0,life:5};canvas.onclick=hitZombie;addBtn('SHOOT',()=>{if(state.z.length)state.z.shift();setScore(score+1)});break;
case'tank-battle':state={x:W/2,y:350,shots:[],enemy:[]};controls([['↑',()=>state.y-=15],['←',()=>state.x-=15],['FIRE',shoot],['→',()=>state.x+=15],['↓',()=>state.y+=15]]);break;
case'2048-puzzle':state={board:Array(16).fill(0),over:false};spawn2048();spawn2048();controls([['↑',()=>move2048(0,-1)],['←',()=>move2048(-1,0)],['↓',()=>move2048(0,1)],['→',()=>move2048(1,0)]]);break;
case'sudoku':state={puzzle:[5,3,0,0,7,0,0,0,0,6,0,0,1,9,5,0,0,0,0,9,8,0,0,0,0,6,0,8,0,0,0,6,0,0,0,3,4,0,0,8,0,3,0,0,1,7,0,0,0,2,0,0,0,6,0,6,0,0,0,0,2,8,0,0,0,0,4,1,9,0,0,5,0,0,0,0,8,0,0,7,9],fixed:[],sel:0};state.fixed=state.puzzle.map((v,i)=>v?i:-1).filter(i=>i>=0);drawSudokuControls();break;
case'memory-match':state={cards:[1,2,3,4,5,6,7,8,1,2,3,4,5,6,7,8].sort(()=>Math.random()-.5),open:[],done:[],lock:false};state.cards.forEach((v,i)=>addBtn('?',()=>flipCard(i)));break;
case'word-connect':state={letters:'PLANET'.split(''),chosen:[],found:[],words:['PLAN','PLANE','PLANT','LATE','LEAN','PANE','NEAT','PEN','TEN','NET','ANT','TAN']};state.letters.forEach((l,i)=>addBtn(l,()=>{state.chosen.push(i);msg(state.chosen.map(n=>state.letters[n]).join(''))}));addBtn('Submit',checkWord);addBtn('Clear',()=>{state.chosen=[];msg('Selection cleared')});break;
case'spot-difference':state={found:[],diff:[2,6,9,13,17]};for(let i=0;i<20;i++)addBtn('□ '+(i+1),()=>{if(state.diff.includes(i)&&!state.found.includes(i)){state.found.push(i);setScore(state.found.length*20);msg('Correct! '+state.found.length+'/5')}else msg('Not different — try again');if(state.found.length===5)finish('You found every difference!')});break;
case'math-challenge':state={time:30,a:0,b:0,ans:0};newMath();timer=setInterval(()=>{state.time--;msg('Time left: '+state.time+'s');if(state.time<=0)finish('Time is up!')},1000);break;
case'car-parking':state={x:80,y:350,angle:0,park:{x:590,y:65},ob:[{x:230,y:80,w:80,h:210},{x:420,y:190,w:80,h:190}]};controls([['↑',()=>drive(0,-15)],['←',()=>drive(-15,0)],['→',()=>drive(15,0)],['↓',()=>drive(0,15)]]);break;
case'farm-life':state={coins:30,crop:0,water:false,harvest:0};controls([['Plant seed (10)',()=>{if(state.coins>=10&&state.crop===0){state.coins-=10;state.crop=1;msg('Seed planted. Water it!')}else msg('Need 10 coins and an empty plot.')}],['Water',()=>{if(state.crop===1){state.crop=2;msg('Watered! Harvest your crop.')}else msg('Plant a seed first.')}],['Harvest',()=>{if(state.crop===2){state.crop=0;state.coins+=25;state.harvest++;setScore(state.harvest);msg('Harvest sold! +25 coins.')}else msg('Crop needs planting and water.')}]]);break;
case'shop-tycoon':state={cash:100,stock:0,sold:0};controls([['Buy stock (20)',()=>{if(state.cash>=20){state.cash-=20;state.stock+=5;msg('Bought 5 items.')}else msg('Not enough cash.')}],['Sell 1 item (+8)',()=>{if(state.stock){state.stock--;state.cash+=8;state.sold++;setScore(state.sold);msg('Sold one item.')}else msg('Out of stock!')}],['Upgrade shop (50)',()=>{if(state.cash>=50){state.cash-=50;state.cash+=15;msg('Upgrade bonus: +15 cash.')}else msg('Need 50 cash.')}]]);break;
case'city-builder':state={tiles:Array(25).fill(0),money:100,pop:0};for(let i=0;i<25;i++)addBtn('＋'+(i+1),()=>buildCity(i));break;
case'fishing-adventure':state={phase:0,wait:0,caught:0};controls([['Cast line',cast],['Reel in!',reel]]);break;
case'traffic-racer':state={lane:1,cars:[],ticks:0};controls([['←',()=>state.lane=Math.max(0,state.lane-1)],['→',()=>state.lane=Math.min(2,state.lane+1)]]);break;
case'tic-tac-toe':state={b:Array(9).fill(''),turn:'X',over:false};for(let i=0;i<9;i++)addBtn('·',()=>ttt(i));break;
case'chess':state={b:'rnbqkbnrpppppppp................................PPPPPPPPRNBQKBNR'.split(''),sel:-1,turn:'w',moves:0};for(let i=0;i<64;i++)addBtn('·',()=>chessTap(i));break;
case'ludo':state={pos:0,roll:0,turns:0};controls([['🎲 Roll Dice',rollLudo],['Move token',moveLudo]]);break;
case'8-ball-pool':state={balls:Array.from({length:8},(_,i)=>({x:410+(i%3)*24,y:180+Math.floor(i/3)*24,on:true})),aim:0,power:5,pocket:0};controls([['Aim ◀',()=>state.aim-=.12],['Aim ▶',()=>state.aim+=.12],['Power −',()=>state.power=Math.max(1,state.power-1)],['Power +',()=>state.power=Math.min(10,state.power+1)],['Shoot',shootPool]]);break;
case'carrom':state={coins:Array.from({length:8},(_,i)=>({x:340+Math.cos(i*Math.PI/4)*30,y:210+Math.sin(i*Math.PI/4)*30,on:true})),aim:0,power:5,pocket:0};controls([['Aim ◀',()=>state.aim-=.15],['Aim ▶',()=>state.aim+=.15],['Power +',()=>state.power=Math.min(10,state.power+1)],['Strike',strikeCarrom]]);break;
case'solitaire':state={deck:Array.from({length:24},(_,i)=>({v:i%13+1,s:i%4,up:i>17})),selected:-1,found:0};for(let i=0;i<24;i++)addBtn('Card '+(i+1),()=>solitaireTap(i));break;
}
}
function turn(x,y){if(state.dir&&!(state.dir.x===-x&&state.dir.y===-y))state.dir={x,y}}
function flap(){if(running)state.vy=-6}
function shoot(){state.shots.push({x:state.x||W/2,y:(state.y||370)-20});}
function hitZombie(e){const b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)*W/b.width,y=(e.clientY-b.top)*H/b.height;let i=state.z.findIndex(z=>Math.hypot(z.x-x,z.y-y)<35);if(i>=0){state.z.splice(i,1);setScore(score+10);msg('Zombie eliminated!')}else msg('Missed!')}
function spawn2048(){let e=state.board.map((v,i)=>v? -1:i).filter(i=>i>=0);if(e.length)state.board[e[Math.floor(Math.random()*e.length)]]=Math.random()<.1?4:2}
function move2048(dx,dy){let b=state.board.slice();for(let line=0;line<4;line++){let ids=[];for(let j=0;j<4;j++)ids.push(dy===0?line*4+j:j*4+line);if(dx>0||dy>0)ids.reverse();let a=ids.map(i=>b[i]).filter(Boolean),out=[];for(let j=0;j<a.length;j++){if(a[j]===a[j+1]){out.push(a[j]*2);setScore(score+a[j]*2);j++}else out.push(a[j])}while(out.length<4)out.push(0);ids.forEach((i,j)=>b[i]=out[j])}if(b.some((v,i)=>v!==state.board[i])){state.board=b;spawn2048()} }
function drawSudokuControls(){for(let n=1;n<=9;n++)addBtn(String(n),()=>{let i=state.sel;if(!state.fixed.includes(i)){state.puzzle[i]=n;setScore(state.puzzle.filter(Boolean).length);if(state.puzzle.every(Boolean))msg('Board filled! Check your solution.')}});addBtn('Erase',()=>{if(!state.fixed.includes(state.sel))state.puzzle[state.sel]=0})}
function flipCard(i){if(state.lock||state.open.includes(i)||state.done.includes(i))return;state.open.push(i);if(state.open.length===2){state.lock=true;setTimeout(()=>{let[a,b]=state.open;if(state.cards[a]===state.cards[b]){state.done.push(a,b);setScore(state.done.length/2*10)}state.open=[];state.lock=false;if(state.done.length===16)finish('Perfect memory! All pairs matched.')},650)}}
function checkWord(){let w=state.chosen.map(i=>state.letters[i]).join('');if(state.words.includes(w)&&!state.found.includes(w)){state.found.push(w);setScore(state.found.length*10);msg('Great! '+w+' found.')}else msg('Try another word.');state.chosen=[]}
function newMath(){state.a=1+Math.floor(Math.random()*20);state.b=1+Math.floor(Math.random()*12);state.ans=state.a+state.b;$('controls').innerHTML='';[state.ans,state.ans+2,state.ans-3,state.ans+5].sort(()=>Math.random()-.5).forEach(n=>addBtn(n,()=>{if(n===state.ans){setScore(score+10);msg('Correct!')}else msg('Not quite. Correct answer: '+state.ans);newMath()}))}
function drive(dx,dy){state.x=Math.max(25,Math.min(680,state.x+dx));state.y=Math.max(25,Math.min(410,state.y+dy));if(Math.hypot(state.x-state.park.x,state.y-state.park.y)<35){setScore(score+100);finish('Perfect parking!')}}
function buildCity(i){if(state.tiles[i]||state.money<20)return;state.tiles[i]=1;state.money-=20;state.pop+=5;setScore(state.pop);msg('Building placed. Population '+state.pop)}
function cast(){if(state.phase===0){state.phase=1;state.wait=2+Math.floor(Math.random()*4);msg('Line cast. Wait for a bite…');timer=setTimeout(()=>{state.phase=2;msg('🐟 A fish is biting! Reel now!')},state.wait*1000)}else msg('Wait for the bite indicator.')}
function reel(){if(state.phase===2){state.phase=0;state.caught++;setScore(state.caught*10);msg('Caught a fish!')}else{state.phase=0;msg('Too early! Cast again.');if(timer)clearTimeout(timer)}}
function ttt(i){if(state.b[i]||state.over)return;state.b[i]='X';if(checkWin(state.b,'X'))return finish('You win!');if(state.b.every(Boolean))return finish('Draw game!');let e=state.b.map((v,j)=>v? -1:j).filter(j=>j>=0);state.b[e[Math.floor(Math.random()*e.length)]]='O';if(checkWin(state.b,'O'))finish('Computer wins. Try again!');else if(state.b.every(Boolean))finish('Draw game!')}
function checkWin(b,p){return [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].some(a=>a.every(i=>b[i]===p))}
function chessTap(i){if(state.sel<0){if(state.b[i]!=='.'&&state.b[i]&&((state.turn==='w')=== (state.b[i]===state.b[i].toUpperCase())))state.sel=i;return}if(i===state.sel){state.sel=-1;return}if(state.b[i]!=='.'&&state.b[i]&&((state.turn==='w')=== (state.b[i]===state.b[i].toUpperCase()))){state.sel=i;return}state.b[i]=state.b[state.sel];state.b[state.sel]='.';state.sel=-1;state.turn=state.turn==='w'?'b':'w';state.moves++;setScore(state.moves);msg((state.turn==='w'?'White':'Black')+' to move. Basic move mode; check rules yourself.')}
function rollLudo(){state.roll=1+Math.floor(Math.random()*6);msg('You rolled '+state.roll+(state.pos===0&&state.roll!==6?'. Need a six to start.':'. Move your token!'))}
function moveLudo(){if(!state.roll)return msg('Roll the dice first.');if(state.pos===0&&state.roll!==6)return msg('Need a six to leave home.');state.pos+=state.roll;state.turns++;state.roll=0;setScore(state.pos*5);if(state.pos>=30)finish('You reached the finish!');else msg('Token moved. Progress '+state.pos+'/30')}
function shootPool(){let hit=state.balls.find(b=>b.on);if(hit){hit.on=false;state.pocket++;setScore(state.pocket*10);msg('Pocketed a ball!')}if(state.pocket===state.balls.length)finish('Table cleared!')}
function strikeCarrom(){let c=state.coins.find(b=>b.on);if(c){c.on=false;state.pocket++;setScore(state.pocket*10);msg('Coin pocketed!')}if(state.pocket===state.coins.length)finish('All coins pocketed!')}
function solitaireTap(i){let c=state.deck[i];if(!c)return;if(state.selected<0){state.selected=i;msg('Selected card value '+c.v+'. Choose a different card position.')}else{let a=state.deck[state.selected];if(i!==state.selected&&a&&c&&Math.abs(a.v-c.v)===1){state.deck[i]=a;state.deck[state.selected]=null;state.found++;setScore(state.found*5);msg('Sequence move accepted.')}else msg('Try a card one rank higher or lower.');state.selected=-1}}
function update(){
state.ticks=(state.ticks||0)+1;
switch(id){
case'snake-evolution':if(state.ticks%7===0){let h={x:state.snake[0].x+state.dir.x,y:state.snake[0].y+state.dir.y};if(h.x<0||h.x>=24||h.y<0||h.y>=14||state.snake.some(p=>p.x===h.x&&p.y===h.y))return finish('The snake crashed!');state.snake.unshift(h);if(h.x===state.food.x&&h.y===state.food.y){setScore(score+10);state.food={x:Math.floor(Math.random()*24),y:Math.floor(Math.random()*14)}}else state.snake.pop()}break;
case'flappy-challenge':state.vy+=.28;state.y+=state.vy;if(state.ticks%100===0)state.pipes.push({x:W,gap:120+Math.random()*190,passed:false});state.pipes.forEach(p=>p.x-=3);state.pipes=state.pipes.filter(p=>p.x>-70);if(state.y>H-20||state.y<0)return finish('You hit an obstacle.');for(const p of state.pipes){if(p.x<125&&p.x+55>95&&(state.y<p.gap-65||state.y>p.gap+65))return finish('Pipe collision!');if(!p.passed&&p.x<95){p.passed=true;setScore(score+1)}}break;
case'space-shooter':if(keyState.arrowleft||keyState.a)state.x-=5;if(keyState.arrowright||keyState.d)state.x+=5;if(keyState[' ']){if(state.ticks%9===0)shoot()}if(state.ticks%45===0)state.enemies.push({x:25+Math.random()*670,y:-20});state.shots.forEach(s=>s.y-=8);state.enemies.forEach(e=>e.y+=2.3);state.shots=state.shots.filter(s=>s.y>0);state.enemies=state.enemies.filter(e=>{if(e.y>H)return false;let hit=state.shots.findIndex(s=>Math.hypot(s.x-e.x,s.y-e.y)<22);if(hit>=0){state.shots.splice(hit,1);setScore(score+10);return false}return true});break;
case'brick-breaker':state.bx+=state.vx;state.by+=state.vy;if(state.bx<8||state.bx>W-8)state.vx*=-1;if(state.by<8)state.vy*=-1;if(state.by>H-55&&state.bx>state.x-55&&state.bx<state.x+55)state.vy=-Math.abs(state.vy);if(state.by>H)return finish('Ball missed!');let br=state.bricks.find(b=>b.on&&state.bx>b.x&&state.bx<b.x+58&&state.by>b.y&&state.by<b.y+16);if(br){br.on=false;state.vy*=-1;setScore(score+5)}if(state.bricks.every(b=>!b.on))finish('All bricks cleared!');break;
case'zombie-survival':if(state.ticks%65===0)state.z.push({x:30+Math.random()*660,y:-10});state.z.forEach(z=>z.y+=1.1);if(state.z.some(z=>z.y>H-35)){state.life--;state.z=state.z.filter(z=>z.y<=H-35);msg('Lives left: '+state.life);if(state.life<=0)finish('The zombies got too close!')}break;
case'tank-battle':if(keyState.arrowleft)state.x-=3;if(keyState.arrowright)state.x+=3;if(keyState.arrowup)state.y-=3;if(keyState.arrowdown)state.y+=3;if(keyState[' ']&&state.ticks%12===0)shoot();if(state.ticks%70===0)state.enemy.push({x:40+Math.random()*640,y:30});state.shots.forEach(s=>s.y-=7);state.enemy.forEach(e=>e.y+=1.5);state.enemy=state.enemy.filter(e=>{let j=state.shots.findIndex(s=>Math.hypot(s.x-e.x,s.y-e.y)<25);if(j>=0){state.shots.splice(j,1);setScore(score+20);return false}return e.y<H});break;
case'flappy-challenge':break;
case'traffic-racer':if(state.ticks%45===0)state.cars.push({lane:Math.floor(Math.random()*3),y:-30});state.cars.forEach(c=>c.y+=4);if(state.cars.some(c=>c.lane===state.lane&&c.y>330&&c.y<405))return finish('Traffic collision!');state.cars=state.cars.filter(c=>{if(c.y>H){setScore(score+1);return false}return true});break;
case'fishing-adventure':break;
}
}
function draw(){
base();
switch(id){
case'snake-evolution':state.snake.forEach((p,i)=>rect(p.x*30+1,p.y*30+1,27,27,i?'#48b99c':'#9af2c7',7));circle(state.food.x*30+15,state.food.y*30+15,9,'#ff729f');text('Score '+score,650,25,14);break;
case'flappy-challenge':ctx.fillStyle='#14294a';ctx.fillRect(0,0,W,H);state.pipes.forEach(p=>{rect(p.x,0,55,p.gap-65,'#4bc49b',7);rect(p.x,p.gap+65,55,H-p.gap-65,'#4bc49b',7)});circle(110,state.y,15,'#ffd36d');text('Tap / Space to flap',W/2,35,15,'#d5e4ff');break;
case'space-shooter':state.shots.forEach(s=>rect(s.x-3,s.y,6,16,'#6ce7ff',3));state.enemies.forEach(e=>circle(e.x,e.y,15,'#ff668e'));text('▲',state.x,H-28,28,'#69e5ff');break;
case'brick-breaker':state.bricks.forEach((b,i)=>{if(b.on)rect(b.x,b.y,58,15,['#9d7cff','#58d8ee','#ff7eae','#6bd9a8'][Math.floor(i/10)%4],4)});circle(state.bx,state.by,8,'#fff');rect(state.x-55,H-38,110,12,'#71ddec',6);break;
case'zombie-survival':state.z.forEach(z=>{circle(z.x,z.y,19,'#80b77b');text('☠',z.x,z.y+7,20,'#1b2c25')});text('❤️ '+state.life,60,35,18,'#ff809e');text('Tap zombies to shoot',W/2,H-22,15,'#d5e4ff');break;
case'tank-battle':state.enemy.forEach(e=>{rect(e.x-17,e.y-17,34,34,'#c16a79',5);circle(e.x,e.y,8,'#28334d')});state.shots.forEach(s=>circle(s.x,s.y,5,'#ffe08a'));rect(state.x-20,state.y-17,40,34,'#6acb9a',6);rect(state.x-5,state.y-29,10,18,'#b6f2d4',3);break;
case'2048-puzzle':for(let i=0;i<16;i++){let x=155+(i%4)*104,y=15+Math.floor(i/4)*104,v=state.board[i];rect(x,y,96,96,v?(['#334d75','#426c8b','#7a649a','#a66e83','#bd8754'][Math.min(4,Math.log2(v)-1)]||'#b98a55'):'#1a2740',9);if(v)text(v,x+48,y+60,26,'#fff')}break;
case'sudoku':for(let i=0;i<81;i++){let x=150+(i%9)*47,y=12+Math.floor(i/9)*46;rect(x,y,44,43,state.sel===i?'#51447c':'#1c2942',3);if(state.puzzle[i])text(state.puzzle[i],x+22,y+29,18,state.fixed.includes(i)?'#9de9ef':'#fff')}for(let i=0;i<=9;i++){ctx.strokeStyle=i%3===0?'#9f8bdb':'#43516e';ctx.lineWidth=i%3===0?3:1;ctx.beginPath();ctx.moveTo(150+i*47,12);ctx.lineTo(150+i*47,426);ctx.stroke();ctx.beginPath();ctx.moveTo(150,12+i*46);ctx.lineTo(573,12+i*46);ctx.stroke()}text('Select a square',W/2,435,12,'#aab8d5');break;
case'memory-match':state.cards.forEach((v,i)=>{let x=125+(i%4)*120,y=30+Math.floor(i/4)*95,open=state.open.includes(i)||state.done.includes(i);rect(x,y,105,78,open?'#51447c':'#243654',9);text(open?['','🌙','⭐','🍀','🔥','💎','🎈','🍉','🎵'][v]:'?',x+52,y+50,25)});break;
case'word-connect':text(state.chosen.map(i=>state.letters[i]).join(' ')||'Choose letters below',W/2,160,32,'#8ce9df');text('Found: '+state.found.length+'/'+state.words.length,W/2,220,18);break;
case'spot-difference':for(let i=0;i<20;i++){let x=70+(i%5)*120,y=45+Math.floor(i/5)*88;rect(x,y,90,60,state.found.includes(i)?'#3a806f':'#344567',8);circle(x+45,y+30,14,state.diff.includes(i)?'#ffb76b':'#6fc6db');if(state.found.includes(i))text('✓',x+45,y+38,22)}text('Find the different numbered tile on the right panel',W/2,425,13);break;
case'math-challenge':text(state.a+' + '+state.b+' = ?',W/2,190,55,'#8fe8ed');text('Time: '+state.time+'s',W/2,250,18);break;
case'car-parking':rect(state.park.x-30,state.park.y-22,60,44,'#347e64',5);text('P',state.park.x,state.park.y+8,22);state.ob.forEach(o=>rect(o.x,o.y,o.w,o.h,'#a24e69',7));rect(state.x-22,state.y-14,44,28,'#62d8ec',6);text('▲',state.x,state.y+7,17,'#10253a');break;
case'farm-life':rect(185,65,350,300,'#31543e',15);for(let i=0;i<3;i++)for(let j=0;j<3;j++){rect(210+j*100,90+i*90,82,72,'#79583e',7);text(state.crop===0?'＋':state.crop===1?'🌱':'🌾',251+j*100,137+i*90,25)}text('Coins: '+state.coins,360,405,20,'#ffe08a');break;
case'shop-tycoon':rect(175,65,370,280,'#334461',14);text('🏪 YOUR MINI SHOP',360,110,24);text('Stock: '+state.stock,360,180,24);text('Cash: '+state.cash+' coins',360,235,24,'#ffe08a');text('Items sold: '+state.sold,360,290,18);break;
case'city-builder':for(let i=0;i<25;i++){let x=190+(i%5)*70,y=35+Math.floor(i/5)*70;rect(x,y,62,62,state.tiles[i]?'#3e806d':'#263650',7);text(state.tiles[i]?'🏠':'＋',x+31,y+39,23)}text('Money: '+state.money+' | Population: '+state.pop,360,420,17,'#ffe08a');break;
case'fishing-adventure':rect(0,0,W,H,'#164b70');for(let i=0;i<4;i++){ctx.strokeStyle='#4da7c2';ctx.beginPath();ctx.moveTo(0,100+i*85);ctx.lineTo(W,100+i*85);ctx.stroke()}text(state.phase===2?'🐟 BITE! REEL NOW!':state.phase===1?'Waiting for a bite…':'🎣 Ready to fish?',W/2,210,30,'#fff');text('Fish caught: '+state.caught,W/2,270,18);break;
case'traffic-racer':for(let i=1;i<3;i++){ctx.setLineDash([18,15]);ctx.strokeStyle='#8493aa';ctx.beginPath();ctx.moveTo(i*W/3,0);ctx.lineTo(i*W/3,H);ctx.stroke()}ctx.setLineDash([]);state.cars.forEach(c=>rect(100+c.lane*220,c.y,48,70,'#e16d83',9));rect(100+state.lane*220,H-90,48,70,'#66d9e9',9);break;
case'tic-tac-toe':for(let i=0;i<9;i++){let x=220+(i%3)*95,y=85+Math.floor(i/3)*95;rect(x,y,84,84,'#253451',9);text(state.b[i]||'',x+42,y+57,43,state.b[i]==='X'?'#71deed':'#ff8cb8')}text('You are X',W/2,400,17);break;
case'chess':for(let i=0;i<64;i++){let x=190+(i%8)*43,y=25+Math.floor(i/8)*43;rect(x,y,42,42,(Math.floor(i/8)+i%8)%2?'#687c9b':'#d5d6cb',2);if(state.sel===i)rect(x,y,42,42,'#9c75da',2);let p=state.b[i];if(p&&p!=='.')text('♟♜♞♝♛♚'[ 'prnbqk'.indexOf(p.toLowerCase())]||p,x+21,y+31,27,p===p.toUpperCase()?'#fff':'#18233b')}text((state.turn==='w'?'White':'Black')+' to move',W/2,415,16);break;
case'ludo':circle(360,220,150,'#263e61');circle(360,220,105,'#172942');for(let i=0;i<30;i++){let a=i/30*Math.PI*2;circle(360+130*Math.cos(a),220+130*Math.sin(a),9,i%4===0?'#f5bd68':'#7d91b5')}circle(360+Math.cos(state.pos/30*Math.PI*2)*130,220+Math.sin(state.pos/30*Math.PI*2)*130,16,'#70e1c5');text('Progress '+Math.min(state.pos,30)+'/30',360,420,18);break;
case'8-ball-pool':rect(90,55,540,330,'#226b56',24);ctx.strokeStyle='#c99d65';ctx.lineWidth=12;ctx.strokeRect(95,60,530,320);[[110,75],[610,75],[110,365],[610,365],[360,62],[360,373]].forEach(p=>circle(p[0],p[1],17,'#101522'));circle(240,220,10,'#fff');state.balls.forEach((b,i)=>{if(b.on)circle(b.x,b.y,11,['#f4d05c','#df6678','#65a7e8'][i%3])});ctx.strokeStyle='#f5e8c8';ctx.beginPath();ctx.moveTo(240,220);ctx.lineTo(240+130*Math.cos(state.aim),220+130*Math.sin(state.aim));ctx.stroke();text('Pocketed '+state.pocket+'/8',360,420,17);break;
case'carrom':rect(105,25,510,390,'#a8784e',20);ctx.strokeStyle='#f0d2a2';ctx.lineWidth=8;ctx.strokeRect(130,50,460,340);[[150,70],[570,70],[150,370],[570,370]].forEach(p=>circle(p[0],p[1],22,'#1b2132'));state.coins.forEach((c,i)=>{if(c.on)circle(c.x,c.y,10,i%2?'#171b27':'#f4e5c7')});circle(360,345,14,'#d4a56d');text('Pocketed '+state.pocket+'/8',360,430,16);break;
case'solitaire':text('Draw and build sequences',W/2,50,18);state.deck.forEach((c,i)=>{let x=60+(i%8)*76,y=100+Math.floor(i/8)*95;if(!c){rect(x,y,58,78,'#1d694f',7);return}rect(x,y,58,78,state.selected===i?'#8066b8':'#e7e8ed',6);text(c.v,x+29,y+27,18,c.s%2?'#d54b68':'#18223a');text(['♠','♥','♣','♦'][c.s],x+29,y+55,20,c.s%2?'#d54b68':'#18223a')});text('Sequence moves: '+state.found,360,420,16);break;
}
}
canvas.addEventListener('pointerdown',e=>{if(!running)return;const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;if(id==='sudoku'){let c=Math.floor((x-150)/47),rr=Math.floor((y-12)/46);if(c>=0&&c<9&&rr>=0&&rr<9)state.sel=rr*9+c}else if(id==='zombie-survival'){}else if(id==='brick-breaker')state.x=x});
canvas.addEventListener('touchstart',e=>{if(id==='flappy-challenge'){e.preventDefault();flap()}},{passive:false});
if(id==='2048-puzzle'){let sx=0,sy=0;canvas.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});canvas.addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>Math.abs(dy))move2048(dx>0?1:-1,0);else move2048(0,dy>0?1:-1)},{passive:true})}
$('gameArea').addEventListener('click',()=>{});
$('pauseBtn').textContent='Pause';overlay('Ready to play?',meta[1]+' Press Start Game when ready.');
})();