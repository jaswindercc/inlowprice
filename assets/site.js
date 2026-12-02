
(function(){
 var ENDPOINT='https://script.google.com/macros/s/AKfycbypag9SOmHy1XkJH3NLpNCsf6bmRtm1qbG0zRQEeszQ26AgBGMQvIUrOTnPtVwwB2ts/exec';
 var t=document.getElementById('track'); if(t){t.innerHTML+=t.innerHTML;}
 var b=document.getElementById('burger'),m=document.getElementById('mobileMenu');
 function closeMenu(){m.classList.remove('open');b.setAttribute('aria-expanded','false');b.textContent='\u2630';}
 b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'\u2715':'\u2630';});
 m.querySelectorAll('a').forEach(function(a){a.addEventListener('click',closeMenu);});
 var dw=document.getElementById('dropWrap'),db=document.getElementById('dropBtn');
 db.addEventListener('click',function(e){e.stopPropagation();var o=dw.classList.toggle('open');db.setAttribute('aria-expanded',o);});
 document.addEventListener('click',function(){dw.classList.remove('open');db.setAttribute('aria-expanded','false');});
 dw.querySelectorAll('.drop a').forEach(function(a){a.addEventListener('click',function(){dw.classList.remove('open');});});
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:0,rootMargin:'0px 0px 80px 0px'});
 document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
 setTimeout(function(){document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in');});},1400);
 // cross-page prefill: ?msg=... fills the first form's message box on this page
 var params=new URLSearchParams(location.search);
 var msg=params.get('msg');
 if(msg){var ta=document.querySelector('form.enquiry .prefill'); if(ta){ta.value=msg;}}
 // links that carry a message into a form
 document.querySelectorAll('[data-formlink]').forEach(function(a){
   a.addEventListener('click',function(e){
     var href=a.getAttribute('href')||'';
     var m2=a.getAttribute('data-message')||'';
     if(href.indexOf('#form-')===0){
       e.preventDefault();
       var form=document.getElementById(href.slice(1));
       if(form){var ta=form.querySelector('.prefill'); if(ta&&m2){ta.value=m2;} form.scrollIntoView({behavior:'smooth',block:'start'});}
     } else if(href.indexOf('/')===0 && m2){
       e.preventDefault();
       var sep=href.indexOf('?')>=0?'&':'?';
       var anchor='';
       var hm=href.match(/#(form-[a-z]+)/); if(hm){anchor='#'+hm[1]; href=href.replace(/#form-[a-z]+/,'');}
       else if(href.indexOf('/ai-consulting/')===0) anchor='#form-ai';
       else if(href.indexOf('/ai-automation/')===0) anchor='#form-automation';
       else if(href.indexOf('/web-development-toronto/')===0) anchor='#form-web';
       else if(href.indexOf('/app-development-toronto/')===0) anchor='#form-app';
       else if(href.indexOf('/it-managed-services/')===0) anchor='#form-support';
       else if(href.indexOf('/vibe-coding-support/')===0) anchor='#form-vibe';
       else if(href.indexOf('/cloud-consulting/')===0) anchor='#form-cloud';
       else if(href.indexOf('/fractional-cto/')===0) anchor='#form-advisory';
       location.href=href+sep+'msg='+encodeURIComponent(m2)+anchor;
     }
   });
 });
 document.querySelectorAll('.card').forEach(function(card){
   var gos=card.querySelectorAll('a.go');
   if(gos.length!==1)return;
   card.style.cursor='pointer';
   card.addEventListener('click',function(e){
     if(e.target.closest('a,button,input,select,textarea'))return;
     gos[0].click();
   });
 });
 document.querySelectorAll('form.enquiry').forEach(function(form){
  form.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.matches('input[name="name"],input[name="email"]'))e.preventDefault();});

   form.addEventListener('submit',function(e){
     e.preventDefault();
     var nameEl=form.querySelector('input[name="name"]'),emailEl=form.querySelector('input[name="email"]');
     var name=nameEl.value.trim(),email=emailEl.value.trim();
     var err=form.querySelector('.err');
     var ok=name&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
     err.textContent='Please add your name and a valid email.';
     err.classList.toggle('show',!ok); if(!ok)return;
     var hp=form.querySelector('input[name="f_website"]'); if(hp&&hp.value.trim())return;
     var tsEl=form.querySelector('input[name="cf-turnstile-response"]'); if(!tsEl||!tsEl.value){err.textContent='Please complete the security check.';err.classList.add('show');return;}

     var lines=[];
     form.querySelectorAll('[data-label]').forEach(function(f){
       var v=(f.value||'').trim(); if(!v)return;
       lines.push(f.getAttribute('data-label')+': '+v);
     });
     var fd=new FormData();
     fd.append('name',name); fd.append('email',email);
     fd.append('service',form.getAttribute('data-service'));
     fd.append('message',lines.join('\n'));
     fd.append('mysource','InLowPrice');
     fd.append('cf-turnstile-response',tsEl.value);
     var btn=form.querySelector('button[type="submit"]');
     var orig=btn.textContent;
     btn.disabled=true; btn.textContent='Sending\u2026';
     fetch(ENDPOINT,{method:'POST',body:fd,mode:'no-cors'}).then(function(){
       btn.textContent='Sent \u2714';
       var box=form.querySelector('.ok'); box.classList.add('show');
       box.scrollIntoView({behavior:'smooth',block:'center'});
       form.querySelectorAll('input,select,textarea').forEach(function(f){if(f!==nameEl&&f!==emailEl)f.value='';});
       nameEl.value=''; emailEl.value=''; if(window.turnstile){try{turnstile.reset();}catch(e){}}
     }).catch(function(){
       btn.disabled=false; btn.textContent=orig;
       err.textContent='Something went wrong sending \u2014 please try again, or email jas [at] inlowprice [dot] com.';
       err.classList.add('show');
     });
   });
 });
})();
