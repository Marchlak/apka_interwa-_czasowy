'use strict';
const {features:F, issues:R, graphs:G, plans:P, tests:T, cats:C, source, paths, hash}=AUDIT;
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const article=$('article'), pad=n=>String(n).padStart(2,'0');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mint='#94e2d5',blue='#89b4fa',lav='#cba6f7',peach='#fab387',red='#f38ba8',dim='#a6adc8',green='#a6e3a1';
const badge=(s,c=dim)=>'<span class="badge" style="--tone:'+c+'">'+esc(s)+'</span>';
const btn=(to,label,cl='')=>'<a class="btn '+cl+'" href="#'+to+'">'+esc(label)+'</a>';
const link=(to,label)=>'<a href="#'+to+'">'+esc(label)+'</a>';
const refs=s=>s?'<div class="links">'+s.split(' ').map(k=>'<button class="ref" data-ref="'+k+'">'+esc(source[k].name)+':'+k.slice(1)+'</button>').join('')+'</div>':'';
const go=(num)=>btn('ryzyka/'+num,'R'+pad(num)+' · '+R[num-1][2]);
const title=(tag,h,p)=>'<div class="eyebrow">'+tag+'</div><h1>'+h+'</h1><p class="lead">'+p+'</p>';
const byCat=i=>F.filter(f=>f[0]==i);
const testIds=f=>f[5]?f[5].split(',').map(Number):[];
const group=(f,k)=>testIds(f).filter(n=>T[n][3]===k);
const status=f=>group(f,'jvm').length?'JVM':group(f,'android').length?'Android':'Brak';
const levels=['','Wysoki','Średni','Niski'],colors=['',red,peach,blue];
const testRow=t=>'<div class="test">'+(t[3]=='jvm'?badge('JVM ✓',green):badge('Android',peach))+'<div>'+esc(t[2])+'<small>'+esc(t[0])+'.kt:'+t[1]+'</small></div></div>';
const inputs=['Przegląd','Diagramy','Funkcje','Ryzyka','Testy','Decyzje'],routes=['start','mapa','funkcje','ryzyka','testy','decyzje'];
const icons=['M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z','M9 3h6v5H9z M2 16h6v5H2z M16 16h6v5h-6z M12 8v4H5v4 M12 12h7v4','M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1','M12 3 2 21h20L12 3z M12 9v5M12 17v1','M5 4h14v16H5z M8 12l3 3 5-6','M4 20h5L21 8l-5-5L4 15z M13 6l5 5'];
const key='interwal.audyt.2026-12-12.v1';
let answers={},persistent=true;
try{answers=JSON.parse(localStorage.getItem(key)||'{}')||{};localStorage.setItem(key,JSON.stringify(answers))}catch{persistent=false}
function score(){
 const count=R.filter((r,i)=>answers[i+1]?.choice).length;
 $('#score').textContent=count+' z '+R.length+' decyzji';$('progress').value=count;
 $('#storage').textContent=persistent?'Zapis w tej przeglądarce':'Brak zapisu trwałego. Pobierz JSON.';
 if($('#live'))$('#live').textContent=count+' / '+R.length;
}
function save(){try{localStorage.setItem(key,JSON.stringify(answers))}catch{persistent=false}score()}
$('#export').onclick=()=>{
 const json={projekt:'INTERWAŁ',wersja:'0.1.2',dataRaportu:'2026-12-12',stan:hash,eksport:new Date().toISOString(),decyzje:R.map((r,i)=>({id:'R'+pad(i+1),temat:r[2],pytanie:r[7],wybor:answers[i+1]?.choice||null,komentarz:answers[i+1]?.note||''}))};
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(json,null,2)],{type:'application/json'}));a.download='interwal-decyzje.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
function openSource(k){
 const {name,lines,from,fn}=source[k];
 $('#source section').innerHTML='<div class="over">Kod źródłowy · '+esc(name)+'</div><h2>'+esc(fn)+'</h2><small>'+esc(paths[name])+' · wiersz '+k.slice(1)+'</small><pre>'+lines.map((l,i)=>'<span class="'+(from+i==+k.slice(1)?'hit':'')+'"><b>'+(from+i)+'</b>'+esc(l)+'</span>').join('')+'</pre><small>Fragment z lokalnej wersji z 12.12.2026. Numery linii dotyczą tego stanu.</small>';
 $('#source').showModal()
}
document.addEventListener('click',e=>{let b=e.target.closest('[data-ref]');if(b)openSource(b.dataset.ref)});
function home(){
 const metric=(to,n,label,caption,tone)=>'<a href="#'+to+'" class="metric" style="--tone:'+tone+'"><b>'+n+'</b>'+label+'<small>'+caption+'</small></a>';
 article.innerHTML=title('01 / Stan projektu','INTERWAŁ od środka','Aplikacja obsługuje pełny cykl treningu offline, od ułożenia planu po propozycję kolejnego ciężaru. Najpierw sprawdź zapis wyniku i wybór planu dnia. Oba mogą zaskoczyć podczas zwykłego treningu.')+
 '<div class="metrics">'+metric('funkcje',F.length,'Funkcje i zachowania','8 obszarów',mint)+metric('mapa/3',G.length,'Diagramy','Od ekranów do bazy',blue)+metric('testy','85 / 85','Testy JVM zaliczone','Android · 27 bez uruchomienia',green)+metric('ryzyka',R.length,'Ustalenia audytu','2 o wysokim priorytecie',red)+'</div>'+
 '<section class="intro"><div class="over">Najważniejszy przypadek · R01</div><h2>Jak 8 kg zamienia się w 12 kg?</h2><p>Próba w silniku na fikcyjnej sesji. Zmiana w zapowiedzi prawej strony modyfikuje wspólny wpis ćwiczenia, z którego lewa strona dopiero pobierze wynik.</p><div id="route">'+link('mapa/8/3','Lewa strona · 8 kg')+' → '+link('mapa/8/3','Ustaw prawą · 12 kg')+' → '+link('mapa/6','Zapisz lewą')+' → <b style="color:'+red+'">Historia · 12 kg</b></div><div class="links">'+btn('ryzyka/1','Zobacz dowód i zdecyduj →','main')+btn('mapa/8','Prześledź przepływ danych')+'</div></section>'+
 '<section><h2>Od czego zacząć przegląd?</h2><div class="grid">'+[
 ['mapa/3','Zrozum budowę','Zacznij od architektury. Przejdź do zależności, potem prześledź zapis serii i model danych.'],
 ['mapa/10','Sprawdź swój plan','Wybierz GÓRĘ B i zobacz, kiedy po tricepsie, lewej i prawej stronie bicepsa zaczyna się odpoczynek.'],
 ['funkcje','Przejrzyj możliwości','Wyszukaj gesty, funkcje powiadomienia i mniej oczywiste reguły. Rozwiń opis, aby zobaczyć testy i kod.'],
 ['ryzyka','Ustal kolejność zmian','Przeczytaj dwa najważniejsze przypadki. Odpowiedzi i komentarze możesz zebrać w jednym pliku JSON.']
 ].map(([to,h,p],i)=>'<a class="box jump" href="#'+to+'"><div class="spread"><span class="step">0'+(i+1)+'</span>↗</div><h3>'+h+'</h3><p>'+p+'</p></a>').join('')+'</div></section>'+
 '<section class="box"><div class="eyebrow">Ocena architektury · wersja robocza</div><h2>Rdzeń działa. Najwięcej ryzyka jest na styku warstw.</h2><p>Silnik treningu to niezależny kod Kotlin. Można go sprawdzić bez telefonu. Wspólna funkcja compile wyznacza kolejność etapów zarówno dla zegara, jak i dla szacowania czasu. To warto zachować.</p><div class="sep"></div><div class="grid">'+
 [['01 · Rozdziel plan, wpis i wynik','Ciężar wpisu ćwiczenia pełni dwie role. Jest domyślną wartością na przyszłość i źródłem wyniku trwającego kroku. Najpierw zabezpiecz różne ciężary dwóch stron oraz przerwane serie.','mapa/8','Przepływ danych · R01 i R03'],['02 · Ustal jedno źródło reguł','Kolejność z bazy decyduje o dniu tygodnia, nazwa o rozgrzewce, a kilka miejsc osobno wybiera ostatni trening. Zapisz te reguły jawnie i sprawdzaj wspólnymi przykładami.','mapa/9','Progresja · R02, R04 i R06'],['03 · Sprawdź operacje równoczesne','Ekran, timer i powiadomienie mogą zmieniać tę samą sesję. Repozytorium porównuje rewizje, ale przy null pomija kontrolę. Sprawdź równoczesny koniec limitu i kliknięcie zapisu. To scenariusz do testu. Nie stwierdzono utraty wyniku w tej sytuacji.','mapa/6','Zapis serii'],['04 · Zmniejsz zakres zmian w UI','WorkoutScreen łączy układ, gesty, odliczanie i okna. Edytor przenosi wartości między trybami. Najpierw opisz reguły testami, następnie wydziel walidację trybu i obsługę edycji ciężaru.','mapa/4','Zależności · R05 i R08']].map(([h,p,to,label])=>'<div><h3>'+h+'</h3><p>'+p+'</p><div class="links">'+btn(to,label+' →')+'</div></div>').join('')+'</div></section>'+
 '<section class="box"><h2>Co zostało sprawdzone?</h2><p>Wersja robocza 0.1.2, jeden moduł aplikacji, Kotlin i Jetpack Compose, Android od API 24. Sprawdzono lokalne źródła, README, dane startowe, schemat Room i testy. Stan obejmuje zmiany poza commitem 39fb667. Nie identyfikuje wersji na telefonie.</p><p>Analiza nie obejmuje prób na urządzeniu, pomiaru baterii ani odsłuchu. Gotowość na telefonie pozostaje do sprawdzenia. Brak konta i synchronizacji sieciowej jest zgodny z założeniem pracy offline.</p><div class="links">'+btn('testy','Zobacz szczegóły weryfikacji')+'</div><div class="sep"></div><small style="overflow-wrap:anywhere">SHA-256 analizowanych źródeł i testów, konfiguracji modułu, manifestu, planów i dokumentacji · '+hash+'</small></section>';
}
const opts=(arr,v)=>arr.map((t,i)=>'<option value="'+i+'" '+(v==i?'selected':'')+'>'+esc(t)+'</option>').join('');
const norm=s=>s.toLowerCase().replaceAll('ł','l').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function features(cat,id){
 article.innerHTML=title('03 / Katalog','Funkcje i zachowania','Każda karta łączy czynność z jej skutkiem, fragmentem kodu i przykładami testów. Wyszukiwanie obejmuje też gesty, nazwy plików i powiązane problemy.')+
 '<div class="filters"><input type="search" placeholder="Szukaj np. guma, przytrzymaj, timer…" aria-label="Szukaj funkcji"><select aria-label="Obszar">'+opts(['Wszystkie obszary',...C],cat?+cat+1:0)+'</select><select aria-label="Dowód">'+opts(['Wszystkie funkcje','Powiązane ryzyko','Z testem JVM','Tylko test Androida','Bez przypisanego testu'],id||0)+'</select></div><div id="matches" class="over"></div><div class="list"></div>';
 const [q,area,proof]=$$('.filters>*');
 function show(){
 const rows=F.map((f,i)=>{
 const [c,h,path,desc,r,tests,risk]=f;
 const m=[true,!!risk,group(f,'jvm').length,status(f)=='Android',status(f)=='Brak'];
 if((+area.value&&c!=+area.value-1)||!m[proof.value]||!norm([h,path,desc,C[c],r.split(' ').map(k=>source[k].name),risk?R[risk-1][2]:''].join(' ')).includes(norm(q.value.trim())))return '';
 return '<details><summary><span class="num">'+pad(i+1)+'</span><strong>'+esc(h)+'<small>'+esc(C[c])+' · '+esc(path)+'</small></strong>'+(risk?badge('R'+pad(risk),colors[R[risk-1][0]]):'')+badge(status(f)=='Brak'?'Do sprawdzenia':status(f)=='JVM'?'JVM ✓':'Android',status(f)=='JVM'?green:dim)+'</summary><div class="body"><p>'+esc(desc)+'</p>'+refs(r)+(risk?'<div class="links">'+go(+risk)+'</div>':'')+'<div class="over">Powiązane scenariusze</div>'+(tests?testIds(f).map(n=>testRow(T[n])).join(''):'<p>Brak przypisanego testu. Sprawdź ręcznie ścieżkę pod tytułem i porównaj efekt z opisem.</p>')+'</div></details>';
 }).filter(Boolean);
 $('#matches').textContent=rows.length+' z '+F.length+' · Android oznacza test bez uruchomienia w tym audycie';
 $('.list').innerHTML=rows.join('')||'<p>Brak wyników. Zmień filtr lub wyszukiwane słowo.</p>';
 }
 q.oninput=area.onchange=proof.onchange=show;show()
}
function questions(n){
 const r=R[n-1],a=answers[n]||{};
 return '<div class="ask" data-q="'+n+'"><strong>'+esc(r[7])+'</strong>'+r[8].split('/').concat(['Własna odpowiedź w komentarzu']).map(o=>'<label><input type="radio" name="r'+n+'" value="'+esc(o)+'" '+(a.choice===o?'checked':'')+'>'+esc(o)+'</label>').join('')+'<textarea aria-label="Komentarz do R'+pad(n)+'" placeholder="Np. wyjątek, który chcesz zachować…">'+esc(a.note)+'</textarea><button data-clear="'+n+'">Cofnij wybór</button></div>'
}
function risks(focus,decisions){
 article.innerHTML=decisions?title('06 / Twoje oczekiwania','Decyzje <span id="live"></span>','Zaznacz preferowane zachowanie albo dopisz własne. Odpowiedzi są lokalne dla tej przeglądarki i ścieżki pliku. Przed przeniesieniem raportu pobierz JSON. Wybory nie zmieniają aplikacji.'):
 title('04 / Przegląd kodu','Ryzyka i pytania','Najpierw sprawdź wiarygodność wyniku i plan dnia. Potem reguły historii, zegara i edycji. Priorytet opisuje wpływ na użytkownika. Samo odtworzenie zachowania nie przesądza, czy jest błędem.');
 article.innerHTML+='<div class="filters"><select aria-label="Priorytet">'+opts(['Każdy priorytet',...levels.slice(1)],0)+'</select><select aria-label="Metoda">'+opts(['Każda metoda','JVM','SQL','Kod + JVM','Kod'],0)+'</select><button id="unanswered">Bez decyzji</button><button id="expand">Rozwiń wszystkie</button></div><div class="list"></div>';
 const [priority,method]=$$('.filters select');let only=false,all=false;
 function render(){
 $('.list').innerHTML=R.map((r,i)=>[r,i+1]).sort(([a],[b])=>+a[0]-b[0]).map(([r,n])=>{
 const [level,kind,h,act,result,fix,ref]=r;
 if((+priority.value&&priority.value!=level)||(+method.value&&method.selectedOptions[0].textContent!==kind)||(only&&answers[n]?.choice))return '';
 const body='<div class="over">Przypadek</div><p>'+esc(act)+'</p><div class="over">Obserwacja · '+kind+'</div><p>'+esc(result)+'</p><div class="over">Proponowana zmiana i test</div><p>'+esc(fix)+'</p>'+refs(ref);
 return '<details id="risk'+n+'" '+(all||n==focus?'open':'')+'><summary><span class="num">R'+pad(n)+'</span><strong>'+esc(decisions?r[7]:h)+'<small class="answered">'+esc(answers[n]?.choice||(decisions?h:'Bez decyzji'))+'</small></strong>'+badge(levels[level],colors[level])+badge(kind)+'</summary><div class="body">'+(decisions?'<p>'+esc(result)+'</p>'+questions(n)+'<div class="links">'+btn('ryzyka/'+n,'Szczegóły i proponowana zmiana')+'</div>':body+questions(n))+'</div></details>';
 }).join('')||'<p>Nie ma pozycji dla tego zestawu filtrów.</p>';
 }
 priority.onchange=method.onchange=render;
 $('#unanswered').onclick=e=>{only=!only;e.target.classList.toggle('active',only);render()};
 $('#expand').onclick=e=>{all=!all;focus=0;e.target.textContent=all?'Zwiń wszystkie':'Rozwiń wszystkie';render()};
 render();score();
 if(focus)requestAnimationFrame(()=>$('#risk'+Number(focus))?.scrollIntoView({block:'start'}));
}
article.addEventListener('input',e=>{
 const q=e.target.closest('[data-q]');if(!q)return;
 const n=q.dataset.q,a=answers[n]??={};
 if(e.target.type==='radio'){a.choice=e.target.value;$('#risk'+n+' .answered').textContent=a.choice}
 else a.note=e.target.value;save()
});
article.addEventListener('click',e=>{
 const n=e.target.dataset.clear;if(!n)return;
 if(answers[n]) delete answers[n].choice;
 $$('#risk'+n+' input').forEach(el=>el.checked=false);$('#risk'+n+' .answered').textContent='Bez decyzji';save()
});
function sequence(g){
 let svg='<svg role="group" aria-label="Sekwencja zapisu" viewBox="0 0 760 506" xmlns="http://www.w3.org/2000/svg"><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6Z" fill="'+mint+'"/></marker></defs>';
 const x=i=>80+i*150;
 g.nodes.forEach(([h],i)=>{svg+='<path stroke="#656580" stroke-dasharray="4 6" d="M'+x(i)+' 55 V495"/><g class="node" role="button" tabindex="0" data-node="'+i+'"><rect x="'+(x(i)-70)+'" y="15" rx="8" width="140" height="40" fill="#29293f" stroke="'+blue+'"/><text x="'+x(i)+'" y="40" text-anchor="middle" fill="'+blue+'" font-size="13">'+h+'</text></g>'});
 g.edges.forEach(([a,b,l],i)=>{let y=94+i*43;svg+='<g class="node" data-node="'+b+'" role="button" tabindex="0"><path d="M'+x(a)+' '+y+' H'+x(b)+'" stroke="'+mint+'" stroke-width="1.6" marker-end="url(#arrow)"/><text x="'+(x(a)+x(b))/2+'" y="'+(y-8)+'" text-anchor="middle" font-size="12" stroke="#191926" stroke-width="4" paint-order="stroke" fill="#cdd6f4">'+(i+1)+'. '+l+'</text></g>'});
 return svg+'</svg>'
}
function graph(num,sel){
 const index=Number(num)-1,g=G[index];
 if(!g){location.hash='mapa/3';return}
 article.innerHTML='<div class="eyebrow">02 / Diagramy · '+pad(num)+' z 12</div><h1>'+g.head+'</h1><div class="steps">'+G.map((it,i)=>btn('mapa/'+(i+1),pad(i+1)+' '+it.title,i==index?'active':'')).join('')+'</div><p>'+g.lead+'</p>';
 if(g.type==='TEST'){tests(true);return}
 const time=g.type==='TIME';
 article.insertAdjacentHTML('beforeend','<div class="tools"><small>Wybierz '+(time?'etap lub odcinek osi.':'element diagramu, aby zobaczyć jego rolę i kod.')+'</small><select id="focusNode" aria-label="Filtr diagramu"></select><button aria-label="Pomniejsz" id="minus">−</button><button id="reset">Dopasuj</button><button aria-label="Powiększ" id="plus">+</button></div><div class="graph"><div class="stage"><div id="canvas">'+(time?'':g.svg||sequence(g))+'</div></div><div class="inspect"></div></div><div class="spread spacer">'+(index?btn('mapa/'+index,'← '+G[index-1].title):btn('start','← Przegląd'))+btn('mapa/'+(index+2),G[index+1].title+' →')+'</div>');
 let zoom=1;
 function scale(z){
 zoom=Math.max(.6,Math.min(3,z));
 const fit=zoom===1, can=$('#canvas'),svg=$('#canvas svg');
 if(svg){if(!can.dataset.w)can.dataset.w=Math.min(svg.getBoundingClientRect().width,svg.viewBox.baseVal.width/svg.viewBox.baseVal.height*svg.getBoundingClientRect().height);
 svg.style.maxHeight=fit?'':'none';svg.style.width=fit?'':can.dataset.w*zoom+'px';svg.style.minWidth=fit?'':'0';svg.style.margin='0 auto'}
 else can.style.zoom=zoom;
 $('#reset').textContent=fit?'Dopasuj':Math.round(zoom*100)+'% · reset'
 }
 $('#minus').onclick=()=>scale(zoom-.2);$('#plus').onclick=()=>scale(zoom+.2);$('#reset').onclick=()=>scale(1);
 if(time){timeline(+sel||0);return}
 const edgeOrder=g.edges.slice().sort((x,y)=>x[0]-y[0]||x[1]-y[1]);
 $$('.stage .edge').forEach((el,i)=>{el.dataset.pair=edgeOrder[i].slice(0,2).join(',')});
 $('#focusNode').innerHTML=opts(['Wszystkie elementy',...g.nodes.map(n=>n[0])],0);
 function filter(i){
 const related=new Set([i]);
 g.edges.forEach(([a,b],n)=>{if(a===i||b===i){related.add(a);related.add(b)}});
 $$('.stage .edge').forEach(el=>{
  const [a,b]=el.dataset.pair.split(',').map(Number);
  el.style.opacity=(i<0||i===a||i===b)?1:.12
 });
 $$('.stage .node').forEach(el=>{el.style.opacity=(i<0||related.has(+el.dataset.node))?1:.26});
 }
 $('#focusNode').onchange=e=>{let i=+e.target.value-1;if(i>=0)pick(i);else filter(-1)};
 function pick(i){
 if(+$('#focusNode').value){$('#focusNode').value=+i+1;filter(+i)}
 const [name,txt,r,dest]=g.nodes[i]||g.nodes[0];
 $$('.node').forEach(el=>el.classList.toggle('sel',+el.dataset.node===i));
 let targets=g.edges.filter(([a,b])=>a===i||b===i).map(([a,b,l])=>'<button data-node="'+(a==i?b:a)+'">'+(a==i?'→ ':'← ')+esc(g.nodes[a==i?b:a][0])+(l?' · '+esc(l):'')+'</button>').join('');
 $('.inspect').innerHTML='<div class="over">Wybrany element</div><h2>'+esc(name)+'</h2><p>'+esc(txt)+'</p>'+refs(r)+(dest?'<div class="links">'+(dest.startsWith('!')?go(dest.slice(1)):btn('funkcje/'+dest,'Katalog · '+byCat(dest).length+' funkcji →'))+'</div>':'')+(targets?'<div class="over">Połączenia</div><div class="links">'+targets+'</div>':'')
 }
 $('.graph').onclick=e=>{let node=e.target.closest('[data-node]');if(node)pick(+node.dataset.node)};
 $('.stage').onkeydown=e=>{if(['Enter',' '].includes(e.key)&&e.target.dataset.node){e.preventDefault();pick(+e.target.dataset.node)}};
 pick(g.nodes[+sel]?+sel:0)
}
const clock=s=>Math.floor(s/60)+':'+pad(s%60);
function timeline(i){
 const p=P[i]||P[0];let elapsed=0,rest=0;
 const steps=p.steps.map(([entry,set,side,k,t,tr],n)=>{
 let e=p.exercises[entry],isRest=k==='REST',seconds=t||(e.mode==='NOTE'?60:45),tone=isRest?blue:!entry?lav:e.mode==='NOTE'?peach:mint;
 let at=elapsed;elapsed+=seconds;if(isRest)rest+=seconds;
 let name=isRest?'Przerwa · '+e.name:e.name;
 let label=isRest?'Przerwa':e.mode==='NOTE'?'Odhacz':!entry?'Rozgrzewka':(e.mode==='TIME'?'Czas':'Seria')+' '+set+({LEFT:' L',RIGHT:' P',BOTH:''}[side]);
 return {name,label,e,set,t,tr,seconds,at,isRest,tone,n,side}
 });
 const line=steps.map(s=>'<button title="'+esc(s.name)+' · '+clock(s.seconds)+'" aria-label="'+esc(s.name)+' '+s.label+'" data-step="'+s.n+'" style="--tone:'+s.tone+';flex:'+s.seconds+'"></button>').join('');
 const rows=steps.map(s=>'<button class="tstep" data-step="'+s.n+'"><span class="num">'+pad(s.n+1)+'</span><span class="num">'+clock(s.at)+'</span><span>'+esc(s.name)+'</span><span style="color:'+s.tone+'">'+s.label+'</span><span>'+(s.t?'':'≈ ')+clock(s.seconds)+'</span></button>').join('');
 $('#canvas').innerHTML='<div class="times"><div class="row">'+P.map((p,j)=>btn('mapa/10/'+j,p.name,i===j?'active':'')).join('')+'</div><h2 class="spacer">'+esc(p.name)+' · '+clock(elapsed)+' min</h2><p>'+esc(p.subtitle)+' · '+steps.length+' etapów</p><div class="track">'+line+'</div><div class="row">'+badge('Praca z rozgrzewką · '+clock(elapsed-rest),mint)+badge('Przerwy · '+clock(rest),blue)+'</div><small class="spacer">Start i czas trwania w min:s · L / P to strony · ≈ oznacza szacunek</small><div class="sep"></div>'+rows+'</div>';
 $('#focusNode').innerHTML=opts(['Wszystkie ćwiczenia',...p.exercises.map(e=>e.name)],0);
 $('#focusNode').onchange=e=>{
  const chosen=p.exercises[+e.target.value-1];
  $$('[data-step].tstep').forEach(el=>{el.hidden=!!chosen&&steps[el.dataset.step].e!==chosen});
  $$('.track button').forEach(el=>{el.style.opacity=chosen&&steps[el.dataset.step].e!==chosen ? .18 : ''});
  pick(chosen?steps.findIndex(s=>s.e===chosen):0)
 };
 function pick(n){
 const s=steps[n],e=s.e;$$('[data-step]').forEach(x=>x.classList.toggle('sel',+x.dataset.step===n));
 const desc=s.isRest?(e.group?'Odpoczynek po całej rundzie. ':'')+(s.set===e.sets?'Przed następnym ćwiczeniem.':'Między seriami.'):(s.t?'Czas określony w planie.':e.mode==='NOTE'?'Punkt do odhaczenia. Szacunek 60 s.':'Cel '+e.targets[s.set-1]+' powt. Szacunek 45 s bez limitu.')+(e.unilateral?' Osobne wyniki lewej i prawej strony.':'')+(e.group?' Seria łączona.':'')+(e.alternativeName?' Zamiennik · '+e.alternativeName+'.':'');
 $('.inspect').innerHTML='<div class="over">Etap '+(n+1)+' / '+steps.length+'</div><h2>'+esc(s.name)+'</h2><div class="row">'+badge(s.label,s.tone)+badge(clock(s.at)+' → '+clock(s.at+s.seconds))+'</div><p class="spacer">'+esc(desc)+'</p><p>'+(s.tr==='AUTO'?'Automatyczne przejście.':'Wymaga potwierdzenia.')+'</p>'+(e.note&&!s.isRest?'<p>'+esc(e.note)+'</p>':'')+refs('E7 D22 Z'+e.line)+'<div class="links">'+(n?'<button data-step="'+(n-1)+'">← Wstecz</button>':'')+(n<steps.length-1?'<button data-step="'+(n+1)+'">Dalej →</button>':'')+'</div>'
 }
 $('.graph').onclick=e=>{let el=e.target.closest('[data-step]');if(el){
 const n=+el.dataset.step;
 if($('.tstep[data-step="'+n+'"]').hidden){$('#focusNode').value=0;$('#focusNode').onchange({target:$('#focusNode')})}
 pick(n);if(!el.classList.contains('tstep'))$('.tstep.sel').scrollIntoView({block:'nearest'})}};pick(0)
}
function tests(inMap=false){
 if(!inMap)article.innerHTML=title('05 / Weryfikacja','Testy i luki','Zielony test potwierdza konkretny scenariusz. Nie obejmuje automatycznie całej funkcji ani zachowania na fizycznym telefonie.');
 const rows=C.map((c,i)=>{
 let f=byCat(i),counts=['JVM','Android','Brak'].map(s=>f.filter(x=>status(x)===s).length);
 return '<tr><td>'+link('funkcje/'+i,c)+'</td><td><div class="bar" style="min-width:100px">'+counts.map((n,j)=>'<i style="background:'+[green,peach,dim][j]+';width:'+n/f.length*100+'%"></i>').join('')+'</div></td>'+counts.map((n,j)=>'<td>'+(n?btn('funkcje/'+i+'/'+(j+2),n):'—')+'</td>').join('')+'</tr>'
 }).join('');
 article.insertAdjacentHTML('beforeend','<section class="box spacer"><h2>Funkcje według rodzaju dowodu</h2><p>Każda z '+F.length+' kart trafia do jednej kolumny. Pierwszeństwo ma przynajmniej jeden powiązany test JVM, dalej sam test Androida, na końcu brak przypisanego testu. Kliknij liczbę, by przejrzeć karty.</p><div class="table"><table><thead><tr><th>Obszar</th><th>Rozkład</th><th style="color:'+green+'">JVM</th><th style="color:'+peach+'">Tylko Android</th><th>Brak</th></tr></thead><tbody>'+rows+'</tbody></table></div></section>'+
 '<section class="grid"><div class="box"><div class="eyebrow">JVM · 85 zaliczonych</div><h2>12 grudnia 2026 · 00:45</h2><p>62 testy silnika, 9 historii, 7 przygotowania, 7 sygnałów. Bez pominięć, błędów i niepowodzeń. JDK 21, lokalny Gradle.</p><pre>./gradlew --offline :app:testDebugUnitTest --rerun-tasks</pre><p>Dodatkowe próby JVM i symulacja SQL w pamięci są opisane oddzielnie przy ryzykach.</p></div>'+
 '<div class="box"><div class="over">Android · 27 nieuruchomionych</div><h2>Co sprawdzić w izolacji?</h2><p>Osobny emulator z fikcyjną bazą i głosem PL. Najpierw aktualizacja starych ustawień i odtworzenie procesu, potem zmiany trybów, powiadomienia i ekran blokady. Na telefonie sprawdzić TTS, dzwonki i wibracje.</p><p>Nie instalowano wersji testowej na Interwal_Demo. Poniżej są także scenariusze zrzutów ekranu, które same nie potwierdzają poprawności UI.</p></div></section>'+
 '<section><h2>Scenariusze testowe</h2><div class="filters"><input id="findtest" aria-label="Wyszukaj test" placeholder="Nazwa testu lub klasy…"><select id="suite" aria-label="Rodzaj testu">'+opts(['Wszystkie','JVM','Android'],0)+'</select></div><div class="list" id="suites"></div></section>');
 function update(){
 const term=norm($('#findtest').value),which=['','jvm','android'][$('#suite').value],filtered=T.filter(t=>(!which||t[3]===which)&&norm(t.join(' ')).includes(term));
 $('#suites').innerHTML=[...new Set(filtered.map(t=>t[0]))].sort().map(h=>{let cases=filtered.filter(t=>t[0]===h);return '<details '+(term?'open':'')+'><summary><strong>'+h+'</strong>'+badge(cases.length+' · '+(cases[0][3]=='jvm'?'JVM ✓':'Android'),cases[0][3]=='jvm'?green:peach)+'</summary><div class="body">'+cases.map(testRow).join('')+'</div></details>'}).join('')||'<p>Brak wyników.</p>'
 }
 $('#findtest').oninput=$('#suite').onchange=update;update();
}
function render(){
 let [route,arg,id]=location.hash.slice(1).split('/'),i=Math.max(0,routes.indexOf(route));
 if(!/^\d+$/.test(arg))arg=undefined;if(!/^\d+$/.test(id))id=undefined;
 $('nav').innerHTML=inputs.map((h,j)=>'<a class="'+(j==i?'on':'')+'" '+(i===j?'aria-current="page"':'')+' href="#'+routes[j]+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[j]+'"/></svg>'+h+'<small>'+['',G.length,F.length,R.length,85,R.length][j]+'</small></a>').join('');
 $('#top').innerHTML='<span>Audyt aplikacji　 /　 '+inputs[i]+'</span><code>12.12.2026 · 39fb667 + zmiany lokalne</code>';
 document.title='INTERWAŁ · '+inputs[i];window.scrollTo(0,0);
 [home,()=>graph(arg||1,id),()=>features(arg,id),()=>risks(arg,false),()=>tests(),()=>risks(arg,true)][i]();score();
 if(window.innerWidth<=840)$('nav').scrollLeft=$('nav a.on').offsetLeft-15;
}
window.addEventListener('hashchange',render);render();
