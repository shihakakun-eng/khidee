{
const W=360,H=600,PY=500,K=3,LW=55,CX=180;
const $=s=>document.querySelector(s);
const cv=$('#cv'),g=cv.getContext('2d');
let RS=.5;
function sharp(){const w=cv.clientWidth||180,dpr=window.devicePixelRatio||1;const r=Math.max(1,Math.min(6,Math.round(w*dpr/180)));
 if(cv.width!==180*r){cv.width=180*r;cv.height=300*r}RS=r/2;g.setTransform(RS,0,0,RS,0,0);g.imageSmoothingEnabled=false}
sharp();
const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- Thai road signs as SVG ---------- */
const RING=(inner,fill='#fff')=>`<circle cx="50" cy="50" r="44" fill="${fill}" stroke="#d7262f" stroke-width="10"/>${inner}`;
const DIA=inner=>`<polygon points="50,3 97,50 50,97 3,50" fill="#ffd200" stroke="#111" stroke-width="4" stroke-linejoin="round"/>${inner}`;
const SLASH='<line x1="21" y1="21" x2="79" y2="79" stroke="#d7262f" stroke-width="9"/>';
const carShape=(x,y,c)=>`<rect x="${x}" y="${y}" width="16" height="30" rx="5" fill="${c}"/><rect x="${x+3}" y="${y+5}" width="10" height="6" rx="2" fill="#fff" opacity=".85"/>`;
const kid=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#111"><circle cx="0" cy="-16" r="5"/><path d="M-5 -10h10l3 14h-4l-1 14h-6l-1-14h-4z"/></g>`;
const SIGNS={
 noentry:()=>`<circle cx="50" cy="50" r="48" fill="#d7262f"/><rect x="17" y="40" width="66" height="20" fill="#fff"/>`,
 stop:()=>`<polygon points="30,3 70,3 97,30 97,70 70,97 30,97 3,70 3,30" fill="#d7262f"/><polygon points="32,9 68,9 91,32 91,68 68,91 32,91 9,68 9,32" fill="none" stroke="#fff" stroke-width="3"/><text x="50" y="60" text-anchor="middle" font-family="Mitr,Tahoma,sans-serif" font-size="27" font-weight="600" fill="#fff">หยุด</text>`,
 giveway:()=>`<polygon points="6,10 94,10 50,92" fill="#fff" stroke="#d7262f" stroke-width="9" stroke-linejoin="round"/><text x="50" y="38" text-anchor="middle" font-family="Mitr,Tahoma,sans-serif" font-size="15" font-weight="600" fill="#111">ให้ทาง</text>`,
 nopass:()=>RING(carShape(30,35,'#111')+carShape(54,35,'#d7262f')),
 noright:()=>RING(`<path d="M42 78V46q0-8 8-8h12" fill="none" stroke="#111" stroke-width="8"/><path d="M60 28l14 10-14 10z" fill="#111"/>`+SLASH),
 nouturn:()=>RING(`<path d="M62 78V44a12 12 0 0 0-24 0v18" fill="none" stroke="#111" stroke-width="8"/><path d="M28 58h20l-10 14z" fill="#111"/>`+SLASH),
 limit:v=>RING(`<text x="50" y="${String(v).length>2?62:64}" text-anchor="middle" font-family="Mitr,Tahoma,sans-serif" font-size="${String(v).length>2?30:38}" font-weight="600" fill="#111">${v}</text>`),
 nopark:()=>`<circle cx="50" cy="50" r="44" fill="#1a56b8" stroke="#d7262f" stroke-width="10"/><line x1="22" y1="22" x2="78" y2="78" stroke="#d7262f" stroke-width="9"/>`,
 keepleft:()=>`<circle cx="50" cy="50" r="47" fill="#1a56b8"/><path d="M68 30L38 60" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M28 46v26h26z" fill="#fff"/>`,
 school:()=>DIA(kid(40,60)+kid(60,62,.8)),
 walk:()=>DIA(`<g fill="#111"><circle cx="52" cy="28" r="6"/><path d="M47 36h9l6 14 8 4-2 4-10-5-2-4-2 10 8 12-5 3-8-12-6 12-5-3 7-14 1-12-6 6-4-3z"/></g>`),
 rail:()=>DIA(`<g fill="#111"><rect x="26" y="40" width="44" height="22" rx="3"/><rect x="58" y="30" width="14" height="14"/><rect x="32" y="33" width="8" height="8"/><circle cx="35" cy="66" r="5"/><circle cx="50" cy="66" r="5"/><circle cx="64" cy="66" r="5"/><rect x="20" y="72" width="60" height="3"/></g>`),
 curve:()=>DIA(`<path d="M58 76V54q0-14-14-20" fill="none" stroke="#111" stroke-width="8"/><path d="M34 22l-4 22 18-6z" fill="#111"/>`),
 light:()=>DIA(`<rect x="40" y="22" width="20" height="56" rx="5" fill="#111"/><circle cx="50" cy="34" r="6" fill="#d7262f"/><circle cx="50" cy="50" r="6" fill="#ffd200"/><circle cx="50" cy="66" r="6" fill="#22a559"/>`),
 distance:()=>DIA(carShape(42,18,'#111')+carShape(42,56,'#111')+`<path d="M30 46h12M30 54h12" stroke="#111" stroke-width="3"/>`),
 leftok:()=>`<rect x="5" y="12" width="90" height="76" rx="8" fill="#1a56b8" stroke="#fff" stroke-width="3"/><path d="M64 62V44q0-8-8-8H38" fill="none" stroke="#fff" stroke-width="8"/><path d="M42 24L25 36l17 12z" fill="#fff"/><text x="50" y="80" text-anchor="middle" font-family="Mitr,Tahoma,sans-serif" font-size="12" font-weight="600" fill="#fff">ซ้ายผ่านตลอด</text>`,
 amb:()=>`<rect x="5" y="5" width="90" height="90" rx="12" fill="#1a56b8"/><rect x="14" y="36" width="58" height="32" rx="4" fill="#fff"/><path d="M72 44h8l8 10v14H72z" fill="#fff"/><rect x="38" y="40" width="9" height="24" fill="#d7262f"/><rect x="31" y="47.5" width="23" height="9" fill="#d7262f"/><rect x="36" y="27" width="12" height="9" fill="#ff3b3b"/><circle cx="30" cy="72" r="7" fill="#111"/><circle cx="72" cy="72" r="7" fill="#111"/>`,
 lamp:()=>`<circle cx="50" cy="50" r="47" fill="#1a56b8"/><path d="M36 30q-12 20 0 40h8q10-20 0-40z" fill="#fff"/><path d="M54 34h20M56 50h22M54 66h20" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`
};
const svg=(k,v)=>`<svg viewBox="0 0 100 100" aria-hidden="true">${SIGNS[k](v)}</svg>`;
const IMG={};
function img(k,v){const id=k+(v||'');if(!IMG[id]){const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">${SIGNS[k](v)}</svg>`);IMG[id]=im}return IMG[id]}

/* ---------- Rules ---------- */
const RULES={
 red:{t:'ฝ่าสัญญาณไฟแดง',s:'light',why:'ไฟแดงแปลว่าต้องหยุดรถหลังเส้นหยุด เพราะรถทางอื่นกำลังได้สิทธิ์ไป ถ้าฝ่าไปอาจชนกลางแยก',ok:'เห็นไฟเหลืองให้ชะลอ แล้วหยุดหลังเส้นขาวจนกว่าไฟจะเป็นสีเขียว'},
 zebra:{t:'ไม่หยุดให้คนข้ามทางม้าลาย',s:'walk',why:'คนเดินเท้าบนทางม้าลายต้องได้ไปก่อน ผู้ขับขี่ต้องลดความเร็วและหยุดให้คนข้ามพ้นไปก่อน',ok:'ชะลอเมื่อเห็นป้ายหรือทางม้าลาย หยุดก่อนถึงแถบขาว แล้วรอจนคนข้ามพ้นถนนทั้งหมด'},
 ped:{t:'ชนคนเดินเท้า',s:'walk',why:'คนเดินถนนไม่มีอะไรป้องกันตัว แม้ความเร็วไม่มากก็บาดเจ็บสาหัสได้',ok:'มองหาคนเดินถนนเสมอ โดยเฉพาะใกล้ทางม้าลาย โรงเรียน และตลาด'},
 speed:{t:'ขับเร็วเกินกำหนด',s:'limit',why:'ยิ่งเร็วยิ่งเบรกไม่ทัน และแรงชนรุนแรงขึ้นมาก ต้องขับไม่เกินตัวเลขบนป้ายจำกัดความเร็ว',ok:'ดูป้ายวงกลมขอบแดงที่มีตัวเลข แล้วคุมความเร็วไม่ให้เกิน เขตโรงเรียนกับชุมชนมักกำหนดต่ำกว่าปกติ'},
 solid:{t:'แซงข้ามเส้นทึบ',s:'nopass',why:'เส้นทึบกลางถนนแปลว่าห้ามขับล้ำหรือแซง เพราะเป็นจุดที่มองไม่เห็นรถสวนได้ไกลพอ เช่น ใกล้ทางแยก ทางม้าลาย หรือเขตโรงเรียน',ok:'ขี่ตามคันหน้าไปก่อน รอให้เส้นกลางถนนเป็นเส้นประและทางข้างหน้าว่างจริงๆ จึงค่อยแซง'},
 left:{t:'ไม่ขี่ชิดซ้าย',s:'keepleft',why:'ประเทศไทยขับรถทางซ้าย และรถจักรยานยนต์ต้องขี่ในช่องซ้ายสุด ช่องขวาใช้สำหรับแซง',ok:'แซงเสร็จแล้วกลับเข้าช่องซ้ายสุดทันที'},
 wrong:{t:'ขี่ในช่องทางสวน',s:'keepleft',why:'ฝั่งขวาของเส้นกลางถนนเป็นทางของรถที่วิ่งสวนมา ขี่ค้างอยู่ฝั่งนั้นเสี่ยงชนประสานงา',ok:'อยู่ฝั่งซ้ายของเส้นกลางถนนเสมอ ข้ามไปเฉพาะตอนแซงในจุดที่เป็นเส้นประ'},
 headon:{t:'ชนรถที่วิ่งสวนมา',s:'nopass',why:'การแซงต้องเห็นทางข้างหน้าว่างพอ ถ้ามีรถสวนมาใกล้ห้ามแซงเด็ดขาด',ok:'มองไกลๆ ก่อนแซง ถ้าไม่แน่ใจให้ขี่ตามคันหน้าไปก่อน'},
 rear:{t:'ชนท้ายรถคันหน้า',s:'distance',why:'ต้องเว้นระยะห่างจากคันหน้าให้พอสำหรับเบรก ยิ่งเร็วยิ่งต้องเว้นไกล',ok:'เว้นระยะอย่างน้อย 2 ถึง 3 วินาทีจากคันหน้า และเบรกเมื่อเข้าใกล้'},
 stop:{t:'ไม่หยุดที่ป้ายหยุด',s:'stop',why:'ป้ายแปดเหลี่ยมสีแดงบังคับให้หยุดรถให้สนิทก่อนเส้นหยุด แล้วให้รถบนทางหลักไปก่อน',ok:'เบรกจนรถหยุดนิ่งก่อนเส้นขาว มองซ้ายขวาให้ปลอดภัย แล้วค่อยไปต่อ'},
 lamp:{t:'ไม่เปิดไฟหน้าตอนกลางคืน',s:'lamp',why:'กลางคืนและตอนฝนตกต้องเปิดไฟหน้า เพื่อให้เรามองเห็นทาง และให้รถคันอื่นมองเห็นเรา',ok:'เปิดไฟหน้าก่อนออกรถเมื่อมืดหรือฝนตก ในเกมกดปุ่ม ไฟ หรือปุ่ม L'},
 gap:{t:'ไม่เว้นระยะตอนถนนลื่น',s:'distance',why:'ถนนเปียกทำให้ล้อยึดเกาะถนนน้อยลง ต้องใช้ระยะเบรกไกลกว่าปกติ ขี่จี้คันหน้าเสี่ยงชนท้าย',ok:'ตอนฝนตกให้ลดความเร็ว และเว้นระยะจากคันหน้ามากกว่าตอนถนนแห้ง'},
 leftred:{t:'เลี้ยวซ้ายผ่านไฟแดงโดยไม่มีป้ายอนุญาต',s:'light',why:'จะเลี้ยวซ้ายผ่านไฟแดงได้เฉพาะแยกที่มีป้าย เลี้ยวซ้ายผ่านตลอด เท่านั้น ถ้าไม่มีป้ายต้องหยุดรอไฟเขียวเหมือนรถทางตรง',ok:'มองหาป้ายสีน้ำเงิน เลี้ยวซ้ายผ่านตลอด ถ้าไม่มีให้หยุดหลังเส้นจนไฟเขียว'},
 leftfast:{t:'เลี้ยวซ้ายโดยไม่ให้ทาง',s:'leftok',why:'ป้ายเลี้ยวซ้ายผ่านตลอดให้เลี้ยวได้ขณะไฟแดง แต่ต้องชะลอ และให้คนข้ามถนนกับรถที่มีสิทธิ์ไปก่อน',ok:'ชะลอ มองคนข้ามและรถทางขวา แล้วค่อยเลี้ยวอย่างระมัดระวัง'},
 uturn:{t:'กลับรถในที่ห้ามกลับรถ',s:'nouturn',why:'ป้ายห้ามกลับรถติดไว้ในจุดที่กลับรถแล้วอันตราย เช่น มองไม่เห็นรถสวนหรือใกล้ทางแยก ส่วนการขี่ย้อนศรก็ผิดกฎและเสี่ยงชนประสานงา',ok:'ขี่ต่อไปจนถึงจุดกลับรถหรือทางแยกที่อนุญาต แล้วค่อยกลับรถ'},
 noright:{t:'เลี้ยวขวาในที่ห้ามเลี้ยว',s:'noright',why:'ป้ายห้ามเลี้ยวขวาติดในแยกที่การเลี้ยวขวาจะตัดหน้ารถสวนหรือทำให้รถติด ส่วนการจอดรอกลางแยกก็กีดขวางรถคันอื่น',ok:'ตรงไปก่อน แล้วไปเลี้ยวที่แยกถัดไปหรือจุดกลับรถที่อนุญาต'},
 amb:{t:'ไม่หลีกทางให้รถพยาบาล',s:'amb',why:'รถพยาบาลที่เปิดไซเรนและไฟวับวาบกำลังพาคนเจ็บไปโรงพยาบาล ทุกวินาทีมีค่า ผู้ขับขี่ต้องชิดซ้ายและชะลอให้รถฉุกเฉินไปก่อนเสมอ',ok:'ได้ยินเสียงไซเรนให้มองกระจก ชิดซ้ายสุด แล้วชะลอหรือหยุดจนรถพยาบาลผ่านไป'},
 jay:{t:'ไม่ระวังคนข้ามถนนนอกทางม้าลาย',s:'walk',why:'แม้คนเดินจะข้ามตรงที่ไม่ใช่ทางม้าลาย ผู้ขับขี่ก็ยังต้องหยุดให้ เพราะชีวิตคนสำคัญกว่าการแย่งสิทธิ์บนถนน',ok:'เห็นคนยืนรอริมถนนให้เตรียมชะลอ ถ้าเขาก้าวลงมาให้เบรกและหยุดจนเขาข้ามพ้น'},
 rail:{t:'ฝ่าเครื่องกั้นทางรถไฟ',s:'rail',why:'เมื่อไฟกะพริบหรือเครื่องกั้นลง ต้องหยุดรถห่างจากรางไม่น้อยกว่า 5 เมตร เพราะรถไฟหยุดกะทันหันไม่ได้',ok:'หยุดหลังเส้นหยุด รอให้รถไฟผ่านและเครื่องกั้นยกขึ้นก่อน'}
};
const SIDE=['red','zebra','jay','amb','stop','rail','speed','solid','left','wrong','rear','leftred','uturn','noright','lamp','gap'];

/* ---------- Levels ---------- */
const LV=[
 {name:'ถนนในเมือง',tod:'ช่วงเช้า',n:2,vmax:80,lim:50,len:8400,traffic:2.0,zones:[[0,'city']],noPass:[],red:[],
  intro:['ถนนฝั่งเรามี 2 ช่อง มอเตอร์ไซค์ต้องขี่ช่องซ้ายสุด ช่องขวาไว้แซง','หยุดหลังเส้นขาวเมื่อไฟแดง','หยุดให้คนข้ามทางม้าลาย'],
  topics:['left','red','zebra','speed','rear'],
  ev:[{t:'limit',d:150,v:50},{t:'light',d:1500,turn:1},{t:'jay',d:2150},{t:'zebra',d:2700},{t:'slow',d:3300,lane:0,v:20,kind:'tuk',end:4600},{t:'choice',d:4050,q:'leftred'},{t:'light',d:4900,turn:0},{t:'slow',d:5500,lane:0,v:24,kind:'car',end:6600},{t:'amb',d:5750},{t:'zebra',d:6900},{t:'light',d:7700,turn:1}]},
 {name:'เขตโรงเรียน',tod:'ช่วงกลางวัน',n:1,vmax:70,lim:50,len:8900,traffic:2.7,zones:[[0,'town'],[1300,'school'],[4500,'town']],noPass:[[1500,4400]],red:[[1500,4400]],
  intro:['ถนนแคบ มีช่องเดียวต่อฝั่ง ถ้าจะแซงต้องข้ามไปฝั่งรถสวน','เขตโรงเรียนจำกัดความเร็ว 30 และเส้นกลางถนนเป็นเส้นทึบ ห้ามแซง','ป้ายหยุดแปดเหลี่ยม ต้องหยุดให้สนิทก่อนไปต่อ'],
  topics:['speed','solid','zebra','stop','red','wrong'],
  ev:[{t:'limit',d:150,v:50},{t:'school',d:1250},{t:'limit',d:1500,v:30},{t:'slow',d:1900,lane:0,v:15,kind:'truck',end:2600},{t:'zebra',d:3000,kids:1},{t:'limit',d:4500,v:50},{t:'jay',d:5050},{t:'stop',d:5600},{t:'slow',d:6300,lane:0,v:22,kind:'car',end:7600},{t:'choice',d:7000,q:'nouturn'},{t:'light',d:8200,turn:1}]},
 {name:'ทางหลวงชนบท',tod:'ช่วงเย็น',n:2,vmax:100,lim:90,len:9400,traffic:1.8,zones:[[0,'country'],[4200,'town'],[5900,'country']],noPass:[],red:[],
  intro:['ความเร็วสูงขึ้น ต้องมองไกลและเบรกเร็วขึ้น','ทางข้ามรถไฟ ไฟกะพริบเมื่อไหร่ต้องหยุดรอ','เข้าเขตชุมชนแล้วต้องลดความเร็ว'],
  topics:['speed','left','rail','zebra','red','rear'],
  ev:[{t:'limit',d:150,v:90},{t:'slow',d:1200,lane:0,v:45,kind:'truck',end:2700},{t:'amb',d:1750},{t:'rail',d:3300},{t:'limit',d:4200,v:60},{t:'jay',d:4550},{t:'zebra',d:5000},{t:'limit',d:5900,v:90},{t:'slow',d:6400,lane:0,v:50,kind:'truck',end:7700},{t:'choice',d:7950,q:'leftok'},{t:'light',d:8600,turn:1}]},
 {name:'ฝนตกกลางคืน',tod:'กลางคืน ฝนตก',n:2,vmax:90,lim:60,len:9000,traffic:2.2,night:1,rain:1,zones:[[0,'town'],[3400,'country'],[6600,'town']],noPass:[],red:[],
  intro:['มืดแล้ว เปิดไฟหน้าก่อนออกเดินทาง กดปุ่ม ไฟ หรือปุ่ม L','ถนนลื่น เบรกแล้วรถหยุดช้ากว่าเดิม ต้องลดความเร็วและเว้นระยะจากคันหน้าให้มากขึ้น','ไฟแดงกับทางม้าลายยังต้องหยุดเหมือนเดิม'],
  topics:['lamp','gap','speed','left','red','zebra'],
  ev:[{t:'limit',d:150,v:60},{t:'light',d:1600,turn:1},{t:'slow',d:2300,lane:0,v:28,kind:'truck',end:3500},{t:'amb',d:2650},{t:'zebra',d:4200},{t:'choice',d:5200,q:'noright'},{t:'slow',d:6000,lane:0,v:30,kind:'car',end:7200},{t:'jay',d:7550},{t:'light',d:8200,turn:1}]}
];
const LBL=i=>i<3?`ด่าน ${i+1}`:'ด่านพิเศษ';
const CH={
 leftred:{sign:'light',learn:'leftred',ask:'ไฟแดงที่แยกข้างหน้า คุณจะเลี้ยวซ้าย และแยกนี้ไม่มีป้าย เลี้ยวซ้ายผ่านตลอด จะทำอย่างไรดี',o:[['หยุดหลังเส้น รอไฟเขียวแล้วค่อยเลี้ยว',1],['เลี้ยวซ้ายไปเลย เพราะเลี้ยวซ้ายผ่านได้ทุกแยก',0,'leftred'],['ขึ้นทางเท้าเลี่ยงไฟแดงไป',0,'leftred']],good:'ถูกต้อง แยกที่ไม่มีป้ายอนุญาต ต้องรอไฟเขียวเหมือนรถทางตรง'},
 leftok:{sign:'leftok',learn:'leftred',ask:'ไฟแดง แต่แยกนี้มีป้าย เลี้ยวซ้ายผ่านตลอด และคุณจะเลี้ยวซ้าย จะทำอย่างไรดี',o:[['ชะลอ ให้ทางคนข้ามและรถที่มีสิทธิ์ก่อน แล้วค่อยเลี้ยว',1],['เลี้ยวเร็วๆ เพราะป้ายให้สิทธิ์เราไปก่อน',0,'leftfast'],['หยุดรอไฟเขียว ห้ามเลี้ยวเด็ดขาด',2,'ไม่ผิดกฎ แต่ป้ายนี้อนุญาตให้เลี้ยวซ้ายได้อย่างระมัดระวัง การหยุดรอโดยไม่จำเป็นทำให้รถข้างหลังติด']],good:'ถูกต้อง ป้ายนี้ให้เลี้ยวได้ แต่ยังต้องชะลอและให้ทางคนข้ามก่อน'},
 nouturn:{sign:'nouturn',learn:'uturn',ask:'คุณขี่เลยร้านที่จะไปแล้ว ตรงนี้มีป้ายห้ามกลับรถ จะทำอย่างไรดี',o:[['ขี่ต่อไปกลับรถที่จุดกลับรถข้างหน้า',1],['กลับรถตรงนี้เลย ตอนนี้ถนนว่าง',0,'uturn'],['ขี่ย้อนศรชิดซ้ายกลับไปที่ร้าน',0,'uturn']],good:'ถูกต้อง ไปกลับรถในจุดที่อนุญาตปลอดภัยกว่า'},
 noright:{sign:'noright',learn:'noright',ask:'แยกข้างหน้ามีป้ายห้ามเลี้ยวขวา แต่บ้านเพื่อนอยู่ทางขวา จะทำอย่างไรดี',o:[['ตรงไปก่อน แล้วไปเลี้ยวที่แยกที่อนุญาต',1],['เลี้ยวขวาเร็วๆ ตอนไม่มีรถ',0,'noright'],['จอดรอกลางแยกจนได้จังหวะเลี้ยว',0,'noright']],good:'ถูกต้อง ป้ายบังคับต้องทำตามแม้ทางจะว่าง'}
};
const MEDALS=[
 {k:'first',n:'ออกเดินทางครั้งแรก',d:'ขี่จบด่านไหนก็ได้ 1 ด่าน'},
 {k:'clean',n:'ด่านไร้ที่ติ',d:'จบด่านใดก็ได้โดยไม่ผิดกฎเลย'},
 {k:'perfect',n:'ยอดนักขี่ใจดี',d:'จบ 3 ด่านหลักในเกมเดียวโดยไม่ผิดกฎเลย'},
 {k:'zebra',n:'ใจดีกับคนเดินถนน',d:'หยุดหรือชะลอให้คนข้ามครบทุกทางม้าลายในด่าน'},
 {k:'combo5',n:'คอมโบ 5',d:'ทำถูกต่อเนื่อง 5 ครั้ง'},
 {k:'combo10',n:'คอมโบ 10',d:'ทำถูกต่อเนื่อง 10 ครั้ง'},
 {k:'signs',n:'นักอ่านป้าย',d:'มินิเกมป้ายถูก 8 ข้อขึ้นไปในรอบเดียวโดยไม่ตอบผิด'},
 {k:'ready',n:'พร้อมก่อนออกรถ',d:'เตรียมตัวก่อนออกเดินทางได้เต็ม 120'},
 {k:'wise',n:'ตัดสินใจเฉียบ',d:'ตอบสถานการณ์ทางแยกถูกทั้ง 3 ข้อในเกมเดียว'},
 {k:'night',n:'นักขี่ราตรี',d:'ผ่านด่านพิเศษฝนตกกลางคืน'},
 {k:'stars9',n:'สะสม 9 ดาว',d:'เก็บดาวรวม 9 ดวงจาก 3 ด่านหลัก'},
 {k:'all',n:'ครบทุกดาว',d:'เก็บดาวครบ 12 ดวงรวมด่านพิเศษ'}
];
const SKINS=[
 {n:'ฟ้าคลาสสิก',b:'#1e88e5',h:'#ffd21f'},
 {n:'แดงเพลิง',b:'#d32f2f',h:'#f5f5f5',need:3},
 {n:'เขียวใบตอง',b:'#2e9d48',h:'#ffeb3b',need:6},
 {n:'ชมพูซากุระ',b:'#ec6fa8',h:'#ffffff',need:9},
 {n:'ม่วงราตรี',b:'#6a3fb5',h:'#9ee7ff',night:1},
 {n:'ทองคำ',b:'#d4a017',h:'#222222',medals:8}
];
const PT=[
 {q:'เห็นไฟเหลืองก่อนถึงแยก ควรทำอย่างไร',o:['ชะลอและเตรียมหยุด','เร่งให้ผ่านแยกก่อนไฟแดง','บีบแตรเตือนรถคันอื่น']},
 {q:'เส้นกลางถนนเป็นเส้นทึบ หมายความว่าอะไร',o:['ห้ามแซงหรือขับล้ำเส้น','แซงได้ถ้าไม่มีรถสวน','จอดรถริมเส้นได้']},
 {q:'รถจักรยานยนต์ควรขี่ในช่องทางไหน',o:['ช่องซ้ายสุด','ช่องขวาสุด','ช่องไหนก็ได้ที่ว่าง']},
 {q:'ทางรถไฟมีไฟกะพริบ ต้องหยุดห่างรางอย่างน้อยเท่าไร',o:['5 เมตร','1 เมตร','ไม่ต้องหยุดถ้ายังไม่เห็นรถไฟ']},
 {q:'ไฟแดง และแยกนี้ไม่มีป้ายเลี้ยวซ้ายผ่านตลอด ถ้าจะเลี้ยวซ้ายต้องทำอย่างไร',o:['หยุดรอไฟเขียว','เลี้ยวซ้ายได้เลย','บีบแตรแล้วเลี้ยว']},
 {q:'ขี่ตอนกลางคืนที่ฝนตก ข้อใดถูกต้อง',o:['เปิดไฟหน้า ลดความเร็ว และเว้นระยะไกลขึ้น','ขี่เร็วขึ้นจะได้ถึงก่อนฝนหนัก','ปิดไฟหน้าจะได้ไม่แยงตารถสวน']},
 {q:'คนกำลังเดินบนทางม้าลาย ผู้ขับขี่ต้องทำอย่างไร',o:['หยุดรอให้คนข้ามพ้นก่อน','บีบแตรให้คนรีบเดิน','ขับอ้อมคนไป']},
 {q:'ป้ายวงกลมขอบแดงมีเลข 30 หมายความว่าอะไร',o:['ขับได้ไม่เกิน 30 กม./ชม.','ต้องขับอย่างน้อย 30 กม./ชม.','อีก 30 เมตรถึงทางแยก']}
];

const CHK=[
 {t:'สวมหมวกกันน็อกและล็อกสายรัดคาง',ok:1,why:'หมวกกันน็อกช่วยลดการบาดเจ็บที่ศีรษะได้มาก กฎหมายบังคับให้ทั้งคนขี่และคนซ้อนต้องสวม'},
 {t:'พกใบอนุญาตขับขี่ติดตัว',ok:1,why:'ผู้ขับขี่ต้องมีใบอนุญาตขับขี่ และแสดงต่อเจ้าหน้าที่ได้เมื่อถูกเรียกตรวจ'},
 {t:'ตรวจไฟหน้า ไฟเบรก และไฟเลี้ยวก่อนออกรถ',ok:1,why:'ไฟที่ใช้งานได้ทำให้คนอื่นเห็นเรา และรู้ว่าเรากำลังจะเลี้ยวหรือหยุด'},
 {t:'ดื่มเบียร์สักกระป๋องให้ผ่อนคลายก่อนขี่',ok:0,why:'แอลกอฮอล์ทำให้ตอบสนองช้าและตัดสินใจพลาด ห้ามขับขี่ขณะเมาสุรา'},
 {t:'ถือมือถือไว้ดูแผนที่ระหว่างขี่',ok:0,why:'ห้ามใช้โทรศัพท์ขณะขับขี่ เว้นแต่ใช้อุปกรณ์เสริมที่ไม่ต้องถือ ถ้าจะดูแผนที่ให้ติดที่ยึดหรือจอดดูข้างทาง'},
 {t:'ให้เพื่อนสองคนซ้อนท้ายพร้อมกัน',ok:0,why:'มอเตอร์ไซค์ให้ซ้อนได้เพียง 1 คน การซ้อนสามทำให้ทรงตัวและเบรกได้ยาก'}
];

const QB=[
 {k:'noentry',n:'ห้ามเข้า',e:'วงกลมพื้นแดงมีแถบขาว ห้ามรถทุกชนิดเข้าไปในทางนั้น มักติดที่ทางเข้าถนนเดินรถทางเดียว'},
 {k:'stop',n:'หยุด',e:'ป้ายแปดเหลี่ยมสีแดง ต้องหยุดรถให้สนิท แล้วให้รถทางหลักไปก่อน'},
 {k:'giveway',n:'ให้ทาง',e:'สามเหลี่ยมหัวกลับ ต้องชะลอและให้รถในทางหลักไปก่อน ไม่จำเป็นต้องหยุดถ้าทางว่าง'},
 {k:'nopass',n:'ห้ามแซง',e:'ป้ายบังคับรูปวงกลมขอบแดงที่มีรถสองคัน ห้ามแซงรถคันอื่นในช่วงนั้น'},
 {k:'noright',n:'ห้ามเลี้ยวขวา',e:'ลูกศรเลี้ยวขวาที่มีขีดแดงทับ ห้ามเลี้ยวขวาที่ทางแยกข้างหน้า'},
 {k:'nouturn',n:'ห้ามกลับรถ',e:'ลูกศรรูปตัวยูที่มีขีดแดงทับ ห้ามกลับรถในบริเวณนั้น'},
 {k:'limit',v:60,n:'จำกัดความเร็ว',e:'ตัวเลขในวงกลมขอบแดงคือความเร็วสูงสุดที่ขับได้ หน่วยเป็นกิโลเมตรต่อชั่วโมง'},
 {k:'nopark',n:'ห้ามจอดรถ',e:'วงกลมพื้นน้ำเงินขอบแดงมีขีดเดียว จอดรถไม่ได้ แต่หยุดรับส่งชั่วครู่ได้ ถ้าเป็นกากบาทแดงจะแปลว่าห้ามหยุดรถ'},
 {k:'keepleft',n:'ให้ชิดซ้าย',e:'ป้ายบังคับพื้นน้ำเงินแปลว่าต้องทำตาม ลูกศรชี้ลงซ้ายแปลว่าให้ขับผ่านทางด้านซ้ายของป้าย'},
 {k:'school',n:'โรงเรียน ระวังเด็ก',e:'ป้ายเตือนสีเหลืองรูปสี่เหลี่ยมข้าวหลามตัด เตือนว่าข้างหน้าเป็นเขตโรงเรียน ให้ลดความเร็ว'},
 {k:'rail',n:'ทางข้ามทางรถไฟ',e:'ป้ายเตือนว่าข้างหน้ามีทางรถไฟตัดผ่าน ให้ชะลอและพร้อมหยุดเมื่อมีสัญญาณ'},
 {k:'walk',n:'ทางคนข้าม',e:'ป้ายเตือนว่าข้างหน้ามีทางม้าลาย ให้ลดความเร็วและพร้อมหยุดให้คนข้าม'},
 {k:'curve',n:'ทางโค้งซ้าย',e:'ป้ายเตือนว่าข้างหน้าเป็นทางโค้งไปทางซ้าย ให้ลดความเร็วก่อนเข้าโค้ง'},
 {k:'light',n:'สัญญาณไฟจราจรข้างหน้า',e:'ป้ายเตือนว่าข้างหน้ามีไฟจราจร ให้เตรียมหยุดถ้าไฟเปลี่ยน'}
];

/* ---------- State ---------- */
let best=0;try{best=+localStorage.getItem('khidee-px-best')||0}catch(e){}
const S={screen:'menu',lv:0,score:0,stars:[0,0,0,0],learned:{},used:[],streak:0,vl:[],chN:0,chOk:0};
const newStats=()=>({lv:[[0,0],[0,0],[0,0],[0,0]],viol:{},ok:{},sign:{},ch:{},tests:[]});
let SAVE={stars:[0,0,0,0],medals:{},skin:0,st:newStats()};
try{const o=JSON.parse(localStorage.getItem('khidee-px-save')||'null');if(o&&typeof o==='object'){SAVE=Object.assign(SAVE,o);SAVE.st=Object.assign(newStats(),o.st||{})}}catch(e){}
while(SAVE.stars.length<4)SAVE.stars.push(0);
function store(){try{localStorage.setItem('khidee-px-save',JSON.stringify(SAVE))}catch(e){}}
const mainStars=()=>SAVE.stars.slice(0,3).reduce((a,b)=>a+b,0);
const allStars=()=>SAVE.stars.reduce((a,b)=>a+b,0);
const medalCount=()=>MEDALS.filter(m=>SAVE.medals[m.k]).length;
const nightOpen=()=>SAVE.stars.slice(0,3).every(v=>v>0);
const skinOpen=sk=>allStars()>=(sk.need||0)&&(!sk.night||SAVE.stars[3]>0)&&(!sk.medals||medalCount()>=sk.medals);
const skinLock=sk=>sk.night?'ผ่านด่านพิเศษก่อน':sk.medals?`ต้องมี ${sk.medals} เหรียญ`:`ต้องมี ${sk.need} ดาว`;
let G=null;
const keys={up:0,dn:0};
const laneX=i=>G.rl+LW*(i+.5);
const sy=d=>PY-(d-G.d);

function newLevel(i,preview){
 const L=LV[i],n=L.n;
 G={L,i,n,rl:CX-n*LW,rr:CX+n*LW,d:0,x:0,v:preview?40:0,lane:0,limit:L.lim,ev:L.ev.map(e=>({...e})),cars:[],peds:[],cross:[],train:null,
  spawnT:.5,t:0,overT:0,leftT:0,wrongT:0,grace:0,overWarn:0,leftWarn:0,wrongWarn:0,hearts:3,viol:0,bad:{},score0:S.score,preview,pause:0,over:0,signs:[],fx:[],puffT:0,cd:0,goT:0,lamp:0,darkT:0,darkWarn:0,gapT:0,gapWarn:0,zN:0,zOk:0,chq:null,chOpts:null};
 G.x=laneX(0);
 for(const e of G.ev){
  if(e.t==='limit')G.signs.push({k:'limit',v:e.v,d:e.d});
  if(e.t==='school')G.signs.push({k:'school',d:e.d});
  if(e.t==='zebra')G.signs.push({k:e.kids?'school':'walk',d:e.d-230});
  if(e.t==='rail')G.signs.push({k:'rail',d:e.d-290});
  if(e.t==='stop')G.signs.push({k:'stop',d:e.d-6});
  if(e.t==='light')G.signs.push({k:'light',d:e.d-320});
 }
 for(const z of L.noPass)G.signs.push({k:'nopass',d:z[0]+20});
 for(const e of G.ev){if(e.t==='choice')G.signs.push({k:CH[e.q].sign,d:e.d-140});if(e.t==='zebra')G.zN++}
 lampUI();
 G.signs.forEach(s=>img(s.k,s.v));
 if(preview){for(let k=0;k<4;k++)G.cars.push(mkCar(-1,600+k*260,laneX(n+(k%n)),50))}
 hud();
}
function sceneAt(d){let s='city';for(const z of G.L.zones)if(d>=z[0])s=z[1];return s}
function inNoPass(d){
 for(const z of G.L.noPass)if(d>=z[0]&&d<=z[1])return true;
 for(const e of G.ev){if((e.t==='light'||e.t==='stop'||e.t==='rail')&&d>e.d-150&&d<e.d+110)return true;if(e.t==='zebra'&&d>e.d-130&&d<e.d+40)return true}
 return false;
}
function gapAt(d){
 for(const e of G.ev){if((e.t==='light'||e.t==='stop')&&d>e.d+4&&d<e.d+96)return true;if(e.t==='rail'&&d>e.d+42&&d<e.d+88)return true;if(e.t==='zebra'&&d>e.d&&d<e.d+30)return true}
 return false;
}
const CARCOL=['#e8eef4','#2f6fd0','#c0392b','#111c2a','#8e9aa6','#f2b134','#16a085','#7d3c98'];
function mkCar(dir,d,x,v,kind){
 kind=kind||(rnd(d*1.3)<.15?'truck':rnd(d*2.1)<.2?'tuk':rnd(d*3.7)<.18?'moto':'car');
 const sz={car:[28,50],truck:[32,78],tuk:[26,40],moto:[12,28],amb:[28,56]}[kind];
 return {dir,d,x,v,kind,w:sz[0],h:sz[1],col:CARCOL[Math.floor(rnd(d*5.3+x)*CARCOL.length)]};
}

/* ---------- Update ---------- */
function update(dt){
 const L=G.L;G.t+=dt;
 if(keys.dn)G.v-=(L.rain?48:75)*dt;else if(keys.up)G.v+=34*dt;else G.v-=6*dt;
 G.v=Math.max(0,Math.min(L.vmax,G.v));
 const prev=G.d;G.d+=G.v*K*dt;
 if(keys.up&&G.v>2&&G.v<L.vmax-.5){G.puffT-=dt;if(G.puffT<=0){G.puffT=.08;G.fx.push({k:'puff',x:G.x+rnd(G.t*17)*6-3,d:G.d-22,life:.55,max:.55})}}
 const tx=laneX(G.lane),dx=tx-G.x;G.x+=Math.sign(dx)*Math.min(Math.abs(dx),170*dt);
 const fp=prev+15,fn=G.d+15;
 for(const e of G.ev){
  if(G.pause)return;
  const dist=e.d-fn;
  if(e.t==='limit'||e.t==='school'){
   if(!e.done&&fn>=e.d){e.done=1;if(e.t==='limit'){G.limit=e.v;toast(`ป้ายจำกัดความเร็ว ${e.v} กม./ชม.`,'info')}else toast('เขตโรงเรียน ระวังเด็ก ลดความเร็วลง','info')}
  }else if(e.t==='light'){
   if(!e.st){e.st='g';e.tt=0}
   e.tt+=dt;
   if(e.st==='g'&&e.turn&&!e.done&&dist>0&&dist<Math.max(300,G.v*K*2.6)){e.st='y';e.tt=0}
   else if(e.st==='y'&&e.tt>1.3){e.st='r';e.tt=0;e.wait=0;spawnCross(e,2)}
   else if(e.st==='r'){if(G.v<1.5&&dist>-5&&dist<230)e.wait+=dt;if(e.wait>1.6||e.tt>8){e.ok=e.wait>1.6;e.st='g';e.tt=0;e.done=1}}
   if(!e.passed&&fp<e.d&&fn>=e.d){e.passed=1;e.done=1;
    if(e.st==='r'){viol('red',()=>{e.st='g';G.cross=G.cross.filter(c=>c.e!==e)})}
    else if(e.st==='y')toast('ไฟเหลืองแปลว่าเตรียมหยุด คราวหน้าลองชะลอดูนะ','warn');
    else if(e.ok)good('red','หยุดรอไฟแดง',100);
   }
  }else if(e.t==='stop'){
   if(!e.cs&&dist<480){e.cs=1;spawnCross(e,1)}
   if(!e.stopped&&G.v<1.5&&dist>-5&&dist<150){e.stopped=1;toast('รถหยุดสนิทแล้ว มองซ้ายขวาก่อนไปต่อ','info')}
   if(!e.passed&&fp<e.d&&fn>=e.d){e.passed=1;e.stopped?good('stop','หยุดสนิทที่ป้ายหยุด',100):viol('stop')}
  }else if(e.t==='zebra'){
   if(!e.sp&&dist<400){e.sp=1;const k=e.kids?3:1+Math.floor(rnd(e.d)*2);
    for(let i=0;i<k;i++)G.peds.push({e,x:G.rr+16+i*18,y:e.d+8+(i*7)%16,sp:52+rnd(e.d+i)*18,kid:!!e.kids,ph:i*1.7,col:['#e74c3c','#8e44ad','#27ae60','#f39c12'][i%4]})}
   const busy=G.peds.some(p=>p.e===e&&p.x>G.rl-8&&p.x<G.rr+8);
   if(busy&&G.v<1.5&&dist>-5&&dist<240)e.waited=1;
   if(!e.passed&&fp<e.d&&fn>=e.d){e.passed=1;
    if(busy)viol('zebra',()=>{G.peds=G.peds.filter(p=>p.e!==e)});
    else if(e.waited){G.zOk++;good('zebra','หยุดให้คนข้ามทางม้าลาย',100)}
    else if(G.v<=30){G.zOk++;good('zebra','ชะลอที่ทางม้าลาย',30)}
   }
  }else if(e.t==='rail'){
   if(!e.st){e.st='o';e.tt=0}
   e.tt+=dt;
   if(e.st==='o'&&!e.done&&dist>0&&dist<Math.max(340,G.v*K*2.8)){e.st='w';e.tt=0;toast('สัญญาณเตือนรถไฟ! เตรียมหยุด','warn')}
   else if(e.st==='w'&&e.tt>1.1){e.st='c';e.tt=0}
   else if(e.st==='c'&&e.tt>1.2&&!G.train){G.train={e,x:-430,len:410};e.st='t'}
   else if(e.st==='t'&&!G.train){e.st='l';e.tt=0}
   else if(e.st==='l'&&e.tt>.9){e.st='o';e.done=1}
   if(e.st!=='o'&&G.v<1.5&&dist>-5&&dist<240)e.waited=1;
   if(!e.passed&&fp<e.d&&fn>=e.d){e.passed=1;
    if(e.st!=='o'&&e.st!=='l')viol('rail',()=>{G.train=null;e.st='o';e.done=1});
    else if(e.waited)good('rail','หยุดรอรถไฟผ่าน',150);
   }
  }else if(e.t==='choice'){
   if(!e.passed&&fp<e.d&&fn>=e.d){e.passed=1;askChoice(e);return}
  }else if(e.t==='amb'){
   if(!e.sp&&fn>=e.d){e.sp=1;const c=mkCar(1,G.d-430,laneX(1),Math.max(G.v+38,72),'amb');c.end=1e9;G.cars.push(c);toast('ได้ยินเสียงไซเรน! รถพยาบาลมาข้างหลัง ชิดซ้ายให้ทาง','warn');sfx('siren')}
  }else if(e.t==='jay'){
   if(!e.sp&&dist<420){e.sp=1;G.peds.push({e,x:G.rl-8,y:e.d,sp:0,dir:1,kid:false,ph:0,col:'#2e86c1',jay:1})}
   const jp=G.peds.find(p=>p.e===e);
   if(jp&&!jp.sp&&dist<Math.max(170,G.v*K*1.2)){jp.sp=30;toast('ระวัง! มีคนเดินข้ามถนนตรงที่ไม่ใช่ทางม้าลาย','warn')}
   const inRoad=G.peds.some(p=>p.e===e&&p.sp>0&&p.x>G.rl-8&&p.x<G.rr+8);
   if(inRoad&&G.v<=25&&dist>-5&&dist<260)e.waited=1;
   if(!e.passed&&fp<e.d&&fn>=e.d){e.passed=1;
    if(e.waited)good('jay','หยุดให้คนข้ามถนน',90);
    else if(!inRoad&&jp&&jp.x>=G.rr+8)good('jay','ระวังคนข้ามถนน',40);
    else if(inRoad)toast('เฉียดคนข้ามถนน ต้องชะลอให้มากกว่านี้','warn');
   }
  }else if(e.t==='slow'){
   if(!e.sp&&G.d>e.d-650){e.sp=1;const c=mkCar(1,e.d,laneX(e.lane),e.v,e.kind);c.end=e.end;G.cars.push(c)}
  }
 }
 if(G.pause)return;
 // oncoming traffic
 G.spawnT-=dt;
 if(G.spawnT<=0){
  G.spawnT=L.traffic*(.55+rnd(G.t*3.1)*.9);
  const lane=G.n+Math.floor(rnd(G.t*7.7)*G.n),x=laneX(lane),d=G.d+780;
  if(d<L.len-100&&!G.cars.some(c=>Math.abs(c.x-x)<5&&Math.abs(c.d-d)<140))G.cars.push(mkCar(-1,d,x,45+rnd(G.t*9.1)*25));
 }
 moveCars(dt);
 // peds
 for(const p of G.peds){p.x+=(p.dir||-1)*p.sp*dt;if(p.sp)p.ph+=dt*8}
 G.peds=G.peds.filter(p=>p.dir===1?p.x<G.rr+46:p.x>G.rl-46);
 for(const c of G.cross)c.x+=c.v*dt;
 G.cross=G.cross.filter(c=>c.x>-80&&c.x<W+80);
 if(G.train){G.train.x+=300*dt;if(G.train.x>W+30)G.train=null}
 // collisions
 const pw=14,ph=30;
 for(const a of G.cars){if(a.kind!=='amb'||a.res)continue;
  const rel=G.d-a.d;
  if(Math.abs(a.x-G.x)<26&&rel>-30&&rel<62){a.res=1;G.hit=a;viol('amb',()=>{G.lane=0;G.x=laneX(0);a.d=G.d+90});return}
  if(rel<-60){a.res=1;good('amb','หลบให้รถพยาบาลไปก่อน',100)}
 }
 for(const c of G.cars){
  if(c.kind==='amb')continue;
  if(Math.abs(c.x-G.x)<(pw+c.w-4)/2&&Math.abs(c.d-G.d)<(ph+c.h-4)/2){
   G.hit=c;
   if(c.dir===-1)viol('headon',()=>{G.cars=G.cars.filter(o=>o!==c)});
   else viol('rear',()=>{G.cars=G.cars.filter(o=>o!==c)});
   return;
  }
 }
 for(const p of G.peds){
  if(Math.abs(p.x-G.x)<12&&Math.abs(p.y-G.d)<20){const e=p.e;e.passed=1;G.hit=p;viol(p.jay?'jay':'ped',()=>{G.peds=G.peds.filter(q=>q.e!==e)});return}
 }
 // lane discipline
 const nearSlow=G.cars.some(c=>c.dir===1&&!c.park&&c.kind!=='amb'&&c.d-G.d<300&&c.d-G.d>-120);
 const backIn=()=>{G.lane=G.n-1;G.x=laneX(G.lane);G.wrongT=0};
 if(G.x>CX+3){
  if(inNoPass(G.d)){viol('solid',backIn);return}
  if(!nearSlow){G.wrongT+=dt;if(G.wrongT>1.8&&!G.wrongWarn){G.wrongWarn=1;toast('กลับเข้าฝั่งซ้ายของเส้นกลางถนน!','warn')}if(G.wrongT>3.6){viol('wrong',backIn);return}}
 }else{G.wrongT=0;G.wrongWarn=0}
 const li=Math.floor((G.x-G.rl)/LW);
 if(G.n===2&&li===1&&G.x<=CX+3){
  if(!nearSlow)G.leftT+=dt;
  if(G.leftT>2.5&&!G.leftWarn){G.leftWarn=1;toast('มอเตอร์ไซค์ต้องขี่ช่องซ้ายสุดนะ','warn')}
  if(G.leftT>5.5){viol('left',()=>{G.lane=0;G.x=laneX(0);G.leftT=0});return}
 }else{G.leftT=0;G.leftWarn=0}
 // night: headlight and following distance on wet road
 if(L.night){
  if(!G.lamp&&G.d>120){G.darkT+=dt;if(!G.darkWarn){G.darkWarn=1;toast('มืดแล้ว เปิดไฟหน้าด้วย กดปุ่ม ไฟ หรือ L','warn')}if(G.darkT>4){viol('lamp',()=>{G.lamp=1;G.darkT=0;lampUI()});return}}
  else{G.darkT=0;G.darkWarn=0}
 }
 if(L.rain){
  let ahead=null;for(const c of G.cars)if(c.dir===1&&!c.park&&c.kind!=='amb'&&Math.abs(c.x-G.x)<20&&c.d>G.d&&(!ahead||c.d<ahead.d))ahead=c;
  const gap=ahead?ahead.d-ahead.h/2-(G.d+15):1e9;
  if(G.v>12&&gap<G.v*K*.7){G.gapT+=dt;if(G.gapT>1.2&&!G.gapWarn){G.gapWarn=1;toast('ถนนลื่น ถอยห่างจากคันหน้าอีกหน่อย','warn')}
   if(G.gapT>3.2){viol('gap',()=>{G.v=Math.max(0,ahead.v-6);G.gapT=0});return}}
  else{G.gapT=Math.max(0,G.gapT-dt);if(!G.gapT)G.gapWarn=0}
 }
 // speed
 if(G.grace>0)G.grace-=dt;
 if(G.v>G.limit+5&&G.grace<=0){G.overT+=dt;if(!G.overWarn){G.overWarn=1;toast('เร็วเกินป้ายแล้ว! ปล่อยคันเร่ง','warn')}
  if(G.overT>1.4){viol('speed',()=>{G.v=Math.max(0,G.limit-8);G.grace=3;G.overT=0});return}}
 else{G.overT=Math.max(0,G.overT-dt);if(G.v<=G.limit)G.overWarn=0}
 if(fn>=L.len)levelDone();
}
function moveCars(dt){
 for(const c of G.cars){
  if(c.dir===1){
   if(!c.park&&G.peds.some(p=>p.sp>0&&Math.abs(p.x-c.x)<24&&p.y>c.d+c.h/2-6&&p.y<c.d+c.h/2+48))continue;
   if(c.kind==='amb'){if(!c.res)c.v=Math.max(c.v,G.v+30);c.d+=c.v*K*dt;continue}
   if(c.d>c.end&&!c.park){c.park=1;toast(c.kind==='truck'?'รถบรรทุกเลี้ยวออกไปแล้ว':'คันหน้าเลี้ยวเข้าซอยแล้ว','info')}
   if(c.park){c.x-=50*dt;c.d+=c.v*K*.6*dt}else c.d+=c.v*K*dt;
   continue;
  }
  let lim=-Infinity;const f=c.d-c.h/2;
  for(const e of G.ev){
   let line=null;
   if(e.t==='light'&&e.st&&e.st!=='g')line=e.d+100;
   else if(e.t==='zebra'&&G.peds.some(p=>p.e===e&&p.x>c.x-22))line=e.d+38;
   else if(e.t==='jay'&&G.peds.some(p=>p.e===e&&p.sp>0&&p.x<c.x+22))line=e.d+38;
   else if(e.t==='rail'&&e.st&&e.st!=='o')line=e.d+112;
   if(line!==null&&f>=line-1)lim=Math.max(lim,line);
  }
  for(const o of G.cars)if(o!==c&&o.dir===-1&&Math.abs(o.x-c.x)<10&&o.d<c.d)lim=Math.max(lim,o.d+o.h/2+12);
  let nf=f-c.v*K*dt;if(nf<lim&&f>=lim-2)nf=Math.min(f,lim);
  c.d=nf+c.h/2;
 }
 G.cars=G.cars.filter(c=>c.kind==='amb'?c.d<G.d+900&&c.d>G.d-700:c.d>G.d-260&&(!c.park||c.x>G.rl-24));
}
function spawnCross(e,k){for(let i=0;i<k;i++){const r=i%2===0;G.cross.push({e,x:r?-40-i*90:W+40+i*90,y:e.d+(r?30:70),v:r?170:-170,col:CARCOL[(i*3+Math.floor(e.d))%CARCOL.length]})}}

/* ---------- Pixel drawing ---------- */
const sn=v=>Math.round(v/2)*2;
const P=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(sn(x),sn(y),Math.max(2,sn(w)),Math.max(2,sn(h)))};
function spr(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');f((a,b,cw,ch,col)=>{x.fillStyle=col;x.fillRect(a,b,cw,ch)});return c}
function fromMap(rows,pal){return spr(rows[0].length,rows.length,p=>rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(pal[ch])p(x,y,1,1,pal[ch])})))}
function flipV(s){const c=document.createElement('canvas');c.width=s.width;c.height=s.height;const x=c.getContext('2d');x.translate(0,s.height);x.scale(1,-1);x.drawImage(s,0,0);return c}
function rot(s,right){const c=document.createElement('canvas');c.width=s.height;c.height=s.width;const x=c.getContext('2d');x.translate(c.width/2,c.height/2);x.rotate(right?Math.PI/2:-Math.PI/2);x.drawImage(s,-s.width/2,-s.height/2);return c}
const shade=(hex,f)=>{const n=parseInt(hex.slice(1),16),m=v=>Math.max(0,Math.min(255,Math.round(f<1?v*f:v+(255-v)*(f-1))));return `rgb(${m(n>>16)},${m(n>>8&255)},${m(n&255)})`};
const WIN='#2b3a4a',HL='#fff6c2',TL='#ff3b3b',TY='#111';
const MK={
 car:c=>spr(14,25,p=>{const d=shade(c,.7),l=shade(c,1.25);p(1,0,12,25,c);p(0,2,14,21,c);p(0,4,1,4,TY);p(13,4,1,4,TY);p(0,17,1,4,TY);p(13,17,1,4,TY);p(12,2,1,21,d);p(1,24,12,1,d);p(2,0,3,1,HL);p(9,0,3,1,HL);p(2,5,10,3,WIN);p(3,5,2,1,'#6f93b8');p(3,9,8,7,l);p(3,17,8,2,WIN);p(2,24,2,1,TL);p(10,24,2,1,TL)}),
 truck:c=>spr(16,39,p=>{const d=shade(c,.7);p(1,0,14,10,c);p(0,2,16,7,c);p(14,1,1,8,d);p(2,0,3,1,HL);p(11,0,3,1,HL);p(2,3,12,3,WIN);p(3,3,2,1,'#6f93b8');p(0,10,16,1,'#333');p(1,11,14,28,'#e9e2d0');p(14,11,1,28,'#c9c0aa');for(let i=17;i<39;i+=6)p(1,i,14,1,'#c9c0aa');p(0,13,1,5,TY);p(15,13,1,5,TY);p(0,30,1,6,TY);p(15,30,1,6,TY);p(2,38,2,1,TL);p(12,38,2,1,TL)}),
 tuk:c=>spr(13,20,p=>{const b=c==='#e8eef4'?'#1a56b8':c;p(5,0,3,2,TY);p(6,0,1,1,HL);p(4,2,5,3,b);p(1,5,11,13,b);p(0,6,13,11,b);p(2,6,9,2,WIN);p(1,9,11,3,'#ffd21f');p(1,14,11,1,shade(b,.7));p(0,15,1,3,TY);p(12,15,1,3,TY);p(2,18,9,2,TY);p(2,19,2,1,TL);p(9,19,2,1,TL)}),
 amb:c=>spr(14,28,p=>{p(1,0,12,28,'#f4f6f8');p(0,2,14,24,'#f4f6f8');p(12,2,1,24,'#c9cfd6');p(1,27,12,1,'#c9cfd6');p(2,0,3,1,HL);p(9,0,3,1,HL);p(2,4,10,3,WIN);p(3,4,2,1,'#6f93b8');p(1,10,12,2,'#d7262f');p(6,13,2,8,'#d7262f');p(3,16,8,2,'#d7262f');p(1,23,12,1,'#d7262f');p(0,5,1,4,TY);p(13,5,1,4,TY);p(0,19,1,4,TY);p(13,19,1,4,TY);p(2,27,2,1,TL);p(10,27,2,1,TL)}),
 moto:c=>spr(7,14,p=>{p(3,0,1,1,HL);p(3,1,1,3,TY);p(0,4,7,1,'#555');p(1,5,5,5,'#4a6fa5');p(2,5,3,3,c);p(2,10,3,2,'#c62828');p(3,12,1,2,TY)})
};
const SC={};
function carImg(c){const key=c.kind+c.col+c.dir;if(!SC[key]){const s=MK[c.kind](c.col);SC[key]=c.dir===1?s:flipV(s)}return SC[key]}
function crossImg(col,right){const key='x'+col+right;if(!SC[key])SC[key]=rot(MK.car(col),right);return SC[key]}
const BIKEMAP=["....w....","...kkk...","...kkk...","sggrrrggs",".b.vvv.b.",".bhhhhhb.","bbhhhhhbb","bbbhhhbbb","bbbbbbbbb",".bbbbbbb.","..rrrrr..","..rrrrr..","..rrrrr..","...rrr...","...kkk...","...kkk...","....e...."];
const bikeSpr=sk=>fromMap(BIKEMAP,{w:HL,k:TY,g:'#666',r:'#c62828',s:'#f1c27d',b:sk.b,v:'#14202e',h:sk.h,e:TL});
let BIKE=bikeSpr(SKINS[SAVE.skin]||SKINS[0]);
const PEDF=(c,kid)=>[0,1].map(f=>fromMap(["..hh..",".hhhh.","cccccc",".cccc.",kid?".nnnn.":".cccc.",f?".k..k.":"..kk..",f?"k....k":"..kk.."],{h:'#3b2a20',c,n:'#1f3b73',k:'#222'}));
const PEDS={};
const TREE=spr(12,12,p=>{[[4,4],[2,8],[1,10],[0,12],[0,12],[0,12],[0,12],[0,12],[1,10],[2,8],[4,4],[5,2]].forEach(([o,w],y)=>p(o,y,w,1,y<11?'#3f8f34':'#5a3e23'));p(3,2,3,2,'#62b24e');p(2,4,2,2,'#62b24e')});
const PALM=spr(13,13,p=>{p(6,6,1,7,'#6b4a2b');[[0,5],[1,4],[2,3],[3,2],[4,1]].forEach(([d,y])=>{p(6-d-1,6-y+3,1,1,'#2f7d32');p(6+d+1,6-y+3,1,1,'#2f7d32')});p(4,4,5,3,'#2f7d32');p(5,3,3,1,'#3fa142');p(0,8,2,1,'#2f7d32');p(11,8,2,1,'#2f7d32');p(2,7,2,1,'#2f7d32');p(9,7,2,1,'#2f7d32')});
const PS={};

