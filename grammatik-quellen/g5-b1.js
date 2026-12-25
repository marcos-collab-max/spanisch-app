// B1: Vergangenheiten, Futur, Konditional, Subjuntivo, Imperativ mit Pronomen, Passiv, indirekte Rede, Relativ- und Nebensätze, Präpositionen, Register
(function(){const G=window.G,{R,RN,cap,fin}=G;const tp=(id,t,x,s)=>G.topic(id,'B1',t,x,s);
const VB=G.VB;const pick=a=>a.map(i=>VB[i]).filter(v=>v&&v.c);const N=()=>R(G.NOUNS);const NP=()=>R(G.nounsPl());
const RP=['me','te','se','nos','os','se'];const ov=(sets,o)=>{for(const k in o)sets[k]=o[k];return sets};
const mix=T=>{T.sets[T.sets.length-1].g=G.any(...T.sets.slice(0,-1).map(s=>s.g))};const last=()=>G.TOPICS[G.TOPICS.length-1];
const A=G.POOL.all,ACT=G.POOL.act;
const conj=G.conj;

/* 1 Vergangenheiten mit Pluscuamperfecto */
const TMK={indef:G.MK.indef,imperf:G.MK.imperf,perf:G.MK.perf,plus:G.MK.plus};
const pg=(ts,o={})=>()=>{const t=R(ts);const v=R(o.pool||A);const[p,s]=G.subj();const mk=R(TMK[t]);return{q:fin(`${mk} ${s} ${o.neg?'no ':''}___ ${v.c}.`),a:conj(t,v.i,p),h:v.i}};
const PLUSSEQ=()=>{const v=R(ACT),w=R(ACT);const[p,s]=G.subj();const[p2,s2]=G.subj();const k=Math.random();if(k<.5)return{q:fin(`Cuando ${s2} ${conj('indef',w.i,p2)} ${w.c}, ${s} ya ___ ${v.c}.`),a:conj('plus',v.i,p),h:v.i+' (schon vorher)'};return{q:fin(`${s} ___ ${v.c} porque ${s2} ya ${conj('plus',w.i,p2)} ${w.c}.`),a:conj('indef',v.i,p),h:v.i+' (danach)'}};
const NARR=G.lines(`Cuando llegamos al cine, la película ya ___. | había empezado | empezar (vorher)
Cuando llegamos al cine, ___ mucha gente. | había | haber (Hintergrund)
Cuando llegamos al cine, ___ las entradas. | compramos | comprar (danach)
No pude entrar porque ___ (yo) las llaves. | había perdido | perder (vorher)
Ana estaba triste porque su novio la ___. | había dejado | dejar (vorher)
Nunca ___ (yo) un país tan bonito hasta ese viaje. | había visto | ver (bis dahin)
Ayer ___ (yo) a Pedro en la calle. | vi | ver (Zeitpunkt)
De niño ___ (yo) a la playa todos los veranos. | iba | ir (Gewohnheit)
Este año ___ (yo) tres veces a la playa. | he ido | ir (Zeitraum noch nicht vorbei)
Me dijo que ya ___ la cena. | había preparado | preparar (vorher)
Cuando sonó el teléfono, yo ___ (dormir). | dormía/estaba durmiendo | dormir (lief gerade)
Cuando sonó el teléfono, ___ (yo) a contestar. | fui | ir (Reaktion)
Llegué tarde porque ___ el autobús. | había perdido/perdí | perder
El examen fue fácil porque ___ (yo) mucho. | había estudiado | estudiar (vorher)
Antes de 2010 nunca ___ (nosotros) en avión. | habíamos viajado | viajar (bis dahin)
La casa ___ grande y tenía un jardín precioso. | era | ser (Beschreibung)
Ese día ___ (yo) temprano, me duché y salí. | me levanté | levantarse (Handlungskette)
Hoy ___ (yo) temprano. | me he levantado | levantarse (heute)
Cuando llegó la policía, el ladrón ya ___. | se había ido | irse (vorher)
Mientras ___ (nosotros), empezó a llover. | paseábamos | pasear (Hintergrund)
De repente, ___ un ruido muy fuerte. | oímos | oír (plötzlich)
Ya ___ (yo) esa película, así que no fui. | había visto | ver (vorher)
¿Alguna vez ___ (tú) paella? | has comido | comer (Erfahrung)
Hasta aquel día nunca ___ (yo) paella. | había comido | comer (bis dahin)`);
tp('b1-pasados','Vergangenheiten mit Pluscuamperfecto',`<ul><li><b>Indefinido:</b> abgeschlossene Handlungen, Handlungsketten (<i>me levanté, me duché y salí</i>).</li>
<li><b>Imperfecto:</b> Hintergrund, Beschreibung, Gewohnheit, laufende Handlung.</li>
<li><b>Perfecto:</b> Zeitraum noch nicht vorbei, Erfahrung bis jetzt.</li>
<li><b>Pluscuamperfecto</b> (había hablado): was <b>vor</b> einem anderen Zeitpunkt in der Vergangenheit schon passiert war: <i>Cuando llegué, la película ya había empezado.</i></li></ul>`,[
 {t:'Indefinido oder Pluscuamperfecto?',d:'Was war vorher (había …), was danach?',g:PLUSSEQ},
 {t:'Vier Zeiten mit Signalwörtern',d:'Perfecto, Indefinido, Imperfecto oder Pluscuamperfecto?',g:pg(['perf','indef','imperf','plus'])},
 {t:'Erzählung',d:'Setze die passende Vergangenheitsform ein.',g:G.bt(NARR.join('\n'))},
 {t:'Imperfecto oder Pluscuamperfecto?',d:'Hintergrund oder vorher abgeschlossen?',g:pg(['imperf','plus'])},
 {t:'Perfecto oder Pluscuamperfecto?',d:'bis jetzt oder bis zu einem Zeitpunkt in der Vergangenheit?',g:pg(['perf','plus'])},
 {t:'Verneint',d:'Alle Zeiten, das "no" steht schon da.',g:pg(['perf','indef','imperf','plus'],{neg:true})},
 {t:'Unregelmäßige Verben',d:'Alle Zeiten mit unregelmäßigen Verben.',g:pg(['perf','indef','imperf','plus'],{pool:[...G.POOL.irr,...G.POOL.big]})},
 {t:'Reflexive Verben',d:'Pronomen + Verb in der passenden Zeit.',g:pg(['perf','indef','imperf','plus'],{pool:G.POOL.refl})},
 {t:'Hintergrund und Handlung',d:'Mientras … / De repente …',g:()=>{const v=R(ACT),w=R(ACT);const[p,s]=G.subj();const[p2,s2]=G.subj();if(Math.random()<.5)return{q:fin(`Mientras ${s} ___ ${v.c}, ${s2} ${conj('indef',w.i,p2)} ${w.c}.`),a:conj('imperf',v.i,p),h:v.i};return{q:fin(`${s} ${conj('imperf',v.i,p)} ${v.c} cuando de repente ${s2} ___ ${w.c}.`),a:conj('indef',w.i,p2),h:w.i}}},
 {t:'Gemischte Übung',d:'Alles zu den Vergangenheiten.',g:()=>null}]);mix(last());

/* 2 Pluscuamperfecto */
const PPIRR=pick(['hacer','decir','ver','escribir','abrir','poner','volver','romper','describir']);
tp('b1-plus','Pluscuamperfecto (había hablado)',`<p><b>haber</b> im Imperfecto + <b>Partizip</b>: <i>había, habías, había, habíamos, habíais, habían</i> + <i>hablado</i>.</p>
<p>Es drückt aus, dass etwas <b>vor</b> einem anderen vergangenen Ereignis passiert war: <i>Cuando llegué, ya se habían ido.</i> Typisch: <i>ya, todavía no, nunca … antes, cuando</i>.</p>`,ov(G.conjSets('plus'),{
 3:{t:'Schon vorher passiert',d:'Cuando …, ya … (Pluscuamperfecto).',g:PLUSSEQ},
 4:{t:'Unregelmäßige Partizipien',d:'había hecho, había dicho, había visto …',g:G.ci('plus',PPIRR)}}));

/* 3 Futuro simple */
const FIRR=pick(['tener','venir','poner','salir','poder','saber','querer','hacer','decir']).concat([{i:'haber',c:'mucha gente'}].filter(()=>false));
const SUPP=G.lines(`¿Dónde está {Ana|Pedro|tu hermano|la profesora}? – No sé, ___ {en casa|en el trabajo|en el gimnasio|de viaje}. | estará | estar (Vermutung)
¿Dónde están {tus padres|los niños|tus amigos}? – ___ {en casa|en el parque|en la playa|de viaje}. | Estarán | estar (Vermutung)
¿Qué le pasa a {Ana|Pedro|tu jefe}? – ___ {cansado|preocupado|enfermo|nervioso}. | Estará | estar (Vermutung)
¿Cuántos años tiene {tu vecino|esa señora|el profesor}? – ___ unos {treinta|cuarenta|sesenta}. | Tendrá | tener (Vermutung)
No contesta al teléfono. ___ {en una reunión|en la ducha|durmiendo|ocupado}. | Estará | estar (Vermutung)
¿Quién {será|es} a estas horas? – ___ {el vecino|tu madre|el cartero}. | Será | ser (Vermutung)
¿Qué hora es? – No sé, ___ las diez. | serán | ser (Vermutung)
¿Cuántos años tiene? – ___ unos cuarenta. | Tendrá | tener (Vermutung)
Llaman a la puerta. ___ el cartero. | Será | ser (Vermutung)
No contesta. ___ dormido. | Estará | estar (Vermutung)
¿Por qué no viene Pedro? – ___ mucho trabajo. | Tendrá | tener (Vermutung)
¿De quién es este móvil? – ___ de Lucía. | Será | ser (Vermutung)
¿Cuánto cuesta? – ___ unos cien euros. | Costará | costar (Vermutung)
Hay mucho tráfico. ___ un accidente. | Habrá | haber (Vermutung)
¿Dónde están las llaves? – ___ en el coche. | Estarán | estar (Vermutung)
Está muy cansado. ___ poco. | Dormirá | dormir (Vermutung)
Ana no come. No ___ hambre. | tendrá | tener (Vermutung)
¿Quién llama tan tarde? – ___ mi madre. | Será | ser (Vermutung)
No veo a los niños. ___ en el parque. | Estarán | estar (Vermutung)
Tiene mucho dinero. ___ un buen trabajo. | Tendrá | tener (Vermutung)`);
tp('b1-fut','Futuro simple (hablaré)',`<p>Infinitiv + <b>-é, -ás, -á, -emos, -éis, -án</b>: <i>hablaré, comerás, vivirá</i>.</p>
<ul><li>Unregelmäßige Stämme: <i>tendr-, vendr-, pondr-, saldr-, podr-, sabr-, querr-, har-, dir-, habr-</i>.</li>
<li>Gebrauch: Zukunft (<i>mañana lloverá</i>), Versprechen, Vorhersagen und <b>Vermutungen in der Gegenwart</b>: <i>¿Dónde está Ana? – Estará en casa.</i></li>
<li>Im Alltag oft durch <i>ir a</i> + Infinitiv ersetzt.</li></ul>`,ov(G.conjSets('fut'),{
 3:{t:'Unregelmäßige Stämme',d:'tendré, vendré, pondré, saldré, podré, sabré, querré, haré, diré',g:G.ci('fut',FIRR)},
 4:{t:'Vermutungen',d:'Futur für Vermutungen in der Gegenwart.',g:G.bt(SUPP.join('\n'))}}));

/* 4 Condicional */
const POLI=G.lines(`(poder, tú) ¿___ ayudarme? | Podrías | höfliche Bitte
(poder, usted) ¿___ cerrar la ventana? | Podría | höfliche Bitte
(importar, a ti) ¿Te ___ abrir la puerta? | importaría | höfliche Bitte
(gustar, a mí) Me ___ hablar con el director. | gustaría | Wunsch
(querer, yo) ___ un café, por favor. | Querría/Quisiera | höflicher Wunsch
(deber, tú) ___ dormir más. | Deberías | Ratschlag
(tener, vosotros) ___ que estudiar más. | Tendríais | Ratschlag
(ir, yo) Yo que tú, ___ al médico. | iría | Ratschlag
(hacer, yo) Yo en tu lugar, no lo ___. | haría | Ratschlag
(decir, yo) Yo que tú, le ___ la verdad. | diría | Ratschlag
(ser, ser) ___ las diez cuando llegó. | Serían | Vermutung (Vergangenheit)
(tener, él) ___ unos veinte años entonces. | Tendría | Vermutung (Vergangenheit)
(estar, ella) No contestó. ___ dormida. | Estaría | Vermutung (Vergangenheit)
(encantar, a nosotros) Nos ___ ir a México. | encantaría | Wunsch
(poder, ustedes) ¿___ hablar más despacio? | Podrían | höfliche Bitte
(saber, usted) ¿___ decirme dónde está el museo? | Sabría | höfliche Frage
(venir, tú) ¿___ conmigo al cine? | Vendrías | Einladung
(salir, yo) Con más tiempo, ___ más con mis amigos. | saldría | hypothetisch
(poner, yo) Yo ___ la mesa aquí. | pondría | Vorschlag
(valer, la pena) ___ la pena intentarlo. | Valdría | Einschätzung
(ser, ser) ___ mejor esperar. | Sería | Einschätzung
(convenir, a ti) Te ___ descansar. | convendría | Ratschlag
(preferir, yo) ___ quedarme en casa. | Preferiría | Wunsch
(apetecer, a mí) Me ___ un helado. | apetecería | Wunsch
(poder, tú) ¿___ {pasarme la sal|dejarme tu coche|llamarme mañana|esperarme}? | Podrías | höfliche Bitte
(poder, usted) ¿___ {repetirlo|ayudarme|firmar aquí|esperar un momento}? | Podría | höfliche Bitte
(gustar, a mí) Me ___ {reservar una mesa|hablar con usted|ver la habitación|probarlo}. | gustaría | Wunsch
(deber, usted) ___ {descansar más|ir al médico|comer menos sal|dejar de fumar}. | Debería | Ratschlag
(ser, ser) ___ {mejor|más fácil|una buena idea} {esperar|preguntar|salir temprano}. | Sería | Einschätzung`);
const CIRR=pick(['tener','venir','poner','salir','poder','saber','querer','hacer','decir']);
tp('b1-cond','Condicional (hablaría)',`<p>Infinitiv + <b>-ía, -ías, -ía, -íamos, -íais, -ían</b>: <i>hablaría, comería, viviría</i>. Gleiche unregelmäßige Stämme wie im Futur: <i>tendría, haría, diría, podría …</i></p>
<ul><li><b>Höflichkeit:</b> <i>¿Podrías ayudarme? Me gustaría … Querría/Quisiera …</i></li>
<li><b>Ratschlag:</b> <i>Deberías … Yo que tú, iría …</i></li>
<li><b>Hypothese:</b> <i>Con más dinero, viajaría más.</i></li>
<li><b>Vermutung über die Vergangenheit:</b> <i>Serían las diez.</i> (Es war wohl zehn.)</li></ul>`,ov(G.conjSets('cond'),{
 3:{t:'Unregelmäßige Stämme',d:'tendría, haría, diría, podría …',g:G.ci('cond',CIRR)},
 4:{t:'Höflichkeit, Rat, Vermutung',d:'Setze das Konditional ein.',g:G.bt(POLI.join('\n'))}}));

/* 5 Subjuntivo Präsens */
const SIRR=[{i:'ser',c:'puntual'},{i:'estar',c:'bien'},{i:'ir',c:'al médico'},{i:'haber',c:'tiempo'},{i:'saber',c:'la verdad'},{i:'dar',c:'un regalo'},{i:'ver',c:'la película'}].filter(v=>v.i!=='haber');
const SGO=pick(['tener','venir','decir','hacer','poner','salir','traer','oír','conocer','conducir','traducir','ofrecer','construir','elegir','seguir']);
tp('b1-subj','Subjuntivo Präsens',`<p>Bildung: yo-Form des Präsens, -o weg, "Gegenvokal" dran: <b>-ar → -e</b>, <b>-er/-ir → -a</b>.</p>
<table><tr><th></th><th>hablar</th><th>comer</th><th>tener (tengo)</th></tr><tr><td>yo</td><td>hable</td><td>coma</td><td>tenga</td></tr><tr><td>tú</td><td>hables</td><td>comas</td><td>tengas</td></tr><tr><td>él</td><td>hable</td><td>coma</td><td>tenga</td></tr><tr><td>nosotros</td><td>hablemos</td><td>comamos</td><td>tengamos</td></tr><tr><td>vosotros</td><td>habléis</td><td>comáis</td><td>tengáis</td></tr><tr><td>ellos</td><td>hablen</td><td>coman</td><td>tengan</td></tr></table>
<ul><li>Ganz unregelmäßig: <i>ser → sea, estar → esté, ir → vaya, haber → haya, saber → sepa, dar → dé</i>.</li>
<li>Stammwechsel wie im Präsens; -ir-Verben zusätzlich bei nosotros/vosotros: <i>pidamos, durmamos, sintáis</i>.</li>
<li>Schreibung: <i>busque, llegue, empiece</i>.</li>
<li>Steht nach Wunsch, Gefühl, Zweifel, Aufforderung, unpersönlichen Bewertungen und <i>ojalá</i>: <i>Quiero que vengas. Es importante que estudies.</i></li></ul>`,ov(G.conjSets('subj'),{
 3:{t:'Stammwechsel',d:'quiera, pueda, pida, durmamos …',g:G.ci('subj',G.POOL.stem)},
 4:{t:'ser, estar, ir, saber, dar, ver',d:'Die ganz unregelmäßigen Formen.',g:G.ci('subj',SIRR)},
 7:{t:'yo-Form als Basis',d:'tenga, venga, haga, conozca …',g:G.ci('subj',SGO)}}));

/* 6 Auslöser des Subjuntivo */
const IND=(v,p)=>conj('pres',v.i,p),SUB=(v,p)=>conj('subj',v.i,p);
const TR={wish:[['Quiero que',0],['Prefiero que',0],['Mis padres quieren que',5],['Te pido que',1],['Necesito que',0],['Espero que',0],['Deseo que',0]],emo:[['Me alegra que',0],['Me molesta que',0],['Me encanta que',0],['Siento que',0],['Me da miedo que',0],['Es una pena que'],['Me sorprende que',0]],
 doubt:[['No creo que',0],['Dudo que',0],['No pienso que',0],['No estoy seguro de que',0],['Es posible que'],['Puede que'],['No es verdad que']],cert:[['Creo que',0],['Pienso que',0],['Estoy seguro de que',0],['Es verdad que'],['Es evidente que'],['Sé que',0],['Está claro que']],
 imp:[['Es importante que'],['Es necesario que'],['Es mejor que'],['Es normal que'],['Es raro que'],['Es lógico que'],['Hace falta que']]};
const trg=(cat)=>{let p,tr,s;for(let k=0;k<20;k++){tr=R(TR[cat]);[p,s]=G.subj();if(tr[1]==null||tr[1]!==p)break}return{tr:tr[0],p,s}};
const trGen=(cats)=>()=>{const c=R(cats);const{tr,p,s}=trg(c);const v=R(A);const sub=c!=='cert';return{q:fin(`${tr} ${s} ___ ${v.c}.`),a:sub?SUB(v,p):IND(v,p),h:v.i+(cats.length>1?' (Ind. oder Subj.?)':'')}};
const PARA=()=>{const v=R(A);const[p,s]=G.subj();const k=Math.random()<.5;const main=R(['Te lo explico','Os lo digo','Lo repito','Hablo despacio','Te ayudo','Lo escribo en la pizarra','Te dejo mi coche']);return k?{q:fin(`${main} para que ${s} ___ ${v.c}.`),a:SUB(v,p),h:v.i+' (para que)'}:{q:fin(`${main} porque ${s} ___ ${v.c}.`),a:IND(v,p),h:v.i+' (porque)'}};
const CUANDO=()=>{const v=R(A);const[p,s]=G.subj();const fut=Math.random()<.5;return{q:fin(`Cuando ${s} ___ ${v.c}, ${fut?R(['te llamaré','iremos a cenar','estaré contento','haremos una fiesta','te lo diré']):R(['siempre me llama','vamos a cenar','estoy contento','todos aplauden','nos alegramos'])}.`),a:fut?SUB(v,p):IND(v,p),h:v.i+(fut?' (Zukunft)':' (immer wenn)')}};
const INFQ=()=>{const v=R(A);const tr=R([['Quiero',0,'querer'],['Prefiero',0,'preferir'],['Necesito',0,'necesitar'],['Espero',0,'esperar']]);const same=Math.random()<.5;if(same)return{q:fin(`${tr[0]} ___ ${v.c}. (ich selbst)`),a:v.i,h:'gleiches Subjekt: Infinitiv'};const[p,s]=G.subj();if(p===0)return null;return{q:fin(`${tr[0]} que ${s} ___ ${v.c}.`),a:SUB(v,p),h:'anderes Subjekt: que + Subj.'}};
const OJALA=()=>{const v=R(A);const[p,s]=G.subj();const m=R(['Ojalá','Ojalá que','Quizás','Tal vez']);return{q:fin(`${m} ${s} ___ ${v.c}.`),a:m.startsWith('Ojalá')?SUB(v,p):`${SUB(v,p)}/${IND(v,p)}`,h:v.i}};
const RELS=()=>{const x=R([['un piso','m'],['una casa','f'],['un trabajo','m'],['una persona','f'],['un coche','m'],['un hotel','m'],['una profesora','f'],['un compañero','m']]);const v=R([['tener','jardín'],['estar','cerca del centro'],['ser','barato'],['hablar','inglés'],['saber','cocinar'],['pagar','bien']].filter(()=>true));const exists=Math.random()<.5;const adjfix=s=>s.replace('barato',G.adj('barato',x[1],0));return exists?{q:`Tengo ${x[0]} que ___ ${adjfix(v[1])}.`,a:conj('pres',v[0],2),h:v[0]+' (existiert)'}:{q:`Busco ${x[0]} que ___ ${adjfix(v[1])}.`,a:conj('subj',v[0],2),h:v[0]+' (gesucht, unbekannt)'}};
tp('b1-trig','Auslöser des Subjuntivo',`<p>Der Subjuntivo steht im Nebensatz mit <b>que</b>, wenn der Hauptsatz ausdrückt:</p>
<ul><li><b>Wunsch, Bitte, Aufforderung:</b> <i>Quiero que vengas. Te pido que me ayudes.</i></li>
<li><b>Gefühl:</b> <i>Me alegra que estés aquí.</i></li>
<li><b>Zweifel, Verneinung einer Meinung:</b> <i>No creo que sea verdad. Dudo que venga.</i> Aber: <i>Creo que <b>es</b> verdad</i> (Indikativ!).</li>
<li><b>Unpersönliche Bewertung:</b> <i>Es importante que estudies.</i> Aber Tatsachen: <i>Es verdad que <b>estudia</b>.</i></li>
<li><b>Zweck:</b> <i>para que</i>. <b>Zukunft</b> nach <i>cuando</i>: <i>Cuando llegues, llámame.</i></li>
<li><b>Unbekanntes</b> im Relativsatz: <i>Busco un piso que tenga jardín.</i></li>
<li>Gleiches Subjekt → Infinitiv: <i>Quiero ir</i> (nicht "que yo vaya").</li></ul>`,[
 {t:'Wunsch und Aufforderung',d:'Setze den Subjuntivo ein.',g:trGen(['wish'])},
 {t:'Gefühle',d:'Setze den Subjuntivo ein.',g:trGen(['emo'])},
 {t:'Zweifel oder Gewissheit?',d:'creo que + Indikativ, no creo que + Subjuntivo.',g:trGen(['doubt','cert'])},
 {t:'Bewertung oder Tatsache?',d:'es importante que + Subj., es verdad que + Ind.',g:trGen(['imp','cert'])},
 {t:'para que oder porque?',d:'Zweck (Subj.) oder Grund (Ind.)?',g:PARA},
 {t:'cuando: Zukunft oder Gewohnheit?',d:'Zukunft → Subjuntivo, immer wenn → Indikativ.',g:CUANDO},
 {t:'Infinitiv oder que + Subjuntivo?',d:'Gleiches Subjekt → Infinitiv.',g:INFQ},
 {t:'ojalá, quizás, tal vez',d:'ojalá + Subj.; quizás/tal vez: beides möglich.',g:OJALA},
 {t:'Relativsatz: bekannt oder gesucht?',d:'Existiert es (Ind.) oder wird es gesucht (Subj.)?',g:RELS},
 {t:'Gemischte Übung',d:'Indikativ oder Subjuntivo?',g:()=>null}]);mix(last());

/* 7 Imperativ mit Pronomen */
const IMV=G.POOL.tr.filter(v=>v.c&&!['poder','querer','saber','deber','parecer','costar','llover','morir','haber','ser','estar','conocer','creer','comprender','entender','recordar'].includes(v.i));
const DOX=()=>{const n=NP();const pl=Math.random()<.4;return{n,pl,w:(pl?G.art.def[n.g][1]+' '+G.plural(n.w):G.art.def[n.g][0]+' '+n.w),p:(n.g==='f'?'la':'lo')+(pl?'s':'')}};
const GIVE=['dar','regalar','prestar','mandar','explicar','enseñar','devolver','traer','comprar','recomendar'];
const IOq=[['me','mir'],['nos','uns'],['le','ihm/ihr'],['les','ihnen']];
const ioC=x=>x==='le'||x==='les'?'se':x;
const impF=(v,w)=>({tu:G.T.impTu(v),ud:G.T.impUd(v),uds:G.T.impUds(v),vos:G.T.impVos(v)})[w];
const negF=(v,w)=>conj('subj',v,{tu:1,ud:2,uds:5,vos:4}[w]);
const RFX=G.POOL.refl.filter(v=>v.i!=='irse');
const vosRefl=i=>{const b=i.slice(0,-2);const f=G.T.impVos(b).replace(/d$/,'');return(/ir$/.test(b)?f.replace(/i$/,'í'):f)+'os'};
tp('b1-imppron','Imperativ mit Pronomen',`<ul><li>Beim <b>bejahten</b> Imperativ hängen die Pronomen <b>hinten</b> dran: <i>¡Cómpralo! ¡Dámelo! ¡Siéntese!</i> Meist braucht es dann einen Akzent.</li>
<li>Beim <b>verneinten</b> Imperativ stehen sie <b>davor</b>: <i>¡No lo compres! ¡No me lo des! ¡No se siente!</i></li>
<li>Reihenfolge: indirekt vor direkt, <i>le/les + lo → se lo</i>: <i>¡Dáselo!</i></li>
<li><b>vosotros</b> + os: das -d fällt weg: <i>sentad + os → sentaos, levantaos</i> (Ausnahme: <i>idos</i>).</li></ul>`,[
 {t:'tú + ein Pronomen',d:'Hänge das Pronomen an (mit Akzent).',g:()=>{const v=R(IMV),x=DOX();return{q:`¡${cap(impF(v.i,'tu'))} ${x.w}! → ¡___!`,a:cap(G.attach(impF(v.i,'tu'),x.p)),h:'Pronomen hinten'}}},
 {t:'tú + zwei Pronomen',d:'¡Dámelo! ¡Explícaselo!',g:()=>{const v=R(GIVE),x=DOX(),io=R(IOq);return{q:`¡${cap(impF(v,'tu'))} ${x.w} (${io[1]})! → ¡___!`,a:cap(G.attach(impF(v,'tu'),ioC(io[0])+x.p)),h:v}}},
 {t:'usted + Pronomen',d:'Höflicher Imperativ mit Pronomen.',g:()=>{const v=R(IMV),x=DOX();return{q:`¡${cap(impF(v.i,'ud'))} ${x.w}! → ¡___!`,a:cap(G.attach(impF(v.i,'ud'),x.p)),h:'usted'}}},
 {t:'ustedes + zwei Pronomen',d:'¡Dénselo! ¡Tráiganmelo!',g:()=>{const v=R(GIVE),x=DOX(),io=R(IOq);return{q:`¡${cap(impF(v,'uds'))} ${x.w} (${io[1]})! → ¡___!`,a:cap(G.attach(impF(v,'uds'),ioC(io[0])+x.p)),h:'ustedes'}}},
 {t:'Verneint: tú',d:'Pronomen vor das Verb.',g:()=>{const v=R(GIVE),x=DOX(),io=R(IOq);const two=Math.random()<.5;return{q:`¡No ${negF(v,'tu')} ${x.w}${two?` (${io[1]})`:''}! → ¡No ___!`,a:`${two?ioC(io[0])+' ':''}${x.p} ${negF(v,'tu')}`,h:'Pronomen vorne'}}},
 {t:'Verneint: usted, ustedes',d:'Pronomen vor das Verb.',g:()=>{const v=R(IMV),x=DOX();const w=R(['ud','uds']);return{q:`¡No ${negF(v.i,w)} ${x.w}! → ¡No ___!`,a:`${x.p} ${negF(v.i,w)}`,h:w==='ud'?'usted':'ustedes'}}},
 {t:'Reflexiv: tú und usted',d:'levántate / levántese, siéntate / siéntese',g:()=>{const v=R(RFX);const w=R(['tu','ud']);const b=v.i.slice(0,-2);return{q:`(${w==='tu'?'tú':'usted'}) ¡___ ${v.c}!`,a:G.attach(impF(b,w),w==='tu'?'te':'se'),h:v.i}}},
 {t:'Reflexiv: vosotros',d:'sentad + os → sentaos',g:()=>{const v=R(RFX);return{q:`(vosotros) ¡___ ${v.c}!`,a:vosRefl(v.i),h:v.i}}},
 {t:'Reflexiv verneint',d:'no te levantes, no se siente …',g:()=>{const v=R(RFX);const w=R(['tu','ud','uds','vos']);const b=v.i.slice(0,-2);const pr={tu:'te',ud:'se',uds:'se',vos:'os'}[w];return{q:`(${({tu:'tú',ud:'usted',uds:'ustedes',vos:'vosotros'})[w]}) ¡No ___ ${v.c}!`,a:`${pr} ${negF(b,w)}`,h:v.i}}},
 {t:'Gemischte Übung',d:'Alles zum Imperativ mit Pronomen.',g:()=>null}]);mix(last());

/* 8 Passiv und se */
const PV=G.lines(`construir|casa|f|Juan Pérez
pintar|cuadro|m|Goya
escribir|libro|m|Cervantes
descubrir|isla|f|los marineros
organizar|fiesta|f|el ayuntamiento
vender|piso|m|el banco
abrir|tienda|f|una empresa alemana
cerrar|museo|m|la ciudad
atrapar|ladrón|m|la policía
publicar|artículo|m|el periódico
reparar|coche|m|el mecánico
invitar|profesora|f|los alumnos
elegir|presidente|m|el pueblo
destruir|puente|m|la tormenta
traducir|novela|f|una experta
diseñar|edificio|m|un arquitecto famoso
preparar|cena|f|el cocinero
firmar|contrato|m|el director`).map(l=>l.split('|'));
const ppA=(v,g,n)=>{const pp=G.T.pp(v);const b=pp.slice(0,-1);return b+(g==='f'?'a':'o')+(n?'s':'')};
const plw=w=>G.plural(w)||w+'s';
const pas=(t)=>()=>{const x=R(PV);const n=Math.random()<.35;const art=G.art.def[x[2]][n?1:0];const w=n?plw(x[1]):x[1];const ser=conj(t,'ser',n?5:2);return{q:fin(`${art} ${w} ___ por ${x[3]}.`),a:`${ser} ${ppA(x[0],x[2],n)}`,h:`${x[0]} (${G.TNAME[t]})`}};
const RES=G.lines(`La puerta ___ (abrir). | está abierta
Las ventanas ___ (cerrar). | están cerradas
La cena ya ___ (preparar). | está preparada
El trabajo ___ (terminar). | está terminado
Los platos ___ (lavar). | están lavados
La tienda ___ (cerrar) los domingos. | está cerrada
El coche ___ (romper). | está roto
Las camas ___ (hacer). | están hechas
La carta ya ___ (escribir). | está escrita
Los deberes ___ (hacer). | están hechos
El problema ___ (resolver). | está resuelto
La mesa ___ (poner). | está puesta
Los niños ___ (dormir). | están dormidos
La ciudad ___ (situar) en el norte. | está situada
Las luces ___ (encender). | están encendidas
El museo ___ (abrir) hasta las ocho. | está abierto
Las entradas ya ___ (vender). | están vendidas
El ordenador ___ (apagar). | está apagado
La comida ___ (servir). | está servida
Las paredes ___ (pintar) de blanco. | están pintadas`);
tp('b1-pasiva','Passiv und Passiv mit se',`<ul><li><b>ser + Partizip</b> (Vorgangspassiv), das Partizip richtet sich nach dem Subjekt: <i>La casa fue construida por Juan. Los libros son vendidos …</i> Der Urheber steht mit <b>por</b>. Klingt eher schriftlich.</li>
<li><b>se + Verb</b> (pasiva refleja) ist im Alltag viel häufiger: <i>Se venden pisos. Se construyó un puente.</i></li>
<li><b>estar + Partizip</b> (Zustandspassiv) beschreibt das Ergebnis: <i>La puerta está abierta.</i></li></ul>`,[
 {t:'ser + Partizip (Präsens)',d:'Schreibe es/son + Partizip (angeglichen).',g:pas('pres')},
 {t:'ser + Partizip (Indefinido)',d:'Schreibe fue/fueron + Partizip.',g:pas('indef')},
 {t:'Aktiv → Passiv',d:'Forme ins Passiv um (Indefinido).',g:()=>{const x=R(PV);const n=Math.random()<.35;const art=G.art.def[x[2]][n?1:0];const w=n?plw(x[1]):x[1];const pers=/profesora|ladrón|presidente/.test(x[1]);return{q:fin(`${x[3]} ${conj('indef',x[0],/^los /.test(x[3])?5:2)} ${pers?'a ':''}${art} ${w}. → ${cap(art)} ${w} ___ por ${x[3]}.`),a:`${conj('indef','ser',n?5:2)} ${ppA(x[0],x[2],n)}`,h:'Passiv'}}},
 {t:'se + Verb: Singular oder Plural',d:'Pasiva refleja im Präsens.',g:()=>{const x=R(PV);const n=Math.random()<.5;const art=G.art.def[x[2]][n?1:0];const x2=R(PV.filter(y=>!/profesora|ladrón|presidente/.test(y[1])));return{q:fin(`${R(['Aquí','En esta empresa','En este pueblo','Cada año'])} ___ ${n?plw(x2[1]):G.art.ind[x2[2]][0]+' '+x2[1]}.`),a:`se ${conj('pres',x2[0],n?5:2)}`,h:x2[0]}}},
 {t:'se + Verb in der Vergangenheit',d:'se construyó, se vendieron …',g:()=>{const x=R(PV.filter(y=>!/profesora|ladrón|presidente/.test(y[1])));const n=Math.random()<.5;return{q:fin(`${R(['El año pasado','En 1990','Ayer','Hace dos años'])} ___ ${G.art.ind[x[2]][n?1:0]} ${n?plw(x[1]):x[1]} nuev${x[2]==='f'?'a':'o'}${n?'s':''}.`),a:`se ${conj('indef',x[0],n?5:2)}`,h:x[0]}}},
 {t:'estar + Partizip',d:'Zustand als Ergebnis: estar + Partizip (angeglichen).',g:()=>{const[q,a]=G.tpl(R(RES)).split(' | ');return{q,a,h:'estar + Partizip'}}},
 {t:'Perfekt-Passiv',d:'ha sido / han sido + Partizip.',g:pas('perf')},
 {t:'Futur-Passiv',d:'será / serán + Partizip.',g:pas('fut')},
 {t:'Nur das Partizip',d:'Passe das Partizip an das Subjekt an.',g:()=>{const x=R(PV);const n=Math.random()<.4;const art=G.art.def[x[2]][n?1:0];const w=n?plw(x[1]):x[1];const t=R(['pres','indef','perf']);return{q:fin(`${art} ${w} ${conj(t,'ser',n?5:2)} ___ por ${x[3]}.`),a:ppA(x[0],x[2],n),h:x[0]}}},
 {t:'Gemischte Übung',d:'Alles zum Passiv.',g:()=>null}]);mix(last());

/* 9 Indirekte Rede */
const QS=[['Ana','f',2],['Pedro','m',2],['mi madre','f',2],['mis padres','m',5],['el profesor','m',2],['mis amigas','f',5]];
const swap=p=>({0:2,1:0,2:2,3:5,4:3,5:5})[p];
const ir1=(tense,dicho)=>()=>{const v=R(A);const sp=R(QS);const p=R([0,3]);const sub=sp[2]===5?(p===0?5:5):(p===0?2:5);const orig=conj(tense,v.i,p);const target=sp[2]===5&&p===0?null:sub;if(target==null)return null;const said=conj(dicho.t,v.i,sp[2]===5?5:(p===3?5:2));return{q:fin(`${sp[0]}: "${cap(orig)} ${v.c}." → ${cap(sp[0])} ${dicho.v} que ___ ${v.c}.`),a:said,h:v.i}};
const sayPres=()=>{const v=R(A);const sp=R(QS);const own=Math.random()<.6;const p=own?0:3;const orig=conj('pres',v.i,sp[2]===5&&p===0?3:p);const tp_=sp[2]===5?5:(p===3?5:2);return{q:fin(`${sp[0]}: "${cap(orig)} ${v.c}." → ${cap(sp[0])} ${sp[2]===5?'dicen':'dice'} que ___ ${v.c}.`),a:conj('pres',v.i,tp_),h:v.i}};
const sayPast=(from,to)=>()=>{const v=R(A);const sp=R(QS);const pl=sp[2]===5;const po=pl?3:0;const orig=conj(from,v.i,po);return{q:fin(`${sp[0]}: "${cap(orig)} ${v.c}." → ${cap(sp[0])} ${sp[2]===5?'dijeron':'dijo'} que ___ ${v.c}.`),a:conj(to,v.i,pl?5:2),h:`${v.i} (${G.TNAME[from]} → ${G.TNAME[to]})`}};
const askSi=()=>{const v=R(A);const sp=R(QS);return{q:fin(`${sp[0]}: "¿${cap(conj('pres',v.i,1))} ${v.c}?" → ${cap(sp[0])} me ${sp[2]===5?'preguntan':'pregunta'} si ___ ${v.c}.`),a:conj('pres',v.i,0),h:v.i+' (ich)'}};
const askW=()=>{const v=R(A);const sp=R(QS);const w=R(['dónde','cuándo','por qué','cómo']);return{q:fin(`${sp[0]}: "¿${cap(w)} ${conj('pres',v.i,1)} ${v.c}?" → ${cap(sp[0])} me ${sp[2]===5?'preguntan':'pregunta'} ___ ${conj('pres',v.i,0)} ${v.c}.`),a:w,h:'Fragewort'}};
const askVerb=()=>{const v=R(A);const sp=R(QS);const w=R(['dónde','cuándo','por qué','cómo']);return{q:fin(`${sp[0]}: "¿${cap(w)} ${conj('pres',v.i,1)} ${v.c}?" → ${cap(sp[0])} me ${sp[2]===5?'preguntan':'pregunta'} ${w} ___ ${v.c}.`),a:conj('pres',v.i,0),h:v.i+' (ich)'}};
const order=()=>{const v=R(IMV);const sp=R(QS);return{q:fin(`${sp[0]}: "¡${cap(G.T.impTu(v.i))} ${v.c}!" → ${cap(sp[0])} me ${sp[2]===5?'dicen':'dice'} que ___ ${v.c}.`),a:conj('subj',v.i,0),h:v.i+' (Aufforderung → Subj.)'}};
tp('b1-indir','Indirekte Rede (einfach)',`<ul><li>Mit <b>dice que</b> (Gegenwart) bleibt die Zeit gleich, nur die <b>Person</b> ändert sich: <i>"Estoy cansada." → Dice que está cansada.</i></li>
<li>Ja/Nein-Fragen mit <b>si</b>, sonst mit dem Fragewort (mit Akzent): <i>Me pregunta si vengo. Me pregunta dónde vivo.</i></li>
<li>Aufforderungen → <b>que + Subjuntivo</b>: <i>"¡Ven!" → Me dice que vaya.</i></li>
<li>Mit <b>dijo que</b> (Vergangenheit) verschieben sich die Zeiten: Präsens → Imperfecto, Perfecto/Indefinido → Pluscuamperfecto, Futur → Konditional.</li></ul>`,[
 {t:'dice que: Personenwechsel',d:'Gib wieder, was die Person sagt (Präsens).',g:sayPres},
 {t:'dice que: Perfecto bleibt',d:'Die Zeit bleibt, die Person ändert sich.',g:()=>{const v=R(A);const sp=R(QS);const pl=sp[2]===5;return{q:fin(`${sp[0]}: "${cap(conj('perf',v.i,pl?3:0))} ${v.c}." → ${cap(sp[0])} ${sp[2]===5?'dicen':'dice'} que ___ ${v.c}.`),a:conj('perf',v.i,pl?5:2),h:v.i}}},
 {t:'Ja/Nein-Fragen: si',d:'Me pregunta si … (ich).',g:askSi},
 {t:'W-Fragen: das Fragewort',d:'Setze das Fragewort (mit Akzent) ein.',g:askW},
 {t:'W-Fragen: das Verb',d:'Setze das Verb ein (ich).',g:askVerb},
 {t:'Aufforderungen',d:'Imperativ → que + Subjuntivo.',g:order},
 {t:'dijo que: Präsens → Imperfecto',d:'Verschiebe die Zeit.',g:sayPast('pres','imperf')},
 {t:'dijo que: Perfecto → Pluscuamperfecto',d:'Verschiebe die Zeit.',g:sayPast('perf','plus')},
 {t:'dijo que: Futur → Konditional',d:'Verschiebe die Zeit.',g:sayPast('fut','cond')},
 {t:'Gemischte Übung',d:'Alles zur indirekten Rede.',g:()=>null}]);mix(last());

/* 10 Relativsätze */
const RNS=()=>{const n=Math.random()<.5?N():NP();const pl=G.plural(n.w)&&Math.random()<.35;return{n,pl,w:pl?G.plural(n.w):n.w,art:G.art.def[n.g][pl?1:0]}};
const CUYO=()=>{const owner=R(['El chico','La señora','El escritor','La empresa','Mi vecino','La niña','El profesor','La ciudad']);const x=RNS();const v=R(['es muy famoso','está en el hospital','viven en Madrid','me encanta','conozco bien']);return{q:`${owner} ___ ${x.w} ${R(['es','son']) } … `.replace(/ \.\.\. $/,'')+'',a:'',h:''}};
const cuyo=(n,pl)=>'cuy'+(n.g==='f'?'a':'o')+(pl?'s':'');
const CUY=()=>{const owner=R(['El chico','La señora','El escritor','La empresa','Mi vecino','La niña','El profesor','Un amigo']);const x=RNS();return{q:`${owner} ___ ${x.w} ${x.pl?'conoces':'conoces'} vive aquí.`.replace('conoces vive aquí',R(['conoces vive aquí','viste ayer es famoso'])),a:cuyo(x.n,x.pl),h:x.n.de}};
const CUY2=()=>{const owner=R([['Tengo un amigo','m'],['Conozco a una chica','f'],['Es un escritor','m'],['Es una empresa','f'],['Vivo en una casa','f'],['Es un pueblo','m']]);const x=RNS();const adj=R(['bonito','famoso','grande','antiguo','nuevo','caro','simpático']);return{q:`${owner[0]} ___ ${x.w} ${x.pl?'son':'es'} muy ${G.adj(adj,x.n.g,x.pl?1:0)}.`,a:cuyo(x.n,x.pl),h:x.n.de}};
const PREPQ=()=>{const x=RNS();const p=R([['con','hablo'],['en','pienso'],['de','te hablé'],['para','trabajo'],['sobre','escribo'],['por','lucho'],['sin','no puedo vivir'],['a','me refiero']]);const a=x.art+' que';return{q:fin(`${x.art} ${x.w} ${p[0]} ___ ${p[1]} ${x.pl?'son':'es'} importante${x.pl?'s':''}.`),a:p[0]==='a'&&x.art==='el'?'el que':a,h:x.n.de}};
const LOQ=G.lines(`No {entiendo|sé|recuerdo|creo} ___ {dices|quieres|pasa|pasó}. | lo que
{Llegó tarde|No llamó|Se fue sin pagar|Perdió las llaves}, ___ {me molestó|nos sorprendió|fue un problema}. | lo que/lo cual
___ más me gusta es la playa. | Lo que
Llegó tarde, ___ me molestó mucho. | lo que/lo cual
Haz ___ quieras. | lo que
Es todo ___ tengo. | lo que
___ pasó ayer fue increíble. | Lo que
Me dijo la verdad, ___ le agradezco. | lo que/lo cual
No sé ___ quieres. | lo que/qué
___ necesitas es dormir. | Lo que
Perdí el tren, por ___ llegué tarde. | lo que/lo cual
Dime ___ piensas. | lo que/qué
Aprobó el examen, ___ nos sorprendió. | lo que/lo cual
___ importa es estar juntos. | Lo que
Eso es justo ___ buscaba. | lo que
Hizo ___ pudo. | lo que`);
const LOSQUE=G.lines(`___ quieran venir, pueden venir. (diejenigen, die) | Los que/Quienes
___ estudian, aprueban. (die, die) | Los que/Quienes
Mi coche es ___ está aparcado allí. (der, der) | el que
Esta camisa no, prefiero ___ compré ayer. (die, die) | la que
De todos los libros, ___ más me gustan son los de historia. | los que
___ llegue primero, gana. (wer) | El que/Quien
___ no tienen entrada, no pueden pasar. | Los que/Quienes
De las dos casas, ___ tiene jardín es más cara. | la que
Mis amigos son ___ están bailando. | los que
Estas son las fotos de ___ te hablé. | las que
___ mucho abarca, poco aprieta. (Sprichwort) | Quien
Este es el chico con ___ salgo. | el que/quien`);
const RELSUB=()=>{const x=R([['un piso','m'],['una casa','f'],['un trabajo','m'],['una persona','f'],['un coche','m'],['un profesor','m'],['una novia','f'],['un compañero','m']]);const v=R(A);const ex=Math.random()<.5;const p=2;return{q:`${ex?'Tengo':'Busco'} ${x[0]} que ___ ${v.c}.`,a:conj(ex?'pres':'subj',v.i,p),h:v.i+(ex?' (gibt es)':' (gesucht)')}};
tp('b1-relativ','Relativsätze: el que, lo que, cuyo, donde',`<ul><li>Nach Präpositionen: <b>el que, la que, los que, las que</b> (angeglichen an das Bezugswort): <i>la casa en la que vivo, los amigos con los que salgo</i>. Bei Personen auch <i>quien(es)</i>.</li>
<li><b>lo que</b> = das, was; bezieht sich auf einen ganzen Satz: <i>Llegó tarde, lo que me molestó.</i></li>
<li><b>cuyo, cuya, cuyos, cuyas</b> = dessen/deren; richtet sich nach dem <b>Besitz</b>: <i>la chica cuyo padre es médico</i>.</li>
<li><b>donde</b> für Orte. <b>el que / los que</b> ohne Bezugswort = derjenige, der: <i>Los que quieran, pueden venir.</i></li>
<li>Gesuchtes, Unbekanntes → Subjuntivo: <i>Busco a alguien que sepa alemán.</i></li></ul>`,[
 {t:'Präposition + el/la/los/las que',d:'Setze Artikel + que ein.',g:PREPQ},
 {t:'cuyo, cuya, cuyos, cuyas',d:'cuyo richtet sich nach dem folgenden Nomen.',g:CUY2},
 {t:'lo que',d:'das, was / was (bezogen auf den ganzen Satz).',g:G.bt(LOQ.join('\n'))},
 {t:'donde und en el que',d:'Orte: donde oder en + Artikel + que.',g:()=>{const p=R(G.lines(`ciudad|f\npueblo|m\nbar|m\nrestaurante|m\nhotel|m\nplaya|f\ncasa|f\noficina|f\nparque|m\nbarrio|m\ncalle|f\nescuela|f\nempresa|f\npaís|m`)).split('|');return{q:fin(`${G.art.def[p[1]][0]} ${p[0]} ___ ${R(['vivo','trabajo','nací','comemos','estudié','nos conocimos','pasé mi infancia'])} es ${G.adj(R(['bonito','pequeño','grande','antiguo','famoso','tranquilo']),p[1],0)}.`),a:`donde/en ${G.art.def[p[1]][0]} que`,h:'Ort'}}},
 {t:'el que / los que ohne Bezugswort',d:'derjenige, der … / wer …',g:G.bt(LOSQUE.join('\n'))},
 {t:'quien oder el que nach Präposition',d:'Bei Personen beides möglich.',g:()=>{const x=R([['El chico','el','quien'],['La chica','la','quien'],['Los amigos','los','quienes'],['Las vecinas','las','quienes'],['El profesor','el','quien'],['La doctora','la','quien']]);const p=R(['con','de','para','a']);const v={con:'hablé',de:'te hablé',para:'trabajo',a:'llamé'}[p];return{q:`${x[0]} ${p} ___ ${v} ${/^L(os|as)/.test(x[0])?'son':'es'} muy amable${/^L(os|as)/.test(x[0])?'s':''}.`,a:`${x[2]}/${x[1]} que`,h:'Person'}}},
 {t:'Relativsatz mit Subjuntivo',d:'Gibt es das (Ind.) oder wird es gesucht (Subj.)?',g:RELSUB},
 {t:'Sätze verbinden mit cuyo',d:'Verbinde: Der Besitz steht nach cuyo.',g:()=>{const o=R([['Tengo un amigo','m'],['Conozco a una mujer','f'],['Es un artista','m']]);const x=RNS();const adj=R(['famoso','enfermo','nuevo','simpático']);return{q:`${o[0]}. ${cap(G.art.def[o[1]][0])} ${x.w} de ${o[1]==='m'?'él':'ella'} ${x.pl?'son':'es'} ${G.adj(adj,x.n.g,x.pl?1:0)}. → ${o[0]} ___ ${x.w} ${x.pl?'son':'es'} ${G.adj(adj,x.n.g,x.pl?1:0)}.`,a:cuyo(x.n,x.pl),h:'dessen/deren'}}},
 {t:'Fehler verbessern',d:'Das Relativpronomen in [Klammern] ist falsch.',g:()=>{const k=RN(0,2);if(k===0){const x=RNS();const r=cuyo(x.n,x.pl);const w=R(['cuyo','cuya','cuyos','cuyas'].filter(c=>c!==r));return{q:`Es el autor [${w}] ${x.w} me gustan. → richtig: ___`,a:r,h:'cuyo angleichen'}}if(k===1){const x=RNS();const w=R(['que','donde','quien']);return{q:fin(`${x.art} ${x.w} con [${w}] trabajo ${x.pl?'son':'es'} nuev${x.n.g==='f'?'a':'o'}${x.pl?'s':''}.`)+' → richtig: ___',a:`${x.art} que`,h:'Präposition + Artikel + que'}}return{q:`No entiendo [que] dices. → richtig: ___`.replace('dices',R(['dices','quieres','pasa','piensas'])),a:'lo que',h:'das, was'}}},
 {t:'Gemischte Übung',d:'Alles zu Relativsätzen.',g:()=>null}]);mix(last());

/* 11 Nebensätze */
const MAINF=['te llamaré','iremos a la playa','haremos una fiesta','te lo explicaré','compraremos un coche','estaré más tranquilo','podremos descansar','empezaremos a comer'];
const tsub=(conjs,o={})=>()=>{const c=R(conjs);const v=R(ACT);const[p,s]=G.subj();const m=R(MAINF);return{q:fin(`${c} ${s} ___ ${v.c}, ${m}.`),a:conj('subj',v.i,p),h:v.i+(o.h?' '+o.h:'')}};
const ANTES=()=>{const v=R(ACT);const[p,s]=G.subj();const same=Math.random()<.5;const c=R(['antes de','después de','sin','hasta']);if(same)return{q:fin(`Yo ${R(['me lavo las manos','lo pienso bien','te llamo','apago la luz'])} ${c} ___ ${v.c}.`),a:v.i,h:'gleiches Subjekt → Infinitiv'};if(p===0)return null;return{q:fin(`Yo ${R(['me lavo las manos','lo pienso bien','te llamo','apago la luz'])} ${c} que ${s} ___ ${v.c}.`),a:conj('subj',v.i,p),h:'anderes Subjekt → que + Subj.'}};
const AUNQ=()=>{const v=R(A);const[p,s]=G.subj();const fact=Math.random()<.5;return{q:fin(`Aunque ${s} ___ ${v.c}, ${R(['no estoy contento','voy a ir','no lo creo','seguiré intentándolo','no cambia nada'])}. ${fact?'(Tatsache)':'(vielleicht / egal ob)'}`),a:conj(fact?'pres':'subj',v.i,p),h:v.i}};
const CAUS=G.lines(`___ no {tenía dinero|tenía tiempo|me encontraba bien|había nadie}, {no compré nada|me fui a casa|no salí}. | Como | da (am Anfang)
{No vino|Se quedó en casa|No comió} ___ {estaba enfermo|tenía fiebre|no tenía hambre}. | porque | weil
{Estaba cansado|No tenía dinero|Llovía}, ___ {me quedé en casa|no salí|cogí un taxi}. | así que/por eso | also
No vino ___ estaba enfermo. | porque | weil
___ ya es tarde, nos vamos. | Ya que/Puesto que/Como | da ja
No tengo coche, ___ voy en bici. | así que/por eso | deshalb
Estaba cansado, ___ me acosté. | así que/por eso | also
Llovía mucho; ___, nos quedamos en casa. | por eso/por lo tanto | deshalb
___ hace buen tiempo, comemos fuera. | Como/Ya que | da
No estudió, ___ suspendió. | así que/por eso | also
Te lo digo ___ eres mi amigo. | porque | weil
___ no contestas, te escribo. | Como/Ya que | da
Habla muy bien español ___ vivió en Perú. | porque/ya que | weil
Perdimos el tren, ___ llegamos tarde. | así que/por eso | deshalb
___ todos están aquí, empezamos. | Ya que/Puesto que/Como | da nun
Es muy caro; ___, no lo compro. | por eso/por lo tanto | deshalb`);
const ENCU=()=>{const v=R(ACT);const[p,s]=G.subj();const c=R(['En cuanto','Tan pronto como','Hasta que','Una vez que']);const past=Math.random()<.4;if(past)return{q:fin(`${c} ${s} ___ ${v.c}, ${R(['me llamó','nos fuimos','empezó la fiesta','todo cambió'])}.`),a:conj('indef',v.i,p),h:v.i+' (Vergangenheit)'};return{q:fin(`${c} ${s} ___ ${v.c}, ${R(MAINF)}.`),a:conj('subj',v.i,p),h:v.i+' (Zukunft)'}};
const NCHO=G.lines(`Te llamo ___ {llegue a casa|termine|sepa algo}. | cuando/en cuanto | sobald
Te lo {explico|repito|digo} ___ lo {entiendas|sepas|recuerdes}. | para que | damit
No me voy ___ {termines|vuelvas|me lo digas}. | hasta que | bis
Estudio ___ aprobar. | para | um zu
Te lo explico ___ lo entiendas. | para que | damit
No me voy ___ termines. | hasta que | bis
Sal ___ empiece a llover. | antes de que | bevor
___ estaba cansado, fue a trabajar. | Aunque | obwohl
Lo hago ___ me lo pides. | porque | weil
___ quieras, puedes venir. | Cuando/Si | wann/wenn
Lee ___ yo cocino. | mientras | während
Salió ___ decir nada. | sin | ohne
Se fue ___ que nadie lo viera. | sin | ohne dass
___ llegues, avísame. | Cuando/En cuanto | wenn/sobald
Ahorro dinero ___ mis hijos puedan estudiar. | para que | damit
Lo compro ___ sea caro. | aunque | auch wenn
No salgas ___ terminar los deberes. | antes de/sin | bevor/ohne
Lávate las manos ___ comer. | antes de | vor`);
tp('b1-neben','Nebensätze: Zeit, Zweck, Grund, Gegensatz, Folge',`<ul><li><b>Zeit:</b> <i>cuando, en cuanto, tan pronto como, hasta que</i> + Indikativ (Gewohnheit, Vergangenheit) oder <b>Subjuntivo</b> (Zukunft): <i>Cuando llegues, llámame.</i> <i>antes de que</i> immer + Subjuntivo.</li>
<li><b>Zweck:</b> <i>para</i> + Infinitiv (gleiches Subjekt), <i>para que</i> + Subjuntivo.</li>
<li><b>Grund:</b> <i>porque, ya que, puesto que</i>; <i>como</i> am Satzanfang.</li>
<li><b>Gegensatz:</b> <i>aunque</i> + Indikativ (Tatsache) oder + Subjuntivo (Möglichkeit/egal ob).</li>
<li><b>Folge:</b> <i>así que, por eso, por lo tanto</i>.</li>
<li><i>antes de, después de, sin, hasta</i> + Infinitiv bei gleichem Subjekt, sonst + <i>que</i> + Subjuntivo.</li></ul>`,[
 {t:'cuando + Subjuntivo (Zukunft)',d:'Setze den Subjuntivo ein.',g:tsub(['Cuando'])},
 {t:'Infinitiv oder que + Subjuntivo?',d:'antes de, después de, sin, hasta',g:ANTES},
 {t:'para oder para que?',d:'Gleiches Subjekt → para + Infinitiv.',g:()=>{const v=R(A);const[p,s]=G.subj();const same=Math.random()<.5;const m=R(['Ahorro dinero','Te lo explico','Hablo despacio','Estudio mucho','Trabajo los sábados']);if(same)return{q:fin(`${m} para ___ ${v.c}.`),a:v.i,h:'gleiches Subjekt'};if(p===0)return null;return{q:fin(`${m} para que ${s} ___ ${v.c}.`),a:conj('subj',v.i,p),h:v.i}}},
 {t:'aunque: Tatsache oder Möglichkeit?',d:'aunque + Indikativ oder Subjuntivo.',g:AUNQ},
 {t:'Grund und Folge',d:'como, porque, ya que, así que, por eso …',g:G.bt(CAUS.join('\n'))},
 {t:'en cuanto, hasta que …',d:'Zukunft → Subjuntivo, Vergangenheit → Indefinido.',g:ENCU},
 {t:'antes de que',d:'Immer mit Subjuntivo.',g:tsub(['Antes de que'])},
 {t:'mientras',d:'mientras + Indikativ (gleichzeitig) oder Subjuntivo (solange, Zukunft).',g:()=>{const v=R(A);const[p,s]=G.subj();const fut=Math.random()<.5;return{q:fin(`Mientras ${s} ___ ${v.c}, ${fut?R(['no habrá problemas','todo irá bien','estaré tranquilo']):R(['yo leo','yo cocino','los niños juegan'])}.`),a:conj(fut?'subj':'pres',v.i,p),h:v.i+(fut?' (solange, Zukunft)':' (während, gleichzeitig)')}}},
 {t:'Die passende Konjunktion',d:'Setze die passende Konjunktion ein.',g:G.bt(NCHO.join('\n'))},
 {t:'Gemischte Übung',d:'Alles zu Nebensätzen.',g:()=>null}]);mix(last());

/* 12 Konjunktionen */
const KON=G.lines(`Es caro; ___, lo voy a comprar. | sin embargo/no obstante | trotzdem/jedoch
Habla inglés y, ___, francés. | además | außerdem
Estaba enfermo, ___ no vino. | por eso/así que | deshalb
Yo prefiero el mar; mi hermano, ___, prefiere la montaña. | en cambio/por el contrario | dagegen
Llegó tarde, ___ el tren se retrasó. | porque/ya que | weil
No es rojo ___ azul. | sino | sondern
No solo canta, ___ también baila. | sino que | sondern auch
Es el hermano de mi madre, ___, mi tío. | es decir/o sea | das heißt
Estudia mucho, ___ saca malas notas. | pero/sin embargo | aber
___ llueva, iremos a la playa. | Aunque | auch wenn
Ana trabaja ___ Pedro descansa. | mientras/mientras que | während
Ni siquiera me saludó, ___ me miró. | ni | (nicht einmal …) noch
No tengo tiempo ___ dinero. | ni | noch
___ me lo pidas, no lo haré. | Aunque | auch wenn
Primero lavamos, ___ cortamos y ___ cocinamos. | luego | dann
___ todo, quiero darte las gracias. | Ante | vor allem
Es inteligente; ___, no es muy trabajador. | sin embargo/no obstante | jedoch
Tienes fiebre, ___ quédate en casa. | así que/por lo tanto | also
Me gusta el cine; ___, no voy mucho. | sin embargo | trotzdem
El hotel es bonito y, ___, barato. | además | außerdem
No vino a la fiesta. ___, no lo invitaron. | De hecho | tatsächlich
Es muy simpático. ___, es un poco tímido. | Eso sí | allerdings
Hace frío. ___, no llueve. | Al menos/Por lo menos | wenigstens
Pienso, ___ existo. | luego | also (folglich)
___ de estudiar, trabaja. | Además | außer
Lo haré ___ no quiera. | aunque | auch wenn
Puedes venir, ___ llegues pronto. | siempre que/con tal de que | vorausgesetzt dass
No salgas ___ te llame. | hasta que | bis
Es español, ___ vive en Alemania. | pero | aber
___ un lado, es caro; ___ otro, es muy bueno. | Por | einerseits/andererseits`);

const CONTR=[['Es caro','lo voy a comprar'],['Estudia mucho','saca malas notas'],['Hace frío','vamos a la playa'],['Está cansado','sigue trabajando'],['Tiene mucho dinero','no es feliz'],['El hotel es bonito','está lejos del centro'],['Me gusta el cine','no voy mucho'],['Es inteligente','no es muy trabajador'],['Habla poco','es muy simpático'],['Llovía','salimos a pasear'],['No tengo tiempo','te ayudo'],['El examen era difícil','aprobé'],['Es muy joven','tiene mucha experiencia'],['Vive cerca','siempre llega tarde']];
const GCON=()=>{const x=R(CONTR);if(Math.random()<.5)return{q:`${x[0]}, ___ ${x[1]}.`,a:'pero',h:'aber'};return{q:`${x[0]}; ___, ${x[1]}.`,a:'sin embargo/no obstante',h:'trotzdem/jedoch'}};
const GCAMB=()=>{const P=[['Yo','mi hermano'],['Ana','Pedro'],['Mis padres','mis abuelos'],['En el norte','en el sur'],['Mi madre','mi padre'],['Los niños','los adultos']];const V=[['prefiere el mar','prefiere la montaña'],['come carne','es vegetariano'],['trabaja mucho','no hace nada'],['llueve mucho','hace sol'],['se levanta temprano','duerme hasta tarde'],['habla mucho','casi no habla']];const p=R(P),v=R(V);return{q:`${p[0]} ${v[0]}; ${p[1]}, ___, ${v[1]}.`.replace(/^Yo prefiere/,'Yo prefiero').replace(/^Yo come/,'Yo como').replace(/^Yo trabaja/,'Yo trabajo').replace(/^Yo se levanta/,'Yo me levanto').replace(/^Yo habla/,'Yo hablo').replace(/^Yo llueve.*$/,''),a:'en cambio/por el contrario',h:'dagegen'}};
const GADEM=()=>{const k=Math.random()<.5;if(k){const A2=[['bonito','barato'],['grande','tranquilo'],['moderno','cómodo'],['simpático','muy trabajador'],['rápido','seguro'],['interesante','fácil de leer']];const x=R(A2);const sb=R(['El hotel','El piso','El coche','Mi jefe','El curso','El libro']);return{q:`${sb} es ${x[0]} y, ___, ${x[1]}.`,a:'además',h:'außerdem'}}const D=[['el hermano de mi madre','mi tío'],['la hija de mi hermana','mi sobrina'],['el padre de mi padre','mi abuelo'],['en 2 días','el miércoles'],['vegetariano','no come carne'],['bilingüe','habla dos idiomas'],['jubilado','ya no trabaja'],['soltero','no está casado'],['madrugador','se levanta muy temprano'],['puntual','siempre llega a tiempo']];const x=R(D);return{q:`Es ${x[0]}, ___, ${x[1]}.`,a:'es decir/o sea',h:'das heißt'}};
const GAUNQ=()=>{const k=RN(0,2);if(k===0){const x=R(CONTR);return{q:`___ ${x[0].charAt(0).toLowerCase()+x[0].slice(1)}, ${x[1]}.`,a:'Aunque',h:'obwohl'}}if(k===1){const x=R([['Ana trabaja','Pedro descansa'],['Yo cocino','tú pones la mesa'],['Mi hermano estudia','mi hermana juega'],['Unos bailan','otros cantan'],['En verano hace calor','en invierno hace frío']]);return{q:`${x[0]} ___ ${x[1]}.`,a:'mientras/mientras que',h:'während'}}const x=R([['No me voy','termines'],['Esperamos','llegue el autobús'],['No salgas','te llame'],['Seguiré intentándolo','lo consiga'],['Quédate aquí','vuelva']]);return{q:`${x[0]} ___ ${x[1]}.`,a:'hasta que',h:'bis'}};
const KONby=re=>G.bt(KON.filter(l=>re.test(l)).join('\n'));
tp('b1-konj','Konjunktionen und Konnektoren',`<table><tr><td>pero, sin embargo, no obstante</td><td>aber, jedoch, trotzdem</td></tr><tr><td>además</td><td>außerdem</td></tr><tr><td>por eso, así que, por lo tanto</td><td>deshalb, also</td></tr><tr><td>en cambio, por el contrario, mientras que</td><td>dagegen, während</td></tr><tr><td>sino, sino que</td><td>sondern (nach Verneinung)</td></tr><tr><td>es decir, o sea</td><td>das heißt</td></tr><tr><td>aunque</td><td>obwohl, auch wenn</td></tr><tr><td>ni … ni</td><td>weder … noch</td></tr></table>
<p><i>sino</i> vor einem Wort, <i>sino que</i> vor einem Satz mit Verb. <i>sin embargo</i> steht meist nach Semikolon oder Punkt.</p>`,[
 {t:'Gegensatz',d:'pero, sin embargo, en cambio …',g:G.any(GCON,GCAMB,KONby(/trotzdem|jedoch|dagegen|aber|allerdings/))},
 {t:'Folge',d:'por eso, así que, por lo tanto',g:()=>{const pairs=[['Estaba cansado','me acosté pronto'],['No tenía dinero','no salí'],['Llovía','cogí el paraguas'],['El tren se retrasó','llegué tarde'],['Tenía hambre','me hice un bocadillo'],['El examen era difícil','estudié mucho'],['No me encontraba bien','fui al médico'],['Hacía calor','fuimos a la piscina'],['No había nadie','me fui a casa'],['Me gusta mucho','lo compré'],['Perdí las llaves','no pude entrar'],['Era tarde','tomamos un taxi'],['No entendía nada','pregunté al profesor'],['Hacía buen tiempo','comimos fuera'],['Estaba enfermo','no fui a trabajar'],['Se acabó la leche','fui al supermercado'],['No sonó el despertador','llegué tarde'],['Ganamos el partido','lo celebramos'],['El coche no arrancaba','fuimos en bus'],['Quería aprender','me apunté a un curso']];const x=R(pairs);const c=R(['por eso','así que','por lo tanto']);return{q:`${x[0]}, ___ ${x[1]}.`,a:'por eso/así que/por lo tanto',h:'deshalb/also'}}},
 {t:'sino oder sino que?',d:'sino + Wort, sino que + Satz.',g:()=>{const k=Math.random()<.5;if(k){const x=R([['rojo','azul'],['mi hermano','mi primo'],['el lunes','el martes'],['caro','barato'],['en Madrid','en Sevilla'],['médico','enfermero'],['alemán','austriaco'],['mi coche','el de mi padre'],['hoy','mañana'],['un gato','un perro'],['por la mañana','por la tarde'],['de Perú','de Chile'],['para mí','para ti'],['fácil','difícil']]);return{q:`No es ${x[0]}, ___ ${x[1]}.`,a:'sino',h:'sondern'}}const x=R([['No lo compró','lo alquiló'],['No estudia','trabaja'],['No me llamó','me escribió'],['No vino en coche','vino andando'],['No se quedó','se fue enseguida'],['No lo dijo','lo gritó'],['No se enfadó','se rió'],['No lo arregló','lo rompió más'],['No pidió perdón','se fue'],['No compró pan','compró pasteles'],['No trabaja','estudia'],['No duerme','lee toda la noche'],['No contestó','colgó']]);return{q:`${x[0]}, ___ ${x[1]}.`,a:'sino que',h:'sondern (+ Verb)'}}},
 {t:'además, es decir, o sea',d:'Ergänzung und Erklärung.',g:G.any(GADEM,KONby(/außerdem|das heißt|außer/))},
 {t:'aunque, mientras, hasta que',d:'Setze die passende Konjunktion ein.',g:G.any(GAUNQ,KONby(/auch wenn|während|bis|vorausgesetzt/))},
 {t:'ni … ni',d:'weder … noch',g:()=>{const X=[['No bebo',['café','té','vino','cerveza','leche','alcohol']],['No como',['carne','pescado','huevos','dulces','pan']],['No tengo',['tiempo','dinero','coche','bici','hermanos','hijos','perro']],['No hablo',['inglés','francés','ruso','chino']],['No conozco',['Madrid','Sevilla','Lima','Roma']]];const x=R(X);const a=R(x[1]),b=R(x[1]);if(a===b)return null;return{q:`${x[0]} ${a} ___ ${b}.`,a:'ni',h:'noch'}}},
 {t:'Satzanfang',d:'Welcher Konnektor beginnt den zweiten Satz?',g:()=>{const x=R([['Es caro.','Lo voy a comprar.','Sin embargo','trotzdem'],['No vino.','Nadie lo invitó.','De hecho','tatsächlich'],['Hace frío.','No llueve.','Al menos','wenigstens'],['Es simpático.','Es un poco tímido.','Eso sí','allerdings'],['Tengo fiebre.','Me quedo en casa.','Por eso','deshalb'],['Es bonito.','Es barato.','Además','außerdem'],['Yo trabajo.','Tú descansas.','En cambio','dagegen'],['Hay que ahorrar.','No gastes tanto.','Es decir','das heißt'],['Estudió mucho.','Suspendió.','Sin embargo','trotzdem'],['El tren llegó tarde.','Perdimos la conexión.','Por eso','deshalb'],['Me encanta viajar.','Viajo poco.','No obstante','jedoch'],['La casa es pequeña.','Tiene jardín.','Eso sí','allerdings'],['Es un buen trabajo.','Está bien pagado.','Además','außerdem'],['El restaurante estaba cerrado.','Cenamos en casa.','Por lo tanto','folglich'],['A mí me gusta el campo.','A mi novia le gusta la ciudad.','En cambio','dagegen'],['No dijo nada.','Ni siquiera me miró.','De hecho','tatsächlich']]);return{q:`${x[0]} ___, ${x[1].charAt(0).toLowerCase()+x[1].slice(1)}`,a:x[2],h:x[3]}}},
 {t:'Alle Konnektoren',d:'Setze den passenden Konnektor ein.',g:G.bt(KON.join('\n'))},
 {t:'Mit deutschem Hinweis',d:'Übersetze den Konnektor.',g:G.bt(KON.join('\n'))},
 {t:'Gemischte Übung',d:'Alles zu Konnektoren.',g:()=>null}]);mix(last());

/* 13 por und para im Detail */
const PP=G.lines(`Este regalo es ___ {mi madre|ti|Ana|los niños}. | para | Empfänger
Estudio ___ {ser médico|aprobar|trabajar en España|entender a la gente}. | para | Zweck
Salimos ___ {Madrid|la playa|el aeropuerto|Lima} a las ocho. | para | Richtung/Ziel
Necesito el informe ___ el {lunes|viernes|día 15}. | para | Frist
___ {mí|ti|ella|nosotros}, el español es fácil. | Para | Meinung
___ ser {extranjero|tan joven|principiante}, habla muy bien. | Para | für (Vergleich)
Gracias ___ {la ayuda|el regalo|todo|venir}. | por | Dank/Grund
Lo hice ___ {ti|amor|mi familia|necesidad}. | por | Grund/zuliebe
Paseamos ___ {el parque|la playa|el centro|la ciudad}. | por | durch
Te llamo ___ {teléfono|la tarde|la noche}. | por | Mittel/Tageszeit
Lo compré ___ {veinte|cien|cinco} euros. | por | Preis/Tausch
Viajamos ___ {España|Europa|todo el país}. | por | durch/kreuz und quer
El libro fue escrito ___ {Cervantes|una periodista|mi abuelo}. | por | Urheber (Passiv)
Estuve en México ___ {dos semanas|un mes|tres años}. | por/durante | Zeitraum
Voy ___ {pan|el periódico|leche} a la tienda. | por | holen
Cien kilómetros ___ hora. | por | pro
El {tren|autobús|avión} pasa ___ {Toledo|Burgos|Zaragoza}. | por | über
No salimos ___ {la lluvia|el frío|la huelga}. | por | wegen
Trabajo ___ una empresa {alemana|grande|pequeña}. | para | für (Arbeitgeber)
Estoy ___ salir. (gleich) | por/a punto de | im Begriff
Esto no es ___ {comer|ti|niños}. | para | geeignet für
Te cambio mi {bici|libro|móvil} ___ tu {bici|libro|móvil}. | por | Tausch
Lo dejamos ___ mañana. | para | aufschieben auf
Lucha ___ sus derechos. | por | kämpfen für
Hablamos ___ {Skype|WhatsApp|teléfono}. | por | per
___ fin llegaste. | Por | endlich
___ supuesto que voy. | Por | natürlich
___ cierto, ¿viste a Ana? | Por | übrigens
Lo hice ___ si acaso. | por | für alle Fälle
___ lo visto, no viene. | Por | offenbar`);
const PPf=re=>G.bt(PP.filter(l=>re.test(l)).join('\n'));
tp('b1-porpara','Präpositionen im Detail: por und para',`<p><b>para</b> zeigt auf ein <b>Ziel</b>: Empfänger, Zweck (um zu), Richtung, Frist, Meinung (<i>para mí</i>), Vergleich (<i>para ser extranjero</i>).</p>
<p><b>por</b> zeigt auf <b>Grund, Weg und Mittel</b>: Grund (wegen, dank), durch/über einen Ort, ungefähre Zeit/Zeitraum, Preis und Tausch, Mittel (<i>por teléfono</i>), Urheber im Passiv, pro (<i>por hora</i>), holen (<i>voy por pan</i>).</p>
<p>Feste Ausdrücke: <i>por fin, por supuesto, por cierto, por si acaso, por lo visto, por eso</i>.</p>`,[
 {t:'para: Ziel, Zweck, Empfänger',d:'Alle Sätze brauchen para.',g:PPf(/\| para \|/)},
 {t:'por: Grund, Weg, Mittel',d:'Alle Sätze brauchen por.',g:PPf(/\| por(\/durante)? \|/)},
 {t:'por oder para?',d:'Entscheide.',g:G.bt(PP.join('\n'))},
 {t:'Feste Ausdrücke',d:'por fin, por supuesto, por cierto …',g:G.bt(`(endlich) ___ llegaste. | Por fin
(natürlich) ___ que te ayudo. | Por supuesto
(übrigens) ___, ¿has visto a {Ana|Pedro|Lucía}? | Por cierto
(für alle Fälle) Llévate el paraguas ___. | por si acaso
(offenbar) ___, no viene nadie. | Por lo visto
(deshalb) Estaba cansado; ___ me fui. | por eso
(zum Beispiel) Me gustan las frutas, ___, las fresas. | por ejemplo
(zumindest) ___ llama a tu madre. | Por lo menos/Al menos
(einerseits) ___ un lado, me gusta; por otro, es caro. | Por
(bitte) Pásame la sal, ___. | por favor
(auf jeden Fall) Te llamo mañana ___. | de todas formas/en todo caso
(im Moment) ___ no necesito nada. | Por ahora/Por el momento
(gegen Abend) Llegaremos ___ la noche. | por
(meinetwegen) ___ mí, puedes ir. | Por
(endlich) ¡___ es viernes! | Por fin
(im Allgemeinen) ___, como en casa. | Por lo general/En general`)},
 {t:'Zweck oder Grund?',d:'para (Ziel) oder por (Ursache)?',g:()=>{const v=R(A);const k=Math.random()<.5;return k?{q:fin(`Lo hago ___ ${v.i} ${v.c}. (um zu)`),a:'para',h:'Zweck'}:{q:fin(`Lo hago ___ ${R(['amor','ti','mis hijos','necesidad','miedo','costumbre','obligación'])}. (aus/wegen)`),a:'por',h:'Grund'}}},
 {t:'Zeit: por oder para?',d:'Frist (para) oder Zeitraum/Tageszeit (por)?',g:()=>{const k=Math.random()<.5;return k?{q:`Necesito ${R(['el informe','la traducción','las fotos','la respuesta'])} ___ el ${R(['lunes','viernes','día 3','fin de mes'])}.`,a:'para',h:'Frist'}:{q:`${R(['Trabajo','Estudio','Corro','Te llamo'])} ___ la ${R(['mañana','tarde','noche'])}.`,a:'por',h:'Tageszeit'}}},
 {t:'Ort: por oder para?',d:'Richtung/Ziel (para) oder durch/über (por)?',g:()=>{const c=R(['Madrid','Sevilla','el centro','la playa','el norte','Toledo','la montaña','el parque']);const k=Math.random()<.5;return{q:`${R(['El tren','Salimos','Vamos','El autobús'])} ${k?'sale':'pasa'} ___ ${c}.`.replace('Salimos sale','Salimos').replace('Salimos pasa','Pasamos').replace('Vamos sale','Vamos').replace('Vamos pasa','Pasamos'),a:k?'para':'por',h:k?'Ziel':'durch/über'}}},
 {t:'Preis, Tausch, pro',d:'Immer por.',g:()=>{const k=RN(0,2);if(k===0)return{q:`Lo vendí ___ ${G.num(RN(2,99))} euros.`,a:'por',h:'Preis'};if(k===1)return{q:`Te cambio mi ${R(['bici','libro','móvil','reloj'])} ___ tu ${R(['bici','libro','móvil','reloj'])}.`,a:'por',h:'Tausch'};return{q:`${G.num(RN(2,120))} ${R(['kilómetros','euros','personas','veces'])} ___ ${R(['hora','día','persona','semana'])}.`,a:'por',h:'pro'}}},
 {t:'para mí / para ser …',d:'Meinung und Vergleich: para.',g:G.bt(`___ {mí|ti|ella|nosotros|mis padres}, {el español|la paella|el fútbol|este trabajo} es {lo más importante|fácil|aburrido|genial}. | Para | Meinung
___ ser {extranjero|tan joven|principiante|su primer año}, {habla|juega|cocina|trabaja} muy bien. | Para | für (Vergleich)
Esta película no es ___ {niños|ti|mi abuela}. | para | geeignet für
___ {un niño|su edad|un principiante}, {es muy alto|sabe mucho|lo hace bien}. | Para | für (Vergleich)
___ {mi gusto|mí}, {hace demasiado calor|la sopa está salada|es muy caro}. | Para | Meinung`)},
 {t:'Gemischte Übung',d:'Alles zu por und para.',g:()=>null}]);mix(last());

/* 14 Verben mit Präpositionen */
const VP=G.lines(`acordarse|de|sich erinnern an|r
alegrarse|de|sich freuen über|r
aprender|a|lernen zu|
atreverse|a|sich trauen zu|r
ayudar|a|helfen zu|
casarse|con|heiraten|r
confiar|en|vertrauen auf|
consistir|en|bestehen in|
contar|con|zählen auf|
darse cuenta|de|bemerken|r
dejar|de|aufhören zu|
depender|de|abhängen von|
despedirse|de|sich verabschieden von|r
empezar|a|anfangen zu|
enamorarse|de|sich verlieben in|r
encargarse|de|sich kümmern um|r
enfadarse|con|sich ärgern über (Person)|r
fijarse|en|achten auf|r
insistir|en|bestehen auf|
interesarse|por|sich interessieren für|r
invitar|a|einladen zu|
negarse|a|sich weigern zu|r
olvidarse|de|vergessen|r
parecerse|a|ähneln|r
pensar|en|denken an|
preocuparse|por|sich sorgen um|r
quejarse|de|sich beschweren über|r
reírse|de|lachen über|r
soñar|con|träumen von|
tardar|en|brauchen (Zeit) um|
tratar|de|versuchen zu|
volver|a|wieder tun|
cansarse|de|müde werden von|r
arrepentirse|de|bereuen|r
convertirse|en|sich verwandeln in|r
luchar|por|kämpfen für|
quedar|con|sich verabreden mit|
salir|con|ausgehen mit / zusammen sein mit|
acabar|de|gerade getan haben|
disfrutar|de|genießen|
hablar|de|sprechen über|
servir|para|dienen zu|`).map(l=>{const[i,p,d,r]=l.split('|');return{i,p,d,r:!!r}});
const VPC={de:['mi infancia','ti','la noticia','fumar','todo','sus amigos','la comida','mis padres'],a:['hablar español','nadar','mi padre','mi madre','la fiesta','conducir','decirlo'],con:['ella','mis amigos','un viaje','vosotros','Pedro','tu ayuda'],en:['ti','el futuro','la familia','los detalles','pagar','casa','un problema'],por:['la política','sus hijos','el arte','la libertad','el medio ambiente','ti'],para:['abrir botellas','cortar','nada']};
const vpF=(v,p)=>{const refl=v.r;const base=v.i==='darse cuenta'?'dar':v.i.replace(/se$/,'');let f=G.conj('pres',refl&&v.i!=='darse cuenta'?v.i:base,p);if(v.i==='darse cuenta')f=RP[p]+' '+G.conj('pres','dar',p)+' cuenta';if(v.i==='reírse')f=RP[p]+' '+['río','ríes','ríe','reímos','reís','ríen'][p];if(v.i==='confiar')f=['confío','confías','confía','confiamos','confiáis','confían'][p];if(v.i==='enviar')f='';return f};
const VPX={parecerse:['su padre','su madre','un actor famoso'],tardar:['llegar','contestar','venir'],volver:['llamar','intentarlo','escribir'],dejar:['fumar','trabajar','beber café'],empezar:['trabajar','estudiar','cocinar'],aprender:['nadar','conducir','cocinar'],atreverse:['decirlo','saltar','preguntar'],negarse:['pagar','hablar','firmar'],tratar:['ayudar','entender','llegar pronto'],acabar:['llegar','comer','salir'],invitar:['la fiesta','cenar','mi cumpleaños'],ayudar:['cocinar','limpiar','mi madre'],casarse:['su novia','su novio','Ana','Pedro'],servir:null,consistir:null,depender:['mis padres','el tiempo','ti'],convertirse:['un problema','una estrella','un adulto'],tardarse:null,salir:['Ana','Pedro','mis amigos'],quedar:['Ana','mis amigos','Pedro'],disfrutar:['la comida','el sol','las vacaciones'],enamorarse:['Ana','Pedro','la ciudad']};
const vpC=v=>VPX[v.i.replace(/se$/,'')]||VPX[v.i]||VPC[v.p];
const vpGen=(ps)=>()=>{const v=R(VP.filter(x=>ps.includes(x.p)&&VPX[x.i.replace(/se$/,'')]!==null&&VPX[x.i]!==null));const[p,s]=G.subj();return{q:fin(`${s} ${vpF(v,p)} ___ ${R(vpC(v))}.`),a:v.p,h:v.i+' + ?'}};
tp('b1-verbprep','Verben mit Präpositionen',`<p>Viele Verben haben eine feste Präposition, oft anders als im Deutschen:</p>
<ul><li><b>a:</b> aprender a, ayudar a, empezar a, atreverse a, volver a (wieder), invitar a, parecerse a</li>
<li><b>de:</b> acordarse de, alegrarse de, darse cuenta de, dejar de (aufhören), depender de, enamorarse de, olvidarse de, quejarse de, tratar de (versuchen), acabar de (gerade getan haben)</li>
<li><b>en:</b> pensar en, confiar en, consistir en, insistir en, tardar en, fijarse en, convertirse en</li>
<li><b>con:</b> casarse con, soñar con, contar con, quedar con, enfadarse con</li>
<li><b>por:</b> preocuparse por, interesarse por, luchar por</li></ul>`,[
 {t:'Verben mit a',d:'Setze die Präposition ein.',g:vpGen(['a'])},
 {t:'Verben mit de',d:'Setze die Präposition ein.',g:vpGen(['de'])},
 {t:'Verben mit en',d:'Setze die Präposition ein.',g:vpGen(['en'])},
 {t:'Verben mit con und por',d:'Setze die Präposition ein.',g:vpGen(['con','por'])},
 {t:'Alle Präpositionen',d:'Welche Präposition gehört zum Verb?',g:vpGen(['a','de','en','con','por'])},
 {t:'Verb + Präposition konjugieren',d:'Schreibe Verb (konjugiert) + Präposition.',g:()=>{const v=R(VP.filter(x=>x.p!=='para'&&x.i!=='consistir'));const[p,s]=G.subj();return{q:fin(`${s} ___ ${R(vpC(v))}.`),a:`${vpF(v,p)} ${v.p}`,h:v.i+' – '+v.d}}},
 {t:'Deutsch → Spanisch',d:'Schreibe den Infinitiv mit Präposition (z. B. "pensar en").',g:()=>{const v=R(VP);return{q:`${v.d} → ___`,a:`${v.i} ${v.p}`,h:'Verb + Präposition'}}},
 {t:'dejar de, volver a, acabar de, empezar a',d:'Umschreibungen mit Infinitiv.',g:()=>{const x=R([['dejar','de','aufhören zu'],['volver','a','wieder tun'],['acabar','de','gerade getan haben'],['empezar','a','anfangen zu'],['tratar','de','versuchen zu'],['tardar','en','brauchen, um zu']]);const v=R(A);const[p,s]=G.subj();return{q:fin(`${s} ___ ${v.i} ${v.c}. (${x[2]})`),a:`${G.conj('pres',x[0],p)} ${x[1]}`,h:x[0]}}},
 {t:'Fehler verbessern',d:'Die Präposition in [Klammern] ist falsch.',g:()=>{const v=R(VP.filter(x=>x.p!=='para'&&x.i!=='consistir'));const[p,s]=G.subj();const w=R(['a','de','en','con','por','para'].filter(x=>x!==v.p));return{q:fin(`${s} ${vpF(v,p)} [${w}] ${R(vpC(v))}.`)+' → richtig: ___',a:v.p,h:v.i}}},
 {t:'Gemischte Übung',d:'Alles zu Verben mit Präpositionen.',g:()=>null}]);mix(last());

/* 15 Stil und Register */
const TUV=()=>{const v=R(A);return{q:fin(`¿${cap(G.conj('pres',v.i,1))} (tú) ${v.c}? → ¿___ (usted) ${v.c}?`),a:cap(G.conj('pres',v.i,2)),h:'formell'}};
const LET=G.lines(`(Brief an Unbekannte, Anfang) ___ señor López: | Estimado
(Brief an Unbekannte, Anfang, Frau) ___ señora Ruiz: | Estimada
(Brief an Firma, Anfang) ___ señores: | Estimados/Muy señores míos
(formeller Schluss) ___, Juan Pérez | Atentamente/Saludos cordiales
(Freund, Anfang) ___ Ana: | Querida/Hola
(Freund, Anfang, m) ___ Pedro: | Querido/Hola
(Freund, Schluss) Un ___, Lucía | abrazo/beso
(formell: Ich schreibe Ihnen, um …) Me ___ a usted para … | dirijo
(formell: Vielen Dank im Voraus) Le agradezco de ___ su ayuda. | antemano
(formell: in Erwartung Ihrer Antwort) En ___ de su respuesta, … | espera
(formell: Mit freundlichen Grüßen) Le saluda ___, | atentamente
(informell: Bis bald!) ¡Hasta ___! | pronto
(informell: Schreib mir!) ¡___! | Escríbeme
(formell: Schreiben Sie mir) ___, por favor. | Escríbame
(formell: anbei sende ich Ihnen) Le ___ adjunto mi currículum. | envío
(formell: Ich würde mich freuen) Me ___ mucho recibir noticias suyas. | alegraría
(informell: Wie geht's?) ¿Qué ___? | tal
(formell: Wie geht es Ihnen?) ¿Cómo ___ usted? | está
(informell: Danke für alles) Gracias ___ todo. | por
(formell: zu Ihrer Verfügung) Quedo a su ___. | disposición`);
const INF=G.lines(`vale | de acuerdo | einverstanden
guay | estupendo/fantástico | toll
currar | trabajar | arbeiten
la pasta | el dinero | Geld
el curro | el trabajo | Arbeit
molar | gustar | gefallen
tío/tía (Anrede) | amigo/amiga | Kumpel
flipar | sorprenderse | staunen
la peli | la película | Film
el cole | el colegio | Schule
la tele | la televisión | Fernseher
el finde | el fin de semana | Wochenende
majo | simpático | nett
un montón | mucho | eine Menge
pillar | coger/entender | kapieren/nehmen
ir pedo | estar borracho | betrunken sein
quedar | citarse/reunirse | sich treffen
mogollón | mucho | jede Menge
el súper | el supermercado | Supermarkt
la bici | la bicicleta | Fahrrad`).map(l=>l.split(' | '));
tp('b1-registro','Stil und Register',`<ul><li><b>Formell</b>: <i>usted / ustedes</i> + 3. Person, Possessiv <i>su</i>, Pronomen <i>le/lo/la</i>: <i>¿Podría usted ayudarme? ¿Es su coche?</i></li>
<li>Höflicher als Präsens oder Imperativ: <b>Konditional</b> und <b>Subjuntivo Imperfekt</b>: <i>quisiera, querría, ¿podría …?, me gustaría</i>.</li>
<li><b>Briefe</b>: formell <i>Estimado/a …:</i> – <i>Atentamente</i>; informell <i>Querido/a …:</i> – <i>Un abrazo / Besos</i>.</li>
<li>Umgangssprache (Spanien): <i>vale, guay, currar, la peli, el finde, majo, un montón</i> – im formellen Text vermeiden.</li></ul>`,[
 {t:'tú → usted (Verb)',d:'Formuliere formell.',g:TUV},
 {t:'Imperativ: tú → usted',d:'Formelle Aufforderung.',g:()=>{const v=R(IMV);return{q:`${cap(G.T.impTu(v.i))} ${v.c}. → ___ ${v.c}, por favor.`,a:cap(G.T.impUd(v.i)),h:'usted'}}},
 {t:'Höflich mit Konditional',d:'Mache den Wunsch/die Bitte höflicher.',g:()=>{const x=R([['Quiero','Querría/Quisiera','querer'],['¿Puedes','¿Podrías','poder'],['¿Puede usted','¿Podría usted','poder'],['Me gusta','Me gustaría','gustar'],['Debes','Deberías','deber'],['¿Tienes','¿Tendrías','tener'],['Prefiero','Preferiría','preferir'],['¿Me dejas','¿Me dejarías','dejar'],['Es mejor','Sería mejor','ser'],['¿Le importa','¿Le importaría','importar']]);const tail=R([' un café',' ayudarme',' hablar con el director',' cerrar la ventana',' un poco de agua',' esperar un momento']);const end=x[0][0]==='¿'?'?':'.';return{q:`${x[0]}${tail}${end} → ___${tail}${end}`,a:x[1].split('/').join('/'),h:x[2]+' (Konditional)'}}},
 {t:'Briefe: Anrede und Schluss',d:'Setze die passende Formel ein.',g:G.bt(LET.join('\n'),{raw:true})},
 {t:'Umgangssprache → Standard',d:'Ersetze das umgangssprachliche Wort.',g:()=>{const x=R(INF);return{q:`${x[0]} → ___`,a:x[1],h:x[2]}}},
 {t:'Standard → Umgangssprache',d:'Wie sagt man es locker (Spanien)?',g:()=>{const x=R(INF);return{q:`${x[1].split('/')[0]} (umgangssprachlich) → ___`,a:x[0].replace(/ \(.*\)$/,''),h:x[2]}}},
 {t:'vosotros → ustedes',d:'Formell oder lateinamerikanisch: ustedes + 3. Person Plural.',g:()=>{const v=R(A);return{q:`(vosotros) ${G.conj('pres',v.i,4)} ${v.c} → (ustedes) ___ ${v.c}`,a:G.conj('pres',v.i,5),h:v.i}}},
 {t:'tu → su',d:'Possessiv in der Höflichkeitsform.',g:()=>{const n=NP();const pl=Math.random()<.4;return{q:`¿Es ${pl?'tus':'tu'} ${pl?G.plural(n.w):n.w}? → ¿Es ___ ${pl?G.plural(n.w):n.w}? (usted)`.replace('¿Es tus','¿Son tus').replace('¿Es ___ '+G.plural(n.w),'¿Son ___ '+G.plural(n.w)),a:pl?'sus':'su',h:'usted'}}},
 {t:'te → le/lo/la',d:'Objektpronomen in der Höflichkeitsform.',g:()=>{const x=R([['Te llamo mañana.','___ llamo mañana. (Herr García)','lo/le'],['Te llamo mañana.','___ llamo mañana. (Frau Ruiz)','la'],['Te escribo pronto.','___ escribo pronto. (usted)','le'],['Te ayudo.','___ ayudo. (Herr López)','lo/le'],['Te espero en la oficina.','___ espero en la oficina. (Frau Gómez)','la'],['Te mando el documento.','___ mando el documento. (usted)','le'],['Te invito a cenar.','___ invito a cenar. (Herr Díaz)','lo/le'],['Te doy las gracias.','___ doy las gracias. (usted)','le'],['Te explico el problema.','___ explico el problema. (usted)','le'],['Te veo el lunes.','___ veo el lunes. (Frau Torres)','la'],['Te recojo en el hotel.','___ recojo en el hotel. (Herr Ruiz)','lo/le'],['Te recojo en el hotel.','___ recojo en el hotel. (Frau Ruiz)','la'],['Te pregunto una cosa.','___ pregunto una cosa. (usted)','le'],['Te espero abajo.','___ espero abajo. (Herr Gil)','lo/le'],['Te envío la factura.','___ envío la factura. (usted)','le'],['Te acompaño a la salida.','___ acompaño a la salida. (Frau Vega)','la'],['Te recomiendo este vino.','___ recomiendo este vino. (usted)','le'],['Te informo mañana.','___ informo mañana. (Herr Sanz)','lo/le']]);return{q:`${x[0]} → ${x[1]}`,a:cap(x[2].split('/')[0])+'/'+x[2],h:'formell'}}},
 {t:'Gemischte Übung',d:'Alles zu Stil und Register.',g:()=>null}]);mix(last());
})();
