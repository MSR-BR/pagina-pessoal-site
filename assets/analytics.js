(() => {
 const config=document.querySelector('script[data-academic-analytics]');
 const id=config?.dataset.measurementId;
 if(!/^G-[A-Z0-9]{6,}$/.test(id || ''))return;
 const prefix=config.dataset.sitePrefix || '/';
 const key=prefix+':analytics-choice:v1:'+id;
 const read=()=>{try{return localStorage.getItem(key);}catch{return null;}};
 const save=value=>{try{localStorage.setItem(key,value);}catch{}};
 let choice=read(), loaded=false;
 window.dataLayer=window.dataLayer || [];
 function gtag(){window.dataLayer.push(arguments);}
 window.gtag=gtag;
 gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 function start(){
  if(loaded || choice!=='accepted')return;
  loaded=true;
  gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  gtag('js',new Date());
  const safeUrl=new URL(location.origin+location.pathname);
  const incoming=new URLSearchParams(location.search);
  for(const name of ['utm_source','utm_medium','utm_campaign','utm_id','utm_content','utm_term']){
   const value=incoming.get(name);
   if(value && /^[A-Za-z0-9_.~ -]{1,100}$/.test(value))safeUrl.searchParams.set(name,value);
  }
  let referrer='';try{const u=new URL(document.referrer);referrer=u.origin+(u.origin===location.origin && u.pathname.startsWith(prefix)?u.pathname:'');}catch{}
  const pageContext={page_location:safeUrl.href,page_referrer:referrer,page_title:document.title};
  gtag('set',pageContext);
  gtag('config',id,{send_page_view:false,...pageContext,cookie_prefix:'mreis_personal',cookie_path:prefix,cookie_domain:'none',allow_google_signals:false,allow_ad_personalization_signals:false});
  gtag('event','page_view',pageContext);
  const script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);document.head.append(script);
 }
 const style=document.createElement('style');
 style.textContent='.analytics-consent{position:fixed;z-index:10000;bottom:16px;left:16px;right:16px;margin:auto;max-width:620px;background:#f4f2e9;color:#183d31;border:1px solid #60776b;padding:20px;box-shadow:0 8px 32px #10291e30;font:15px/1.5 system-ui}.analytics-consent p{margin:0 0 14px}.analytics-consent button,.analytics-preferences{font:inherit;cursor:pointer}.analytics-consent button{padding:9px 14px;margin:3px 10px 3px 0;border:1px solid #183d31;background:#183d31;color:#fff}.analytics-consent button[data-refuse]{background:transparent;color:#183d31}.analytics-preferences{background:transparent;border:0;color:inherit;text-decoration:underline;padding:0}.analytics-consent button:focus-visible,.analytics-preferences:focus-visible{outline:3px solid #8a6337;outline-offset:3px}';document.head.append(style);
 const panel=document.createElement('section');panel.className='analytics-consent';panel.setAttribute('role','region');panel.setAttribute('aria-label','Analytics preferences');
 panel.innerHTML='<p>This site can use Google Analytics to measure visits and CV downloads. Optional analytics cookies load only if you accept. Advertising features are disabled. You can change your choice at any time.</p><button type="button" data-refuse>Continue without analytics</button><button type="button" data-accept>Accept analytics</button>';
 const preferences=document.createElement('button');preferences.type='button';preferences.className='analytics-preferences';preferences.textContent='Analytics preferences';
 const footer=document.querySelector('.footer-links') || document.querySelector('footer') || document.body;
 footer.append(preferences);document.body.append(panel);
 const update=()=>{panel.hidden=choice==='accepted' || choice==='rejected';};
 function choose(value){
  const wasAccepted=choice==='accepted';choice=value;save(value);update();
  if(value==='accepted')start();
  else if(wasAccepted){
   gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
   window['ga-disable-'+id]=true;
   for(const part of document.cookie.split(';')){const name=part.trim().split('=')[0];if(name.startsWith('mreis_personal'))document.cookie=name+'=; Max-Age=0; Path='+prefix+'; SameSite=Lax';}
   location.reload();
  }
 }
 panel.querySelector('[data-accept]').addEventListener('click',()=>choose('accepted'));
 panel.querySelector('[data-refuse]').addEventListener('click',()=>choose('rejected'));
 preferences.addEventListener('click',()=>{panel.hidden=false;panel.querySelector('button').focus();});
 document.addEventListener('click',event=>{
  if(choice!=='accepted' || !loaded)return;
  const link=event.target.closest('a[href]');if(!link)return;
  const url=new URL(link.href,location.href);
  if(!url.pathname.endsWith('/CV_Mario_Reis_synchronized.pdf') && !url.pathname.endsWith('/CV_Mario_Reis_synchronized.docx'))return;
  gtag('event','cv_download',{document_format:url.pathname.endsWith('.pdf')?'pdf':'docx',transport_type:'beacon'});
 });
 update();if(choice==='accepted')start();
})();