const put=(s,x,y)=>g.drawImage(s,sn(x),sn(y),s.width*2,s.height*2);
function drawCar(c){
 const y=sy(c.d);if(y<-90||y>H+90)return;const s=carImg(c);
 P(c.x-s.width+2,y-s.height+4,s.width*2,s.height*2,'rgba(0,0,0,.28)');put(s,c.x-s.width,y-s.height);
 if(c.kind==='amb'){const f=Math.floor(AT*8)%2;P(c.x-10,y-14,8,4,f?'#ff2a2a':'#5a1414');P(c.x+2,y-14,8,4,f?'#2a5bff':'#14205a');
  g.fillStyle=f?'rgba(255,40,40,.22)':'rgba(40,90,255,.22)';g.fillRect(sn(c.x-(f?22:2)),sn(y-26),24,24)}
}
function ambCue(){
 for(const a of G.cars){if(a.kind!=='amb'||a.res)continue;const y=sy(a.d);if(y<H-6)continue;
  const f=Math.floor(AT*6)%2,x=Math.max(30,Math.min(W-30,a.x));
  P(x-30,H-34,60,28,'#0b1238');P(x-30,H-34,60,2,f?'#ff2a2a':'#2a5bff');P(x-30,H-8,60,2,f?'#2a5bff':'#ff2a2a');
  for(let i=0;i<4;i++)P(x-1-i*2,H-30+i*2,2+i*4,2,f?'#ff6b72':'#8fb0ff');
  g.font='600 11px Mitr,sans-serif';g.textAlign='center';g.fillStyle='#fff';g.fillText('รถพยาบาล',x,H-12);
 }
}
function drawBike(x,y){P(x-7,y-13,18,34,'rgba(0,0,0,.28)');put(BIKE,x-9,y-17);if(G.v>2&&keys.dn)P(x-4,y+17,8,4,'#ff2020')}
function drawPed(p){const key=(p.kid?'k':'a')+p.col;if(!PEDS[key])PEDS[key]=PEDF(p.kid?'#f5f5f5':p.col,p.kid);const s=PEDS[key][Math.floor(p.ph/2.4)%2];put(s,p.x-6,sy(p.y)-7)}
function drawSign(s){const y=sy(s.d);if(y<-40||y>H+40)return;const x=G.rl-20;P(x-1,y,2,14,'#6b6f76');const im=img(s.k,s.v);if(im.complete&&im.naturalWidth){g.imageSmoothingEnabled=true;g.drawImage(im,sn(x-16),sn(y-30),32,32);g.imageSmoothingEnabled=false}}
function lamp(x,y,on,col,off){P(x-4,y-4,8,8,on?col:off)}
function drawLight(e){
 const y=sy(e.d);if(y<-140||y>H+60)return;const st=e.st||'g';
 const box=(x,yy)=>{P(x-2,yy+18,4,22,'#555');P(x-8,yy-20,16,40,'#111');P(x-8,yy-20,16,2,'#333');lamp(x,yy-11,st==='r','#ff3030','#4a1a1a');lamp(x,yy,st==='y','#ffd21f','#4a3f12');lamp(x,yy+11,st==='g','#2ee070','#123d22')};
 box(G.rl-16,y-26);box(G.rr+16,sy(e.d+100)+26);
}
const SH=['#e07a5f','#f2cc8f','#81b29a','#5b8fd6','#d9a92b','#b56576','#9c6644'];
function deco(x0,x1,side,dmin,dmax){
 const w=x1-x0;if(w<4)return;
 for(let k=Math.floor(dmin/90);k<=Math.ceil(dmax/90);k++){
  const d=k*90,y=sy(d+90),h=90,sc=sceneAt(d),r=rnd(k*7+side*31),r2=rnd(k*13+side*17);
  if(sc==='city'||sc==='town'){
   P(x0,y,w,h,sc==='city'?'#cfc6b4':'#a8c97a');
   if(sc==='town'&&r<.4){const sw=Math.sin(AT*1.7+k*1.3)>.55?2:0;put(TREE,x0+w*.5-12+sw,y+30);if(w>60)put(TREE,x0+w*.2-12+sw,y+8);if(r2>.55)put(DOG[Math.floor(AT*3+k)%2],x0+w*.3+Math.sin(AT*.7+k)*8,y+66);continue}
   const c=SH[Math.floor(r*SH.length)];
   P(x0+4,y+4,w-8,h-8,c);P(x0+4,y+4,w-8,4,shade(c,1.3));P(x0+4,y+h-8,w-8,4,shade(c,.7));P(x0+4,y+h/2-2,w-8,4,shade(c,.8));
   for(let i=8;i<w-12;i+=14)P(x0+6+i,y+12,6,6,'#2b3a4a');
   const ax=side?x0+4:x1-12;for(let i=0;i<8;i++)P(ax,y+6+i*10,8,10,i%2?'#fff':SH[Math.floor(r2*SH.length)]);
   if(r2>.62&&w>36){const cx=side?x0+10:x1-30,cy=y+40;P(cx,cy+8,20,12,'#8b5a2b');P(cx+2,cy+10,16,4,'#f2cc8f');const uc=['#e3262f','#22a559','#3b82f6'][k%3];for(let i=0;i<4;i++)P(cx-2+i*6,cy,6,6,i%2?'#fff':uc);P(cx+9,cy+6,2,4,'#555');P(cx+(side?22:-8),cy+12,6,8,SH[(k+2)%SH.length]);P(cx+(side?22:-8),cy+8,6,4,'#3b2a20');g.fillStyle='rgba(255,255,255,'+(.25+.2*Math.sin(AT*3+k))+')';g.fillRect(sn(cx+6),sn(cy-8-(AT*12+k*5)%10),4,4)}
  }else if(sc==='school'){
   P(x0,y,w,h,'#7fbf5a');
   if(side===0){if(k%3===0){P(x0+4,y+6,w-8,h*2-12,'#f4efe4');P(x0+8,y+10,w-16,h*2-20,'#d35d3b');P(x0+8,y+10,w-16,4,'#e9805f');P(x0+w/2-2,y+10,4,h*2-20,'#a8432a')}}
   else{P(x0+8,y+8,w-16,2,'#fff');P(x0+8,y+h-10,w-16,2,'#fff');P(x0+8,y+8,2,h-16,'#fff');P(x1-10,y+8,2,h-16,'#fff');
    if(k%2===0){P(x0+w/2-2,y+30,2,32,'#666');P(x0+w/2,y+30,16,4,'#a51931');P(x0+w/2,y+34,16,2,'#fff');P(x0+w/2,y+36,16,4,'#2d2a4a');P(x0+w/2,y+40,16,2,'#fff');P(x0+w/2,y+42,16,4,'#a51931')}}
   P(side?x0:x1-4,y,4,h,'#e9e3d6');
  }else{
   P(x0,y,w,h,'#8fcf55');
   for(let i=0;i<6;i++)P(x0,y+i*15+6,w,2,'#7dbb46');
   if(r<.45)put(PALM,x0+w*(.3+r2*.4)-13+(Math.sin(AT*1.5+k)>.5?2:0),y+20+r*40);
   else if(r<.6)put(DOG[Math.floor(AT*3+k)%2],x0+w*.5+Math.sin(AT*.6+k)*10,y+40);
   else if(r>.86){const hx=x0+w*.2;P(hx,y+20,w*.55,30,'#b24c3a');P(hx,y+20,w*.55,4,'#d9694f');P(hx,y+34,w*.55,2,'#8a3526');P(hx+w*.2,y+42,8,8,'#3b2a20')}
  }
 }
}
function draw(){
 const L=G.L,rl=G.rl,rr2=G.rr,dmin=G.d-(H-PY)-20,dmax=G.d+PY+20;
 P(0,0,W,H,'#8fcf55');
 deco(0,rl-14,0,dmin,dmax);deco(rr2+14,W,1,dmin,dmax);
 for(let d=Math.floor(dmin/30)*30;d<dmax;d+=30){
  const y=sy(d+30),sc=sceneAt(d),walk=sc==='country'?'#c9b48a':'#d8d8d2';
  P(rl-14,y,14,30,walk);P(rr2,y,14,30,walk);P(rl-14,y,14,2,shade(sc==='country'?'#c9b48a':'#d8d8d2',.85));P(rr2,y,14,2,shade(sc==='country'?'#c9b48a':'#d8d8d2',.85));
  const redC=inNoPass(d)&&sc!=='country';const cc=(Math.floor(d/30)%2&&redC)?'#d7262f':'#f2f2f2';P(rl-4,y,4,30,cc);P(rr2,y,4,30,cc);
 }
 walkers(dmin,dmax);
 for(const e of G.ev){
  if(e.t==='light'||e.t==='stop'){const y1=sy(e.d+100),y0=sy(e.d);if(y0>-10&&y1<H+10){P(0,y1,W,y0-y1,'#4a4e55');for(let x=0;x<W;x+=30){if(x>rl-20&&x<rr2+10)continue;P(x,y1+48,16,4,'#f2f2f2')}}}
  if(e.t==='rail'){const y1=sy(e.d+92),y0=sy(e.d+38);if(y0>-10&&y1<H+10)P(0,y1,W,y0-y1,'#8a8170')}
 }
 P(rl,0,rr2-rl,H,'#4a4e55');
 for(let d=Math.floor(dmin/40)*40;d<dmax;d+=40){const y=sy(d);P(rl+8+rnd(d)*(rr2-rl-20),y,2,2,'#555a62');P(rl+8+rnd(d+1)*(rr2-rl-20),y+20,2,2,'#41454b')}
 for(const z of L.red){const y1=sy(z[1]),y0=sy(z[0]);if(y0>0&&y1<H)P(rl,Math.max(0,y1),CX-rl,Math.min(H,y0)-Math.max(0,y1),'#8a3a3a')}
 for(let d=Math.floor(dmin/10)*10;d<dmax;d+=10){
  if(gapAt(d+5))continue;const y=sy(d+10);
  P(rl+4,y,2,10,'#f2f2f2');P(rr2-6,y,2,10,'#f2f2f2');
  const solid=inNoPass(d+5),dash=Math.floor(d/30)%2===0;
  if(solid){P(CX-4,y,2,10,'#ffc61a');P(CX+2,y,2,10,'#ffc61a')}else if(dash)P(CX-2,y,4,10,'#ffc61a');
  if(G.n===2&&(solid||dash)){P(rl+LW-2,y,2,10,'#f2f2f2');P(rr2-LW,y,2,10,'#f2f2f2')}
 }
 for(const e of G.ev){
  const y=sy(e.d);if(y<-140||y>H+40)continue;
  if(e.t==='light'||e.t==='stop'){P(rl,y-6,CX-rl,6,'#fff');P(CX,sy(e.d+100),rr2-CX,6,'#fff');
   if(e.t==='stop'){g.font='600 22px Mitr,sans-serif';g.textAlign='center';g.fillStyle='#f2f2f2';g.fillText('หยุด',sn((rl+CX)/2),sn(sy(e.d-34)))}}
  if(e.t==='zebra'){for(let x=rl+6;x<rr2-6;x+=16)P(x,sy(e.d+30),8,30,'#f4f4f4');P(rl,y+12,CX-rl,4,'#fff')}
  if(e.t==='rail'){P(rl,y-6,CX-rl,6,'#fff');P(CX,sy(e.d+130),rr2-CX,6,'#fff');const ya=sy(e.d+80),yb=sy(e.d+55);for(let x=0;x<W;x+=12)P(x,ya-4,6,yb-ya+12,'#5b4632');P(0,ya,W,4,'#c9ccd1');P(0,yb,W,4,'#c9ccd1')}
 }
 for(const p of G.peds)drawPed(p);
 for(const c of G.cars)drawCar(c);
 for(const c of G.cross){const y=sy(c.y);if(y<-40||y>H+40)continue;const s=crossImg(c.col,c.v>0);put(s,c.x-s.width,y-s.height)}
 speedLines();
 drawBike(G.x,PY);
 for(const e of G.ev){
  if(e.t!=='rail')continue;const y=sy(e.d+22);if(y<-150||y>H+40)continue;
  const st=e.st||'o',a=st==='w'?Math.min(1,e.tt/1.1):st==='c'||st==='t'?1:st==='l'?1-Math.min(1,e.tt/.9):0,flash=st!=='o'&&Math.floor(G.t*4)%2===0;
  const gate=(px,py,dir,len)=>{const L2=Math.max(0,len*a);for(let i=0;i<L2;i+=10)P(dir>0?px+i:px-i-10,py-2,Math.min(10,L2-i),5,(i/10)%2?'#fff':'#d7262f');
   P(px-4,py-4,8,8,'#333');P(px-4,py-22,8,14,'#222');lamp(px,py-18,flash,'#ff3030','#5a1d1d');lamp(px,py-10,!flash&&st!=='o','#ff3030','#5a1d1d')};
  gate(G.rl-8,y,1,CX-G.rl+6);gate(G.rr+8,sy(e.d+110),-1,G.rr-CX+6);
 }
 if(G.train){const e=G.train.e,y=sy(e.d+67),x=G.train.x;
  for(let i=0;i<4;i++){const cx=x+i*104;P(cx,y-16,98,32,i===0?'#d35400':'#e9e3d6');P(cx,y-16,98,4,i===0?'#f07a2a':'#fff');
   if(i===0)P(cx+76,y-10,16,20,'#1b2a3a');else for(let j=0;j<5;j++)P(cx+8+j*18,y-10,12,6,'#2c4a73');P(cx,y+10,98,4,'#b23a2a')}}
 for(const e of G.ev)if(e.t==='light')drawLight(e);
 for(const s of G.signs)drawSign(s);
 const fy=sy(L.len);if(fy>-30&&fy<H+30){for(let i=0;i<Math.ceil((rr2-rl)/12);i++)for(let j=0;j<2;j++)P(rl+i*12,fy-j*12,12,12,(i+j)%2?'#111':'#fff');
  P(rl-16,fy-60,4,60,'#111');P(rr2+12,fy-60,4,60,'#111');P(rl-16,fy-64,rr2-rl+32,20,'#ffd21f');g.fillStyle='#111';g.font='600 16px Mitr,sans-serif';g.textAlign='center';g.fillText('ถึงจุดหมาย',CX,sn(fy-49))}
 drawFx();
 birds();
 tint();
 night();
 ambCue();
 if(S.streak>=2&&!G.preview){g.font='600 14px Mitr,sans-serif';g.textAlign='left';g.lineWidth=4;g.strokeStyle='#0b1238';const t=`คอมโบ x${S.streak}`;g.strokeText(t,8,62);g.fillStyle='#ffd21f';g.fillText(t,8,62)}
 if(G.flash>0){g.fillStyle=`rgba(227,38,47,${G.flash*.5})`;g.fillRect(0,0,W,H)}
 if(G.frz)drawSpot(G.frz);
}
const DOG=[["........","t.....hh",".oooooh.",".ooooo..",".o...o.."],["t.......",".t....hh",".oooooh.",".ooooo..","..o.o..."]].map(m=>fromMap(m,{o:'#c8954f',h:'#a8763a',t:'#a8763a'}));
function walkers(dmin,dmax){
 const ST=[[0,1,22,.0],[0,-1,17,.3],[1,1,19,.6],[1,-1,24,.9]];
 for(const [side,dir,spd,sd] of ST){
  const x=side?G.rr+7:G.rl-7,shift=AT*spd*dir,blk=210;
  for(let k=Math.floor((dmin-shift)/blk)-1;k<=Math.ceil((dmax-shift)/blk)+1;k++){
   const d=k*blk+shift+rnd(k*3.7+sd)*120,sc=sceneAt(d),r=rnd(k*11.3+sd*7);
   if(r>(sc==='country'?.18:sc==='school'?.75:.5))continue;
   const kid=sc==='school'&&r<.6,col=SH[Math.floor(rnd(k*5.9+sd)*SH.length)],key=(kid?'k':'a')+col;
   if(!PEDS[key])PEDS[key]=PEDF(kid?'#f5f5f5':col,kid);
   const s=PEDS[key][Math.floor(AT*4+k)%2],y=sy(d);if(y<-20||y>H+20)continue;
   put(s,x-6,y-7);
  }
 }
}
function birds(){
 if(G.L.night||sceneAt(G.d+200)!=='country')return;
 for(let i=0;i<3;i++){const x=((AT*36+i*130)%(W+80))-40,y=70+i*34+Math.sin(AT*2+i)*6,f=Math.floor(AT*5+i)%2;
  P(x,y,4,2,'#2b2b2b');P(x-6,y-(f?2:-2),6,2,'#2b2b2b');P(x+4,y-(f?2:-2),6,2,'#2b2b2b')}
}
function speedLines(){
 if(G.v<55||G.preview)return;const n=Math.min(8,Math.floor((G.v-50)/6)),f=Math.floor(G.t*24);
 g.fillStyle='rgba(255,255,255,.55)';
 for(let i=0;i<n;i++){const r=rnd(f*7+i*13),r2=rnd(f*3+i*29),x=r<.5?4+r*2*(G.rl-24):G.rr+20+(r-.5)*2*(W-G.rr-24);g.fillRect(sn(x),sn(r2*H),2,sn(16+G.v*.3))}
}
function drawFx(){
 for(const p of G.fx){const a=Math.max(0,p.life/p.max);
  if(p.k==='puff'){const r=4+(1-a)*8;g.fillStyle=`rgba(210,214,220,${a*.6})`;g.fillRect(sn(p.x-r/2),sn(sy(p.d)-r/2),sn(r),sn(r))}
  else if(p.k==='spk'||p.k==='cf'){g.fillStyle=p.c;g.globalAlpha=Math.min(1,a*1.5);g.fillRect(sn(p.x),sn(p.y),p.w||4,p.w||4);g.globalAlpha=1}
  else if(p.k==='txt'){g.globalAlpha=Math.min(1,a*2);g.font='600 16px Mitr,sans-serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle='#0b1238';g.strokeText(p.t,p.x,p.y);g.fillStyle=p.c||'#ffd21f';g.fillText(p.t,p.x,p.y);g.globalAlpha=1}
 }
}
function night(){
 const L=G.L;if(!L.night||G.preview)return;
 g.fillStyle='rgba(6,10,32,.58)';g.fillRect(0,0,W,H);
 g.globalCompositeOperation='lighter';
 for(let d=Math.floor((G.d-120)/160)*160;d<G.d+PY+40;d+=160){const sc=sceneAt(d);if(sc!=='town')continue;const y=sy(d);
  for(const x of [G.rl-10,G.rr+10]){g.fillStyle='rgba(255,200,110,.10)';g.fillRect(sn(x-34),sn(y-34),68,68);g.fillStyle='rgba(255,210,130,.14)';g.fillRect(sn(x-18),sn(y-18),36,36);g.fillStyle='rgba(255,230,170,.5)';g.fillRect(sn(x-3),sn(y-3),6,6)}}
 for(const c of G.cars){const y=sy(c.d);if(y<-120||y>H+60)continue;const s2=carImg(c),fy=y+s2.height;
  if(c.dir===-1){g.fillStyle='rgba(255,240,170,.16)';g.beginPath();g.moveTo(c.x-10,fy);g.lineTo(c.x+10,fy);g.lineTo(c.x+22,fy+70);g.lineTo(c.x-22,fy+70);g.closePath();g.fill()}
  else{g.fillStyle='rgba(255,40,40,.35)';g.fillRect(sn(c.x-12),sn(fy-6),24,8)}
  if(c.kind==='amb'){const f=Math.floor(AT*8)%2;g.fillStyle=f?'rgba(255,50,50,.30)':'rgba(60,110,255,.30)';g.fillRect(sn(c.x-40),sn(y-50),80,80)}}
 if(G.lamp){g.fillStyle='rgba(255,236,160,.22)';g.beginPath();g.moveTo(G.x-6,PY-16);g.lineTo(G.x+6,PY-16);g.lineTo(G.x+34,PY-190);g.lineTo(G.x-34,PY-190);g.closePath();g.fill();g.fillStyle='rgba(255,236,160,.12)';g.beginPath();g.moveTo(G.x-34,PY-190);g.lineTo(G.x+34,PY-190);g.lineTo(G.x+50,PY-280);g.lineTo(G.x-50,PY-280);g.closePath();g.fill()}
 g.globalCompositeOperation='source-over';
 if(L.rain){g.fillStyle='rgba(170,195,255,.55)';for(let i=0;i<70;i++){const x=rnd(i*3.1)*W,y=(rnd(i*7.7)*H+G.t*(620+rnd(i)*180))%H;g.fillRect(sn(x-(y*.04)),sn(y),2,12)}
  g.fillStyle='rgba(200,215,255,.35)';for(let i=0;i<10;i++){const f=Math.floor(G.t*10)+i*17;g.fillRect(sn(G.rl+rnd(f)*(G.rr-G.rl)),sn(rnd(f*1.7)*H),6,2)}}
}
function tint(){
 if(G.i===1&&!G.preview){g.fillStyle='rgba(255,236,170,.07)';g.fillRect(0,0,W,H)}
 if(G.i===2&&!G.preview){
  g.fillStyle='rgba(255,120,50,.10)';g.fillRect(0,0,W,H);g.fillStyle='rgba(255,110,60,.10)';g.fillRect(0,0,W,140);g.fillStyle='rgba(255,90,60,.08)';g.fillRect(0,0,W,60);
  g.fillStyle='rgba(255,244,180,.16)';g.beginPath();g.moveTo(G.x-5,PY-16);g.lineTo(G.x+5,PY-16);g.lineTo(G.x+26,PY-150);g.lineTo(G.x-26,PY-150);g.closePath();g.fill();
 }
}
function fxStep(dt){
 for(const p of G.fx){p.life-=dt;if(p.vx!==undefined){p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.k==='spk')p.vy+=260*dt}if(p.k==='txt')p.y-=34*dt}
 G.fx=G.fx.filter(p=>p.life>0);
}
function burst(n,cols){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=70+Math.random()*90;G.fx.push({k:'spk',x:G.x,y:PY-6,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,life:.7,max:.7,c:cols[i%cols.length]})}}
function floatTxt(t,c){G.fx.push({k:'txt',t,x:G.x,y:PY-34,life:1.1,max:1.1,c})}
function confetti(){const cols=['#ffd21f','#e3262f','#22a559','#3b82f6','#fff','#ff7ab6'];for(let i=0;i<70;i++)G.fx.push({k:'cf',x:Math.random()*W,y:-Math.random()*260,vx:Math.random()*40-20,vy:90+Math.random()*90,life:3.2,max:3.2,w:4+2*Math.floor(Math.random()*2),c:cols[i%cols.length]})}
const OFFICER=fromMap(["....nnnnnnnn....","...nnnnyynnnn...","...nnnnnnnnnn...","..kkkkkkkkkkkk..","...ssssssssss...","...sseesseess...","...ssssssssss...","...sssmmmmsss...","....ssskksss....",".....ssssss.....","...uuuussuuuu...","..uuuuuubuuuuu..",".uuyuuuubuuuuuu.",".uuuuuuubuuuuuu.",".uuuuuuubuuuuuu.",".uuuuuuubuuuuuu."],{n:'#2b2f5e',y:'#ffd21f',k:'#111',s:'#f1c27d',e:'#1d1d1d',m:'#3b2a20',u:'#a0794a',b:'#ffd21f'});
const FACE=OFFICER.toDataURL();
const npc=(t,mood)=>`<div class="npc${mood?' '+mood:''}"><img src="${FACE}" alt=""><div><span class="nm">หมวดใจดี</span><p>${t}</p></div></div>`;

