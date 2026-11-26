/* state.js — Состојба на играчот и кратенки */
/* ================= СОСТОЈБА ================= */
const S={name:'',gender:'m',parent:'tata',money:0,add:0,maja:0,lies:0,f:{},log:[]};
const g=(m,f)=>S.gender==='m'?m:f;
const P=()=>S.parent==='tata'?'Тато':'Мама';
const p=()=>S.parent==='tata'?'тато':'мама';
const pg=(m,f)=>S.parent==='tata'?m:f;
const pt=()=>S.parent==='tata'?'татко ти':'мајка ти';
const $=id=>document.getElementById(id);
const V=x=>typeof x==='function'?x():x;

