// Hilfen für Übungsgeneratoren: Verbpools, Zeitmarker, Konjugations-Items, Vorlagen-Banken
(function(){const G=window.G,{R,RN,cap,T}=G;
/* Satz fertig machen: Großschreibung nach ¿/¡ */
const fin=G.fin=s=>{s=s.replace(/\s+/g,' ').trim();const m=s.match(/^([¿¡"]*)(.)(.*)$/);return m?m[1]+m[2].toUpperCase()+m[3]:s};
/* Verbpools */
const P=G.POOL={};const IRR=G.IRR;
const ok=v=>v.c&&!['haber','ser','estar'].includes(v.i);
P.all=G.VERBS.filter(ok);
const reg=v=>!v.f&&!IRR[v.i];
P.ar=P.all.filter(v=>reg(v)&&/ar$/.test(v.i));P.er=P.all.filter(v=>reg(v)&&/er$/.test(v.i));P.ir=P.all.filter(v=>reg(v)&&/ir$/.test(v.i));
P.reg=[...P.ar,...P.er,...P.ir];
P.stem=P.all.filter(v=>['ie','ue','i','u'].includes(v.f)&&!IRR[v.i]);
P.irr=P.all.filter(v=>IRR[v.i]||['zc','y'].includes(v.f));
P.act=P.all.filter(v=>!['tener','preferir','querer','poder','saber','conocer','deber','parecer','necesitar','creer','comprender','entender','recordar','permitir','costar','sentir','ver','oír'].includes(v.i));
P.tr=P.all.filter(v=>!/^(a|al|en|de|con|por|rápido|tarde|mucho|a menudo|ocho|estudiar|venir)( |$)/.test(v.c)&&!['llegar','caminar','nadar','viajar','trabajar','correr','vivir','subir','salir','volver','ir','venir','decidir','responder','discutir','desayunar','cenar','dormir','mentir','andar','deber','poder','pensar','creer'].includes(v.i));
P.big=['tener','ir','hacer','venir','decir','poder','querer','saber','poner','salir','dar','ver'].map(i=>G.VB[i]).filter(Boolean);
P.se=[{i:'ser',d:'sein',c:'de Alemania'},{i:'estar',d:'sein',c:'en casa'}];
P.refl=`levantarse|aufstehen|temprano
ducharse|duschen|por la mañana
acostarse|ins Bett gehen|tarde
despertarse|aufwachen|a las siete
vestirse|sich anziehen|rápido
lavarse|sich waschen|las manos
peinarse|sich kämmen|antes de salir
sentarse|sich setzen|en el sofá
quedarse|bleiben|en casa
divertirse|sich amüsieren|mucho
aburrirse|sich langweilen|en clase
preocuparse|sich Sorgen machen|por todo
irse|weggehen|de casa
ponerse|anziehen|el abrigo`.split('\n').map(l=>{const[i,d,c]=l.split('|');return{i,d,c}});
/* Zeitmarker */
G.MK={pres:['Normalmente','Todos los días','Siempre','A menudo','Los lunes','Hoy','Casi nunca','Cada semana'],
 indef:['Ayer','Anoche','El año pasado','La semana pasada','En 2019','Hace dos días','El lunes pasado','Una vez','Anteayer','El verano pasado'],
 imperf:['De niño,','Antes','Siempre','Cuando era joven,','Todos los veranos','En aquella época','De pequeños','Cada domingo'],
 perf:['Hoy','Esta mañana','Esta semana','Este año','Últimamente','Este mes','Hoy por la tarde','Este fin de semana'],
 plus:['Cuando llegué, ya','A las diez ya','Antes de 2020 ya','Cuando sonó el teléfono, ya','Cuando empezó la clase, ya','Antes de la cena ya'],
 fut:['Mañana','El año que viene','Pronto','La semana próxima','En el futuro','Dentro de dos días','El domingo','Algún día'],
 cond:['Con más tiempo,','Con más dinero,','En ese caso,','Sin problemas,','Con mucho gusto','En otra situación,'],
 futp:['Para mañana ya','Dentro de un año','A las ocho ya','Antes del lunes','Para el verano','Dentro de una hora'],
 condp:['Con más tiempo,','Sin tu ayuda,','En ese caso,','Con un poco de suerte,','En tu situación,','Sin la lluvia,'],
 subj:[['Es importante que'],['Ojalá'],['Es posible que'],['Es mejor que'],['Es necesario que'],['Puede que'],['Quiero que',0],['Espero que',0],['Dudo que',0],['No creo que',0],['Mis padres quieren que',5]],
 subjImp:[['Era importante que'],['Ojalá'],['Era necesario que'],['Fue una pena que'],['Me gustaría que',0],['Quería que',0],['Mis padres querían que',5],['No creía que',0]],
 subjp:[['Espero que',0],['Me alegra que',0],['Es posible que'],['Ojalá'],['No creo que',0],['Dudo que',0],['Es raro que'],['Es una pena que']],
 subjpl:[['Ojalá'],['Me habría gustado que',0],['Fue una pena que'],['No creía que',0],['Era raro que'],['Sentí mucho que',0]]};
const pickMk=(t,p)=>{const L=G.MK[t];if(!L)return'';let m;for(let k=0;k<20;k++){m=R(L);if(!Array.isArray(m))return m;if(m[1]==null||m[1]!==p)return m[0]}return Array.isArray(m)?m[0]:m};
G.pickMk=pickMk;
/* Subjekt passend zur Person */
G.subjP=p=>{const c=G.SUBJ.filter(s=>s[0]===p);return R(c)[1]};
/* Konjugations-Item */
G.ci=(tense,pool,o={})=>()=>{const v=R(typeof pool==='function'?pool():pool);let[p,s]=o.p!=null?[o.p,G.subjP(o.p)]:G.subj();
 if(o.only&&!o.only.includes(p))return null;
 const mk=o.mk===false?'':o.mk?R(o.mk):pickMk(o.mkT||tense,p);if(mk===null)return null;
 const f=G.conj(tense,v.i,p);const c=o.noC?'':(v.c||'');
 let q;if(o.ask)q=`¿${mk?mk+' ':''}___ ${s} ${c}?`.replace(' ?','?');
 else q=`${mk?mk+' ':''}${s} ${o.neg?'no ':''}___ ${c}.`.replace(' .','.');
 if(o.suf)q=q.replace(/\.$/,' '+o.suf+'.');
 return{q:fin(q),a:f,h:v.i+(o.hx?' – '+o.hx:'')}};
G.ciMk=(tense,pool,o={})=>()=>{ // Marker aus Liste mit [Text,verbotene Person]
 const m=G.MK[tense];return G.ci(tense,pool,{...o,mk:false})()};
/* Personenwechsel */
G.cx=(tense,pool)=>()=>{const v=R(pool);const a=G.subj(),b=G.subj();if(a[0]===b[0])return null;
 return{q:`${a[1]} ${G.conj(tense,v.i,a[0])} → ${b[1]} ___`,a:G.conj(tense,v.i,b[0]),h:v.i}};
/* Infinitiv erkennen */
G.cr=(tense,pool)=>()=>{const v=R(pool);const[p,s]=G.subj();const f=G.conj(tense,v.i,p);return{q:`${s} ${f} → Infinitiv: ___`,a:v.i,h:G.TNAME[tense]}};
/* Standard-Sets für eine Zeitform */
G.conjSets=(tense,ex={})=>{const n=G.TNAME[tense];return[
 {t:'Regelmäßige Verben auf -ar',d:`Setze das Verb im ${n} ein.`,g:G.ci(tense,G.POOL.ar,{mk:false})},
 {t:'Regelmäßige Verben auf -er',d:`Setze das Verb im ${n} ein.`,g:G.ci(tense,G.POOL.er,{mk:false})},
 {t:'Regelmäßige Verben auf -ir',d:`Setze das Verb im ${n} ein.`,g:G.ci(tense,G.POOL.ir,{mk:false})},
 {t:'Verben mit Stammwechsel',d:`Achtung auf e→ie, o→ue, e→i, u→ue (wo es in dieser Zeit vorkommt).`,g:G.ci(tense,G.POOL.stem,{mk:false})},
 {t:'Unregelmäßige Verben',d:`Die wichtigsten unregelmäßigen Verben im ${n}.`,g:G.ci(tense,ex.irr||[...G.POOL.irr,...G.POOL.big],{mk:false})},
 {t:'Im Satz mit Signalwörtern',d:`Gemischte Verben, mit typischen Signalwörtern.`,g:G.ci(tense,G.POOL.all)},
 {t:'Verneinte Sätze',d:`Setze das Verb ein. Das "no" steht schon im Satz.`,g:G.ci(tense,G.POOL.all,{neg:true})},
 {t:'Fragen',d:`Setze das Verb in der Frage ein.`,g:G.ci(tense,G.POOL.all,{ask:true})},
 {t:'Reflexive Verben',d:`Schreibe Pronomen + Verb, z. B. "me levanto".`,g:G.ci(tense,G.POOL.refl)},
 {t:'Personenwechsel',d:`Bilde die Form für die neue Person.`,g:G.cx(tense,G.POOL.all)},
 {t:'Infinitiv erkennen',d:`Welcher Infinitiv steckt in der Form?`,g:G.cr(tense,G.POOL.all)}]};
/* Vorlagen-Banken: Zeilen "Satz mit ___ | Antwort | Hinweis"; {a|b} = Zufallswahl, {1:a|b} gekoppelte Wahl */
const MAC={N:G.NAMES.slice(0,10).join('|'),NM:'Pedro|Carlos|Javier|Pablo|Diego|Luis|Miguel|Andrés',NF:'Ana|Lucía|María|Elena|Sofía|Laura|Carmen|Isabel',NP:G.NAMES_PL.join('|'),C:'Madrid|Sevilla|Lima|Bogotá|Valencia|Barcelona|México|Buenos Aires|Málaga|Quito'};
G.tpl=s=>{const ch={};s=s.replace(/\{(N|NM|NF|NP|C)\}/g,(m,k)=>'{'+MAC[k]+'}');
 return s.replace(/\{(?:(\d):)?([^{}]*)\}/g,(m,k,b)=>{const o=b.split('|');let i;if(k){if(ch[k]==null)ch[k]=Math.random()*o.length|0;i=Math.min(ch[k],o.length-1)}else i=Math.random()*o.length|0;return o[i]})};
G.lines=txt=>txt.trim().split('\n').map(l=>l.trim()).filter(l=>l&&!l.startsWith('//'));
G.bt=(txt,o={})=>{const L=G.lines(txt);return()=>{const[q,a,h]=G.tpl(R(L)).split(' | ');if(!a)return null;return{q:o.raw?q.trim():fin(q.trim()),a:a.trim(),h:(h||o.h||'').trim()}}};
/* Mehrere Banken/Generatoren mischen */
G.any=(...g)=>()=>R(g)();
/* Fehlerkorrektur aus Bank: zeigt falschen Satz, man schreibt richtige Lücke. Zeilenformat: q | richtig | falsch */
G.btErr=txt=>{const L=G.lines(txt);return()=>{const[q,a,w]=G.tpl(R(L)).split(' | ');if(!w)return null;const wr=R(w.split('/'));return{q:fin(q.replace('___','['+wr.trim()+']'))+' → richtig: ___',a:a.trim(),h:'Fehler verbessern'}}};
/* Liste von Paaren [Frage, Antwort, Hinweis] als Generator */
G.pairs=(arr,f)=>()=>{const x=R(arr);return f?f(x):{q:x[0],a:x[1],h:x[2]||''}};
})();
