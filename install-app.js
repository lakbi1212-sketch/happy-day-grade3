/* Itqan - install app button (PWA). ES2016-safe. */
(function(){
'use strict';
if(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches){return;}
if(window.navigator.standalone===true){return;}
var deferred=null;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;});
window.addEventListener('appinstalled',function(){var b=document.getElementById('itqanInstallBtn');if(b&&b.parentNode){b.parentNode.removeChild(b);}});
function isIOS(){
  var ua=navigator.userAgent.toLowerCase();
  return /iphone|ipad|ipod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
}
function hideModal(){
  var m=document.getElementById('itqanInstallModal');
  if(m){m.parentNode.removeChild(m);}
}
function showModal(){
  if(document.getElementById('itqanInstallModal')){return;}
  var ios=isIOS();
  var steps=ios
    ?'<li>اضغط زر <b>المشاركة</b> <span style="font-family:Poppins,Arial">&#8599;</span> في شريط المتصفح</li><li>اختر <b>«إضافة إلى الشاشة الرئيسية»</b> <span style="font-family:Poppins,Arial">Add to Home Screen</span></li><li>اضغط <b>«إضافة»</b> في الأعلى</li>'
    :'<li>افتح <b>قائمة المتصفح</b> (⋮ أو ⋯)</li><li>اختر <b>«تثبيت التطبيق»</b> أو <b>«إضافة إلى الشاشة الرئيسية»</b></li><li>اضغط <b>«تثبيت»</b></li>';
  var m=document.createElement('div');
  m.id='itqanInstallModal';
  m.setAttribute('style','position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(10,20,40,.55);z-index:9999;display:flex;align-items:center;justify-content:center;padding:18px;box-sizing:border-box');
  m.innerHTML='<div dir="rtl" style="background:#fff;color:#22303E;border-radius:18px;max-width:360px;width:100%;padding:0 0 16px;box-shadow:0 12px 40px rgba(0,0,0,.35);overflow:hidden;font-family:Cairo,Tahoma,sans-serif">'
    +'<div style="background:linear-gradient(135deg,#122A4F,#1B3A6B);color:#fff;padding:14px 18px;font-weight:800;font-size:17px;border-bottom:3px solid #12B5A5">تثبيت تطبيق إتقان</div>'
    +'<div style="padding:14px 20px 4px;font-size:14px;line-height:1.9;color:#33475c"><ol style="margin:0;padding-right:20px">'+steps+'</ol></div>'
    +'<div style="text-align:center;margin-top:10px"><button id="itqanInstallClose" style="background:#122A4F;color:#fff;border:0;border-radius:999px;padding:8px 28px;font-family:Cairo,Tahoma,sans-serif;font-size:14px;font-weight:700;cursor:pointer">حسنًا</button></div>'
    +'</div>';
  m.addEventListener('click',function(e){if(e.target===m){hideModal();}});
  document.body.appendChild(m);
  document.getElementById('itqanInstallClose').addEventListener('click',hideModal);
}
function onTap(){
  if(deferred){
    deferred.prompt();
    deferred.userChoice.then(function(c){if(c&&c.outcome==='accepted'){var b=document.getElementById('itqanInstallBtn');if(b&&b.parentNode){b.parentNode.removeChild(b);}}deferred=null;});
  }else{
    showModal();
  }
}
function makeBtn(){
  if(document.getElementById('itqanInstallBtn')){return;}
  var b=document.createElement('button');
  b.id='itqanInstallBtn';
  b.type='button';
  b.setAttribute('aria-label','تثبيت تطبيق إتقان');
  b.setAttribute('style','position:fixed;bottom:14px;left:14px;z-index:9000;display:inline-flex;align-items:center;gap:7px;background:linear-gradient(135deg,#122A4F,#1B3A6B);color:#fff;border:2px solid #12B5A5;border-radius:999px;padding:8px 15px;font-family:Cairo,Tahoma,sans-serif;font-size:13px;font-weight:800;cursor:pointer;box-shadow:0 4px 14px rgba(18,42,79,.35);direction:rtl;line-height:1');
  b.innerHTML='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12B5A5" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M6 11l6 6 6-6"/><path d="M4 21h16"/></svg><span>ثبّت تطبيق إتقان</span>';
  b.addEventListener('click',onTap);
  document.body.appendChild(b);
}
if('serviceWorker' in navigator){
  window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){});});
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',makeBtn);}else{makeBtn();}
})();
