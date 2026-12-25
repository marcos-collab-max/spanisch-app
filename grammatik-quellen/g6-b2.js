// B2: Subjuntivo-Zeiten, Si-Sätze, Futuro/Condicional compuesto, indirekte Rede, Passiv, Nominalisierung, Konstruktionen, Relativsätze, Konnektoren, Informationsstruktur, Wortstellung, Varietäten, Nuancen
(function(){const G=window.G,{R,RN,cap,fin}=G;const tp=(id,t,x,s)=>G.topic(id,'B2',t,x,s);
const VB=G.VB;const pick=a=>a.map(i=>VB[i]).filter(v=>v&&v.c);const N=()=>R(G.NOUNS);const NP=()=>R(G.nounsPl());
const ov=(sets,o)=>{for(const k in o)sets[k]=o[k];return sets};
const mix=T=>{T.sets[T.sets.length-1].g=G.any(...T.sets.slice(0,-1).map(s=>s.g))};const last=()=>G.TOPICS[G.TOPICS.length-1];
const A=G.POOL.all,ACT=G.POOL.act;const conj=G.conj;
// -ra → -se als zweite richtige Lösung
const seF=f=>f.replace(/ra(s|mos|is|n)?(\b| |$)/,(m,e,b)=>'se'+(e||'')+b).replace(/éramos|áramos|iéramos/,x=>x);
const toSe=f=>f.split(' ').map(w=>w.replace(/ramos$/,'semos').replace(/rais$/,'seis').replace(/ran$/,'sen').replace(/ras$/,'ses').replace(/ra$/,'se')).join(' ');
const alt=(t,f)=>/subjImp|subjpl/.test(t)?`${f}/${toSe(f)}`:f;
G.alt=alt;
const ci2=(t,pool,o={})=>()=>{const it=G.ci(t,pool,o)();if(!it)return null;it.a=alt(t,it.a);return it};

/* 1 Subjuntivo-Zeiten */
const SIMP=pick(['tener','poder','hacer','decir','venir','saber','poner','querer','traer','conducir','dar','ver','ir']).concat([{i:'ser',c:'más puntual'},{i:'estar',c:'aquí'}]);
const TRP=[['Quería que',0],['Era importante que'],['Me pidió que',0],['No creía que',0],['Esperaba que',0],['Fue una pena que'],['Me sorprendió que',0],['Era necesario que']];
const TRN=[['Quiero que',0],['Es importante que'],['Me pide que',0],['No creo que',0],['Espero que',0],['Es una pena que'],['Me sorprende que',0],['Es necesario que']];
const trPick=(L,p)=>{for(let k=0;k<20;k++){const t=R(L);if(t[1]==null||t[1]!==p)return t[0]}return null};
const SEQ=()=>{const v=R(A);const[p,s]=G.subj();const past=Math.random()<.5;const tr=trPick(past?TRP:TRN,p);if(!tr)return null;const t=past?'subjImp':'subj';return{q:fin(`${tr} ${s} ___ ${v.c}.`),a:alt(t,conj(t,v.i,p)),h:v.i+(past?' (Vergangenheit im Hauptsatz)':' (Gegenwart im Hauptsatz)')}};
const SEFORM=()=>{const v=R(A);const p=RN(0,5);const f=conj('subjImp',v.i,p);return{q:`${G.subjP(p)} ${f} → -se-Form: ___`,a:toSe(f),h:v.i}};
tp('b2-subjt','Subjuntivo: Imperfekt, Perfekt, Plusquamperfekt',`<ul><li><b>Imperfecto de subjuntivo:</b> 3. Person Plural Indefinido, <i>-ron</i> weg, Endungen <b>-ra, -ras, -ra, -ramos, -rais, -ran</b> (oder <b>-se, -ses …</b>): <i>hablaron → hablara/hablase, tuvieron → tuviera, fueron → fuera</i>. nosotros mit Akzent: <i>habláramos, tuviéramos</i>.</li>
<li><b>Perfecto de subjuntivo:</b> <i>haya, hayas, haya, hayamos, hayáis, hayan</i> + Partizip: <i>Espero que hayas llegado bien.</i></li>
<li><b>Pluscuamperfecto de subjuntivo:</b> <i>hubiera/hubiese</i> + Partizip: <i>Ojalá hubiera venido.</i></li>
<li><b>Zeitenfolge:</b> Hauptsatz Gegenwart/Futur → Subj. Präsens oder Perfekt. Hauptsatz Vergangenheit/Konditional → Subj. Imperfekt oder Plusquamperfekt: <i>Quería que vinieras.</i></li></ul>`,[
 {t:'Imperfekt: -ar-Verben',d:'Setze das Subjuntivo Imperfekt ein (-ra oder -se).',g:ci2('subjImp',G.POOL.ar)},
 {t:'Imperfekt: -er/-ir-Verben',d:'Setze das Subjuntivo Imperfekt ein.',g:ci2('subjImp',[...G.POOL.er,...G.POOL.ir])},
 {t:'Imperfekt: unregelmäßig',d:'tuviera, fuera, hiciera, dijera, pudiera …',g:ci2('subjImp',SIMP)},
 {t:'Perfekt (haya hablado)',d:'Setze das Subjuntivo Perfekt ein.',g:ci2('subjp',A)},
 {t:'Plusquamperfekt (hubiera hablado)',d:'Setze das Subjuntivo Plusquamperfekt ein.',g:ci2('subjpl',A)},
 {t:'-ra → -se',d:'Schreibe die gleichwertige Form auf -se.',g:SEFORM},
 {t:'Zeitenfolge',d:'Gegenwart → Subj. Präsens, Vergangenheit → Subj. Imperfekt.',g:SEQ},
 {t:'Stammwechsel im Imperfekt',d:'pidiera, durmiera, sintiera …',g:ci2('subjImp',G.POOL.stem.filter(v=>/ir$/.test(v.i)))},
 {t:'Personenwechsel',d:'Bilde die Form für die neue Person.',g:()=>{const it=G.cx('subjImp',A)();if(!it)return null;it.a=alt('subjImp',it.a);return it}},
 {t:'Gemischte Übung',d:'Alle Subjuntivo-Zeiten.',g:()=>null}]);mix(last());

/* 2 Subjuntivo in komplexen Nebensätzen */
const MAINC=['lo haré','iremos','te ayudaré','firmaré el contrato','compraremos la casa','saldremos mañana','no pasa nada','aceptaré la oferta'];
const cx2=(cs,h)=>()=>{const c=R(cs);const v=R(A);const[p,s]=G.subj();return{q:fin(`${R(MAINC)} ${c} ${s} ___ ${v.c}.`),a:conj('subj',v.i,p),h:v.i+(h?' – '+h:'')}};
const CONC=()=>{const v=R(A);const[p,s]=G.subj();const k=RN(0,2);if(k===0)return{q:fin(`Por mucho que ${s} ___ ${v.c}, no cambiará nada.`),a:conj('subj',v.i,p),h:v.i+' (egal wie sehr)'};if(k===1){const fact=Math.random()<.5;return{q:fin(`A pesar de que ${s} ___ ${v.c}, ${fact?'no lo consiguió':'no lo conseguirá'}.`),a:fact?conj('indef',v.i,p):conj('subj',v.i,p),h:v.i+(fact?' (Tatsache, vergangen)':' (Möglichkeit)')}}return{q:fin(`Aunque ${s} ___ ${v.c}, no te creería.`),a:alt('subjImp',conj('subjImp',v.i,p)),h:v.i+' (hypothetisch)'}};
const PAST=()=>{const v=R(A);const[p,s]=G.subj();const c=R(['antes de que','para que','sin que','a fin de que','hasta que']);return{q:fin(`${R(['Lo hice','Se lo expliqué','Salimos','Te llamé','Esperé'])} ${c} ${s} ___ ${v.c}.`),a:alt('subjImp',conj('subjImp',v.i,p)),h:v.i+' (Vergangenheit)'}};
const NEGREL=()=>{const v=R(A);const k=Math.random()<.5;const neg=k?R(['No hay nadie que','No conozco a nadie que','No existe ningún libro que','No tengo ningún amigo que']):R(['Hay alguien que','Conozco a alguien que','Existe un libro que','Tengo un amigo que']);return{q:fin(`${neg} ___ ${v.c}.`),a:conj(k?'subj':'pres',v.i,2),h:v.i+(k?' (nicht existent)':' (existiert)')}};
const COMOSI=()=>{const v=R(A);const[p,s]=G.subj();const m=R(['Habla','Me mira','Actúa','Se comporta','Gasta dinero','Vive']);return{q:fin(`${m} como si ${s} ___ ${v.c}.`),a:alt('subjImp',conj('subjImp',v.i,p)),h:v.i+' (als ob)'}};
const ELQUE=()=>{const v=R(A);const[p,s]=G.subj();const m=R(['El hecho de que','Que']);return{q:fin(`${m} ${s} ___ ${v.c} ${R(['no significa nada','me parece bien','es normal','me sorprende'])}.`),a:conj('subj',v.i,p),h:v.i+' (Tatsache als Subjekt)'}};
const KSUB=G.lines(`Te dejo el coche ___ me lo devuelvas mañana. | con tal de que/siempre que | vorausgesetzt dass
No iré ___ me invites. | a menos que/a no ser que | es sei denn
Llévate el paraguas ___ llueva. | por si/en caso de que | falls
Salió ___ nadie lo viera. | sin que | ohne dass
___ tengas dudas, llámame. | En caso de que | falls
Lo compraré ___ sea caro. | aunque | auch wenn
___ estudies, no aprobarás sin práctica. | Por mucho que | so sehr auch
Habla ___ lo supiera todo. | como si | als ob
Te ayudaré ___ me lo pidas. | siempre que | sofern
Lo hago ___ estés contento. | para que/a fin de que | damit
Lo terminé ___ llegaras. | antes de que | bevor
No hay nadie ___ lo sepa. | que | (Relativ)
Iremos al campo ___ haga mal tiempo. | a no ser que/a menos que | außer wenn
Te lo presto ___ lo cuides. | con tal de que | vorausgesetzt dass
___ ganemos, celebraremos. | En cuanto/Cuando | sobald
Aceptó el trabajo ___ estaba mal pagado. | a pesar de que/aunque | obwohl`);
tp('b2-subjkomplex','Subjuntivo in komplexen Nebensätzen',`<ul><li><b>Bedingung:</b> <i>con tal de que, siempre que</i> (vorausgesetzt), <i>a menos que, a no ser que</i> (es sei denn), <i>en caso de que</i> (falls) + Subjuntivo.</li>
<li><b>Gegensatz:</b> <i>aunque, a pesar de que</i> + Indikativ (Tatsache) / Subjuntivo (Möglichkeit); <i>por mucho que</i> + Subjuntivo.</li>
<li><b>Zweck/Art:</b> <i>para que, a fin de que, sin que</i> + Subjuntivo; <i>como si</i> + Subj. Imperfekt.</li>
<li><b>Verneinte/unbekannte Bezugswörter</b> im Relativsatz: <i>No hay nadie que lo sepa.</i></li>
<li><i>El hecho de que</i> + Subjuntivo als Satzsubjekt.</li>
<li>Mit Vergangenheit im Hauptsatz: Subj. Imperfekt (<i>Salió sin que lo viéramos</i>).</li></ul>`,[
 {t:'Bedingung',d:'con tal de que, a menos que, en caso de que …',g:cx2(['con tal de que','a menos que','a no ser que','en caso de que','siempre que'],'Bedingung')},
 {t:'Zweck und Art',d:'para que, a fin de que, sin que …',g:cx2(['para que','a fin de que','sin que'],'Zweck')},
 {t:'Gegensatz',d:'por mucho que, a pesar de que, aunque',g:CONC},
 {t:'In der Vergangenheit',d:'antes de que, para que … + Subj. Imperfekt',g:PAST},
 {t:'Existiert es oder nicht?',d:'No hay nadie que + Subj. / Hay alguien que + Ind.',g:NEGREL},
 {t:'como si',d:'Immer mit Subj. Imperfekt (oder Plusquamperfekt).',g:COMOSI},
 {t:'El hecho de que',d:'Tatsache als Satzsubjekt: Subjuntivo.',g:ELQUE},
 {t:'Die passende Konjunktion',d:'Setze die Konjunktion ein.',g:G.bt(KSUB.join('\n'))},
 {t:'Zukunft: cuando, en cuanto, hasta que',d:'Zeitliche Konjunktionen mit Zukunftsbezug.',g:cx2(['cuando','en cuanto','hasta que','tan pronto como','una vez que'],'Zukunft')},
 {t:'Gemischte Übung',d:'Alles zum Subjuntivo in Nebensätzen.',g:()=>null}]);mix(last());

/* 3 Vergangenheit im Subjuntivo */
const OJ=()=>{const v=R(A);const[p,s]=G.subj();const past=Math.random()<.5;const t=past?'subjpl':'subjImp';return{q:fin(`Ojalá ${s} ___ ${v.c}${past?' (ayer)':' (jetzt, unwahrscheinlich)'}.`),a:alt(t,conj(t,v.i,p)),h:v.i}};
const QUISE=()=>{const v=R(A);const[p,s]=G.subj();const k=RN(0,2);const tr=[['Me habría gustado que','subjpl'],['Quería que','subjImp'],['Sentí mucho que','subjImp']][k];if(p===0&&k!==2)return null;return{q:fin(`${tr[0]} ${s} ___ ${v.c}.`),a:alt(tr[1],conj(tr[1],v.i,p)),h:v.i}};
const SIP=()=>{const v=R(A);const[p,s]=G.subj();return{q:fin(`Si ${s} ___ ${v.c}, ${R(['todo sería más fácil','estaría contento','me alegraría mucho','sería genial'])}.`),a:alt('subjImp',conj('subjImp',v.i,p)),h:v.i}};
const SIPL=()=>{const v=R(A);const[p,s]=G.subj();return{q:fin(`Si ${s} ___ ${v.c}, ${R(['todo habría sido más fácil','habríamos ganado','no habría pasado nada','me habría alegrado'])}.`),a:alt('subjpl',conj('subjpl',v.i,p)),h:v.i}};
tp('b2-pastsubj','Vergangenheit im Subjuntivo: si tuviera, ojalá hubiera',`<ul><li><b>ojalá + Subj. Imperfekt</b>: unwahrscheinlicher Wunsch jetzt: <i>Ojalá tuviera más tiempo.</i></li>
<li><b>ojalá + Subj. Plusquamperfekt</b>: Bedauern über die Vergangenheit: <i>Ojalá hubiera estudiado más.</i></li>
<li><b>si + Subj. Imperfekt</b> → Konditional (möglich/unwirklich jetzt), <b>si + Subj. Plusquamperfekt</b> → Condicional compuesto (unwirklich in der Vergangenheit).</li>
<li>Nach Vergangenheit oder Konditional im Hauptsatz: <i>Quería que vinieras. Me habría gustado que hubieras venido.</i></li>
<li><i>como si</i> + Subj. Imperfekt/Plusquamperfekt: <i>Habla como si lo hubiera visto.</i></li></ul>`,[
 {t:'ojalá: jetzt oder damals?',d:'Subj. Imperfekt (jetzt) oder Plusquamperfekt (gestern).',g:OJ},
 {t:'ojalá + Imperfekt',d:'Unwahrscheinlicher Wunsch.',g:()=>{const v=R(A);const[p,s]=G.subj();return{q:fin(`Ojalá ${s} ___ ${v.c}.`),a:alt('subjImp',conj('subjImp',v.i,p)),h:v.i}}},
 {t:'ojalá + Plusquamperfekt',d:'Bedauern über die Vergangenheit.',g:()=>{const v=R(A);const[p,s]=G.subj();return{q:fin(`Ojalá ${s} ___ ${v.c} ayer.`),a:alt('subjpl',conj('subjpl',v.i,p)),h:v.i}}},
 {t:'si + Subj. Imperfekt',d:'Hypothese in der Gegenwart.',g:SIP},
 {t:'si + Subj. Plusquamperfekt',d:'Unwirklich in der Vergangenheit.',g:SIPL},
 {t:'Quería que, me habría gustado que …',d:'Subjuntivo nach Vergangenheit/Konditional.',g:QUISE},
 {t:'como si',d:'Subj. Imperfekt oder Plusquamperfekt.',g:()=>{const v=R(A);const[p,s]=G.subj();const pl=Math.random()<.5;const t=pl?'subjpl':'subjImp';return{q:fin(`${R(['Habla','Actúa','Me mira','Se comporta'])} como si ${s} ___ ${v.c}${pl?' (vorher)':' (jetzt)'}.`),a:alt(t,conj(t,v.i,p)),h:v.i}}},
 {t:'Unregelmäßige Formen',d:'tuviera, hubiera hecho, fuera …',g:()=>{const v=R(SIMP);const[p,s]=G.subj();const t=R(['subjImp','subjpl']);return{q:fin(`Ojalá ${s} ___ ${v.c}${t==='subjpl'?' ayer':''}.`),a:alt(t,conj(t,v.i,p)),h:v.i}}},
 {t:'Fehler verbessern',d:'Nach si steht nie das Konditional.',g:()=>{const v=R(A);const[p,s]=G.subj();const pl=Math.random()<.5;const w=conj(pl?'condp':'cond',v.i,p);const t=pl?'subjpl':'subjImp';return{q:fin(`Si ${s} [${w}] ${v.c}, ${pl?'habría sido mejor':'sería mejor'}.`)+' → richtig: ___',a:alt(t,conj(t,v.i,p)),h:v.i}}},
 {t:'Gemischte Übung',d:'Alles zur Vergangenheit im Subjuntivo.',g:()=>null}]);mix(last());

/* 4 Konditionalsätze */
const SI=(type,part)=>()=>{const v=R(A),w=R(A);const[p,s]=G.subj();const[p2,s2]=G.subj();const T={real:['pres','fut'],pot:['subjImp','cond'],irr:['subjpl','condp']}[type];
 if(part==='si')return{q:fin(`Si ${s} ___ ${v.c}, ${s2} ${conj(T[1],w.i,p2)} ${w.c}.`),a:alt(T[0],conj(T[0],v.i,p)),h:v.i};
 return{q:fin(`Si ${s} ${conj(T[0],v.i,p)} ${v.c}, ${s2} ___ ${w.c}.`),a:type==='real'?`${conj('fut',w.i,p2)}/${conj('pres',w.i,p2)}`:conj(T[1],w.i,p2)+(type==='irr'?'/'+conj('subjpl',w.i,p2):''),h:w.i}};
const SITYPE=()=>{const type=R(['real','pot','irr']);const lab={real:'real: wahrscheinlich',pot:'möglich/unwirklich jetzt',irr:'unwirklich, Vergangenheit'}[type];const it=SI(type,'si')();it.h+=` (${lab})`;return it};
const DEINF=()=>{const v=R(A);const pl=Math.random()<.5;return pl?{q:fin(`De ___ ${v.c} (si lo hubiera hecho), habría sido mejor.`),a:`haber ${G.T.pp(v.i)}`,h:v.i+' (de + Infinitiv Perfekt)'}:{q:fin(`De ___ ${v.c} (si lo hiciera), sería mejor.`),a:v.i,h:v.i+' (de + Infinitiv)'}};
tp('b2-si','Konditionalsätze: real, möglich, unwirklich',`<table><tr><th>Typ</th><th>si-Satz</th><th>Hauptsatz</th></tr>
<tr><td>real</td><td>si + Präsens</td><td>Präsens / Futur / Imperativ</td></tr>
<tr><td>möglich / unwirklich (jetzt)</td><td>si + Subj. Imperfekt</td><td>Konditional</td></tr>
<tr><td>unwirklich (Vergangenheit)</td><td>si + Subj. Plusquamperfekt</td><td>Condicional compuesto (oder hubiera + Partizip)</td></tr></table>
<p><i>Si tengo tiempo, iré. Si tuviera tiempo, iría. Si hubiera tenido tiempo, habría ido.</i> Nach <b>si</b> steht <b>nie</b> Futur oder Konditional. Gemischt: <i>Si hubiera estudiado, ahora tendría un buen trabajo.</i> Kurzform: <i>De haberlo sabido, …</i></p>`,[
 {t:'Real: si-Satz',d:'si + Präsens.',g:SI('real','si')},
 {t:'Real: Hauptsatz',d:'Futur oder Präsens.',g:SI('real','main')},
 {t:'Möglich: si-Satz',d:'si + Subj. Imperfekt.',g:SI('pot','si')},
 {t:'Möglich: Hauptsatz',d:'Konditional.',g:SI('pot','main')},
 {t:'Unwirklich: si-Satz',d:'si + Subj. Plusquamperfekt.',g:SI('irr','si')},
 {t:'Unwirklich: Hauptsatz',d:'Condicional compuesto (habría + Partizip).',g:SI('irr','main')},
 {t:'Welcher Typ?',d:'Der Hinweis sagt dir den Typ.',g:SITYPE},
 {t:'Gemischte Si-Sätze',d:'Vergangene Bedingung, Folge jetzt: Konditional.',g:()=>{const v=R(A),w=R(A);const[p,s]=G.subj();return{q:fin(`Si ${s} ${conj('subjpl',v.i,p)} ${v.c}, ahora ${s} ___ ${w.c}.`),a:conj('cond',w.i,p),h:w.i+' (jetzt)'}}},
 {t:'de + Infinitiv',d:'Verkürzter Bedingungssatz.',g:DEINF},
 {t:'Gemischte Übung',d:'Alle Typen.',g:()=>null}]);mix(last());

/* 5 Futuro perfecto */
const FPS=G.lines(`¿Por qué no ha venido Ana? – Se ___ dormida. | habrá quedado | quedarse (Vermutung)
No contesta. ___ el móvil en casa. | Habrá dejado | dejar (Vermutung)
Está muy contento. ___ el examen. | Habrá aprobado | aprobar (Vermutung)
Las calles están mojadas. ___ por la noche. | Habrá llovido | llover (Vermutung)
Pedro no está. ___ a comprar. | Habrá ido/Se habrá ido | ir (Vermutung)
No encuentro las llaves. Las ___ en el coche. | habré dejado | dejar (ich, Vermutung)
Tiene mala cara. No ___ bien. | habrá dormido | dormir (Vermutung)
¿Dónde están los niños? – ___ al parque. | Habrán ido/Se habrán ido | ir (Vermutung)
Llegan tarde. ___ el tren. | Habrán perdido | perder (Vermutung)
La puerta está abierta. Alguien la ___. | habrá abierto | abrir (Vermutung)
No me ha escrito. Se le ___. | habrá olvidado | olvidar (Vermutung)
Está muy moreno. ___ en la playa. | Habrá estado | estar (Vermutung)
Para el lunes ya ___ (yo) el informe. | habré terminado | terminar (bis dann)
Dentro de diez años ___ (nosotros) la casa. | habremos pagado | pagar (bis dann)
A las ocho ya ___ (ellos) la cena. | habrán preparado | preparar (bis dann)
Cuando llegues, ya me ___. | habré ido | irse (bis dann)
Para 2030 ___ (ellos) el puente. | habrán construido | construir (bis dann)
¿Quién ___ el vaso? – Habrá sido el gato. | habrá roto | romper (Vermutung)`);
tp('b2-futp','Futuro perfecto (habré hablado)',`<p><b>haber</b> im Futur + Partizip: <i>habré, habrás, habrá, habremos, habréis, habrán</i> + <i>hablado</i>.</p>
<ul><li>Was bis zu einem Zeitpunkt in der Zukunft <b>abgeschlossen</b> sein wird: <i>Para el lunes habré terminado.</i></li>
<li><b>Vermutung über die nahe Vergangenheit</b>: <i>No ha venido. Se habrá dormido.</i> (Er hat wohl verschlafen.)</li></ul>`,ov(G.conjSets('futp'),{
 3:{t:'Vermutungen und Fristen',d:'Setze das Futuro perfecto ein.',g:G.bt(FPS.join('\n'))},
 4:{t:'Unregelmäßige Partizipien',d:'habré hecho, habrá dicho, habrán visto …',g:G.ci('futp',pick(['hacer','decir','ver','escribir','abrir','poner','volver','romper','describir']))}}));

/* 6 Condicional compuesto */
const CPS=G.lines(`Yo en tu lugar no lo ___. | habría hecho | hacer (Vorwurf/Rat)
Con más tiempo, ___ (yo) mejor el examen. | habría hecho | hacer (unwirklich)
Me dijo que para las diez ya ___ (él). | habría llegado | llegar (Zukunft in der Vergangenheit)
Pensé que ___ (tú) antes. | habrías venido | venir
___ (yo) ido, pero estaba enfermo. | Habría | haber
¿Por qué no vino? – ___ algún problema. | Habría tenido | tener (Vermutung Vergangenheit)
Sin tu ayuda, no lo ___ (nosotros). | habríamos conseguido | conseguir
Yo que tú, ___ antes. | habría salido/me habría ido | salir
¡___ (tú) avisarme! | Habrías podido/Podrías haber | poder (Vorwurf)
¿Qué ___ (tú) en mi lugar? | habrías hecho | hacer
Te ___ (yo) llamado, pero no tenía tu número. | habría | haber
Me ___ (yo) gustado verte. | habría | haber
Según la prensa, el ministro ___ dimitido. | habría | haber (unbestätigt)
Nos ___ encantado ir. | habría | haber
De haberlo sabido, ___ (yo) antes. | habría venido | venir`);
tp('b2-condp','Condicional compuesto (habría hablado)',`<p><b>haber</b> im Konditional + Partizip: <i>habría, habrías, habría, habríamos, habríais, habrían</i> + <i>hablado</i>.</p>
<ul><li><b>Unwirkliche Folge</b> in der Vergangenheit: <i>Si hubiera tenido tiempo, habría ido.</i></li>
<li><b>Vorwurf, Bedauern, Rat im Nachhinein</b>: <i>Yo en tu lugar no lo habría hecho. Me habría gustado verte.</i></li>
<li><b>Vermutung</b> über die Vorvergangenheit: <i>Habría tenido algún problema.</i></li>
<li>In Nachrichten: unbestätigte Information: <i>El ministro habría dimitido.</i></li></ul>`,ov(G.conjSets('condp'),{
 3:{t:'Vorwurf, Bedauern, Vermutung',d:'Setze das Condicional compuesto ein.',g:G.bt(CPS.join('\n'))},
 4:{t:'Unregelmäßige Partizipien',d:'habría hecho, habría dicho …',g:G.ci('condp',pick(['hacer','decir','ver','escribir','abrir','poner','volver','romper','describir']))}}));

/* 7 Indirekte Rede komplex */
const QS=[['Ana','f',2],['Pedro','m',2],['mi madre','f',2],['mis padres','m',5],['el jefe','m',2],['mis amigas','f',5]];
const shift={pres:'imperf',perf:'plus',indef:'plus',fut:'cond',imperf:'imperf'};
const rep2=(from)=>()=>{const v=R(A);const sp=R(QS);const pl=sp[2]===5;const po=pl?3:0;const orig=conj(from,v.i,po);const to=shift[from];return{q:fin(`${sp[0]}: "${cap(orig)} ${v.c}." → ${cap(sp[0])} ${pl?'dijeron':'dijo'} que ___ ${v.c}.`),a:conj(to,v.i,pl?5:2)+(from==='indef'?'/'+conj('indef',v.i,pl?5:2):''),h:`${v.i} (${G.TNAME[from]} → ${G.TNAME[to]})`}};
const IMPV=G.POOL.tr.filter(v=>!['poder','querer','saber','deber','tener','preferir','conocer','creer','entender','comprender','recordar'].includes(v.i));
const ord2=()=>{const v=R(IMPV);const sp=R(QS);const pl=sp[2]===5;return{q:fin(`${sp[0]}: "¡${cap(G.T.impTu(v.i))} ${v.c}!" → ${cap(sp[0])} me ${pl?'pidieron':'pidió'} que ___ ${v.c}.`),a:alt('subjImp',conj('subjImp',v.i,0)),h:v.i+' (Aufforderung → Subj. Imperfekt)'}};
const ask2=()=>{const v=R(A);const sp=R(QS);const pl=sp[2]===5;const k=Math.random()<.5;const t=R(['pres','perf']);const w=k?'si':R(['dónde','cuándo','por qué','cómo']);return{q:fin(`${sp[0]}: "¿${k?'':cap(w)+' '}${k?cap(conj(t,v.i,1)):conj(t,v.i,1)} ${v.c}?" → ${cap(sp[0])} me ${pl?'preguntaron':'preguntó'} ${w} ___ ${v.c}.`),a:conj(shift[t],v.i,0),h:`${v.i} (ich, ${G.TNAME[t]} → ${G.TNAME[shift[t]]})`}};
const DEIX=G.lines(`hoy | aquel día/ese día
mañana | al día siguiente
ayer | el día anterior
aquí | allí
este | ese/aquel
esta semana | aquella semana/esa semana
la semana que viene | la semana siguiente
ahora | entonces
el año pasado | el año anterior
pasado mañana | dos días después
esta noche | aquella noche/esa noche
dentro de dos días | dos días después`).map(l=>l.split(' | '));
tp('b2-indir2','Indirekte Rede (komplex)',`<p>Mit Einleitung in der <b>Vergangenheit</b> (<i>dijo, preguntó, pidió</i>) verschieben sich die Zeiten:</p>
<table><tr><td>Präsens</td><td>→ Imperfecto</td></tr><tr><td>Perfecto / Indefinido</td><td>→ Pluscuamperfecto (Indefinido bleibt oft)</td></tr><tr><td>Futur</td><td>→ Konditional</td></tr><tr><td>Imperativ</td><td>→ que + Subj. Imperfekt</td></tr><tr><td>Subj. Präsens</td><td>→ Subj. Imperfekt</td></tr></table>
<p>Auch Orts- und Zeitangaben ändern sich: <i>hoy → aquel día, mañana → al día siguiente, aquí → allí, este → ese</i>.</p>`,[
 {t:'Präsens → Imperfecto',d:'dijo que …',g:rep2('pres')},
 {t:'Perfecto → Pluscuamperfecto',d:'dijo que …',g:rep2('perf')},
 {t:'Indefinido → Pluscuamperfecto',d:'dijo que … (Indefinido bleibt auch möglich)',g:rep2('indef')},
 {t:'Futur → Konditional',d:'dijo que …',g:rep2('fut')},
 {t:'Aufforderung → Subj. Imperfekt',d:'me pidió que …',g:ord2},
 {t:'Fragen in der Vergangenheit',d:'me preguntó si / dónde … (ich)',g:ask2},
 {t:'Zeit- und Ortsangaben',d:'Wie ändert sich die Angabe in der Vergangenheit?',g:()=>{const x=R(DEIX);const v=R(A);const sp=R(QS);return{q:`${sp[0]}: "… ${x[0]}." → ${cap(sp[0])} ${sp[2]===5?'dijeron':'dijo'} que … ___.`,a:x[1],h:x[0]}}},
 {t:'Wunsch: Subj. Präsens → Imperfekt',d:'"Quiero que vengas." → Dijo que quería que …',g:()=>{const v=R(IMPV);const sp=R(QS);const pl=sp[2]===5;return{q:fin(`${sp[0]}: "${pl?'Queremos':'Quiero'} que ${conj('subj',v.i,1)} ${v.c}." → ${cap(sp[0])} ${pl?'dijeron que querían':'dijo que quería'} que ___ ${v.c}.`),a:alt('subjImp',conj('subjImp',v.i,0)),h:v.i+' (ich)'}}},
 {t:'Redeeinleitende Verben',d:'Setze das passende Verb im Indefinido ein.',g:G.bt(`(fragen) {Ana|Pedro|El jefe} me ___ si tenía tiempo. | preguntó
(antworten) Le ___ que no podía. | respondí/contesté
(erklären) El profesor nos ___ que el examen era el lunes. | explicó
(bitten) Me ___ que lo ayudara. | pidió
(versprechen) Nos ___ que vendría. | prometió
(zugeben) {Pedro|El ladrón} ___ que había mentido. | admitió/reconoció
(empfehlen) El médico me ___ que descansara. | recomendó/aconsejó
(sich beschweren) {Ana|El cliente} se ___ de que la comida estaba fría. | quejó
(verbieten) Mis padres me ___ que saliera. | prohibieron
(vorschlagen) {Ana|Mi amigo} ___ que fuéramos al cine. | propuso/sugirió
(warnen) Me ___ que tuviera cuidado. | advirtió
(erzählen) Me ___ que se iba a casar. | contó
(behaupten) {El testigo|Ella} ___ que no sabía nada. | afirmó
(befehlen) El general ___ que atacaran. | ordenó`)},
 {t:'Gemischte Übung',d:'Alles zur indirekten Rede.',g:()=>null}]);mix(last());

/* 8 Passivformen */
const PV=G.lines(`construir|puente|m
pintar|cuadro|m
escribir|novela|f
descubrir|vacuna|f
organizar|congreso|m
vender|empresa|f
abrir|investigación|f
cerrar|fábrica|f
publicar|informe|m
reparar|carretera|f
elegir|alcaldesa|f
destruir|edificio|m
traducir|libro|m
firmar|acuerdo|m
aprobar|ley|f
revisar|contrato|m
detectar|error|m
premiar|película|f`).map(l=>l.split('|'));
const ppA=(v,g,n)=>{let pp=G.T.pp(v);if(v==='aprobar')pp='aprobado';return pp.slice(0,-1)+(g==='f'?'a':'o')+(n?'s':'')};
const plw=w=>w==='ley'?'leyes':w==='error'?'errores':w==='investigación'?'investigaciones':G.plural(w)||w+'s';
const pasT=(t)=>()=>{const x=R(PV);const n=Math.random()<.35;const art=G.art.def[x[2]][n?1:0];return{q:fin(`${art} ${n?plw(x[1]):x[1]} ___ ${R(['por el gobierno','por expertos','por la empresa'].concat({pres:['cada año','normalmente'],indef:['el año pasado','en 2019'],perf:['recientemente','este año'],fut:['el año que viene','pronto'],plus:['antes de 2020','ya antes']}[t]||[]))}.`),a:`${conj(t,'ser',n?5:2)} ${ppA(x[0],x[2],n)}`,h:`${x[0]} (${G.TNAME[t]})`}};
const MODP=()=>{const x=R(PV);const n=Math.random()<.35;const m=R([['debe','deben','muss'],['puede','pueden','kann'],['tiene que','tienen que','muss'],['va a','van a','wird']]);return{q:fin(`${G.art.def[x[2]][n?1:0]} ${n?plw(x[1]):x[1]} ___ antes del lunes.`),a:`${n?m[1]:m[0]} ser ${ppA(x[0],x[2],n)}`,h:`${m[2]} + Passiv (${x[0]})`}};
const SEIMP=()=>{const k=Math.random()<.5;if(k){const x=R([['ayudar','a los ancianos'],['respetar','a los profesores'],['buscar','a los responsables'],['detener','a dos sospechosos'],['contratar','a nuevos empleados'],['premiar','a los mejores alumnos']]);return{q:`___ ${x[1]}. (man …)`,a:`se ${x[0]==='detener'?'detiene':conj('pres',x[0],2)}`,h:x[0]+' (Personen: Verb im Singular)'}}const x=R(PV);const n=Math.random()<.5;return{q:`___ ${n?plw(x[1]):G.art.ind[x[2]][0]+' '+x[1]}. (man …)`,a:`se ${conj('pres',x[0],n?5:2)}`,h:x[0]+' (Sachen: Verb passt sich an)'}};
const QUED=G.lines(`El problema ___ (resolver) en una hora. | quedó resuelto | quedar + Partizip
Dos personas ___ (herir) en el accidente. | resultaron heridas | resultar + Partizip
La reunión ___ (aplazar) hasta mañana. | quedó aplazada | quedar + Partizip
Los niños ___ (sorprender) con el regalo. | quedaron sorprendidos | quedar + Partizip
El coche ___ (destrozar). | quedó destrozado | quedar + Partizip
Tres casas ___ (dañar) por la tormenta. | resultaron dañadas | resultar + Partizip
La tienda ___ (cerrar) por vacaciones. | está cerrada | estar + Partizip
El asunto ___ (decidir). | está decidido | estar + Partizip
La carta ya ___ (enviar). | está enviada | estar + Partizip
Los resultados ___ (publicar) mañana. | serán publicados | ser + Partizip (Futur)
Las obras ___ (terminar) el año pasado. | fueron terminadas/se terminaron | Passiv (Indefinido)
El edificio ___ (renovar) desde 2020. | ha sido renovado/se ha renovado | Passiv (Perfecto)`);
tp('b2-pasivas','Passivformen',`<ul><li><b>ser + Partizip</b> in allen Zeiten (Partizip angeglichen): <i>La ley fue aprobada. El informe será publicado. Ha sido elegida.</i></li>
<li>Mit Modalverb: <i>Debe ser revisado. Va a ser construido.</i></li>
<li><b>se pasiva</b> (Sachen, Verb passt sich an): <i>Se venden coches.</i> <b>se impersonal</b> (Personen mit a, Verb immer Singular): <i>Se ayuda a los ancianos.</i></li>
<li><b>estar / quedar / resultar + Partizip</b> für Ergebnis und Zustand: <i>quedó resuelto, resultaron heridos</i>.</li></ul>`,[
 {t:'Präsens',d:'es/son + Partizip.',g:pasT('pres')},
 {t:'Indefinido',d:'fue/fueron + Partizip.',g:pasT('indef')},
 {t:'Perfecto',d:'ha sido/han sido + Partizip.',g:pasT('perf')},
 {t:'Futur',d:'será/serán + Partizip.',g:pasT('fut')},
 {t:'Pluscuamperfecto',d:'había sido + Partizip.',g:pasT('plus')},
 {t:'Mit Modalverb',d:'debe ser revisado …',g:MODP},
 {t:'se pasiva oder se impersonal',d:'Sachen: Verb angepasst. Personen mit a: Singular.',g:SEIMP},
 {t:'estar, quedar, resultar',d:'Ergebnis und Zustand.',g:()=>{const[q,a,h]=G.tpl(R(QUED)).split(' | ');return{q,a,h}}},
 {t:'Aktiv → Passiv',d:'Schreibe die Passivform (ser + Partizip, gleiche Zeit).',g:()=>{const x=R(PV);const n=Math.random()<.35;const t=R(['pres','indef','perf','fut']);const art=G.art.def[x[2]][n?1:0];const w=n?plw(x[1]):x[1];return{q:fin(`El gobierno ${conj(t,x[0],2)} ${/alcaldesa/.test(x[1])?'a ':''}${art} ${w}. → ${cap(art)} ${w} ___ por el gobierno.`),a:`${conj(t,'ser',n?5:2)} ${ppA(x[0],x[2],n)}`,h:G.TNAME[t]}}},
 {t:'Gemischte Übung',d:'Alles zum Passiv.',g:()=>null}]);mix(last());

/* 9 Nominalisierung */
const NOM=G.lines(`llegar|la llegada
salir|la salida
entrar|la entrada
decidir|la decisión
construir|la construcción
explicar|la explicación
organizar|la organización
reunir|la reunión
crecer|el crecimiento
conocer|el conocimiento
pensar|el pensamiento
nacer|el nacimiento
morir|la muerte
vender|la venta
comprar|la compra
pagar|el pago
cambiar|el cambio
crear|la creación
producir|la producción
mejorar|la mejora
aumentar|el aumento
reducir|la reducción
desarrollar|el desarrollo
elegir|la elección
descubrir|el descubrimiento
investigar|la investigación
analizar|el análisis
resolver|la resolución
proteger|la protección
preparar|la preparación
publicar|la publicación
ayudar|la ayuda
volver|la vuelta
llamar|la llamada
mirar|la mirada
caer|la caída
perder|la pérdida
destruir|la destrucción
sufrir|el sufrimiento
tratar|el tratamiento
funcionar|el funcionamiento
crecer|el crecimiento
comer|la comida
beber|la bebida
dormir|el sueño
vivir|la vida
viajar|el viaje
aprender|el aprendizaje
traducir|la traducción
discutir|la discusión`).map(l=>l.split('|'));
const NADJ=G.lines(`bello|la belleza
triste|la tristeza
pobre|la pobreza
rico|la riqueza
alto|la altura
ancho|la anchura
libre|la libertad
feliz|la felicidad
fácil|la facilidad
difícil|la dificultad
real|la realidad
seguro|la seguridad
amable|la amabilidad
grande|la grandeza
limpio|la limpieza
lento|la lentitud
joven|la juventud
viejo|la vejez
sincero|la sinceridad
tranquilo|la tranquilidad
curioso|la curiosidad
caliente|el calor
frío|el frío
oscuro|la oscuridad
débil|la debilidad
fuerte|la fuerza
largo|la longitud
justo|la justicia
honesto|la honestidad
dulce|la dulzura`).map(l=>l.split('|'));
const byEnd=re=>NOM.filter(x=>re.test(x[1]));
tp('b2-nominal','Nominalisierung',`<p>Im formellen Stil werden Verben und Adjektive oft zu Nomen:</p>
<ul><li>Verb → Nomen: <b>-ción/-sión</b> (<i>decidir → la decisión</i>), <b>-miento</b> (<i>crecer → el crecimiento</i>), <b>-ada/-ida</b> (<i>llegar → la llegada, salir → la salida</i>), ohne Endung (<i>cambiar → el cambio, pagar → el pago</i>).</li>
<li>Adjektiv → Nomen: <b>-dad, -eza, -ura, -tud</b> (<i>feliz → la felicidad, triste → la tristeza, alto → la altura</i>).</li>
<li><b>lo + Adjektiv</b> = das …e: <i>lo bueno, lo importante</i>. <b>el + Infinitiv</b>: <i>el fumar, el comer bien</i>.</li>
<li>Satz → Nominalgruppe: <i>Cuando llegó el tren → a la llegada del tren</i>.</li></ul>`,[
 {t:'-ción, -sión',d:'Schreibe das Nomen mit Artikel.',g:()=>{const x=R(byEnd(/(ción|sión)$/));return{q:`${x[0]} → ___`,a:x[1],h:'Nomen mit Artikel'}}},
 {t:'-miento',d:'Schreibe das Nomen mit Artikel.',g:()=>{const x=R(byEnd(/miento$|ento$/));return{q:`${x[0]} → ___`,a:x[1],h:'Nomen mit Artikel'}}},
 {t:'-ada, -ida und kurze Nomen',d:'Schreibe das Nomen mit Artikel.',g:()=>{const x=R(NOM.filter(y=>!/(ción|sión|miento)$/.test(y[1])));return{q:`${x[0]} → ___`,a:x[1],h:'Nomen mit Artikel'}}},
 {t:'Adjektiv → Nomen',d:'-dad, -eza, -ura, -tud …',g:()=>{const x=R(NADJ);return{q:`${x[0]} → ___`,a:x[1],h:'Nomen mit Artikel'}}},
 {t:'lo + Adjektiv',d:'das …e = lo + Adjektiv (männlich Singular).',g:()=>{const a=R(['bueno','malo','importante','mejor','peor','difícil','interesante','raro','curioso','triste','único','esencial','fundamental','divertido','extraño']);const t=R(['es que no tenemos tiempo.','de este trabajo es el horario.','es llegar a tiempo.','fue el final.','es que nadie lo sabe.','de vivir aquí es el clima.']);const DE={bueno:'Gute',malo:'Schlechte',importante:'Wichtige',mejor:'Beste',peor:'Schlimmste',difícil:'Schwierige',interesante:'Interessante',raro:'Seltsame',curioso:'Kuriose',triste:'Traurige',único:'Einzige',esencial:'Wesentliche',fundamental:'Grundlegende',divertido:'Lustige',extraño:'Merkwürdige'};return{q:`(das ${DE[a]}) ___ ${t}`,a:'Lo '+a,h:'lo + Adjektiv'}}},
 {t:'el + Infinitiv',d:'Der Infinitiv als Nomen.',g:()=>{const v=R(['fumar','comer bien','hacer deporte','leer','viajar','dormir poco','trabajar de noche','beber alcohol','estudiar idiomas','caminar']);const t=R(['es bueno para la salud.','es malo para la salud.','me relaja.','cansa mucho.','está de moda.']);return{q:`___ ${t} (${v})`,a:'El '+v,h:'el + Infinitiv'}}},
 {t:'Satz → Nominalgruppe',d:'Ersetze das Verb durch das Nomen (mit Artikel).',g:()=>{const x=R(NOMS).split('|');return{q:`Cuando ${x[1]} ${x[3].replace(/^del /,'el ').replace(/^de gobierno$/,'el gobierno').replace(/^de /,'')}, ${x[4]}. → ${R(['Tras','Después de','Con'])} ___ ${x[3]}, ${x[4]}.`.replace(' de el ',' del '),a:x[2],h:x[0]}}},
 {t:'Nomen → Verb',d:'Schreibe den Infinitiv.',g:()=>{const x=R(NOM);return{q:`${x[1]} → ___`,a:x[0],h:'Infinitiv'}}},
 {t:'Nomen → Adjektiv',d:'Schreibe das Adjektiv (männlich Singular).',g:()=>{const x=R(NADJ);return{q:`${x[1]} → ___`,a:x[0],h:'Adjektiv'}}},
 {t:'Gemischte Übung',d:'Alles zur Nominalisierung.',g:()=>null}]);mix(last());

/* 10 Partizip- und Gerundialkonstruktionen */
const ABS=()=>{const x=R(PV);const n=Math.random()<.35;const w=n?plw(x[1]):x[1];return{q:fin(`___ ${G.art.def[x[2]][n?1:0]} ${w}, ${R(['todos se fueron a casa','empezó la fiesta','nadie dijo nada','hubo un debate'])}.`),a:cap(ppA(x[0],x[2],n)),h:`${x[0]} (Partizip, angeglichen)`}};
const PERI=G.lines(`(weiterhin) Sigue ___ (llover). | lloviendo
(seit … Jahren) Llevo tres años ___ (estudiar) español. | estudiando
(allmählich) La situación va ___ (mejorar). | mejorando
(ständig, umgangssprachlich) Anda ___ (quejarse) de todo. | quejándose
(am Ende) Acabó ___ (aceptar) la oferta. | aceptando
(immer noch nicht) Sigo sin ___ (entender). | entender
(gerade getan) Acabo de ___ (llegar). | llegar
(wieder) Volvió a ___ (llamar). | llamar
(aufhören) Dejó de ___ (fumar). | fumar
(anfangen) Se puso a ___ (llorar). | llorar
(seit … Stunden) Llevamos dos horas ___ (esperar). | esperando
(nach und nach) Fueron ___ (llegar) los invitados. | llegando
(kommen und) Viene ___ (decir) lo mismo desde hace años. | diciendo
(gerade dabei) Estaba ___ (cocinar) cuando llamaste. | cocinando
(pflegen) Suelo ___ (levantarse) temprano. | levantarme
(ungefähr) Debe de ___ (ser) muy tarde. | ser
(müssen) Tengo que ___ (irse). | irme
(schließlich) Terminó ___ (vender) la casa. | vendiendo
(zum ersten Mal) Llegó a ___ (ser) director. | ser
(beinahe) Estuve a punto de ___ (caerse). | caerme`);
tp('b2-partger','Partizip- und Gerundialkonstruktionen',`<ul><li><b>Absolutes Partizip</b> (formell), angeglichen: <i>Terminada la reunión, nos fuimos. Firmados los contratos, …</i></li>
<li><b>Gerundium</b> für Art und Weise, Grund, Bedingung, Gleichzeitigkeit: <i>Estudiando mucho, aprobarás. Saliendo de casa, vi a Ana.</i></li>
<li><b>al + Infinitiv</b> = als/beim: <i>Al llegar, llamé.</i></li>
<li>Verbalperiphrasen: <i>seguir + Ger.</i> (weiterhin), <i>llevar + Zeit + Ger.</i> (seit), <i>ir + Ger.</i> (allmählich), <i>andar + Ger.</i> (ständig), <i>acabar + Ger.</i> (schließlich), <i>seguir sin + Inf.</i>, <i>acabar de / volver a / dejar de / ponerse a + Inf.</i></li></ul>`,[
 {t:'Absolutes Partizip',d:'Partizip am Satzanfang, angeglichen.',g:ABS},
 {t:'Gerundium: Art und Weise',d:'Wie? → Gerundium.',g:()=>{const v=R(ACT);const[p,s]=G.subj();return{q:fin(`${s} ${R(['aprende','se relaja','gana dinero','se divierte','pasa el día'])} ___ ${v.c}.`).replace(/^(Yo|Tú|Nosotros|Nosotras|Vosotros|Vosotras|Ellos|Ellas|Ustedes|Mis padres|Mis amigos|Los niños|Las vecinas|Los estudiantes|Mis hermanos|Ana y Pedro) (aprende|se relaja|gana dinero|se divierte|pasa el día)/,'Uno $2'),a:G.T.ger(v.i),h:v.i}}},
 {t:'Gerundium: Bedingung',d:'Wenn man … → Gerundium.',g:()=>{const v=R(ACT);return{q:fin(`___ ${v.c}, ${R(['aprobarás','te sentirás mejor','lo conseguirás','todo irá bien'])}.`),a:cap(G.T.ger(v.i)),h:v.i+' (wenn du …)'}}},
 {t:'al + Infinitiv',d:'Als/beim … → al + Infinitiv.',g:()=>{const v=R(ACT);return{q:fin(`___ ${v.c}, ${R(['me di cuenta del error','sonó el teléfono','vi a Ana','empezó a llover'])}.`),a:'Al '+v.i,h:v.i+' (als …)'}}},
 {t:'llevar + Zeit + Gerundium',d:'seit … → llevar (konjugiert) + Zeit + Gerundium.',g:()=>{const v=R(ACT);const[p,s]=G.subj();const t=R(['dos años','tres meses','una hora','mucho tiempo','toda la tarde']);return{q:fin(`${s} ___ ${v.c}. (seit ${t})`),a:`${conj('pres','llevar',p)} ${t} ${G.T.ger(v.i)}`,h:v.i}}},
 {t:'seguir, ir, andar + Gerundium',d:'Setze Hilfsverb + Gerundium ein.',g:()=>{const v=R(ACT);const[p,s]=G.subj();const x=R([['seguir','weiterhin'],['ir','allmählich'],['andar','ständig']]);return{q:fin(`${s} ___ ${v.c}. (${x[1]})`),a:`${conj('pres',x[0],p)} ${G.T.ger(v.i)}`,h:x[0]+' + '+v.i}}},
 {t:'Periphrasen gemischt',d:'Setze die passende Form ein.',g:()=>{const[q,a]=G.tpl(R(PERI)).split(' | ');return{q,a,h:'Infinitiv oder Gerundium?'}}},
 {t:'seguir sin + Infinitiv',d:'immer noch nicht → seguir sin + Infinitiv.',g:()=>{const v=R(A);const[p,s]=G.subj();return{q:fin(`${s} ___ ${v.c}. (immer noch nicht)`),a:`${conj('pres','seguir',p)} sin ${v.i}`,h:v.i}}},
 {t:'Satz → Gerundium',d:'Ersetze "mientras + Verb" durch das Gerundium.',g:()=>{const v=R(ACT);return{q:fin(`Mientras ${conj('imperf',v.i,0)} ${v.c}, pensé en ti. → ___ ${v.c}, pensé en ti.`),a:cap(G.T.ger(v.i)),h:v.i}}},
 {t:'Gemischte Übung',d:'Alles zu Partizip und Gerundium.',g:()=>null}]);mix(last());

const NOMS=G.lines(`llegar|llegó|la llegada|del tren|subimos
construir|se construyó|la construcción|del puente|el tráfico mejoró
elegir|se eligió|la elección|del presidente|hubo protestas
publicar|se publicó|la publicación|del informe|hubo un debate
descubrir|se descubrió|el descubrimiento|de la vacuna|todo cambió
cerrar|se cerró|el cierre|de la fábrica|muchos perdieron su trabajo
salir|salió|la salida|del sol|empezamos a caminar
firmar|se firmó|la firma|del contrato|empezamos a trabajar
aprobar|se aprobó|la aprobación|de la ley|todo fue más fácil
nacer|nació|el nacimiento|de su hija|se mudaron
morir|murió|la muerte|del rey|hubo elecciones
vender|se vendió|la venta|de la casa|nos mudamos
presentar|se presentó|la presentación|del proyecto|hubo preguntas
destruir|se destruyó|la destrucción|del edificio|construyeron un parque
analizar|se analizaron|el análisis|de los datos|cambiamos el plan
crecer|creció|el crecimiento|de la ciudad|faltaron viviendas
reunir|se reunió|la reunión|del equipo|todos se fueron a casa
renovar|se renovó|la renovación|del museo|vinieron más turistas
cambiar|cambió|el cambio|de gobierno|subieron los impuestos
volver|volvió|la vuelta|de los niños|la casa estaba llena
abrir|se abrió|la apertura|de la tienda|hubo mucha gente
mejorar|mejoró|la mejora|del servicio|los clientes estaban contentos
traducir|se tradujo|la traducción|del libro|se vendieron más ejemplares
detener|se detuvo|la detención|del ladrón|el barrio estaba más tranquilo`);
/* 11 Komplexe Relativsätze */
const RN2=()=>{const n=Math.random()<.5?N():NP();const pl=G.plural(n.w)&&Math.random()<.35;return{n,pl,w:pl?G.plural(n.w):n.w,art:G.art.def[n.g][pl?1:0]}};
const cual=(g,pl)=>(g==='f'?(pl?'las cuales':'la cual'):(pl?'los cuales':'el cual'));
const CUALB=G.lines(`{El proyecto|El método|El sistema}, gracias a ___ {ahorramos tiempo|ganamos el premio}, {funciona muy bien|es nuevo}. | el cual/el que
{La empresa|La organización}, para ___ {trabajo desde 2015|trabajé diez años}, {tiene problemas|está creciendo}. | la cual/la que
{Los documentos|Los permisos}, sin ___ {no podemos viajar|no se puede firmar}, {llegan mañana|están en la oficina}. | los cuales/los que
{Las razones|Las causas} por ___ {se fue|dimitió} {siguen sin estar claras|no son conocidas}. | las cuales/las que
{La mesa|La silla} debajo de ___ {encontré el gato|estaba la llave} es {antigua|de mi abuela}. | la cual
{El edificio|El hotel} delante de ___ {quedamos|nos vimos} {es muy famoso|está en el centro}. | el cual
{Los árboles|Los muros} detrás de ___ {se escondieron los niños|aparcamos el coche} son {muy altos|antiguos}. | los cuales
{Las montañas|Las colinas} entre ___ {está el pueblo|pasa el río} son {preciosas|muy altas}. | las cuales
{El tema|El asunto} sobre ___ {discutimos ayer|escribí el artículo} {es complicado|es importante}. | el cual/el que
{La reunión|La conferencia}, durante ___ {nadie habló|se tomaron decisiones}, {duró tres horas|fue muy larga}. | la cual
{Los motivos|Los argumentos} a pesar de ___ {lo hizo|aceptó la oferta} {no me convencen|son débiles}. | los cuales
{Las normas|Las leyes} según ___ {actuamos|trabajamos} {son nuevas|cambiaron el año pasado}. | las cuales/las que
{El puente|El camino} por ___ {pasamos cada día|se llega al pueblo} {está en obras|es muy estrecho}. | el cual/el que
{La herramienta|La máquina} con ___ {reparo el coche|trabajamos} {es alemana|es muy cara}. | la cual/la que`);
const CUAL=G.bt(CUALB.join('\n'),{h:'el/la cual …'});
const LOCUAL=G.lines(`No vino a la fiesta, ___ me sorprendió. | lo cual/lo que
Perdió el trabajo, por ___ tuvo que mudarse. | lo cual/lo que
Llegó tarde otra vez, ___ enfadó al jefe. | lo cual/lo que
Aprobó todos los exámenes, con ___ consiguió la beca. | lo cual/lo que
Habla cinco idiomas, ___ le ayuda en su trabajo. | lo cual/lo que
Se olvidó de llamar, ___ no es normal en él. | lo cual/lo que
Ganamos el partido, tras ___ lo celebramos. | lo cual/lo que
El tren se retrasó, a causa de ___ perdimos el vuelo. | lo cual/lo que
Nos invitó a cenar, ___ le agradecimos mucho. | lo cual/lo que
Dijo que no, ante ___ no supe qué responder. | lo cual/lo que`);
const CUANTO=G.lines(`Te daré todo ___ necesites. | cuanto/lo que | alles, was
Hizo ___ pudo. | cuanto/lo que | alles, was
Leí ___ libros encontré. | cuantos/todos los | alle … die
Compró ___ revistas vio. | cuantas/todas las | alle … die
___ más estudias, más aprendes. | Cuanto | je … desto
___ antes, mejor. | Cuanto | je früher, desto besser
___ menos hables, mejor. | Cuanto | je weniger
Invitó a ___ amigos tenía. | cuantos/todos los | alle … die
___ más lo pienso, menos lo entiendo. | Cuanto | je mehr
Probó ___ comida había en la mesa. | cuanta/toda la | alles … was
Agradezco ___ has hecho por mí. | cuanto/lo que/todo lo que | alles, was
___ mayor es uno, más sabe. | Cuanto | je älter`);
const QUIENS=G.lines(`___ mucho abarca, poco aprieta. | Quien | wer
___ quiera venir, que venga. | Quien/El que | wer
___ lo sepa, que levante la mano. | Quien/El que | wer
No hay ___ lo entienda. | quien | niemanden, der
Fue mi hermana ___ me lo dijo. | quien/la que | die (Hervorhebung)
___ avisa no es traidor. | Quien | wer
Busco a alguien con ___ hablar. | quien | mit dem
Fueron ellos ___ ganaron. | quienes/los que | die (Pl.)
___ ríe el último ríe mejor. | Quien | wer
No tengo a ___ preguntar. | quien | niemanden`);
const POSS=[['padre','m',0,'es médico'],['madre','f',0,'es profesora'],['hijos','m',1,'estudian en Alemania'],['hijas','f',1,'viven en Madrid'],['hermano','m',0,'trabaja conmigo'],['hermanas','f',1,'hablan cuatro idiomas'],['casa','f',0,'está junto al mar'],['coche','m',0,'es muy rápido'],['perros','m',1,'ladran toda la noche'],['abuela','f',0,'tiene cien años'],['libros','m',1,'son muy famosos'],['canciones','f',1,'escucho a menudo']];
const FORMR=[['empresa','f',0,'para','trabajo'],['proyecto','m',0,'en','trabajamos'],['amigos','m',1,'con','viajo'],['razones','f',1,'por','me fui'],['problema','m',0,'sobre','hablamos'],['ciudad','f',0,'en','vivo'],['personas','f',1,'con','trabajo'],['método','m',0,'con','aprendí'],['documentos','m',1,'sin','no podemos firmar'],['llave','f',0,'sin','no puedo entrar'],['motivo','m',0,'por','lo hice'],['ideas','f',1,'sobre','discutimos'],['mesa','f',0,'sobre','dejé las llaves'],['puente','m',0,'por','pasamos'],['temas','m',1,'sobre','escribo'],['amigo','m',0,'para','compré el regalo'],['montañas','f',1,'entre','está el pueblo'],['libros','m',1,'con','estudio'],['ventana','f',0,'por','entra el sol'],['equipo','m',0,'con','juego'],['vecinas','f',1,'con','hablo a menudo'],['ordenador','m',0,'con','trabajo']];
const OWN=['Tengo un amigo','Conozco a una chica','Tenemos un vecino','Hablé con una señora','Es un compañero'];
const cuyoF=(n,pl)=>'cuy'+(n.g==='f'?'a':'o')+(pl?'s':'');
tp('b2-relkomplex','Komplexe Relativsätze: el cual, lo cual, cuanto, cuyo',`<ul><li><b>el cual, la cual, los cuales, las cuales</b>: formell, besonders nach längeren Präpositionen und in eingeschobenen Sätzen: <i>la empresa para la cual trabajo, el motivo por el cual …</i></li>
<li><b>lo cual / lo que</b> bezieht sich auf den ganzen vorigen Satz: <i>No vino, lo cual me sorprendió.</i></li>
<li><b>cuanto/cuanta/cuantos/cuantas</b> = alles, was / alle, die: <i>Hizo cuanto pudo.</i> <i>Cuanto más …, más …</i> = je mehr, desto mehr.</li>
<li><b>cuyo</b> richtet sich nach dem Besitz: <i>el autor cuyas novelas leí</i>.</li>
<li><b>quien</b> ohne Bezugswort = wer: <i>Quien busca, encuentra.</i></li></ul>`,[
 {t:'el cual, la cual …',d:'Nach Präposition: Artikel + cual(es) (oder + que).',g:CUAL},
 {t:'lo cual',d:'Bezug auf den ganzen Satz.',g:G.bt(LOCUAL.join('\n'))},
 {t:'cuanto, cuantos …',d:'alles, was / je … desto',g:G.bt(CUANTO.join('\n'))},
 {t:'cuyo, cuya, cuyos, cuyas',d:'Angleichung an den Besitz.',g:()=>{const x=R(POSS);return{q:`${R(OWN)} ___ ${x[0]} ${x[3]}.`,a:cuyoF({g:x[1]},x[2]),h:x[0]}}},
 {t:'quien ohne Bezugswort',d:'Sprichwörter und Verallgemeinerungen.',g:G.bt(QUIENS.join('\n'))},
 {t:'Formell umformulieren',d:'Ersetze "art + que" nach der Präposition durch "el cual" usw.',g:()=>{const x=R(FORMR);const art={m:['el','los'],f:['la','las']}[x[1]][x[2]];return{q:fin(`${art} ${x[0]} ${x[3]} ${art} que ${x[4]} → ${art} ${x[0]} ${x[3]} ___`),a:cual(x[1],x[2]),h:'formell'}}},
 {t:'Präposition + quien / el cual',d:'Personen: quien(es) oder el/la cual.',g:()=>{const x=R([['El abogado','m',0],['La doctora','f',0],['Los socios','m',1],['Las profesoras','f',1]]);const p=R(['con','para','según','gracias a','sin']);return{q:`${x[0]}, ${p} ___ ${R(['trabajé años','todo fue posible','no habríamos ganado'])}, ${x[2]?'se jubilan':'se jubila'} mañana.`,a:`${x[2]?'quienes':'quien'}/${cual(x[1],x[2])}`,h:'Person'}}},
 {t:'cuanto más …, más …',d:'je … desto',g:()=>{const x=R([['estudio','sé'],['trabajas','ganas'],['duermo','descanso'],['lees','aprendes'],['corres','te cansas'],['practicas','mejoras'],['esperas','te pones nervioso'],['comes','engordas']]);const k=Math.random()<.5;return k?{q:`___ más ${x[0]}, más ${x[1]}.`,a:'Cuanto',h:'je mehr'}:{q:`Cuanto más ${x[0]}, ___ ${x[1]}.`,a:'más',h:'desto mehr'}}},
 {t:'Fehler verbessern',d:'Das Pronomen in [Klammern] ist falsch.',g:()=>{const k=RN(0,2);if(k===0){const x=R(FORMR);const art={m:['el','los'],f:['la','las']}[x[1]][x[2]];const r=cual(x[1],x[2]);const w=R(['el cual','la cual','los cuales','las cuales'].filter(c=>c!==r));return{q:fin(`${art} ${x[0]} ${x[3]} [${w}] ${x[4]}`)+' → richtig: ___',a:r,h:x[0]}}if(k===1){const t=R(LOCUAL).split(' | ');return{q:t[0].replace('___','[que]')+' → richtig: ___',a:t[1],h:'ganzer Satz'}}const x=R(POSS);const r=cuyoF({g:x[1]},x[2]);const w=R(['cuyo','cuya','cuyos','cuyas'].filter(c=>c!==r));return{q:`${R(OWN)} [${w}] ${x[0]} ${x[3]}. → richtig: ___`,a:r,h:x[0]}}},
 {t:'Gemischte Übung',d:'Alles zu komplexen Relativsätzen.',g:()=>null}]);mix(last());

/* 12 Konnektoren */
const KB=G.lines(`(trotzdem, formell) La empresa tuvo pérdidas; ___, pagó los sueldos. | no obstante/sin embargo/aun así
(folglich) No cumplió las normas y, ___, fue sancionado. | por consiguiente/en consecuencia/por lo tanto
(trotz) ___ la lluvia, salimos. | A pesar de/Pese a
(obwohl) ___ llovía, salimos. | A pesar de que/Pese a que/Aunque
(da ja) ___ no hay más preguntas, terminamos. | Puesto que/Dado que/Ya que
(bezüglich) ___ el precio, hablaremos mañana. | En cuanto a/Con respecto a/Respecto a
(einerseits) ___, es caro; por otro, es muy bueno. | Por un lado
(erstens) ___, quiero agradecerles su presencia. | En primer lugar
(schließlich) ___, me gustaría añadir algo. | Por último/Finalmente
(zusammenfassend) ___, el proyecto ha sido un éxito. | En resumen/En definitiva/En conclusión
(mehr noch) Es buena idea. ___, es la única solución. | Es más
(sogar) ___ los niños lo entendieron. | Incluso/Hasta
(deshalb + Subj.) No ha estudiado; ___ suspenda. | de ahí que
(also, formell) ___, la propuesta queda aprobada. | Así pues/Por lo tanto
(dennoch) Sabía que era difícil. ___, lo intentó. | Aun así/No obstante
(im Gegenteil) No es aburrido; ___, es fascinante. | al contrario/por el contrario
(das heißt) Llegará el 5, ___, el próximo lunes. | es decir/o sea
(zum Beispiel) Hay frutas tropicales, ___, el mango. | por ejemplo/como
(außerdem, formell) El hotel es cómodo; ___, está bien situado. | además/asimismo
(in Wirklichkeit) Parece fácil; ___, es complicado. | en realidad
(auf jeden Fall) ___, te llamaré mañana. | En cualquier caso/De todos modos
(anstatt) ___ quejarte, haz algo. | En vez de/En lugar de
(abgesehen von) ___ eso, todo está bien. | Aparte de/Salvo
(sobald) ___ tengamos los datos, os informaremos. | En cuanto/Tan pronto como
(es sei denn) Saldremos, ___ llueva. | a menos que/a no ser que
(vorausgesetzt) Te lo presto ___ me lo devuelvas. | siempre que/con tal de que
(während hingegen) Yo trabajo, ___ tú descansas. | mientras que
(dank) ___ tu ayuda, terminamos a tiempo. | Gracias a
(wegen) ___ la huelga, no hay trenes. | Debido a/A causa de/Por
(somit) Se ha firmado el acuerdo; ___, termina el conflicto. | así/por tanto/con lo cual
(trotzdem, formell) {El examen era difícil|El viaje era caro|La situación era complicada}; ___, {lo conseguimos|seguimos adelante|no nos rendimos}. | no obstante/sin embargo/aun así
(trotz) ___ {el frío|el ruido|los problemas|su edad|la crisis}, {seguimos trabajando|todo salió bien|nadie se quejó}. | A pesar de/Pese a
(obwohl) ___ {estaba cansado|no tenía dinero|hacía mal tiempo|era tarde}, {fue a la fiesta|siguió estudiando|salió a correr}. | A pesar de que/Pese a que/Aunque
(während hingegen) {Mi hermano es alto|Yo prefiero el mar|En el norte llueve mucho}, ___ {yo soy bajo|mi pareja prefiere la montaña|en el sur hace sol}. | mientras que/en cambio
(im Gegenteil) {No está triste|No fue un fracaso|No es caro}; ___, {está muy contento|fue un gran éxito|es bastante barato}. | al contrario/por el contrario
(folglich) {No pagó la factura|Perdió el tren|Llovió todo el día} y, ___, {le cortaron la luz|llegó tarde|se canceló el partido}. | por consiguiente/en consecuencia/por lo tanto
(da ja) ___ {no tienes tiempo|ya es tarde|nadie quiere venir|está lloviendo}, {lo haré yo|nos vamos a casa|cancelamos la cena}. | Puesto que/Dado que/Ya que
(wegen) ___ {la lluvia|la nieve|un accidente|una avería}, {el vuelo salió tarde|la carretera está cerrada|no hay clase}. | Debido a/A causa de/Por
(dank) ___ {tu ayuda|los médicos|este programa|mis padres}, {todo salió bien|pudimos terminar|aprendí mucho}. | Gracias a
(deshalb) {Estaba enfermo|No tenía coche|Era su cumpleaños}; ___ {no vino|fue en tren|le compramos flores}. | por eso/por ello/por lo tanto
(einerseits) ___, {el piso es pequeño|el trabajo es duro|la ciudad es ruidosa}; por otro, {es barato|pagan bien|hay mucha cultura}. | Por un lado
(andererseits) Por un lado, {quiero viajar|me gusta el campo}; ___, {no tengo dinero|trabajo en la ciudad}. | por otro/por otro lado
(erstens) ___, {quiero dar las gracias a todos|vamos a hablar del presupuesto|hay que analizar el problema}. | En primer lugar/Primero
(zweitens) ___, {hablaremos de los costes|presentaremos los resultados|veremos las soluciones}. | En segundo lugar
(zusammenfassend) ___, {fue un año difícil|los resultados son buenos|hay que cambiar el plan}. | En resumen/En definitiva/En conclusión
(bezüglich) ___ {tu pregunta|las vacaciones|el horario|el contrato}, {te contesto mañana|todavía no sé nada|hay cambios}. | En cuanto a/Con respecto a/Respecto a
(außerdem) {El piso es luminoso|La comida era buena|El curso es útil}; ___, {tiene terraza|el servicio fue rápido|es gratis}. | además/asimismo
(sogar) {Todos vinieron|Todo el mundo lo sabía}, ___ {mi abuela|el director|los vecinos}. | incluso/hasta
(das heißt) {Vuelvo en dos semanas|Trabajo a media jornada|Soy vegetariano}, ___, {el día 15|cuatro horas al día|no como carne}. | es decir/o sea
(zum Beispiel) {Me gustan los deportes de equipo|Hablo varios idiomas|Hay muchas ciudades bonitas}, ___, {el fútbol|el francés|Sevilla}. | por ejemplo/como
(in Wirklichkeit) {Parece tímido|Parece nuevo|Parece sencillo}; ___, {es muy abierto|tiene diez años|es muy difícil}. | en realidad
(auf jeden Fall) {No sé si podré ir|Quizás llegue tarde}; ___, {te llamo|te aviso|te escribo}. | en cualquier caso/de todos modos/de todas formas
(also, formell) ___, {se cierra la sesión|queda aprobado el presupuesto|se aplaza la reunión}. | Así pues/Por lo tanto/Por consiguiente`);
tp('b2-konnekt','Konnektoren (B2)',`<table><tr><td>Gegensatz</td><td>no obstante, sin embargo, aun así, a pesar de (que), pese a (que), en cambio, al contrario</td></tr>
<tr><td>Grund</td><td>puesto que, dado que, ya que, debido a, gracias a</td></tr>
<tr><td>Folge</td><td>por consiguiente, en consecuencia, por lo tanto, así pues, de ahí que (+ Subj.)</td></tr>
<tr><td>Gliederung</td><td>en primer lugar, por un lado … por otro, por último, en resumen, en definitiva</td></tr>
<tr><td>Ergänzung</td><td>además, asimismo, es más, incluso</td></tr>
<tr><td>Thema</td><td>en cuanto a, con respecto a</td></tr></table>
<p><i>a pesar de / pese a</i> + Nomen oder Infinitiv, <i>a pesar de que</i> + Satz.</p>`,[
 {t:'Gegensatz',d:'no obstante, a pesar de, aun así …',g:G.bt(KB.filter(l=>/trotz|obwohl|dennoch|Gegenteil|während hingegen|Wirklichkeit/.test(l)).join('\n'),{raw:true})},
 {t:'Grund und Folge',d:'puesto que, por consiguiente, de ahí que …',g:G.bt(KB.filter(l=>/folglich|da ja|deshalb|also|dank|wegen|somit/.test(l)).join('\n'),{raw:true})},
 {t:'Text gliedern',d:'en primer lugar, por un lado, en resumen …',g:G.bt(KB.filter(l=>/erstens|einerseits|schließlich|zusammenfassend|bezüglich/.test(l)).join('\n'),{raw:true})},
 {t:'Ergänzen und präzisieren',d:'además, es más, incluso, es decir …',g:G.bt(KB.filter(l=>/mehr noch|sogar|das heißt|zum Beispiel|außerdem|auf jeden Fall|anstatt|abgesehen/.test(l)).join('\n'),{raw:true})},
 {t:'a pesar de oder a pesar de que?',d:'+ Nomen/Infinitiv oder + Satz?',g:()=>{const k=Math.random()<.5;const N2=['la lluvia','el frío','sus problemas','la crisis','el ruido','su edad','estar cansado','no tener dinero'];const S=['llovía','hacía frío','tenía problemas','estaba cansado','no tenía dinero','era tarde'];return k?{q:`___ ${R(N2)}, ${R(['salimos','siguió trabajando','lo consiguió','fue a la fiesta'])}.`,a:'A pesar de/Pese a',h:'+ Nomen/Infinitiv'}:{q:`___ ${R(S)}, ${R(['salimos','siguió trabajando','lo consiguió','fue a la fiesta'])}.`,a:'A pesar de que/Pese a que/Aunque',h:'+ Satz'}}},
 {t:'de ahí que + Subjuntivo',d:'Konjugiere nach "de ahí que".',g:()=>{const v=R(A);const[p,s]=G.subj();return{q:fin(`${R(['No ha dormido','Ha trabajado mucho','Está enfermo','Hay mucho tráfico'])}; de ahí que ${s} ___ ${v.c}.`),a:conj('subj',v.i,p),h:v.i}}},
 {t:'Konnektor + Modus',d:'Indikativ oder Subjuntivo nach dem Konnektor?',g:()=>{const v=R(A);const[p,s]=G.subj();const x=R([['puesto que','pres'],['dado que','pres'],['ya que','pres'],['a menos que','subj'],['con tal de que','subj'],['siempre que (vorausgesetzt)','subj'],['de ahí que','subj'],['a pesar de que (Tatsache)','pres'],['en cuanto (Zukunft)','subj'],['mientras que (gegenüber)','pres']]);return{q:fin(`${x[0].replace(/ \(.*\)/,'')} ${s} ___ ${v.c}, …`)+(x[0].includes('(')?' '+x[0].match(/\(.*\)/)[0]:''),a:conj(x[1],v.i,p),h:v.i+(x[1]==='subj'?'':'')}}},
 {t:'Alle Konnektoren',d:'Der deutsche Hinweis steht in Klammern.',g:G.bt(KB.join('\n'),{raw:true})},
 {t:'Formell statt umgangssprachlich',d:'Ersetze durch einen formelleren Konnektor.',g:()=>{const x=R([['pero','sin embargo/no obstante'],['así que','por consiguiente/por lo tanto/en consecuencia'],['porque','puesto que/dado que/ya que'],['también','asimismo/además'],['sobre','en cuanto a/con respecto a'],['al final','finalmente/por último'],['o sea','es decir'],['aunque','a pesar de que/pese a que'],['por eso','por consiguiente/por ello'],['y encima','es más/además']]);return{q:`${x[0]} → ___`,a:x[1],h:'formell'}}},
 {t:'Gemischte Übung',d:'Alles zu Konnektoren.',g:()=>null}]);mix(last());

/* 13 Informationsstruktur */
const CLEFT=()=>{const x=R([['Ana','f',0],['Pedro','m',0],['mis padres','m',1],['mis hermanas','f',1],['yo','m',0],['tú','f',0],['el director','m',0],['las vecinas','f',1]]);const v=R(A);const past=Math.random()<.5;const ser=past?(x[1]&&x[2]?'Fueron':'Fue'):(x[2]?'Son':'Es');const serF=x[0]==='yo'?(past?'Fui':'Soy'):x[0]==='tú'?(past?'Fuiste':'Eres'):ser;const p={yo:0,tú:1}[x[0]]??(x[2]?5:2);const art=x[1]==='m'?(x[2]?'los':'el'):(x[2]?'las':'la');return{q:fin(`${serF} ${x[0]} ___ ${conj(past?'indef':'pres',v.i,p)} ${v.c}.`),a:`${x[2]?'quienes':'quien'}/${art} que`,h:'Hervorhebung der Person'}};
const FUE=()=>{const k=RN(0,2);const v=R(A);const[p,s]=G.subj();if(k===0){const t=R(['en 2010','ayer','el lunes','en verano','a las tres','hace un año']);return{q:fin(`Fue ${t} ___ ${s} ${conj('indef',v.i,p)} ${v.c}.`),a:'cuando',h:'Hervorhebung: Zeit'}}if(k===1){const t=R(['en Madrid','aquí','en esta calle','en casa de Ana','en el bar']);return{q:fin(`Fue ${t} ___ ${s} ${conj('indef',v.i,p)} ${v.c}.`),a:'donde',h:'Hervorhebung: Ort'}}const t=R(['así','con paciencia','de esta manera','por casualidad']);return{q:fin(`Fue ${t} ___ ${s} ${conj('indef',v.i,p)} ${v.c}.`),a:'como',h:'Hervorhebung: Art und Weise'}};
const LOQUE=()=>{const v=R(A);return{q:`___ necesito es ${v.i} ${v.c}.`.replace('necesito',R(['necesito','quiero','me gustaría','tengo que hacer','más me gusta'])),a:'Lo que',h:'Hervorhebung'}};
const NOES=()=>{const v=R(A),w=R(A);const[p,s]=G.subj();return{q:fin(`No es que ${s} ___ ${v.c}, sino que ${conj('pres',w.i,p)} ${w.c}.`),a:conj('subj',v.i,p),h:v.i+' (no es que + Subj.)'}};
const LOQPASA=G.lines(`___ pasa es que no tengo tiempo. | Lo que | Das Problem ist …
Lo que pasa ___ que estoy cansado. | es | ist
No es que no quiera, ___ que no puedo. | sino | sondern
___ que me preocupa es su salud. | Lo | das
Es ___ libro el que quiero. | este | dieses
A ___ le gusta es a mí. | quien | wem
___ me molesta es el ruido. | Lo que | was
Lo único que ___ es descansar. | quiero | will
Es aquí ___ vivo. | donde | wo
Fue entonces ___ lo entendí. | cuando | als
Es por eso ___ no vine. | por lo que/que | weshalb
Lo importante ___ participar. | es | ist
___ que hay que hacer es esperar. | Lo | das
No es que sea caro, ___ que no me gusta. | sino | sondern`);
tp('b2-infostruct','Informationsstruktur: Es … quien, lo que, no es que',`<ul><li><b>Spaltsätze</b> heben etwas hervor: <i>Es Ana quien lo dijo. Fue en 2010 cuando nos conocimos. Fue aquí donde … Fue así como …</i></li>
<li>Bei Personen: <i>quien(es)</i> oder <i>el/la/los/las que</i>. Das Verb von <i>ser</i> passt sich an: <i>Fueron ellos los que …, Fui yo quien …</i></li>
<li><b>Lo que …, es …</b>: <i>Lo que necesito es dormir.</i></li>
<li><b>No es que + Subjuntivo, sino que + Indikativ</b>: <i>No es que no quiera, sino que no puedo.</i></li>
<li><i>Lo que pasa es que …</i> = Das Problem ist, dass …</li></ul>`,[
 {t:'Es/Fue … quien / el que',d:'Person hervorheben.',g:CLEFT},
 {t:'Fue … cuando / donde / como',d:'Zeit, Ort, Art hervorheben.',g:FUE},
 {t:'Lo que … es …',d:'Setze "Lo que" ein.',g:LOQUE},
 {t:'No es que + Subjuntivo',d:'Setze den Subjuntivo ein.',g:NOES},
 {t:'Feste Strukturen',d:'Lo que pasa es que, no es que … sino que …',g:G.bt(LOQPASA.join('\n'))},
 {t:'Verb von ser anpassen',d:'Es/Son/Fue/Fueron …?',g:()=>{const x=R([['mis padres',1],['Ana',0],['los niños',1],['el jefe',0],['mis amigas',1],['tu hermano',0]]);const past=Math.random()<.5;return{q:fin(`___ ${x[0]} quien${x[1]?'es':''} ${past?'lo dijeron':'lo dicen'}.`.replace(/lo dijeron$/,x[1]?'lo dijeron':'lo dijo').replace(/lo dicen$/,x[1]?'lo dicen':'lo dice')),a:past?(x[1]?'Fueron':'Fue'):(x[1]?'Son':'Es'),h:past?'Vergangenheit':'Gegenwart'}}},
 {t:'Satz umformen',d:'Hebe den Teil in Klammern hervor: Es/Fue + … + Relativwort.',g:()=>{const v=R(A);const[p,s]=G.subj();const t=R(['ayer','en Madrid','el lunes']);const rel=t==='en Madrid'?'donde':'cuando';return{q:fin(`${s} ${conj('indef',v.i,p)} ${v.c} ${t}. → Fue ${t} ___ ${s} ${conj('indef',v.i,p)} ${v.c}.`),a:rel,h:'Hervorhebung'}}},
 {t:'Lo único que / lo importante',d:'Setze das passende Wort ein.',g:()=>{const x=R([['___ único que quiero es dormir.','Lo'],['Lo importante ___ estar juntos.','es'],['___ mejor de todo fue la comida.','Lo'],['Lo peor ___ que nadie avisó.','fue'],['___ más difícil es empezar.','Lo'],['Lo que más me gusta ___ la gente.','es'],['Lo que más me gustan ___ las playas.','son'],['Lo que necesito ___ unas vacaciones.','son'],['___ curioso es que nadie lo vio.','Lo'],['Lo que quiero ___ tiempo.','es']]);return{q:x[0],a:x[1],h:'lo + …'}}},
 {t:'Mit Pronomen hervorheben',d:'Fui yo / Fuiste tú … : passendes ser.',g:()=>{const x=R([['yo','Fui','Soy'],['tú','Fuiste','Eres'],['nosotros','Fuimos','Somos'],['vosotros','Fuisteis','Sois'],['ellos','Fueron','Son']]);const past=Math.random()<.5;return{q:`___ ${x[0]} ${x[0]==='yo'||x[0]==='tú'?'quien':'quienes'} ${past?'lo hizo':'lo hace'}.`.replace(/(quienes) lo hizo/,'$1 lo hicieron').replace(/(quienes) lo hace/,'$1 lo hacen'),a:past?x[1]:x[2],h:past?'Vergangenheit':'Gegenwart'}}},
 {t:'Gemischte Übung',d:'Alles zur Informationsstruktur.',g:()=>null}]);mix(last());

/* 14 Stilistische Wortstellung */
const OV=[['libro','m','leer'],['carta','f','escribir'],['cena','f','preparar'],['coche','m','comprar'],['puerta','f','abrir'],['pastel','m','hacer'],['película','f','ver'],['regalo','m','traer'],['ventana','f','cerrar'],['café','m','tomar'],['casa','f','vender'],['canción','f','cantar'],['vaso','m','romper'],['dinero','m','perder'],['cuenta','f','pagar'],['cuadro','m','pintar'],['cocina','f','limpiar'],['camisa','f','lavar'],['llave','f','buscar'],['móvil','m','encontrar'],['mensaje','m','escribir'],['sopa','f','cocinar'],['problema','m','explicar'],['pregunta','f','repetir'],['ropa','f','lavar'],['pan','m','comprar'],['flor','f','regalar'],['periódico','m','leer'],['tarta','f','hacer'],['informe','m','terminar']].filter(x=>VB[x[2]]);
const OVP=()=>{const x=R(OV);const pl=x[0]!=='ropa'&&x[0]!=='dinero'&&!!G.plural(x[0])&&Math.random()<.4;const n={w:pl?G.plural(x[0]):x[0],g:x[1]};return{w:n.w,g:x[1],pl,v:x[2],art:G.art.def[x[1]][pl?1:0],pr:(x[1]==='f'?'la':'lo')+(pl?'s':'')}};
const TOPIC=()=>{const x=OVP();const[p,s]=G.subj();return{q:fin(`${x.art} ${x.w} ___ ${conj('indef',x.v,p)} ${s}.`),a:x.pr,h:'Objekt vorangestellt → Pronomen'}};
const TOPIC_IO=()=>{const x=R([['A mi madre','le'],['A los niños','les'],['A Pedro','le'],['A mis amigas','les'],['A la profesora','le'],['A ti','te'],['A mí','me'],['A nosotros','nos']]);const v=R(['regalé un libro','di las gracias','escribí una carta','conté la verdad','mandé un mensaje','expliqué el problema']);return{q:`${x[0]} ___ ${v}.`.replace(/ (regalé|di|escribí|conté|mandé|expliqué)/,m=>' '+(x[1]==='me'?{' regalé':'regalaron',' di':'dieron',' escribí':'escribieron',' conté':'contaron',' mandé':'mandaron',' expliqué':'explicaron'}[m]:m.trim())),a:x[1],h:'indirektes Objekt vorne → Pronomen'}};
const ADJPOS=G.lines(`un {hombre|actor|escritor} ___ (bedeutend, großartig) | gran | gran vor dem Nomen
un {hombre|edificio|perro} ___ (groß, Größe) | grande | grande nach dem Nomen
el ___ {niño|hombre|perro}, está solo (bedauernswert) | pobre | vor: bedauernswert
una familia ___ (ohne Geld) | pobre | nach: arm
un ___ amigo (langjährig) | viejo | vor: langjährig
un amigo ___ (alt an Jahren) | viejo | nach: alt
mi ___ coche (neu für mich, gebraucht gekauft) | nuevo | vor: anders/neu für mich
un coche ___ (fabrikneu) | nuevo | nach: brandneu
el ___ {director|presidente} (selbst, persönlich) | mismo | vor: selbst/derselbe
el {director|presidente} ___ (höchstpersönlich, betont) | mismo | nach: selbst (betont)
es el ___ {hijo|libro|problema} (einzige) | único | vor: einzig
es un {hijo|libro|caso} ___ (einzigartig) | único | nach: einzigartig
una ___ {idea|noticia} (eine gewisse) | cierta | vor: gewisse
una {noticia|información} ___ (sicher, wahr) | cierta | nach: wahr
mi ___ {jefe|novio} (ehemalig) | antiguo | vor: ehemalig
un {mueble|reloj} ___ (antik) | antiguo | nach: antik
un ___ {empleado|soldado} (bloß, einfach) | simple | vor: bloß
un {hombre|ejercicio} ___ (einfach, schlicht) | simple | nach: einfach
mi ___ {casa|coche} (eigene) | propia/propio | vor: eigen
una {idea|respuesta} ___ (angemessen, typisch) | propia | nach: passend/eigen
varias {personas|cosas} (mehrere) | varias | vor: mehrere
{personas|cosas} ___ (verschiedenartig) | diversas/varias | nach: verschieden
una ___ {ciudad|mujer} (großartig) | gran | gran vor dem Nomen
una {ciudad|casa} ___ (groß) | grande | grande nach dem Nomen`);
const INV=()=>{const v=R(A);const[p,s]=G.subj();return{q:fin(`¿Qué ___ ${s}? (Frage: Verb vor Subjekt)`).replace('Qué ___','Qué ___'),a:conj('pres',v.i,p).replace(/^.*$/,f=>f),h:v.i+' – '+v.c}};
tp('b2-orden','Stilistische Wortstellung',`<ul><li>Die Wortstellung im Spanischen ist flexibel. Was <b>vorne</b> steht, ist das Thema; das <b>Neue</b> steht am Ende: <i>Lo compró <b>Ana</b>.</i> (Ana war es.)</li>
<li>Steht das <b>Objekt vorne</b>, muss es mit einem Pronomen wiederholt werden: <i>El libro <b>lo</b> compré yo. A mi madre <b>le</b> regalé flores.</i></li>
<li><b>Adjektivstellung</b> ändert die Bedeutung: <i>un gran hombre</i> (bedeutend) / <i>un hombre grande</i> (groß); <i>un viejo amigo</i> (langjährig) / <i>un amigo viejo</i> (alt); <i>pobre</i>, <i>nuevo</i>, <i>mismo</i>, <i>único</i>, <i>cierto</i>, <i>antiguo</i>, <i>simple</i>.</li>
<li>In Fragen und nach direkter Rede steht das Verb vor dem Subjekt: <i>¿Qué quiere tu hermano? – Ven, dijo Ana.</i></li></ul>`,[
 {t:'Objekt vorne: lo, la, los, las',d:'Wiederhole das vorangestellte Objekt mit einem Pronomen.',g:TOPIC},
 {t:'Indirektes Objekt vorne',d:'A mi madre le …',g:TOPIC_IO},
 {t:'Adjektiv vor oder nach dem Nomen',d:'Die Stellung ändert die Bedeutung. Setze die passende Form ein.',g:()=>{const[q,a,h]=G.tpl(R(ADJPOS)).split(' | ');return{q,a,h}}},
 {t:'gran oder grande?',d:'Vor dem Nomen: gran (bedeutend). Danach: grande (groß).',g:()=>{const n=R([['hombre','m'],['mujer','f'],['idea','f'],['ciudad','f'],['amigo','m'],['problema','m'],['éxito','m'],['artista','m'],['momento','m'],['casa','f'],['persona','f'],['libro','m'],['película','f'],['oportunidad','f'],['empresa','f'],['país','m'],['escritor','m'],['fiesta','f'],['parque','m'],['diferencia','f']]).reduce((w,g)=>({w,g}));n.de='';const k=Math.random()<.5;return k?{q:`${G.art.ind[n.g][0]} ___ ${n.w} (bedeutend, großartig)`,a:'gran',h:n.de}:{q:`${G.art.ind[n.g][0]} ${n.w} ___ (groß)`,a:'grande',h:n.de}}},
 {t:'Verb vor dem Subjekt',d:'In Fragen: Verb vor dem Subjekt. Konjugiere.',g:()=>{const v=R(A);const[p,s]=G.subj();const w=R(['Qué','Dónde','Cuándo','Por qué','Cómo']);return{q:fin(`¿${w} ___ ${s}?`),a:conj('pres',v.i,p),h:v.i}}},
 {t:'Nach direkter Rede',d:'"…", dijo Ana: Verb vor dem Subjekt (Indefinido).',g:()=>{const x=R([['decir','sagte'],['preguntar','fragte'],['responder','antwortete'],['gritar','rief'],['explicar','erklärte'],['añadir','fügte hinzu'],['contestar','antwortete'],['susurrar','flüsterte']]);const s=R(['Ana','el profesor','mi madre','los niños','Pedro']);const pl=/los /.test(s);return{q:`"Ya voy", ___ ${s}.`,a:conj('indef',x[0],pl?5:2),h:`${x[0]} (${x[1]})`}}},
 {t:'Neue Information am Ende',d:'Wer war es? Setze das Subjekt-Pronomen ans Ende.',g:()=>{const x=R([['yo','ich'],['tú','du'],['él','er'],['ella','sie'],['nosotros','wir'],['ellos','sie (Pl.)']]);const o=OVP();const p={yo:0,tú:1,él:2,ella:2,nosotros:3,ellos:5}[x[0]];return{q:fin(`${o.art} ${o.w} ${o.pr} ${conj('indef',o.v,p)} ___.`),a:x[0],h:x[1]+' (betont, am Ende)'}}},
 {t:'Objekt vorne: Pronomen + Verb',d:'Schreibe Pronomen und Verb.',g:()=>{const o=OVP();const[p,s]=G.subj();return{q:fin(`${o.art} ${o.w} ___ ${s}.`),a:`${o.pr} ${conj('indef',o.v,p)}`,h:o.v+' (Indefinido)'}}},
 {t:'Fehler verbessern',d:'Das Pronomen in [Klammern] ist falsch.',g:()=>{const o=OVP();const wr=R(['lo','la','los','las','le'].filter(x=>x!==o.pr));return{q:`${cap(o.art)} ${o.w} [${wr}] ${conj('indef',o.v,0)} ayer. → richtig: ___`,a:o.pr,h:'Objekt vorne'}}},
 {t:'Gemischte Übung',d:'Alles zur Wortstellung.',g:()=>null}]);mix(last());

/* 15 Register und Varietäten */
const VOS={hablar:'hablás',comer:'comés',vivir:'vivís',tener:'tenés',querer:'querés',poder:'podés',ser:'sos',decir:'decís',venir:'venís',hacer:'hacés',saber:'sabés',pensar:'pensás',dormir:'dormís',salir:'salís',estar:'estás',ir:'vas',jugar:'jugás',pedir:'pedís',trabajar:'trabajás',escribir:'escribís'};
const VOSIMP={hablar:'hablá',comer:'comé',vivir:'viví',tener:'tené',venir:'vení',decir:'decí',hacer:'hacé',salir:'salí',poner:'poné',mirar:'mirá',escuchar:'escuchá',escribir:'escribí',esperar:'esperá',pensar:'pensá',dormir:'dormí',pedir:'pedí'};
const LAT=G.lines(`el coche|el carro/el auto|Auto
el ordenador|la computadora/el computador|Computer
el zumo|el jugo|Saft
el móvil|el celular|Handy
el piso|el departamento/el apartamento|Wohnung
conducir|manejar|fahren
coger el autobús|tomar el autobús|den Bus nehmen
las gafas|los lentes/los anteojos|Brille
la patata|la papa|Kartoffel
la gamba|el camarón|Garnele
el billete|el boleto|Fahrkarte
la piscina|la alberca/la pileta|Schwimmbad
el melocotón|el durazno|Pfirsich
la nevera|el refrigerador/la heladera|Kühlschrank
vale|de acuerdo/okey|okay
las judías verdes|los ejotes/las chauchas|grüne Bohnen
el autobús|el camión/el colectivo/la guagua|Bus
la chaqueta|la chamarra/la campera|Jacke
el bolígrafo|la pluma/la birome/el lapicero|Kuli
aparcar|estacionar/parquear|parken
el maíz|el choclo/el elote|Mais
enfadarse|enojarse|sich ärgern
la falda|la pollera|Rock
el ascensor|el elevador|Aufzug
la tarta|el pastel/la torta|Torte`).map(l=>l.split('|'));
const FORM=G.lines(`empezar|iniciar/comenzar|anfangen
hacer (una reunión)|realizar/celebrar|durchführen
poner|colocar|stellen/legen
dar (un premio)|otorgar/conceder|verleihen
decir|manifestar/afirmar/declarar|sagen
pedir|solicitar|beantragen
acabar|finalizar/concluir|beenden
mandar|enviar/remitir|senden
mostrar|exponer/presentar|zeigen
ayudar|asistir/apoyar|helfen
tener (un problema)|presentar|aufweisen
ver|observar/apreciar|sehen
buscar|localizar|finden
mejorar|optimizar|verbessern
saber|tener conocimiento de|wissen
usar|utilizar/emplear|benutzen
quitar|eliminar/retirar|entfernen
pagar|abonar|bezahlen
arreglar|reparar/solucionar|reparieren
creer|considerar|meinen`).map(l=>l.split('|'));
tp('b2-variedades','Register und Varietäten',`<ul><li><b>Voseo</b> (Argentinien, Uruguay, Mittelamerika): <i>vos</i> statt <i>tú</i>, betonte Endungen: <i>vos hablás, comés, vivís, tenés, sos</i>. Imperativ: <i>hablá, comé, vení, decí</i>.</li>
<li>In Lateinamerika ist <b>ustedes</b> auch das vertraute "ihr" (kein <i>vosotros</i>).</li>
<li>Wortschatz: <i>coche → carro/auto, ordenador → computadora, móvil → celular, zumo → jugo, conducir → manejar, coger → tomar</i>.</li>
<li><b>Formelles Register</b> nutzt genauere Verben: <i>empezar → iniciar, hacer → realizar, decir → manifestar, pedir → solicitar, usar → utilizar</i>.</li></ul>`,[
 {t:'Voseo: Präsens',d:'Bilde die vos-Form.',g:()=>{const v=R(Object.keys(VOS));const c=(VB[v]&&VB[v].c)||R(['mucho','bien','hoy']);return{q:`(vos) ¿___ ${c}?`,a:VOS[v],h:v}}},
 {t:'Voseo: Imperativ',d:'Bilde den Imperativ für vos.',g:()=>{const v=R(Object.keys(VOSIMP));const c=(VB[v]&&VB[v].c)||R(['aquí','ya','un momento']);return{q:`(vos) ¡___ ${c}!`,a:VOSIMP[v],h:v}}},
 {t:'Spanien → Lateinamerika',d:'Wie sagt man das in Lateinamerika? (eine Variante genügt)',g:()=>{const x=R(LAT);return{q:`${x[0]} (Spanien) → ___`,a:x[1],h:x[2]}}},
 {t:'Lateinamerika → Spanien',d:'Wie sagt man das in Spanien?',g:()=>{const x=R(LAT);return{q:`${R(x[1].split('/'))} (Lateinamerika) → ___`,a:x[0],h:x[2]}}},
 {t:'vosotros → ustedes',d:'Lateinamerikanisch: ustedes + 3. Person Plural.',g:()=>{const v=R(A);return{q:`(vosotros) ${conj('pres',v.i,4)} ${v.c} → (ustedes) ___ ${v.c}`,a:conj('pres',v.i,5),h:v.i}}},
 {t:'Imperativ: vosotros → ustedes',d:'Lateinamerikanisch: Imperativ ustedes.',g:()=>{const v=R(IMPV);return{q:`¡${cap(G.T.impVos(v.i))} ${v.c}! → ¡___ ${v.c}!`,a:cap(G.T.impUds(v.i)),h:v.i}}},
 {t:'Formelles Verb',d:'Ersetze durch ein formelleres Verb (Infinitiv).',g:()=>{const x=R(FORM);return{q:`${x[0]} → ___ (formell)`,a:x[1],h:x[2]}}},
 {t:'Formell im Satz',d:'Setze das formelle Verb konjugiert ein.',g:()=>{const x=R([['iniciar','la reunión','empezar'],['realizar','un estudio','hacer'],['solicitar','información','pedir'],['utilizar','el formulario','usar'],['enviar','la documentación','mandar'],['finalizar','el proyecto','acabar'],['colocar','el material aquí','poner'],['manifestar','su opinión','decir']]);const[p,s]=G.subj();return{q:fin(`${s} ___ ${x[1]}.`),a:conj('pres',x[0],p),h:`${x[2]} → formell`}}},
 {t:'tú, vos, usted',d:'Setze das passende Verb ein.',g:()=>{const v=R(Object.keys(VOS));const k=RN(0,2);const lab=['tú, Spanien','vos, Argentinien','usted, formell'][k];return{q:`(${lab}) ¿___ ${(VB[v]&&VB[v].c)||'bien'}?`,a:k===0?conj('pres',v,1):k===1?VOS[v]:conj('pres',v,2),h:v}}},
 {t:'Gemischte Übung',d:'Alles zu Varietäten und Register.',g:()=>null}]);mix(last());

/* 16 Bedeutungsnuancen */
const SC=G.lines(`¿___ a mi hermana? (kennen) | Conoces | conocer: Person kennen
¿___ dónde está el museo? (wissen) | Sabes | saber: Information
No ___ nadar. (können, gelernt) | sé | saber + Infinitiv
___ {Madrid|Lima|Roma} muy bien. (kennen) | Conozco | conocer: Ort
¿___ la respuesta? | Sabes | saber: Wissen
No ___ a nadie aquí. | conozco | conocer: Person
¿___ tocar la guitarra? | Sabes | saber + Inf.
Quiero ___ a tus padres. (kennenlernen) | conocer | conocer: kennenlernen
No ___ si viene. | sé | saber: ob
¿___ este restaurante? | Conoces | conocer: Ort
Ayer ___ a Ana en una fiesta. (lernte kennen) | conocí | conocer: kennenlernen (Indef.)
Ayer ___ la verdad. (erfuhr) | supe | saber: erfahren (Indef.)`);
const PP2=G.lines(`Le ___ la hora a un señor. (fragen) | pregunté | preguntar: Frage
Le ___ ayuda a mi vecino. (bitten) | pedí | pedir: um etwas bitten
En el restaurante ___ (yo) una pizza. (bestellen) | pedí | pedir: bestellen
¿Me puedes ___ un favor? | hacer | hacer un favor
Te quiero ___ algo. (fragen) | preguntar | preguntar
Me ___ que lo ayudara. (bat) | pidió | pedir + que
Siempre ___ por ti. (fragt nach dir) | pregunta | preguntar por
Voy a ___ perdón. | pedir | pedir perdón
___ (tú) al camarero si hay mesa. | Pregunta | preguntar
Hay que ___ permiso. | pedir | pedir permiso`);
const LT=G.lines(`(zu mir hin) ¿Me ___ un vaso de agua? | traes | traer: hierher
(von hier weg) ___ estos libros a la biblioteca. | Lleva | llevar: dorthin
(mitbringen zur Party bei mir) ¿Qué ___ a mi fiesta? | traes | traer
(hinbringen) Mañana te ___ al aeropuerto. | llevo | llevar
(tragen, Kleidung) Hoy ___ una camisa azul. | llevo | llevar: tragen
(seit, Zeit) ___ dos años en Madrid. | Llevo | llevar: seit
(Sprecher kommt) ¡Ya ___! (ich komme) | voy | ir: zum Gesprächspartner
(zu mir) ¿Cuándo ___ a mi casa? | vienes | venir: zum Sprecher
(von hier) Mañana ___ a Sevilla. | voy | ir
(hierher) ¿___ (tú) a la fiesta en mi casa? | Vienes | venir
(Bring mir!) ¡___ las llaves! | Tráeme | traer
(Bring sie weg!) ¡___ la basura! | Llévate/Saca | llevar(se)`);
const PAST2=G.lines(`(lernte kennen) Ayer ___ a mi nuevo jefe. | conocí | conocer im Indefinido
(kannte schon) Yo ya ___ a su familia. | conocía | conocer im Imperfecto
(erfuhr) Ayer ___ que estabas enfermo. | supe | saber im Indefinido
(wusste) No ___ que estabas enfermo. | sabía | saber im Imperfecto
(versuchte, ohne Erfolg) ___ llamarte, pero no contestaste. | Quise | querer im Indefinido
(wollte) ___ llamarte, pero no tenía tu número. | Quería | querer im Imperfecto
(weigerte sich) No ___ venir. | quiso | no querer: sich weigern
(schaffte es) Al final ___ abrir la puerta. | pude | poder im Indefinido
(war fähig) De joven ___ correr 10 km. | podía | poder im Imperfecto
(bekam) Ayer ___ una carta. | tuve/recibí | tener im Indefinido
(hatte) Antes ___ un perro. | tenía | tener im Imperfecto
(es gab, plötzlich) ___ un accidente. | Hubo | haber im Indefinido
(es gab, Beschreibung) ___ mucha gente. | Había | haber im Imperfecto`);
const WERD=G.lines(`(werden, plötzlich, Gefühl) Se ___ rojo de vergüenza. | puso | ponerse: Zustand/Gefühl
(werden, Beruf mit Mühe) Se ___ médico. | hizo | hacerse: Beruf/Religion
(werden, radikal) Se ___ loco. | volvió | volverse: Charakter
(werden, Ergebnis) Se ___ sin dinero. | quedó | quedarse: Ergebnis/Verlust
(werden, nach Prozess) Llegó a ___ director. | ser | llegar a ser: Ziel erreicht
(werden, Verwandlung) Se ___ en una estrella. | convirtió | convertirse en
(werden, Gefühl) Me ___ nervioso. | pongo | ponerse
(werden, blind/taub) Se ___ ciego. | quedó | quedarse
(werden, Religion) Se ___ budista. | hizo | hacerse
(werden, Charakter) Se ha ___ muy egoísta. | vuelto | volverse
(werden, Stimmung) Se ___ triste. | puso | ponerse
(werden, reich, mit Mühe) Se ___ rico. | hizo | hacerse
(werden, alt) Se está ___ viejo. | haciendo | hacerse
(werden, still) Se ___ callado. | quedó | quedarse`);
const SE2=G.lines(`(aufmerksam/wachsam) El niño ___ muy despierto. | es | ser despierto: aufgeweckt
(wach) A las seis ya ___ despierto. | estoy | estar despierto: wach
(bei Bewusstsein) El herido ___ consciente. | está | estar consciente
(sich bewusst) ___ consciente del problema. | Soy | ser consciente de
(grün/unreif) Los tomates aún ___ verdes. | están | estar verde: unreif
(grün, Farbe) Los tomates ___ verdes. | son | ser verde: Farbe
(lebendig) El pez ___ vivo. | está | estar vivo: lebendig
(lebhaft) El niño ___ muy vivo. | es | ser vivo: schlau/lebhaft
(fertig/bereit) ¿___ listos? Nos vamos. | Estáis | estar listo
(klug) Tu hijo ___ muy listo. | es | ser listo
(langweilig) La clase ___ aburrida. | es | ser aburrido
(gelangweilt) Los alumnos ___ aburridos. | están | estar aburrido
(sicher, ungefährlich) El barrio ___ seguro. | es | ser seguro
(überzeugt) ___ seguro de que viene. | Estoy | estar seguro
(tot) El abuelo ya ___ muerto. | está | estar muerto
(schlecht, Charakter) Ese hombre ___ malo. | es | ser malo
(krank) Hoy ___ malo, no voy a trabajar. | estoy | estar malo`);
tp('b2-matices','Bedeutungsnuancen',`<ul><li><b>saber</b> (Wissen, Fähigkeit) / <b>conocer</b> (Personen, Orte kennen). Im Indefinido: <i>supe</i> = erfuhr, <i>conocí</i> = lernte kennen.</li>
<li><b>pedir</b> (bitten, bestellen) / <b>preguntar</b> (fragen).</li>
<li><b>llevar</b> (wegbringen, tragen) / <b>traer</b> (herbringen); <b>ir</b> / <b>venir</b> aus Sicht des Sprechers.</li>
<li>Vergangenheiten ändern die Bedeutung: <i>quise</i> (versuchte) / <i>quería</i> (wollte), <i>no quiso</i> (weigerte sich), <i>pude</i> (schaffte es) / <i>podía</i> (konnte).</li>
<li>"werden": <i>ponerse</i> (Gefühl, Zustand), <i>volverse</i> (Charakter), <i>hacerse</i> (Beruf, Religion, mit Willen), <i>quedarse</i> (Ergebnis), <i>llegar a ser</i>, <i>convertirse en</i>.</li>
<li>ser/estar mit Bedeutungswechsel: <i>despierto, consciente, verde, vivo, listo, aburrido, seguro, malo</i>.</li></ul>`,[
 {t:'saber oder conocer?',d:'Konjugiere das passende Verb.',g:G.bt(SC.join('\n'))},
 {t:'pedir oder preguntar?',d:'Setze die passende Form ein.',g:G.bt(PP2.join('\n'))},
 {t:'llevar/traer, ir/venir',d:'Aus wessen Sicht?',g:G.bt(LT.join('\n'),{raw:true})},
 {t:'Indefinido oder Imperfecto: Bedeutung',d:'Die Zeit verändert die Bedeutung.',g:G.bt(PAST2.join('\n'),{raw:true})},
 {t:'"werden" auf Spanisch',d:'ponerse, volverse, hacerse, quedarse …',g:G.bt(WERD.join('\n'),{raw:true})},
 {t:'ser oder estar: Bedeutungswechsel',d:'Setze ser oder estar ein.',g:G.bt(SE2.join('\n'),{raw:true})},
 {t:'saber/conocer konjugieren',d:'Setze die richtige Form im Präsens ein.',g:()=>{const k=Math.random()<.5;const[p,s]=G.subj();return k?{q:fin(`${s} ___ ${R(['la respuesta','nadar','dónde vive Ana','cocinar','tres idiomas','que es verdad'])}.`),a:conj('pres','saber',p),h:'saber'}:{q:fin(`${s} ___ ${R(['a mis padres','Madrid','este restaurante','a mucha gente','bien la ciudad','a tu hermano'])}.`),a:conj('pres','conocer',p),h:'conocer'}}},
 {t:'pedir/preguntar konjugieren',d:'Setze das passende Verb im Indefinido ein.',g:()=>{const k=Math.random()<.5;const[p,s]=G.subj();return k?{q:fin(`${s} le ___ ${R(['la hora','su nombre','dónde estaba la estación','si venía','por qué lloraba'])}.`),a:conj('indef','preguntar',p),h:'fragen'}:{q:fin(`${s} ___ ${R(['una pizza','ayuda','perdón','un café','permiso','la cuenta'])}.`),a:conj('indef','pedir',p),h:'bitten/bestellen'}}},
 {t:'tocar oder jugar?',d:'Instrument: tocar. Spiel/Sport: jugar.',g:()=>{const[p,s]=G.subj();const k=Math.random()<.5;return k?{q:fin(`${s} ___ ${R(['la guitarra','el piano','la batería','el violín','la flauta'])}.`),a:conj('pres','tocar',p),h:'Instrument'}:{q:fin(`${s} ___ ${R(['al fútbol','al tenis','a las cartas','al ajedrez','al baloncesto'])}.`),a:conj('pres','jugar',p),h:'Spiel/Sport'}}},
 {t:'Gemischte Übung',d:'Alles zu Bedeutungsnuancen.',g:()=>null}]);mix(last());
})();
