'use strict';
const root=document.documentElement, theme=document.querySelector('.theme');
try {const saved=localStorage.getItem('mp-sde-theme');if(saved==='light'||saved==='dark')root.dataset.theme=saved;} catch {}
theme.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('mp-sde-theme',root.dataset.theme);}catch{}});
const menu=document.querySelector('.menu'),nav=document.querySelector('#navigation');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
const filters=[...document.querySelectorAll('[data-filter]')],projects=[...document.querySelectorAll('[data-kind]')];
filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));projects.forEach(p=>p.hidden=b.dataset.filter!=='all'&&p.dataset.kind!==b.dataset.filter);}));
