'use strict';
const {initial,change,result,view,version}=require('./app.js');
const cases=[
 ['01','','123456'],['02','days-1','1346'],['03','days-2','25'],
 ['04','max-5000','1346'],['05','sort','361452'],['06','days-2 max-5000',''],
 ['07','days-2 max-5000 reset','123456'],['08','fav-1','123456',1],
 ['09','fav-1 only','1'],['10','fav-1 only fav-1','',0],
 ['11','max-9000','13456'],['12','fav-1 days-2 reset only','1',1]
];
let fail=0;
for(const [id,steps,expected,count] of cases){
 let s=initial();
 for(const k of steps.split(' ').filter(Boolean)){
  if(!view(s).includes('data-action="'+k+'"'))throw Error('Нет кнопки '+k);
  s=change(s,k)
 }
 const output=result(s), actual=output.map(x=>x.id).join(''), screen=view(s);
 const ok=actual===expected && (count===undefined||s.fav.length===count) &&
 screen.includes('Найдено  '+output.length+' из 6') && screen.includes('Избранное ('+s.fav.length+')') &&
 (output.length>0||screen.includes('нет подходящих поездок')||screen.includes('Нет подходящих поездок'));
 if(!ok)fail++;
 console.log(['TC-'+id,steps||'open',expected||'empty',actual||'empty',ok?'PASS':'FAIL'].join('\t'));
}
console.log(version+'  PASS='+(cases.length-fail)+'  FAIL='+fail);
process.exitCode=fail?1:0;

