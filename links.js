// Мессенджеры и почта в контактах (ссылки из карточки 2ГИС); финальный блок — под заказ тортов, а не визит в кафе
(function(){
  var b=document.querySelector('#contacts .btns');
  document.querySelectorAll('a.btn').forEach(function(a){ if(a.textContent==='Маршрут в Яндекс Картах') a.textContent='Маршрут'; });
  if(b){
    [['WhatsApp','https://wa.me/79174963641'],['Telegram','https://t.me/euphoria_cake'],['ВКонтакте','https://vk.ru/euphoria_cake']].forEach(function(x){
      var a=document.createElement('a');
      a.className='btn btn-light'; a.href=x[1]; a.target='_blank'; a.rel='noopener'; a.textContent=x[0]; b.appendChild(a);
    });
    var dl=document.querySelector('#contacts dl');
    if(dl){
      var dt=document.createElement('dt'); dt.textContent='Почта';
      var dd=document.createElement('dd'); var m=document.createElement('a');
      m.href='mailto:euphoria.cake@mail.ru'; m.textContent='euphoria.cake@mail.ru'; m.style.cssText='text-decoration:none;color:var(--main)';
      dd.appendChild(m); dl.appendChild(dt); dl.appendChild(dd);
    }
  }
  document.querySelectorAll('section h2').forEach(function(h){ if(h.textContent==='Приходите как удобно') h.textContent='Заказ, доставка и оплата'; if(h.textContent==='Говорят гости') h.textContent='Говорят заказчики'; });
  var f=document.querySelector('.final');
  if(f){
    var ey=f.querySelector('.eyebrow'); if(ey) ey.textContent='Торты на заказ';
    var h=f.querySelector('h2'); if(h) h.textContent='Закажите торт в «Эйфории»';
  }
})();
