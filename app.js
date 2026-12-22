const dialog=document.querySelector('#request'), form=document.querySelector('#lead');
let requestType='Quote';
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-quote],[data-demo]');
 if(b){requestType=b.hasAttribute('data-demo')?'Private demo':'Quote';form.service.value=b.dataset.demo||b.dataset.quote;document.querySelector('#formtitle').textContent=requestType==='Quote'?'Request a quote':'Request a private demo';dialog.showModal();}
 if(e.target.closest('.close'))dialog.close();
 if(e.target===dialog)dialog.close();
 if(e.target.closest('.menu')){const button=e.target.closest('.menu');const open=button.getAttribute('aria-expanded')==='true';button.setAttribute('aria-expanded',String(!open));document.querySelector('nav').classList.toggle('open',!open);}
 if(e.target.closest('nav a')){document.querySelector('nav').classList.remove('open');document.querySelector('.menu').setAttribute('aria-expanded','false');}
});
form.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(form);const body=['Name: '+f.get('name'),'Business: '+f.get('company'),'Contact: '+f.get('contact'),'Service: '+f.get('service'),'Requirements: '+f.get('requirements')].join('\n');location.href='mailto:info@khdreamservices.com?subject='+encodeURIComponent(requestType+' request — '+f.get('service'))+'&body='+encodeURIComponent(body);});
