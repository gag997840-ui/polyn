const CH=[
 {name:'Деревня Полынь',type:'деревня',size:89,wall:'#676457',floor:'#373c30',sky:'#38423b',fog:'#859275',story:'Асылбек был смотрителем местной станции. После загадочной аварии над Полынью появился радиоактивный туман. Жители оставили свои дневники и разошлись.',end:'За деревней обнаружен забытый завод. Записи указывают, что Асылбек пытался скрыть причину аварии.'},
 {name:'Завод «Север»',type:'цех',size:73,wall:'#545d60',floor:'#30383c',sky:'#2e3b40',fog:'#617a80',story:'В техническом журнале указан странный эксперимент. Асылбек отключил систему предупреждения, но не сумел остановить сигнал.',end:'Под главным цехом открыт путь в тоннели.'},
 {name:'Подземный комплекс',type:'блок',size:81,wall:'#665e66',floor:'#36303e',sky:'#29252e',fog:'#7c6d82',story:'В подземных архивах описан искусственный источник странных видений. Здесь впервые зафиксировали тень Асылбека.',end:'За герметичной дверью найдена карта заброшенной станции.'},
 {name:'Мёртвая станция',type:'павильон',size:89,wall:'#78644e',floor:'#3b332b',sky:'#403831',fog:'#9b8567',story:'Последний поезд должен был вывести жителей. Станционный смотритель спрятал десять ключей, чтобы открыть аварийный путь.',end:'По старым рельсам команда добирается до башни сигнала.'},
 {name:'Башня Асылбека',type:'сектор',size:97,wall:'#646979',floor:'#303743',sky:'#303345',fog:'#8087a6',story:'Асылбек сохранил сигнал, потому что боялся признать ошибку. Теперь вы можете найти последнюю запись и выключить источник странных видений.',end:'Сигнал отключён. Туман над Полынью начинает рассеиваться. Команда выбралась!'}
];
const GAD=['Сканер','Световой маяк','Глушитель сигнала','Защитный экран','Навигатор'];
function rng(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
function villageMap(){
 const n=89,grid=Array.from({length:n},()=>new Uint8Array(n)),owner=Array.from({length:n},()=>new Int16Array(n).fill(-1)),houses=[],items=[],decor=[],roads=[];
 for(let i=0;i<n;i++)grid[0][i]=grid[n-1][i]=grid[i][0]=grid[i][n-1]=1;
 for(const k of [2,21,41,62,82]){roads.push([1,k,n-1,k+4],[k,1,k+4,n-1]);}
 const lots=[[8,8,8,7],[27,9,7,8],[48,8,9,7],[70,9,8,8],[7,28,9,8],[28,29,8,7],[48,28,10,8],[70,28,8,7],[9,49,7,8],[27,48,9,9],[49,50,8,7],[70,49,8,9],[7,69,10,8],[28,70,7,9],[48,69,9,8],[69,70,10,8]];
 const names=['Дом Асылбека','Магазин','Школа','Дом учительницы','Дом лесника','Почта','Медпункт','Дом механика','Дом у колодца','Клуб','Дом смотрителя','Ферма','Дом на окраине','Мастерская','Сельсовет','Дом у леса'];
 for(const [x,z,w,h] of lots){
  const id=houses.length,d=x+Math.floor(w/2),doorZ=z,roof=id%2,material=id%3;
  houses.push({x,z,w,h,d,id,roof,material,label:names[id]});
  for(let zz=z;zz<z+h;zz++)for(let xx=x;xx<x+w;xx++){owner[zz][xx]=id;if(zz===z||zz===z+h-1||xx===x||xx===x+w-1)grid[zz][xx]=material+1;}
  grid[doorZ][d]=0;grid[z+h-1][d]=0;
  items.push({id:'n'+id,type:'note',x:x+1.5,z:z+1.5,house:id});
  [[d+.5,z+1.5],[x+w-1.5,z+1.5],[x+1.5,z+h-1.5],[x+w-1.5,z+h-1.5],[d+.5,z+h-1.5]].forEach(([x,z],k)=>items.push({id:'p'+id+'-'+k,type:'pack',x,z}));
  if(id<5)items.push({id:'g'+id,type:'gear',gear:id,x:x+w-1.5,z:z+3.5});
  decor.push({type:'tree',x:x-1.4,z:z+h+1.5},{type:'tree',x:x+w+1.3,z:z+2.2},{type:'pole',x:d+2.5,z:z-2.3});
 }
 const order=[0,2,4,5,6,8,10,12,14,15];
 order.forEach((j,i)=>{const h=houses[j];items.push({id:'k'+i,type:'key',x:h.x+1.5,z:h.z+h.h-2.5,house:h.id});});
 decor.push({type:'well',x:37.5,z:36.5},{type:'sign',x:6.5,z:5.5},{type:'sign',x:79.5,z:80.5},{type:'well',x:57.5,z:58.5});
 items.push({id:'exit',type:'exit',x:n-2.5,z:n-2.5});
 return {n,grid,owner,houses,items,decor,roads};
}
function makeMap(ch){if(ch===0)return villageMap();let n=CH[ch].size, grid=Array.from({length:n},()=>new Uint8Array(n)),items=[],houses=[],rand=rng(9199+ch*721);for(let i=0;i<n;i++)grid[0][i]=grid[n-1][i]=grid[i][0]=grid[i][n-1]=1;
 let count=Math.floor((n-6)/12);for(let row=0;row<count;row++)for(let col=0;col<count;col++){let x=4+col*12,z=4+row*12,w=7+Math.floor(rand()*3),h=7+Math.floor(rand()*3),d=x+Math.floor(w/2),id=houses.length;houses.push({x,z,w,h,d,id});for(let zz=z;zz<z+h;zz++)for(let xx=x;xx<x+w;xx++)if(zz===z||zz===z+h-1||xx===x||xx===x+w-1)grid[zz][xx]=1+id%3;grid[z][d]=0;grid[z+h-1][d]=0; if(w>=8){let p=x+3;for(let zz=z+2;zz<z+h-2;zz++)if(zz!==z+Math.floor(h/2))grid[zz][p]=2;}items.push({id:'n'+id,type:'note',x:x+1.5,z:z+1.5,house:id});let spots=[[d+.5,z+1.5],[x+w-1.5,z+1.5],[x+1.5,z+h-1.5],[x+w-1.5,z+h-1.5],[d+.5,z+h-1.5]];spots.forEach((s,k)=>items.push({id:'p'+id+'-'+k,type:'pack',x:s[0],z:s[1]}));if(id<5)items.push({id:'g'+id,type:'gear',gear:id,x:x+w-1.5,z:z+3.5});}
 let order=houses.slice();for(let i=order.length-1;i>0;i--){let j=Math.floor(rand()*(i+1));[order[i],order[j]]=[order[j],order[i]];}order.slice(0,10).forEach((h,i)=>items.push({id:'k'+i,type:'key',x:h.x+1.5,z:h.z+h.h-2.5,house:h.id}));items.push({id:'exit',type:'exit',x:n-2.5,z:n-2.5});return {n,grid,items,houses};}

module.exports={CH,makeMap};