/* ---------- HUD & UI ---------- */
let lastHud='';
function hud(){
 if(!G)return;
 const sp=Math.round(G.v),h='♥'.repeat(Math.max(0,G.hearts))+'<i>'+'♥'.repeat(3-Math.max(0,G.hearts))+'</i>';
 const key=[sp,G.limit,G.hearts,S.score,Math.round(G.d/G.L.len*200)].join();
 if(key===lastHud)return;lastHud=key;
 $('#spd').textContent=sp;$('#spd').classList.toggle('over',G.v>G.limit+.5);
 $('#lim').textContent=G.limit;$('#hearts').innerHTML=h;$('#score').textContent=S.score+' แต้ม';
 $('#prog').style.width=Math.min(100,G.d/G.L.len*100)+'%';
 $('#lvname').textContent=G.preview?'ขี่ดีมีแต้ม':`${LBL(G.i)} · ${G.L.name}`;
}
let tT=0;
function toast(m,c){const t=$('#toast');t.textContent=m;t.className='on '+(c||'');clearTimeout(tT);tT=setTimeout(()=>t.className='',2300)}
const ov=$('#ov');
function show(h){ov.classList.remove('ttl');ov.innerHTML=`<div class="card"><div class="cin">${h}</div></div>`;ov.classList.add('on');const b=ov.querySelector('button');if(b){b.focus({preventScroll:true});setSel(b,true)}typeIn();fitCard();if(window.requestAnimationFrame)requestAnimationFrame(fitCard)}
function fitCard(){
 const c=ov.querySelector('.card'),n=ov.querySelector('.cin');if(!c||!n||!n.style)return;
 let z=1;n.style.zoom='';
 for(let i=0;i<5;i++){
  const sh=c.scrollHeight,ch=c.clientHeight;if(!sh||!ch||sh-ch<=1)break;
  const nz=Math.max(.55,z*(ch/sh)*.985);if(Math.abs(nz-z)<.004)break;z=nz;n.style.zoom=String(z);
 }
}
const SEG=typeof Intl!=='undefined'&&Intl.Segmenter?new Intl.Segmenter('th',{granularity:'grapheme'}):null;
const seg=t=>SEG?[...SEG.segment(t)].map(x=>x.segment):Array.from(t);
const calm=()=>!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);
let twT=0,twFin=null;
function typeIn(){
 clearInterval(twT);if(twFin)ov.removeEventListener('pointerdown',twFin,true);twFin=null;
 const p=ov.querySelector('.npc p');if(!p)return;const full=p.textContent||'';if(!full)return;
 if(calm()){p.classList.add('done');return}
 const parts=seg(full);let i=0;
 const fin=()=>{clearInterval(twT);ov.removeEventListener('pointerdown',fin,true);twFin=null;p.textContent=full;p.classList.add('done')};
 twFin=fin;ov.addEventListener('pointerdown',fin,true);
 const paint=()=>{p.innerHTML=esc(parts.slice(0,i).join(''))+'<span class="tw-off">'+esc(parts.slice(i).join(''))+'</span>'};
 paint();
 twT=setInterval(()=>{i+=2;if(i%6===0)sfx('tick');if(i>=parts.length)fin();else paint()},30);
}
function hide(){ov.classList.remove('on','ttl');ov.innerHTML=''}
function mark(k,v){const m=S.learned[k]||(S.learned[k]={ok:0,bad:0});m[v]++;if(G&&!G.preview){const t=SAVE.st[v==='ok'?'ok':'viol'];t[k]=(t[k]||0)+1;store()}side()}
function good(k,msg,pts){S.streak++;const bon=S.streak>=2?Math.min(50,(S.streak-1)*10):0;S.score+=pts+bon;mark(k,'ok');toast(`ถูกต้อง! ${msg} +${pts}${bon?` คอมโบ +${bon}`:''}`,'good');sfx('good');burst(14,['#ffd21f','#fff','#6ff09a']);floatTxt('+'+(pts+bon));if(S.streak>=5)medal('combo5');if(S.streak>=10)medal('combo10')}
function askChoice(e){
 G.pause=1;keys.up=keys.dn=0;padOff();S.chN++;const c=CH[e.q];G.chq=e.q;G.chOpts=c.o.map((x,i)=>i).sort(()=>Math.random()-.5);
 show(`<p class="mut">สถานการณ์ที่ทางแยก</p><h2>จะทำอย่างไรดี</h2>${npc(c.ask)}<div class="signrow">${svg(c.sign)}<p class="mut">ป้ายที่เห็นตรงนี้</p></div>${G.chOpts.map((k,j)=>`<button class="opt" data-act="ch" data-j="${j}">${c.o[k][0]}</button>`).join('')}`);
}
function chAns(j){
 if(!G||!G.chq)return;const q=G.chq,c=CH[q],o=c.o[G.chOpts[j]];G.chq=null;
 const st=SAVE.st.ch[q]||(SAVE.st.ch[q]=[0,0]);st[o[1]===1?0:1]++;store();
 if(o[1]===1){S.chOk++;good(c.learn,'ตัดสินใจถูกที่ทางแยก',80);show(`<h2>ตัดสินใจถูก!</h2>${npc(c.good)}<button class="btn" data-act="resume">ขี่ต่อ</button>`)}
 else if(o[1]===2){show(`<h2>ยังไม่ใช่คำตอบที่ดีที่สุด</h2>${npc(o[2])}<div class="ok"><b>ที่ดีที่สุด</b> ${c.o[0][0]}</div><button class="btn" data-act="resume">ขี่ต่อ</button>`)}
 else{G.pause=0;viol(o[2])}
}
const mq=[];let mBusy=0;
function medal(k){if(SAVE.medals[k])return;SAVE.medals[k]=Date.now();store();mq.push(k);side();if(!mBusy)nextMedal()}
function nextMedal(){const k=mq.shift();if(!k){mBusy=0;return}mBusy=1;const m=MEDALS.find(x=>x.k===k),el=$('#mdl');el.innerHTML=`<span class="medal"></span><span>ได้เหรียญใหม่: <b>${m.n}</b></span>`;el.classList.add('on');sfx('good');setTimeout(()=>{el.classList.remove('on');setTimeout(nextMedal,350)},2600)}
function spotFor(k){
 const near=t=>{let b=null;for(const e of G.ev)if(e.t===t&&(!b||Math.abs(e.d-G.d)<Math.abs(b.d-G.d)))b=e;return b};
 const h=G.hit,bk={x:G.x,y:PY};let r=null;
 if(k==='red'){const e=near('light');if(e)r={x:G.rl-16,y:sy(e.d)-26,lab:'ไฟแดง ต้องหยุดหลังเส้น'}}
 else if(k==='stop'){const e=near('stop');if(e)r={x:(G.rl+CX)/2,y:sy(e.d)-4,lab:'ต้องหยุดสนิทที่เส้นนี้'}}
 else if(k==='rail'){const e=near('rail');if(e)r={x:G.rl-8,y:sy(e.d+22)-14,lab:'สัญญาณเตือนรถไฟ'}}
 else if(k==='zebra'||k==='ped'||k==='jay'){const p=h&&h.ph!==undefined?h:G.peds.filter(q=>q.x>G.rl-10&&q.x<G.rr+10).sort((a,b)=>Math.abs(a.y-G.d)-Math.abs(b.y-G.d))[0];if(p)r={x:p.x,y:sy(p.y),lab:k==='zebra'?'คนกำลังข้ามทางม้าลาย':'คนข้ามถนน ต้องหยุดให้'}}
 else if(k==='rear'||k==='headon'){if(h&&h.d!==undefined)r={x:h.x,y:sy(h.d),lab:k==='rear'?'ชนท้ายคันหน้า':'รถที่วิ่งสวนมา'}}
 else if(k==='gap'){let a=null;for(const c of G.cars)if(c.dir===1&&c.kind!=='amb'&&Math.abs(c.x-G.x)<20&&c.d>G.d&&(!a||c.d<a.d))a=c;r=a?{x:(a.x+G.x)/2,y:(sy(a.d)+PY)/2,lab:'ใกล้คันหน้าเกินไป'}:{...bk,lab:'ใกล้คันหน้าเกินไป'}}
 else if(k==='amb'){const a=h&&h.kind==='amb'?h:G.cars.find(c=>c.kind==='amb');r={x:a?a.x:G.x,y:a?Math.min(H-30,sy(a.d)):PY,lab:'รถพยาบาลต้องได้ไปก่อน'}}
 else if(k==='speed')r={...bk,lab:`${Math.round(G.v)} กม./ชม. เกินป้าย ${G.limit}`};
 else if(k==='solid')r={x:CX,y:PY,lab:'เส้นทึบ ห้ามแซง'};
 else if(k==='wrong')r={...bk,lab:'ฝั่งนี้เป็นทางรถสวน'};
 else if(k==='left')r={...bk,lab:'ต้องขี่ช่องซ้ายสุด'};
 else if(k==='lamp')r={...bk,lab:'ไฟหน้ายังไม่เปิด'};
 if(r){r.x=Math.max(24,Math.min(W-24,r.x));r.y=Math.max(40,Math.min(H-30,r.y))}
 return r;
}
function drawSpot(f){
 const {x,y,lab}=f.sp,a=Math.min(1,f.t/.25),r=Math.round(48-16*Math.min(1,f.t/.35));
 g.fillStyle=`rgba(4,8,28,${.6*a})`;g.beginPath();g.rect(0,0,W,H);g.arc(x,y,r,0,Math.PI*2,true);g.fill('evenodd');
 g.strokeStyle='#ffd21f';g.lineWidth=4;g.beginPath();g.arc(x,y,r+(Math.floor(f.t*6)%2?3:0),0,Math.PI*2);g.stroke();
 const up=y>170,b=(Math.floor(f.t*5)%2)*6,tip=up?y-r-8-b:y+r+8+b,s=up?-1:1;
 for(let i=0;i<8;i++)P(x-2-i*2,tip+s*i*2-(s<0?2:0),4+i*4,2,'#ffd21f');
 P(x-4,up?tip-40:tip+16,8,24,'#ffd21f');
 const ly=up?tip-62:tip+52;g.font='600 15px Mitr,sans-serif';const tw=((g.measureText(lab)||{}).width||lab.length*8)+20;
 const lx=Math.max(4,Math.min(W-tw-4,x-tw/2));
 g.fillStyle='#0b1238';g.fillRect(sn(lx),sn(ly-18),sn(tw),28);g.fillStyle='#ffd21f';g.fillRect(sn(lx),sn(ly-18),sn(tw),2);g.fillRect(sn(lx),sn(ly+8),sn(tw),2);
 g.fillStyle='#fff';g.textAlign='center';g.fillText(lab,lx+tw/2,ly+2);
}
function frzEnd(){
 const f=G&&G.frz;if(!f)return;draw();let snap='';
 try{const c=document.createElement('canvas');c.width=c.height=176;const x=c.getContext('2d');x.imageSmoothingEnabled=true;
  const z=Math.round(192*RS),sx=Math.max(0,Math.min(cv.width-z,Math.round(f.sp.x*RS-z/2))),sy0=Math.max(0,Math.min(cv.height-z,Math.round(f.sp.y*RS-z/2)));
  x.drawImage(cv,sx,sy0,z,z,0,0,176,176);snap=c.toDataURL()}catch(e){snap=''}
 G.frz=null;f.done(snap);
}
function viol(k,after){
 if(G.pause)return;
 G.pause=1;G.viol++;G.hearts--;G.bad[k]=1;mark(k,'bad');sfx('bad');G.flash=1;S.streak=0;keys.up=keys.dn=0;padOff();
 bump($('.view'),'shake');bump($('#hearts'),'hit');
 const r=RULES[k],sv=r.s==='limit'?svg('limit',G.limit):svg(r.s);
 G.after=after;hud();
 const sp=G.preview?null:spotFor(k);G.hit=null;
 const card=snap=>show(`<div class="bad"><h2>ปี๊ด! ผิดกฎ: ${r.t}</h2></div>${npc(r.why,'bad')}<div class="signrow">${snap?`<img class="snap" src="${snap}" alt="ภาพจุดที่พลาด">`:''}${sv}<p class="mut">${snap?'จุดที่พลาด และป้ายที่เกี่ยวข้อง':'ป้ายหรือสัญญาณที่เกี่ยวข้อง'}</p></div><div class="ok"><b>ที่ถูกต้อง</b> ${r.ok}</div><p class="mut">หัวใจเหลือ ${Math.max(0,G.hearts)} ดวง</p><button class="btn" data-act="cont">${G.hearts>0?'เข้าใจแล้ว ขี่ต่อ':'ดูผลด่านนี้'}</button>`);
 if(sp){G.frz={sp,t:0,dur:calm()?1:1.8,done:card};toast('ดูจุดที่พลาด','warn')}else card('');
}
function levelDone(){
 G.over=1;keys.up=keys.dn=0;padOff();
 const st=Math.max(1,3-G.viol),bonus=200+G.hearts*50;S.score+=bonus;
 S.stars[G.i]=Math.max(S.stars[G.i],st);S.vl[G.i]=G.viol;
 SAVE.stars[G.i]=Math.max(SAVE.stars[G.i],st);SAVE.st.lv[G.i][1]++;store();
 medal('first');if(!G.viol)medal('clean');if(G.zN&&G.zOk>=G.zN)medal('zebra');if(G.i===3)medal('night');if(mainStars()>=9)medal('stars9');if(allStars()>=12)medal('all');
 for(const k of G.L.topics)if(!G.bad[k]&&k!=='red'&&k!=='zebra')mark(k,'ok');
 sfx('fan');confetti();side();hud();
 show(`<h2>ถึงจุดหมายแล้ว!</h2>${npc(G.viol?'ถึงแล้ว เก่งมาก! แต่ยังพลาดอยู่บ้าง ลองอีกรอบเพื่อเก็บให้ครบ 3 ดาวก็ได้':'สุดยอด! ไม่ผิดกฎเลยสักข้อ ขี่แบบนี้ปลอดภัยทั้งตัวเองและคนอื่น')}<div class="stars">${[0,1,2].map(i=>`<span class="${i<st?'on':''}" style="animation-delay:${.15+i*.25}s">★</span>`).join('')}</div><p class="big">${S.score.toLocaleString('th-TH')}</p><p class="mut" style="text-align:center">คะแนนรวม (โบนัสเข้าเส้นชัย +${bonus})</p><p>${G.viol?`ด่านนี้ทำผิดกฎ ${G.viol} ครั้ง ลองเล่นใหม่ให้ได้ 3 ดาวก็ได้นะ`:'ไม่ผิดกฎเลยสักข้อ เยี่ยมมาก!'}</p><p class="mut" style="margin-bottom:0">${G.i<2?`ด่านต่อไป: ${LBL(G.i+1)} ${LV[G.i+1].name}`:G.i===2?'ด่านหลักครบแล้ว ต่อไปดูผลรวม':'ด่านพิเศษจบแล้ว'}</p>${lvStrip(G.i)}<button class="btn" data-act="quiz">เล่นมินิเกมป้ายจราจร 20 วินาที</button><button class="btn alt" data-act="retry">เล่นด่านนี้ใหม่</button>`);
}
function fail(){
 G.over=1;
 const list=Object.keys(G.bad).map(k=>`<li>${RULES[k].t}</li>`).join('');
 show(`<div class="bad"><h2>หัวใจหมดแล้ว</h2></div><p>${LBL(G.i)} ${G.L.name} ยังไม่ผ่าน กฎที่พลาดไป:</p><ul>${list}</ul><p class="mut">อ่านป้ายข้างทางให้ดี แล้วลองอีกครั้ง</p><button class="btn" data-act="retry">เล่นด่านนี้ใหม่</button><button class="btn alt" data-act="menu">กลับหน้าแรก</button>`);
}
let TBK=null;
const TB=['#1b1446','#2a1b5c','#47257a','#7a2f86','#b8406f','#e8605a','#f79a52','#ffcf6e'];
function skyline(off,base,col,hmin,hmax,seed,win){
 const bw=36,n0=Math.floor(off/bw),o=off-n0*bw;
 for(let i=-1;i<W/bw+2;i++){const k=n0+i,r=rnd(k*7.1+seed),hh=hmin+r*(hmax-hmin),x=i*bw-o;
  if(seed===1&&((k%7)+7)%7===0){P(x-6,base-46,bw+12,46,col);P(x,base-64,bw,18,col);P(x+6,base-80,bw-12,16,col);P(x+14,base-104,8,24,col);P(x-10,base-50,6,4,col);P(x+bw+4,base-50,6,4,col);continue}
  P(x,base-hh,bw-4,hh,col);
  if(win)for(let yy=base-hh+8;yy<base-8;yy+=12)for(let xx=x+4;xx<x+bw-10;xx+=10)if(rnd(k*13.3+yy*.71+xx*.37)>.45)P(xx,yy,4,6,win);
 }
}
function title(){S.screen='title';newLevel(0,1);hide();const vw=$('.view');if(vw&&vw.classList){vw._ttl=true;vw.classList.add('onttl')}const b=$('#tstart');if(b&&b.focus)setTimeout(()=>{try{b.focus({preventScroll:true})}catch(e){}},0)}
function tStart(){if(S.screen!=='title')return;beep(1);const vw=$('.view');if(vw&&vw.classList){vw._ttl=false;vw.classList.remove('onttl')}menu()}
function drawTitle(){
 const t=AT;
 P(0,0,W,H,'#2c2147');for(let i=0;i<TB.length;i++)P(0,i*44,W,46,TB[i]);P(0,352,W,52,TB[7]);
 for(let i=0;i<26;i++){const x=rnd(i*5.1)*W,y=rnd(i*9.3)*130;if(Math.floor(t*2+i*1.7)%5)P(x,y,2,2,'#fff6c2')}
 g.save();g.translate(0,-48);
 const sx=252,sy0=292;for(let yy=-46;yy<=46;yy+=4){const w=Math.sqrt(46*46-yy*yy)*2;if(yy>6&&Math.floor((yy-6)/8)%2)continue;P(sx-w/2,sy0+yy,w,4,yy<0?'#ffe08a':'#ffb35c')}
 for(let i=0;i<4;i++){const x=((rnd(i*3.3)*W+t*(8+i*4))%(W+140))-70,y=210+i*30;P(x,y,70,8,'rgba(255,200,215,.5)');P(x+14,y-6,38,6,'rgba(255,200,215,.5)')}
 skyline(t*10,360,'#3b2466',40,110,1,null);
 skyline(t*28+500,404,'#24173f',50,120,2,'#ffd27a');
 P(0,404,W,40,'#2c2147');P(0,404,W,4,'#3d2f5e');
 const lo=(t*90)%90;for(let x=-lo;x<W+90;x+=90){P(x+40,372,4,40,'#1a1230');P(x+34,368,16,6,'#ffe08a');g.fillStyle='rgba(255,224,138,.16)';g.fillRect(sn(x+22),sn(374),40,30)}
 const to=(t*90)%180;for(let x=-to;x<W+180;x+=180)put(TREE,x+4+(Math.sin(t*1.7+x)>.5?2:0),400);
 P(0,444,W,120,'#3d3f4a');P(0,444,W,4,'#e9e6f0');P(0,560,W,4,'#e9e6f0');P(0,564,W,40,'#2c2147');
 const dO=(t*170)%40;for(let x=-dO;x<W;x+=40)P(x,502,20,4,'#ffc61a');
 for(let i=0;i<3;i++){const x=W+80-((t*130+i*200)%(W+240)),c=crossImg(CARCOL[(i*3+1)%CARCOL.length],false);put(c,x-c.width,472-c.height)}
 if(!TBK||TBK.src!==BIKE)TBK={src:BIKE,img:rot(BIKE,true)};
 const bx=120+Math.sin(t*.9)*14,by=532+(Math.floor(t*8)%2)*2;
 for(let i=0;i<3;i++){const ph=(t*3+i/3)%1;g.fillStyle=`rgba(220,220,235,${.5*(1-ph)})`;g.fillRect(sn(bx-24-ph*40),sn(by-4-ph*6),sn(6+ph*8),sn(6+ph*8))}
 put(TBK.img,bx-TBK.img.width,by-TBK.img.height);
 const tl=Math.floor(t/1.4)%3;P(318,300,4,104,'#1a1230');P(308,250,24,52,'#111');['#ff3030','#ffd21f','#2ee070'].forEach((c,i)=>P(314,256+i*16,12,12,i===tl?c:'#2a2a2a'));
 g.restore();
 const ly=150-Math.abs(Math.sin(t*2.6))*12;
 g.textAlign='center';g.font='600 56px Mitr,sans-serif';g.lineJoin='round';
 g.fillStyle='#0b1238';g.fillText('ขี่ดีมีแต้ม',184,ly+6);
 g.lineWidth=10;g.strokeStyle='#0b1238';g.strokeText('ขี่ดีมีแต้ม',180,ly);
 g.fillStyle='#ffd21f';g.fillText('ขี่ดีมีแต้ม',180,ly);
 g.fillStyle='rgba(255,246,194,.9)';g.fillRect(sn(70),sn(ly-36),4,4);
 P(80,ly+20,200,30,'#0b1238');P(80,ly+20,200,2,'#ffd21f');P(80,ly+48,200,2,'#ffd21f');
 g.font='500 16px Mitr,sans-serif';g.fillStyle='#fff';g.fillText('เกมพิกเซลสอนกฎจราจรไทย',180,ly+41);
 for(let i=0;i<4;i++){const on=Math.floor(t*3+i)%4===0;if(!on)continue;const x=[58,302,90,272][i],y=[ly-40,ly-30,ly+6,ly+10][i];P(x-6,y,14,2,'#fff6c2');P(x,y-6,2,14,'#fff6c2')}
}
function menu(){
 S.screen='menu';newLevel(0,1);
 show(`<div class="logo"><img src="${BIKE.toDataURL()}" alt=""><h2>ขี่ดีมีแต้ม</h2></div>${npc('สวัสดี! ผมหมวดใจดี วันนี้จะพาขี่มอเตอร์ไซค์ผ่าน 3 ด่าน ถนนในเมือง เขตโรงเรียน และทางหลวงชนบท ไปให้ถึงจุดหมายโดยไม่ผิดกฎจราจรนะ')}<ul><li>ทำถูกได้แต้ม ทำผิดเสียหัวใจ และเกมจะอธิบายกฎข้อนั้น</li><li>จบแต่ละด่านมีแบบทดสอบป้ายจราจร</li><li>ประเทศไทยขับรถชิดซ้าย อย่าลืม!</li></ul>${best?`<p class="mut">คะแนนสูงสุดของคุณ ${best.toLocaleString('th-TH')} แต้ม</p>`:''}<button class="btn" data-act="start">เริ่มเกม</button>${nightOpen()?'<button class="btn" data-act="night">ด่านพิเศษ: ฝนตกกลางคืน</button>':''}<button class="btn alt" data-act="garage">เลือกสีรถและหมวก</button>`);
}
function garage(){
 S.screen='menu';
 show(`<h2>เลือกสีรถและหมวก</h2>${npc('เก็บดาวกับเหรียญได้มากขึ้น ก็ปลดล็อกสีพิเศษได้มากขึ้นนะ')}<p class="mut">ตอนนี้มี ${allStars()} ดาว · ${medalCount()} เหรียญ</p><div class="skins">${SKINS.map((sk,i)=>{const op=skinOpen(sk);return `<button class="skin${i===SAVE.skin?' sel':''}" data-act="skin" data-i="${i}" ${op?'':'disabled'} aria-pressed="${i===SAVE.skin}"><img src="${bikeSpr(sk).toDataURL()}" alt=""><span>${sk.n}</span>${op?'':`<small>${skinLock(sk)}</small>`}</button>`}).join('')}</div><button class="btn" data-act="menu">กลับหน้าแรก</button>`);
}
function pickSkin(i){const sk=SKINS[i];if(!sk||!skinOpen(sk))return;SAVE.skin=i;store();BIKE=bikeSpr(sk);ov.querySelectorAll('.skin').forEach(b=>{const on=+b.dataset.i===i;b.classList.toggle('sel',on);b.setAttribute('aria-pressed',on)});sfx('good')
}
let chkOrder=[],chkSel=new Set();
function checklist(){
 chkOrder=CHK.map((c,i)=>i).sort((a,b)=>rnd(a*9+Date.now()%97)-rnd(b*9+Date.now()%97));chkSel=new Set();
 show(`<h2>เตรียมตัวก่อนออกเดินทาง</h2>${npc('ก่อนออกรถ เลือกทุกข้อที่ควรทำนะ')}<div id="chks">${chkOrder.map(i=>`<button class="chk" data-act="tick" data-i="${i}" aria-pressed="false"><span class="bx"></span><span>${CHK[i].t}</span></button>`).join('')}</div><button class="btn" data-act="check">ตรวจคำตอบ</button>`);
}
function checkResult(){
 let pts=0;
 const rows=chkOrder.map(i=>{const c=CHK[i],sel=chkSel.has(i),right=sel===!!c.ok;if(right)pts+=20;return `<div class="chk ${right?'r':'w'}"><span class="bx">${sel?'✓':''}</span><span>${c.t}<span class="why">${right?'ถูก':'พลาด'}: ${c.why}</span></span></div>`}).join('');
 S.score+=pts;beep(pts>=100);hud();
 if(pts>=120)medal('ready');
 show(`<h2>ได้ ${pts} แต้มจาก 120</h2><div class="chkres">${rows}</div><button class="btn" data-act="intro">ไปด่านที่ 1</button>`);
}
function intro(i){
 S.screen='intro';S.lv=i;newLevel(i,0);
 show(`<p class="mut">${i<3?`ด่านที่ ${i+1} จาก 3`:'ด่านพิเศษ'}</p><h2>${LV[i].name}</h2>${npc('ภารกิจด่านนี้ จำให้ดีนะ')}<ul>${LV[i].intro.map(t=>`<li>${t}</li>`).join('')}</ul><p class="mut">เวลา ${LV[i].tod} · ความเร็วจำกัดตอนเริ่ม ${LV[i].lim} กม./ชม.</p><p class="mut" style="margin-bottom:0">เส้นทางทั้งหมด</p>${lvStrip(i)}<button class="btn" data-act="go">ออกเดินทาง</button>`);
}
let Q=null;
function quiz(){
 S.screen='quiz';Q={t:20,max:20,right:0,wrong:[],streak:0,pts:0,run:0,done:0,last:null,cur:null,opts:[]};
 show(`<h2>มินิเกมป้ายจราจร</h2>${npc('ตอบให้ได้มากที่สุดใน 20 วินาทีนะ ถูกข้อละ 30 แต้ม ถูกติดกัน 3 ข้อขึ้นไปได้โบนัสอีก 10')}<button class="btn" data-act="qgo">เริ่มจับเวลา</button>`);
}
function qStart(){Q.run=1;qShow()}
function qShow(){
 let q;do{q=QB[Math.floor(Math.random()*QB.length)]}while(q===Q.last&&QB.length>1);Q.last=q;Q.cur=q;
 const others=QB.filter(o=>o!==q).sort(()=>Math.random()-.5).slice(0,3);Q.opts=[q,...others].sort(()=>Math.random()-.5);
 show(`<div class="tbar"><b id="qtb" style="width:${Math.max(0,Q.t/Q.max*100)}%"></b></div><p class="qhd"><span>ถูก <b>${Q.right}</b> ข้อ</span><span id="qt">${Math.max(0,Math.ceil(Q.t))} วินาที</span></p><div class="qsign">${svg(q.k,q.v)}</div>${Q.opts.map((o,j)=>`<button class="opt" data-act="ans" data-j="${j}">${o.n}</button>`).join('')}`);
}
function qAns(j){
 if(!Q||!Q.run||Q.done||!Q.cur)return;const q=Q.cur,ok=Q.opts[j]===q;
 const st=SAVE.st.sign[q.k]||(SAVE.st.sign[q.k]=[0,0]);st[ok?0:1]++;store();
 if(ok){Q.right++;Q.streak++;const p=30+(Q.streak>=3?10:0);Q.pts+=p;S.score+=p;sfx('good');toast(`ถูก! +${p}`,'good')}
 else{Q.wrong.push(q);Q.streak=0;sfx('buzz');toast(`ป้ายนั้นคือ ${q.n}`,'warn')}
 hud();qShow();
}
function qTick(dt){
 Q.t-=dt;const b=$('#qtb'),t=$('#qt');if(b)b.style.width=Math.max(0,Q.t/Q.max*100)+'%';if(t)t.textContent=Math.max(0,Math.ceil(Q.t))+' วินาที';
 if(Q.t<=0)qEnd();
}
function qEnd(){
 Q.done=1;const uniq=[...new Set(Q.wrong)];if(Q.right>=8&&!Q.wrong.length)medal('signs');sfx('fan');
 show(`<h2>หมดเวลา!</h2>${npc(Q.right>=8?'ตาไวมาก อ่านป้ายได้ทั้งเร็วและแม่น':Q.right>=4?'ดีมาก ป้ายที่พลาดไปอ่านคำอธิบายด้านล่างได้เลย':'ไม่เป็นไร ค่อยๆ จำทีละป้าย ดูคำอธิบายด้านล่างนะ')}<p class="big">${Q.right} ข้อ</p><p class="mut" style="text-align:center">ได้ ${Q.pts} แต้มจากมินิเกม</p>${uniq.length?`<p>ป้ายที่ควรทบทวน</p>${uniq.map(q=>`<div class="signrow">${svg(q.k,q.v)}<p><b>${q.n}</b><br><span class="mut">${q.e}</span></p></div>`).join('')}`:''}<button class="btn" data-act="qnext">${S.lv<2?'ไปด่านถัดไป':S.lv===2?'ดูผลรวม':'ดูผลด่านพิเศษ'}</button>`);
}
function finish(){
 S.screen='end';
 if(S.score>best){best=S.score;try{localStorage.setItem('khidee-px-best',best)}catch(e){}}
 const tot=S.stars.slice(0,3).reduce((a,b)=>a+b,0);
 if(S.vl.length>=3&&S.vl.slice(0,3).every(v=>v===0))medal('perfect');if(S.chN>=3&&S.chOk>=S.chN)medal('wise');

 const rk=tot>=9?['ยอดนักขี่ใจดี','ครบ 9 ดาว! ขี่แบบนี้ผมยกให้เป็นยอดนักขี่ของเมืองเลย']:tot>=7?['นักขี่ปลอดภัย','เกือบเต็มแล้ว ขี่ได้ปลอดภัยมาก ลองเก็บดาวที่ขาดอีกนิดนะ']:tot>=4?['นักขี่ฝึกหัด','เริ่มคล่องแล้ว ทบทวนกฎที่เคยพลาดแล้วลองใหม่ได้เลย']:['มือใหม่หัดขี่','ไม่เป็นไร ทุกคนเริ่มจากตรงนี้ อ่านป้ายให้ดีแล้วมาลองกันใหม่'];
 sfx('fan');
 show(`<h2>จบการเดินทาง!</h2>${npc(rk[1])}<span class="rank">ฉายา: ${rk[0]}</span><p class="big">${S.score.toLocaleString('th-TH')}</p><p class="mut" style="text-align:center">คะแนนรวม · ได้ ${tot} จาก 9 ดาว${S.score>=best?' · สถิติใหม่!':''}</p>${LV.slice(0,3).map((l,i)=>`<p>ด่าน ${i+1} ${l.name} <span style="color:var(--yel)">${'★'.repeat(S.stars[i])}</span></p>`).join('')}<p class="mut">ดูสรุปกฎที่ทำได้ดีและควรฝึกได้ที่แผง "กฎที่ได้เรียน"</p>${nightOpen()?'<button class="btn" data-act="night">ปลดล็อกแล้ว! เล่นด่านพิเศษ: ฝนตกกลางคืน</button>':''}<button class="btn alt" data-act="again">กลับหน้าแรก</button>`);
 side();
}
function finishNight(){
 S.screen='end';const st=S.stars[3];
 show(`<h2>ผ่านคืนฝนตกแล้ว!</h2>${npc(st>=3?'ขี่กลางคืนตอนฝนตกได้ไม่พลาดเลย สุดยอดจริงๆ':'ถึงบ้านปลอดภัยแล้ว คืนฝนตกต้องใจเย็นแบบนี้แหละ')}<div class="stars">${[0,1,2].map(i=>`<span class="${i<st?'on':''}" style="animation-delay:${.15+i*.25}s">★</span>`).join('')}</div><p class="big">${S.score.toLocaleString('th-TH')}</p><p class="mut" style="text-align:center">คะแนนด่านพิเศษ</p><button class="btn" data-act="night">เล่นด่านพิเศษอีกครั้ง</button><button class="btn alt" data-act="garage">เลือกสีรถและหมวก</button><button class="btn alt" data-act="menu">กลับหน้าแรก</button>`);
 side();
}
function pauseGame(){if(S.screen!=='play'||G.pause||G.over)return;G.pause=1;keys.up=keys.dn=0;padOff();show(`<h2>พักเกม</h2><p>${LBL(G.i)} ${G.L.name}</p><button class="btn" data-act="resume">เล่นต่อ</button><button class="btn alt" data-act="retry">เริ่มด่านนี้ใหม่</button><button class="btn alt" data-act="menu">กลับหน้าแรก</button><button class="btn alt" data-act="title">กลับหน้าเปิดเกม</button>`)}
function lvStrip(cur){
 return `<div class="lvstrip">${LV.map((l,i)=>{const n=Math.max(S.stars[i],SAVE.stars[i]),lock=i===3&&!nightOpen();return `<div class="${i===cur?'cur':''}${lock?' lk':''}"><span>${i===cur?'▶ ':''}${LBL(i)} ${l.name}</span><span>${'★'.repeat(n)}<i>${'★'.repeat(3-n)}</i>${lock?'<small>ผ่าน 3 ด่านหลักก่อน</small>':''}</span></div>`}).join('')}</div>`;
}
function openPage(id){
 if(S.screen==='play'&&G&&!G.pause&&!G.over)pauseGame();
 keys.up=keys.dn=0;side();
 $('main').hidden=true;document.querySelectorAll('.page').forEach(x=>x.hidden=x.id!==id);
 const pg=$('#'+id);if(pg){if(pg.scrollIntoView)pg.scrollIntoView({block:'start'});const h=pg.querySelector('h2');if(h)h.focus({preventScroll:true})}
}
function closePages(){document.querySelectorAll('.page').forEach(x=>x.hidden=true);$('main').hidden=false;if(window.scrollTo)window.scrollTo(0,0);fitScreen()}
document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>openPage(b.dataset.page)));
document.querySelectorAll('[data-back]').forEach(b=>b.addEventListener('click',closePages));
function side(){
 $('#lvls').innerHTML=lvStrip(-1);
 $('#mbadge').textContent=`${medalCount()}/${MEDALS.length}`;
 $('#skinsum').textContent=`ปลดล็อกแล้ว ${SKINS.filter(skinOpen).length} จาก ${SKINS.length} แบบ: `+SKINS.filter(skinOpen).map(k=>k.n).join(' · ');
 $('#best').textContent=(best?`คะแนนสูงสุด ${best.toLocaleString('th-TH')} แต้ม · `:'')+`ดาวสะสม ${allStars()} จาก 12`;
 const T2={red:'หยุดเมื่อไฟแดง',zebra:'หยุดให้คนข้ามทางม้าลาย',jay:'ระวังคนข้ามถนนนอกทางม้าลาย',amb:'หลีกทางให้รถพยาบาล',stop:'หยุดสนิทที่ป้ายหยุด',rail:'หยุดรอที่ทางรถไฟ',speed:'ไม่ขับเร็วเกินป้าย',solid:'ไม่แซงเส้นทึบ',left:'มอเตอร์ไซค์ขี่ช่องซ้ายสุด',wrong:'ไม่ขี่ในช่องทางสวน',rear:'เว้นระยะห่างจากคันหน้า',leftred:'เลี้ยวซ้ายผ่านไฟแดงเมื่อมีป้ายเท่านั้น',uturn:'ไม่กลับรถในที่ห้าม',noright:'ไม่เลี้ยวขวาในที่ห้าม',lamp:'เปิดไฟหน้าตอนกลางคืน',gap:'เว้นระยะตอนถนนลื่น'};
 $('#rules').innerHTML=SIDE.map(k=>{const r=RULES[k],m=S.learned[k];const st=!m?['','ยังไม่เจอ']:m.bad?['b','เคยพลาด']:['g','ทำถูก'];
  return `<li>${r.s==='limit'?svg('limit',50):svg(r.s)}<span>${T2[k]}</span><span class="st ${st[0]}">${st[1]}</span></li>`}).join('');
 $('#mcount').textContent=`${medalCount()} จาก ${MEDALS.length}`;
 $('#medals').innerHTML=MEDALS.map(m=>{const on=!!SAVE.medals[m.k];return `<div class="${on?'':'lk'}"><span class="medal${on?'':' off'}"></span><span>${m.n}<small>${m.d}</small></span></div>`}).join('');
 renderStats();
}
const RN=k=>RULES[k]?RULES[k].t:k;
function renderStats(){
 const st=SAVE.st,tries=st.lv.reduce((a,b)=>a+b[0],0),clears=st.lv.reduce((a,b)=>a+b[1],0);
 const vk=Object.keys(st.viol).sort((a,b)=>st.viol[b]-st.viol[a]).slice(0,5),vmax=vk.length?st.viol[vk[0]]:1;
 const sg=Object.keys(st.sign),sr=sg.reduce((a,k)=>a+st.sign[k][0],0),sw=sg.reduce((a,k)=>a+st.sign[k][1],0);
 const hard=sg.filter(k=>st.sign[k][1]>0).sort((a,b)=>st.sign[b][1]-st.sign[a][1]).slice(0,3).map(k=>(QB.find(q=>q.k===k)||{n:k}).n);
 const cr=Object.values(st.ch).reduce((a,b)=>a+b[0],0),cw=Object.values(st.ch).reduce((a,b)=>a+b[1],0);
 const avg=t=>{const l=st.tests.filter(x=>x.type===t);return l.length?(l.reduce((a,b)=>a+b.score,0)/l.length).toFixed(1)+` จาก ${PT.length} (${l.length} ครั้ง)`:'ยังไม่มี'};
 const pct=(a,b)=>a+b?Math.round(a/(a+b)*100)+'%':'-';
 $('#stats').innerHTML=!tries&&!st.tests.length&&!sg.length?'<p class="note">ยังไม่มีข้อมูล ลองเล่นสักด่าน หรือทำแบบทดสอบก่อนเล่นก่อน</p>':
 `<div class="st-kv"><span>เริ่มเล่นด่าน</span><b>${tries} ครั้ง</b><span>เข้าเส้นชัย</span><b>${clears} ครั้ง</b><span>มินิเกมป้ายตอบถูก</span><b>${pct(sr,sw)}</b><span>สถานการณ์ทางแยกตอบถูก</span><b>${pct(cr,cw)}</b><span>แบบทดสอบก่อนเล่น เฉลี่ย</span><b>${avg('pre')}</b><span>แบบทดสอบหลังเล่น เฉลี่ย</span><b>${avg('post')}</b></div>`+
 (vk.length?`<h3>กฎที่พลาดบ่อยที่สุด</h3>${vk.map(k=>`<div class="st-row"><span>${RN(k)}</span><span>ผิด ${st.viol[k]} · ถูก ${st.ok[k]||0}</span><div class="st-bar"><b style="width:${st.viol[k]/vmax*100}%"></b></div></div>`).join('')}`:'')+
 (hard.length?`<h3>ป้ายที่ตอบผิดบ่อย</h3><p class="note" style="margin:2px 0">${hard.join(' · ')}</p>`:'');
}
function csvText(){
 const st=SAVE.st,q=v=>'"'+String(v).replace(/"/g,'""')+'"',rows=[['หมวด','รายการ','ถูก','ผิด','หมายเหตุ']];
 LV.forEach((l,i)=>rows.push(['ด่าน',l.name,st.lv[i][1],st.lv[i][0]-st.lv[i][1],`เริ่ม ${st.lv[i][0]} ครั้ง เข้าเส้นชัย ${st.lv[i][1]} ครั้ง`]));
 new Set([...Object.keys(st.viol),...Object.keys(st.ok)]).forEach(k=>rows.push(['กฎจราจร',RN(k),st.ok[k]||0,st.viol[k]||0,'']));
 Object.keys(st.sign).forEach(k=>rows.push(['ป้ายจราจร',(QB.find(x=>x.k===k)||{n:k}).n,st.sign[k][0],st.sign[k][1],'']));
 Object.keys(st.ch).forEach(k=>rows.push(['สถานการณ์ทางแยก',k,st.ch[k][0],st.ch[k][1],'']));
 st.tests.forEach(t=>rows.push([t.type==='pre'?'แบบทดสอบก่อนเล่น':'แบบทดสอบหลังเล่น',t.date,t.score,t.max-t.score,`เต็ม ${t.max}`]));
 return rows.map(r=>r.map(q).join(',')).join('\n');
}
let TS=null,resetArm=0;
function startTest(type){
 if(S.screen==='play'||S.screen==='quiz'||S.screen==='intro'){toast('จบด่านหรือกลับหน้าแรกก่อน แล้วค่อยทำแบบทดสอบนะ','warn');return}
 S.screen='test';TS={type,i:0,score:0,ans:[]};
 tShow();
}
function tShow(){
 const q=PT[TS.i];TS.ord=q.o.map((x,i)=>i).sort(()=>Math.random()-.5);
 show(`<p class="mut">แบบทดสอบ${TS.type==='pre'?'ก่อน':'หลัง'}เล่น · ข้อ ${TS.i+1} จาก ${PT.length}</p><h2>${q.q}</h2>${TS.ord.map((k,j)=>`<button class="opt" data-act="tans" data-j="${j}">${q.o[k]}</button>`).join('')}`);
}
function tAns(j){
 if(!TS)return;const k=TS.ord[j],ok=k===0;TS.ans.push(ok);if(ok)TS.score++;TS.i++;
 if(TS.i<PT.length){tShow();return}
 SAVE.st.tests.push({type:TS.type,score:TS.score,max:PT.length,date:new Date().toISOString().slice(0,16).replace('T',' ')});store();side();
 const miss=PT.filter((q,i)=>!TS.ans[i]);
 show(`<h2>ได้ ${TS.score} จาก ${PT.length} ข้อ</h2>${npc(TS.type==='pre'?'บันทึกผลไว้แล้ว ลองเล่นเกมให้ครบ แล้วกลับมาทำแบบทดสอบหลังเล่นเพื่อเทียบกันนะ':'บันทึกผลไว้แล้ว ดูการเปรียบเทียบก่อนและหลังเล่นได้ที่แผงสถิติ')}${TS.type==='post'&&miss.length?`<p>ข้อที่ยังพลาด</p><ul>${miss.map(q=>`<li>${q.q}<br><span class="mut">คำตอบ: ${q.o[0]}</span></li>`).join('')}</ul>`:''}${TS.type==='pre'?'<p class="mut">ยังไม่เฉลย เพื่อให้ผลหลังเล่นเทียบได้ตรงๆ</p>':''}<button class="btn" data-act="menu">กลับหน้าแรก</button>`);
 TS=null;
}
$('#statwin').addEventListener('click',e=>{
 const b=e.target.closest('[data-sact]');if(!b)return;const a=b.dataset.sact;
 if(a==='pre'||a==='post'){closePages();startTest(a)}
 else if(a==='csv'){const t=$('#csv');t.hidden=!t.hidden;if(!t.hidden){t.value=csvText();t.focus();t.select()}}
 else if(a==='reset'){if(!resetArm){resetArm=1;b.textContent='กดอีกครั้งเพื่อยืนยันการล้างสถิติ';setTimeout(()=>{resetArm=0;b.textContent='ล้างสถิติ'},4000)}else{resetArm=0;SAVE.st=newStats();store();b.textContent='ล้างสถิติแล้ว';$('#csv').hidden=true;side()}}
});

/* ---------- Audio ---------- */
let AC=null,MG=null,SND=true;try{SND=localStorage.getItem('khidee-px-snd')!=='0'}catch(e){}
function out(){AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();if(!MG){MG=AC.createGain();MG.connect(AC.destination)}MG.gain.value=SND?1:0;return MG}
const mf=n=>440*Math.pow(2,(n-69)/12);
function tone(f,t,dur,type,vol,to){const o=AC.createOscillator(),v=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur);v.gain.setValueAtTime(vol,t);v.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(v);v.connect(MG);o.start(t);o.stop(t+dur+.02);return o}
function sfx(k){if(!SND)return;try{out();const t=AC.currentTime;
 if(k==='good'){[784,988,1319].forEach((f,i)=>tone(f,t+i*.07,.14,'triangle',.07))}
 else if(k==='buzz'){tone(200,t,.3,'square',.05,140)}
 else if(k==='bad'){[[0,.18],[.24,.42]].forEach(([a,d])=>{const o=tone(2700,t+a,d,'sine',.06),l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=32;lg.gain.value=260;l.connect(lg);lg.connect(o.frequency);l.start(t+a);l.stop(t+a+d+.02)})}
 else if(k==='tick'){tone(1250,t,.025,'square',.012)}
 else if(k==='cd'){tone(660,t,.13,'square',.045)}
 else if(k==='go'){tone(990,t,.32,'square',.05)}
 else if(k==='siren'){for(let i=0;i<4;i++){tone(i%2?720:960,t+i*.36,.34,'square',.03)}}
 else if(k==='fan'){[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,t+i*.1,i===5?.4:.12,'square',.04))}
}catch(e){}}
function beep(ok){sfx(ok?'good':'buzz')}
const MUS=[
 {bpm:128,m:[72,0,76,79,81,79,76,0,74,0,77,81,79,0,0,0,72,0,76,79,84,83,81,79,77,76,74,76,72,0,0,0],b:[48,0,55,0,53,0,55,0,50,0,57,0,55,0,55,0,48,0,55,0,53,0,52,0,50,0,55,0,48,0,48,0]},
 {bpm:112,m:[77,0,81,0,84,0,81,0,79,0,82,0,81,0,77,0,74,0,77,0,81,79,77,0,76,0,79,0,77,0,0,0],b:[53,0,60,0,53,0,60,0,48,0,55,0,53,0,60,0,50,0,57,0,46,0,53,0,48,0,55,0,53,0,53,0]},
 {bpm:144,m:[79,79,0,83,86,0,83,0,81,81,0,84,88,0,86,0,79,0,83,86,91,0,88,86,84,83,81,83,79,0,0,0],b:[43,0,50,0,43,0,50,0,45,0,52,0,45,0,52,0,48,0,55,0,47,0,55,0,50,0,50,0,43,0,50,43]},
 {bpm:116,m:[69,0,72,76,74,0,72,69,67,0,71,74,72,0,0,0,69,0,72,76,79,77,76,74,72,71,69,71,69,0,0,0],b:[45,0,52,0,45,0,52,0,43,0,50,0,43,0,50,0,41,0,48,0,43,0,50,0,45,0,52,0,45,0,45,0]}
];
const mus={next:0,step:0,lv:-1};
function musTick(){
 if(!AC||!MG)return;const on=SND&&G&&!G.preview&&S.screen==='play'&&!G.pause&&!G.over&&!(G.cd>0);
 if(!on){mus.next=0;return}
 try{const M=MUS[G.i],sd=60/M.bpm/2;
  if(!mus.next||mus.lv!==G.i){mus.next=AC.currentTime+.05;if(mus.lv!==G.i)mus.step=0;mus.lv=G.i}
  while(mus.next<AC.currentTime+.25){const k=mus.step%M.m.length;if(M.m[k])tone(mf(M.m[k]),mus.next,sd*.85,'square',.018);if(M.b[k])tone(mf(M.b[k]),mus.next,sd*1.6,'triangle',.05);mus.next+=sd;mus.step++}
 }catch(e){}
}
setInterval(musTick,60);
function setSnd(v){SND=v;try{localStorage.setItem('khidee-px-snd',v?'1':'0')}catch(e){}const b=$('#sbtn');b.classList.toggle('off',!v);b.setAttribute('aria-pressed',v?'true':'false');if(MG)MG.gain.value=v?1:0;if(v)try{out()}catch(e){}}
function bump(el,c){if(!el||calm())return;el.classList.remove(c);void el.offsetWidth;el.classList.add(c);setTimeout(()=>el.classList.remove(c),600)}
const cdEl=$('#cd');
function lampUI(){const b=$('#lbtn');if(!b)return;const on=!!(G&&G.L.night&&!G.preview);b.hidden=!on;b.classList.toggle('on',!!(G&&G.lamp));b.setAttribute('aria-pressed',G&&G.lamp?'true':'false')}
function toggleLamp(){if(!G||!G.L.night||S.screen!=='play'||G.pause||G.over)return;G.lamp=G.lamp?0:1;lampUI();sfx('tick');toast(G.lamp?'เปิดไฟหน้าแล้ว':'ปิดไฟหน้าแล้ว','info')}
function showCd(t){cdEl.innerHTML=`<b>${t}</b>`;cdEl.classList.add('on')}
function cdStep(dt){const a=Math.ceil(G.cd);G.cd-=dt;if(G.cd<=0){G.cd=0;G.goT=.7;showCd('ออก!');sfx('go');toast('ขี่ชิดซ้ายไว้นะ','info');return}const b=Math.ceil(G.cd);if(b!==a){showCd(b);sfx('cd')}}

