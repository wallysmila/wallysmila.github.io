(() => {
  const id = 'G-88YVG1WDD5';
  const key = 'portfolio-analytics-v1';
  const saved = name => { try { return localStorage.getItem(name); } catch { return null; } };
  let choice = saved(key);
  let loaded = false;
  const language = () => document.querySelector('[data-lang]') ? document.documentElement.lang : (saved('portfolio-language') === 'en' ? 'en' : 'es');
  function tag(){ window.dataLayer.push(arguments); }
  function enable(){
    if (loaded || choice !== 'yes') return;
    loaded = true;
    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];
    tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    tag('js',new Date());
    // GA4 enhanced measurement handles PDF link clicks as file_download.
    tag('config',id,{send_page_view:true,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:'none',cookie_expires:15552000});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }
  function disable(){
    window['ga-disable-' + id] = true;
    if (loaded) tag('consent','update',{analytics_storage:'denied'});
    for(const name of ['_ga','_ga_'+id.slice(2)]) {
      document.cookie = name+'=; Max-Age=0; Path=/; SameSite=Lax';
      document.cookie = name+'=; Max-Age=0; Path=/; Domain='+location.hostname+'; SameSite=Lax';
    }
    if(loaded) location.reload();
  }
  const settings = document.createElement('button');
  settings.type = 'button';
  settings.id = 'analytics-settings';
  settings.setAttribute('aria-controls','analytics-choice');
  document.querySelector('.footer-credit').append(settings);
  const panel = document.createElement('aside');
  panel.id = 'analytics-choice';
  panel.innerHTML = '<div><p><span></span> <a href="/privacidad/"></a></p><div><button type="button" value="no"></button><button type="button" value="yes"></button></div></div>';
  document.body.append(panel);
  const [no,yes] = panel.querySelectorAll('button');
  function translate(){
    const en = language()==='en';
    settings.lang = panel.lang = en?'en':'es';
    settings.textContent = en?'Cookie settings':'Configurar cookies';
    panel.setAttribute('aria-label',settings.textContent);
    panel.querySelector('span').textContent = en?'May I use Google Analytics cookies to measure visits and résumé download clicks?':'¿Me permites usar cookies de Google Analytics para medir visitas y clics de descarga del CV?';
    panel.querySelector('a').textContent = en?'Privacy':'Privacidad';
    no.textContent = en?'Decline':'Rechazar';
    yes.textContent = en?'Accept':'Aceptar';
  }
  function show(open){
    panel.hidden = !open;
    settings.setAttribute('aria-expanded',String(open));
    for(const button of [yes,no]) button.setAttribute('aria-pressed',String(button.value===choice));
  }
  translate();
  show(!['yes','no'].includes(choice));
  settings.onclick = () => {show(true);no.focus({preventScroll:true});};
  panel.addEventListener('click', e=>{
    if(e.target!==yes && e.target!==no)return;
    choice=e.target.value;
    try {localStorage.setItem(key,choice);} catch {}
    show(false);
    if(choice==='yes')enable();else disable();
  });
  new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  window.addEventListener('storage',e=>{
    if(e.key!==key && e.key!==null)return;
    choice=saved(key);
    show(!choice);
    if(choice==='yes')enable();else disable();
  });
  window.addEventListener('pageshow',e=>{if(e.persisted && saved(key)!==choice)location.reload();});
  document.addEventListener('click',e=>{
    if(!loaded || choice!=='yes')return;
    if(e.target.closest('#copy-email')) tag('event','copy_email_click');
    if(e.target.closest('[data-lang],#footer-language')) tag('event','language_select',{site_language:language()});
  });
  if(choice==='yes')enable();
})();
