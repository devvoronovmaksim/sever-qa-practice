'use strict';
const version='1.0';
const routes=[
 [1,'Выборг',1,4900,'Замок и парк Монрепо','G'],
 [2,'Рускеала',2,12000,'Мраморный каньон','B'],
 [3,'Кронштадт',1,3200,'Форты Финского залива','O'],
 [4,'Старая Ладога',1,5000,'Крепость на Волхове','B'],
 [5,'Сортавала',2,8900,'Ладожские шхеры','G'],
 [6,'Тихвин',1,4500,'Прогулка по старому городу','O']
].map(([id,name,days,price,note,c])=>({id,name,days,price,note,c}));
function initial(){return {days:0,max:0,sort:false,only:false,fav:[]}}
function change(old,action){
 const s={...old,fav:[...old.fav]},[k,v]=action.split('-');
 if(k==='days'||k==='max') s[k]=Number(v);
 if(k==='only'||k==='sort') s[k]=!s[k];
 if(k==='fav')s.fav=s.fav.includes(+v)?s.fav.filter(i=>i!==+v):s.fav.concat(+v);
 if(k==='reset')return {...initial(),fav:s.fav};
 return s;
}
function result(s){
 const list=routes.filter(r=>(!s.days||s.days===r.days)&&(!s.max||r.price<s.max)&&(!s.only||s.fav.includes(r.id)));
 if(s.sort)list.sort((a,b)=>String(a.price).localeCompare(String(b.price)));
 return list;
}
const fmt=n=>String(n).replace(/(\d)(\d{3})$/,'$1 $2');
const ink='#143743',teal='#106958',muted='#44606b';
function txt(x,y,str,sz=21,color=ink,weight=400,a='start'){
 return '<text x="'+x+'" y="'+y+'" font-size="'+sz+'" font-weight="'+weight+'" text-anchor="'+a+'" fill="'+color+'">'+str+'</text>'
}
function rect(x,y,w,h,fill,r=8,stroke='none'){
 return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'"/>'
}
function button(x,y,w,h,label,key,on=false){
 return '<g role="button" tabindex="0" aria-label="'+label+'" aria-pressed="'+on+'" data-action="'+key+'">'+
 rect(x,y,w,h,on?teal:'#fff',h/2,on?teal:'#a9bebc')+txt(x+w/2,y+h/2+7,label,20,on?'#fff':ink,500,'middle')+'</g>'
}
function landscape(r){
 const [sky,far,near]=({G:['#c8e1db','#7ca9a0','#2a6b62'],B:['#c9e1f0','#749fb4','#305977'],O:['#fae6c7','#d69f75','#885648']})[r.c];
 const x=38+r.id*37;
 return '<g>'+rect(0,0,334,71,sky,10)+'<circle cx="'+x+'" cy="24" r="16" fill="#fff7de"/>'+
 '<path d="M0 52 Q65 '+(r.id%2?1:24)+' 155 45 T334 27 V71 H0Z" fill="'+far+'"/>'+
 '<path d="M0 49 Q106 73 213 42 T334 52 V71 H0Z" fill="'+near+'"/>'+
 [0,1,2].map(i=>'<path transform="translate('+(270-(r.id%3)*104+i*13)+' '+(42+i%2*5)+')" d="M0 0l8 -23 8 23Z" fill="'+near+'"/>').join('')+'</g>'
}
function view(s){
 let list=result(s);
 let a='<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="745" viewBox="0 0 1100 745" font-family="Arial, sans-serif">'+rect(0,0,1100,745,'#f3f6f5',0);
 a+=rect(0,0,1100,74,ink,0)+'<path d="M29 52L47 19L65 52L47 43Z" fill="#a8e3be"/>'+txt(79,48,'СЕВЕР',27,'#fff',700)+txt(224,46,'Поездки из Петербурга',22,'#d7eeeb')+button(873,15,200,44,'Избранное ('+s.fav.length+')','only',s.only);
 a+=txt(28,125,'Маршруты выходного дня',34,ink,700)+txt(1071,123,'Найдено  '+list.length+' из 6',23,teal,700,'end');
 a+=txt(28,178,'Срок',20,muted)+button(98,149,82,42,'Все','days-0',!s.days)+button(188,149,116,42,'1 день','days-1',s.days===1)+button(312,149,116,42,'2 дня','days-2',s.days===2);
 a+=txt(464,178,'Цена, ₽',20,muted)+button(556,149,102,42,'Любая','max-0',!s.max)+button(666,149,135,42,'до 5 000','max-5000',s.max===5000)+button(809,149,135,42,'до 9 000','max-9000',s.max===9000)+button(952,149,121,42,'Сбросить','reset');
 a+=button(28,207,238,40,'Сначала дешевле','sort',s.sort)+txt(1070,235,'Верхняя граница цены включена',20,muted,400,'end');
 if(!list.length)a+=txt(550,410,s.only?'В избранном нет подходящих поездок':'Нет подходящих поездок',30,ink,700,'middle')+txt(550,455,'Измените условия или нажмите «Сбросить»',23,muted,400,'middle');
 list.forEach((r,i)=>{
  const fav=s.fav.includes(r.id);
  a+='<g transform="translate('+(28+356*(i%3))+' '+(268+222*Math.floor(i/3))+')">'+rect(0,0,334,205,'#fff',11,'#c2d2cf')+landscape(r)+rect(12,12,90,33,'#ffffff',16)+txt(57,35,r.days===1?'1 день':'2 дня',18,ink,600,'middle')+txt(15,104,r.name,26,ink,700)+txt(15,132,r.note,19,muted)+txt(15,180,fmt(r.price)+' ₽',24,teal,700)+button(155,149,166,42,fav?'Убрать':'В избранное','fav-'+r.id,fav)+'</g>'
 });
 return a+txt(1072,727,'Север  /  '+version,16,muted,400,'end')+'</svg>'
}
if(typeof module!=='undefined')module.exports={initial,change,result,view,routes,version};

