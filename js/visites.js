// Compteur de visites anonyme (GoatCounter) : pas de cookie, pas de donnée personnelle.
// Pour ne pas compter vos propres visites : ouvrez le site avec #toggle-goatcounter à la fin de l'adresse.
(function(){
  var s=document.createElement('script');
  s.async=true;
  s.dataset.goatcounter='https://omstef26.goatcounter.com/count';
  s.src='https://gc.zgo.at/count.js';
  document.head.appendChild(s);
  var el=document.getElementById('visites');
  if(!el||!window.fetch)return;
  fetch('https://omstef26.goatcounter.com/counter/TOTAL.json',{cache:'no-cache'})
    .then(function(r){return r.ok?r.json():Promise.reject()})
    .then(function(j){
      var n=j&&j.count;
      if(!n||n==='0')return;
      el.querySelectorAll('.n').forEach(function(x){x.textContent=n});
      el.hidden=false;
    }).catch(function(){});
})();