/* ---------- Input ---------- */
function move(dir){if(S.screen!=='play'||G.pause||G.over||G.cd>0)return;G.lane=Math.max(0,Math.min(G.n*2-1,G.lane+dir))}
/* ---------- Menu cursor: d-pad, arrow keys, A to choose, B to go back ---------- */
const nvis=x=>{if(!x||x.disabled||!x.getBoundingClientRect)return false;const r=x.getBoundingClientRect();return r.width>0&&r.height>0};
function navList(cx){
 if(cx==='title')return [$('#tstart'),...document.querySelectorAll('.hnav button')].filter(nvis);
 const root=cx==='ov'?ov:document.querySelector('.page:not([hidden])');if(!root)return [];
 return [...root.querySelectorAll('button,a[href]')].filter(nvis);
}
function navCtx(){
 if(G&&G.frz)return null;
 if(ov.classList.contains('on')&&navList('ov').length)return 'ov';
 if(document.querySelector('.page:not([hidden])'))return 'page';
 if(S.screen==='title')return 'title';
 return null;
}
function navSel(){const c=document.querySelector('.navsel');return c&&nvis(c)?c:null}
function setSel(el,noScroll){
 document.querySelectorAll('.navsel').forEach(x=>{if(x!==el)x.classList.remove('navsel')});
 if(!el)return;el.classList.add('navsel');
 if(document.activeElement!==el){try{el.focus({preventScroll:true})}catch(_){}}
 if(!noScroll&&el.scrollIntoView){try{el.scrollIntoView({block:'nearest',inline:'nearest'})}catch(_){}}
}
function scrollBox(el){for(let p=el&&el.parentElement;p&&p!==document.body;p=p.parentElement){const cs=getComputedStyle(p);if(/(auto|scroll)/.test(cs.overflowY)&&p.scrollHeight>p.clientHeight+2)return p}return null}
function navMove(dir,cx){
 const list=navList(cx);if(!list.length)return;
 const cur=list.includes(navSel())?navSel():null;
 if(!cur){setSel(list[0]);sfx('tick');return}
 const c=cur.getBoundingClientRect(),cx0=c.left+c.width/2,cy0=c.top+c.height/2;
 let best=null,bs=1e9;
 for(const o of list){if(o===cur)continue;const r=o.getBoundingClientRect(),dx=r.left+r.width/2-cx0,dy=r.top+r.height/2-cy0;
  const pr=dir==='up'?-dy:dir==='down'?dy:dir==='left'?-dx:dx,se=dir==='up'||dir==='down'?Math.abs(dx):Math.abs(dy);
  if(pr<=4)continue;const sc=pr+se*2;if(sc<bs){bs=sc;best=o}}
 if(best){setSel(best);sfx('tick');return}
 if(dir==='up'||dir==='down'){
  const sgn=dir==='up'?-1:1,box=scrollBox(cur);
  if(box&&(sgn<0?box.scrollTop>0:box.scrollTop+box.clientHeight<box.scrollHeight-1)){box.scrollBy(0,sgn*80);return}
  if(cx==='page'){const se=document.scrollingElement||document.documentElement;if(sgn<0?se.scrollTop>0:se.scrollTop+innerHeight<se.scrollHeight-1){window.scrollBy(0,sgn*160);return}}
 }
 const i=list.indexOf(cur),n=list.length;setSel(list[dir==='up'||dir==='left'?(i-1+n)%n:(i+1)%n]);sfx('tick');
}
function navOk(cx){const list=navList(cx);const el=list.includes(navSel())?navSel():null;if(!el){if(list[0])setSel(list[0]);return}el.click()}
function navBack(cx){
 if(cx==='page'){const b=document.querySelector('.page:not([hidden]) [data-back]');if(b)b.click();return}
 if(cx!=='ov')return;
 if((S.screen==='test'||S.screen==='quiz')&&ov.querySelector('[data-act="tans"],[data-act="ans"],[data-act="qgo"]'))return;
 for(const a of['resume','menu','again']){const b=ov.querySelector(`[data-act="${a}"]`);if(nvis(b)){b.click();return}}
 if(S.screen==='menu'&&ov.querySelector('[data-act="start"]')){sfx('cd');title()}
}
addEventListener('keydown',e=>{
 const cx=navCtx();if(!cx)return;const k=e.key;
 const d={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'}[k];
 if(d){e.preventDefault();e._nav=1;navMove(d,cx);return}
 if((k==='Escape'||k==='Backspace')&&cx!=='title'&&!e.repeat){e.preventDefault();e._nav=1;navBack(cx)}
},true);
document.addEventListener('focusin',e=>{const t=e.target,cx=navCtx();if(cx&&t&&t.matches&&t.matches('button,a[href]')&&navList(cx).includes(t))setSel(t,true)});
addEventListener('keydown',e=>{
 if(e._nav)return;
 if(S.screen!=='play'||!G||G.pause||G.over)return;const k=e.key;
 if(k==='ArrowLeft'||k==='a'||k==='A'){e.preventDefault();if(!e.repeat)move(-1)}
 else if(k==='ArrowRight'||k==='d'||k==='D'){e.preventDefault();if(!e.repeat)move(1)}
 else if(k==='ArrowUp'||k==='w'||k==='W'){e.preventDefault();keys.up=1}
 else if(k==='ArrowDown'||k==='s'||k==='S'||k===' '){e.preventDefault();keys.dn=1}
 else if(k==='Escape'||k==='p'||k==='P')pauseGame();
});
addEventListener('keydown',e=>{if((e.key==='l'||e.key==='L')&&!e.repeat)toggleLamp()});
addEventListener('keydown',e=>{if(G&&G.frz&&(e.key==='Enter'||e.key===' '||e.key==='Escape')){e.preventDefault();frzEnd()}});
$('.view').addEventListener('click',()=>{if(G&&G.frz)frzEnd()});
addEventListener('keydown',e=>{if((e.key==='m'||e.key==='M')&&!e.repeat&&!/INPUT|TEXTAREA/.test(e.target&&e.target.tagName||''))setSnd(!SND)});
addEventListener('keyup',e=>{const k=e.key;if(k==='ArrowUp'||k==='w'||k==='W')keys.up=0;if(k==='ArrowDown'||k==='s'||k==='S'||k===' ')keys.dn=0});
addEventListener('blur',()=>{keys.up=keys.dn=0;padOff()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseGame()});
function padOff(){document.querySelectorAll('#pad button').forEach(b=>b.classList.remove('on'))}
document.querySelectorAll('#pad button').forEach(b=>{
 const k=b.dataset.k;
 b.addEventListener('pointerdown',e=>{e.preventDefault();if(G&&G.frz){frzEnd();return}const cx=navCtx();if(cx){b.classList.add('on');const c=b.classList;if(c.contains('a'))navOk(cx);else if(c.contains('b'))navBack(cx);else navMove(c.contains('u')?'up':c.contains('d')?'down':c.contains('l')?'left':'right',cx);return}try{b.setPointerCapture(e.pointerId)}catch(_){}b.classList.add('on');if(k==='l')move(-1);else if(k==='r')move(1);else if(S.screen==='play'&&!G.pause)keys[k]=1});
 const up=()=>{b.classList.remove('on');if(k==='up'||k==='dn')keys[k]=0};
 b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('lostpointercapture',up);
 b.addEventListener('contextmenu',e=>e.preventDefault());
});
$('#pbtn').addEventListener('click',pauseGame);
$('#tstart').addEventListener('click',e=>{e.stopPropagation();tStart()});
addEventListener('keydown',e=>{if(S.screen==='title'&&(e.key==='Enter'||e.key===' ')&&!e.repeat&&!(e.target&&e.target.tagName==='BUTTON')&&!document.querySelector('.page:not([hidden])')){e.preventDefault();tStart()}});
$('#sbtn').addEventListener('click',()=>setSnd(!SND));$('#lbtn').addEventListener('click',toggleLamp);setSnd(SND);
ov.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
 if(a==='start'){beep(1);S.score=0;S.stars=[0,0,0,0];S.learned={};S.used=[];S.streak=0;S.vl=[];S.chN=0;S.chOk=0;side();checklist()}
 else if(a==='night'){beep(1);S.score=0;S.streak=0;S.chN=0;S.chOk=0;cdEl.classList.remove('on');intro(3)}
 else if(a==='garage')garage();
 else if(a==='skin')pickSkin(+b.dataset.i);
 else if(a==='ch')chAns(+b.dataset.j);
 else if(a==='tans')tAns(+b.dataset.j);
 else if(a==='qgo')qStart();
 else if(a==='tick'){const i=+b.dataset.i;chkSel.has(i)?chkSel.delete(i):chkSel.add(i);b.classList.toggle('on');b.setAttribute('aria-pressed',chkSel.has(i));b.querySelector('.bx').textContent=chkSel.has(i)?'✓':''}
 else if(a==='check')checkResult();
 else if(a==='intro')intro(0);
 else if(a==='go'){hide();S.screen='play';G.cd=3;showCd(3);sfx('cd');SAVE.st.lv[G.i][0]++;store();side()}
 else if(a==='cont'){hide();const f=G.after;G.after=null;if(f)f();G.pause=0;if(G.hearts<=0)fail()}
 else if(a==='resume'){hide();G.pause=0}
 else if(a==='title'){cdEl.classList.remove('on');TS=null;title()}
 else if(a==='retry'){S.score=G.score0;cdEl.classList.remove('on');intro(G.i)}
 else if(a==='menu'){cdEl.classList.remove('on');TS=null;menu()}
 else if(a==='quiz')quiz();
 else if(a==='ans')qAns(+b.dataset.j);
 else if(a==='qnext'){if(S.lv<2)intro(S.lv+1);else if(S.lv===2)finish();else finishNight()}
 else if(a==='again'){menu()}
 else if(a==='tgo'){beep(1);menu()}
});

