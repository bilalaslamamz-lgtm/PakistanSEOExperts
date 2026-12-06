(function(){
 var b=document.querySelector('.nav-toggle'),n=document.getElementById('main-nav');
 if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});
  n.querySelectorAll('a[href^="#"],a[href^="/#"]').forEach(function(a){a.addEventListener('click',function(){n.classList.remove('open');b.setAttribute('aria-expanded','false');});});}
 // pre-select plan from ?plan= on contact form
 var p=new URLSearchParams(location.search).get('plan');var t=document.querySelector('textarea[name="message"]');
 if(p&&t&&!t.value){t.value='I am interested in the '+p+' SEO package.';}
})();