/* ---------- Loop ---------- */
let last=0,AT=0;
function loop(t){
 {const vw=document.querySelector('.view'),on=S.screen==='title';if(vw&&vw.classList&&vw._ttl!==on){vw._ttl=on;vw.classList.toggle('onttl',on)}}
 if(!(Math.floor(t/500)%2)&&cv.width!==180*Math.max(1,Math.min(6,Math.round((cv.clientWidth||180)*(window.devicePixelRatio||1)/180))))sharp();
 const dt=Math.max(0,Math.min(.05,(t-last)/1000||0));last=t;
 if(G){
  if(S.screen==='play'&&!G.pause&&!G.over){if(G.cd>0)cdStep(dt);else update(dt)}
  if(G.goT>0){G.goT-=dt;if(G.goT<=0)cdEl.classList.remove('on')}
  if(!G.pause)fxStep(dt);
  if(S.screen==='quiz'&&Q&&Q.run&&!Q.done)qTick(dt);
  else if(G.preview){G.d+=G.v*K*dt;moveCars(dt);if(G.cars.length<4)G.cars.push(mkCar(-1,G.d+700+rnd(G.d)*200,laneX(G.n+Math.floor(rnd(G.d*3)*G.n)),50))}
  if(G.flash>0)G.flash=Math.max(0,G.flash-dt*2);
  if(!G.pause||G.preview)AT+=dt;
  if(G.frz){G.frz.t+=dt;if(G.frz.t>=G.frz.dur)frzEnd()}
  if(S.screen==='title')drawTitle();else draw();hud();
 }
 requestAnimationFrame(loop);
}
/* ---------- fit the game to the screen height ---------- */
function fitScreen(){
 const v=document.querySelector('.view'),m=document.querySelector('main'),con=document.querySelector('.console');
 if(!v||!m||m.hidden){return}
 const mm=q=>!!(window.matchMedia&&matchMedia(q).matches),touch=mm('(hover:none) and (pointer:coarse)'),wide=mm('(min-width:821px)')&&!touch;
 if(!wide&&con&&con.getBoundingClientRect){
  for(let i=0;i<4;i++){
   const vr=v.getBoundingClientRect(),cr=con.getBoundingClientRect(),mr=m.getBoundingClientRect();
   const h=vr.height;if(!h)break;
   const sy=window.scrollY||0,room=innerHeight-6-(cr.bottom+sy);
   const chromeW=cr.width-vr.width,maxW=Math.max(120,(m.clientWidth||mr.width)-20-chromeW);
   const nh=Math.round(Math.max(180,Math.min(900,h+room,maxW/.6)));
   if(Math.abs(nh-h)<1)break;
   v.style.setProperty('--vh',nh+'px');
  }
  fitCard();sharp();return;
 }
 if(!wide){if(v.style&&v.style.removeProperty)v.style.removeProperty('--vh');return}
 for(let i=0;i<3;i++){
  const over=Math.ceil(document.body.getBoundingClientRect().height)-innerHeight;
  const h=v.getBoundingClientRect().height;
  if(!h||Math.abs(over)<2)break;
  const nh=Math.max(260,Math.min(760,Math.floor(h-over-2)));
  if(Math.abs(nh-h)<1)break;
  v.style.setProperty('--vh',nh+'px');
 }
fitCard();sharp();
}
let fitT=0;const refit=()=>{clearTimeout(fitT);fitT=setTimeout(()=>{fitScreen();fitCard();sharp()},80)};addEventListener('resize',refit);addEventListener('orientationchange',()=>{refit();setTimeout(refit,350)});if(window.visualViewport&&visualViewport.addEventListener)visualViewport.addEventListener('resize',refit);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitScreen);
side();title();requestAnimationFrame(loop);fitScreen();setTimeout(fitScreen,300);
}
