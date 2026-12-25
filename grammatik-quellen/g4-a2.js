// A2: Vergangenheiten, Pronomen, Imperativ, Gerundium, Vergleiche, Relativsätze, Nebensätze, Unpersönliches
(function(){const G=window.G,{R,RN,cap,fin}=G;const tp=(id,t,x,s)=>G.topic(id,'A2',t,x,s);
const VB=G.VB;const pick=a=>a.map(i=>VB[i]).filter(v=>v&&v.c);
const N=()=>R(G.NOUNS);const NP=()=>R(G.nounsPl());
const RP=['me','te','se','nos','os','se'];
const ov=(sets,o)=>{for(const k in o)sets[k]=o[k];return sets};

/* 1 Perfecto */
const PPIRR=pick(['hacer','decir','ver','escribir','abrir','poner','volver','romper','describir']);
tp('a2-perf','Pretérito perfecto (he hablado)',`<p><b>haber</b> im Präsens + <b>Partizip</b>: <i>he, has, ha, hemos, habéis, han</i> + <i>hablado / comido / vivido</i>.</p>
<ul><li>Partizip: <b>-ar → -ado</b>, <b>-er/-ir → -ido</b>. Es bleibt immer gleich (keine Angleichung).</li>
<li>Unregelmäßig: <i>hecho, dicho, visto, escrito, abierto, puesto, vuelto, roto, muerto, descrito</i>.</li>
<li>Gebrauch (Spanien): Handlungen in einem Zeitraum, der noch nicht vorbei ist: <i>hoy, esta mañana, esta semana, este año, ya, todavía no, alguna vez, nunca</i>.</li>
<li>Pronomen und <i>no</i> stehen vor haber: <i>No lo he visto. Me he levantado tarde.</i></li></ul>`,ov(G.conjSets('perf'),{
 3:{t:'Partizip bilden',d:'Schreibe das Partizip.',g:()=>{const v=R(G.POOL.all);return{q:`${v.i} → ___`,a:G.T.pp(v.i),h:'Partizip'}}},
 4:{t:'Unregelmäßige Partizipien',d:'hecho, dicho, visto, escrito …',g:G.ci('perf',PPIRR)},
 10:{t:'ya, todavía no, alguna vez',d:'Setze das Perfekt ein.',g:()=>{const v=R(G.POOL.all);const[p,s]=G.subj();const m=R(['ya','todavía no','nunca','¿Alguna vez','Esta semana','Este año']);const q=m[0]==='¿'?`¿Alguna vez ___ ${s} ${v.c}?`:/^[a-z]/.test(m)?`${s} ${m} ___ ${v.c}.`:`${m} ${s} ___ ${v.c}.`;return{q:fin(q),a:G.conj('perf',v.i,p),h:v.i}}}}));

/* 2 Indefinido regelmäßig */
tp('a2-indef','Pretérito indefinido (hablé)',`<p>Abgeschlossene Handlungen zu einem bestimmten Zeitpunkt in der Vergangenheit: <i>ayer, anoche, el año pasado, en 2019, hace dos días</i>.</p>
<table><tr><th></th><th>hablar</th><th>comer</th><th>vivir</th></tr><tr><td>yo</td><td>hablé</td><td>comí</td><td>viví</td></tr><tr><td>tú</td><td>hablaste</td><td>comiste</td><td>viviste</td></tr><tr><td>él</td><td>habló</td><td>comió</td><td>vivió</td></tr><tr><td>nosotros</td><td>hablamos</td><td>comimos</td><td>vivimos</td></tr><tr><td>vosotros</td><td>hablasteis</td><td>comisteis</td><td>vivisteis</td></tr><tr><td>ellos</td><td>hablaron</td><td>comieron</td><td>vivieron</td></tr></table>
<ul><li>Schreibung bei yo: <i>busqué, llegué, empecé</i>.</li><li><i>leer, creer, oír, construir</i>: <i>leyó, leyeron</i>.</li><li>-ir-Verben mit Stammwechsel ändern in der 3. Person: <i>pidió, durmió, sintieron</i>.</li></ul>`,G.conjSets('indef'));

/* 3 Indefinido unregelmäßig */
const IP=a=>pick(a).concat(a.includes('ser')?[{i:'ser',c:'muy feliz'}]:[]).concat(a.includes('estar')?[{i:'estar',c:'en casa'}]:[]);
const IRS3=G.POOL.stem.filter(v=>/ir$/.test(v.i));
tp('a2-indef-irr','Indefinido: unregelmäßige Verben',`<p>Viele häufige Verben haben einen eigenen Stamm und unbetonte Endungen <b>-e, -iste, -o, -imos, -isteis, -ieron</b> (ohne Akzent!):</p>
<ul><li><b>u-Stamm:</b> tener → tuve, estar → estuve, poder → pude, poner → puse, saber → supe, andar → anduve</li>
<li><b>i-Stamm:</b> hacer → hice (hizo), querer → quise, venir → vine</li>
<li><b>j-Stamm</b> (3. Pl. -eron): decir → dije, traer → traje, conducir → conduje, traducir → traduje</li>
<li><b>ser und ir</b> sind gleich: <i>fui, fuiste, fue, fuimos, fuisteis, fueron</i>. <b>dar</b>: di, diste, dio … <b>ver</b>: vi, viste, vio …</li>
<li>-ir-Verben mit Stammwechsel: e → i, o → u in der 3. Person: <i>pidió, pidieron, durmió, durmieron</i>.</li></ul>`,[
 {t:'ser und ir',d:'fui, fuiste, fue … (gleiche Formen)',g:G.ci('indef',[{i:'ir',c:'al cine'},{i:'ir',c:'a la playa'},{i:'ser',c:'muy feliz'},{i:'ser',c:'el primero'}],{mk:false})},
 {t:'tener, estar, andar (-uv-)',d:'tuve, estuve, anduve …',g:G.ci('indef',IP(['tener','andar','estar']),{mk:false})},
 {t:'hacer, querer, venir (-i-)',d:'hice, quise, vine …',g:G.ci('indef',IP(['hacer','querer','venir']),{mk:false})},
 {t:'poder, poner, saber (-u-)',d:'pude, puse, supe …',g:G.ci('indef',IP(['poder','poner','saber']).concat([{i:'poder',c:'venir'},{i:'saber',c:'la verdad'}]),{mk:false})},
 {t:'decir, traer, conducir (-j-)',d:'dije, traje, conduje … 3. Pl. -eron',g:G.ci('indef',IP(['decir','traer','conducir','traducir']),{mk:false})},
 {t:'dar und ver',d:'di, diste, dio / vi, viste, vio',g:G.ci('indef',IP(['dar','ver']),{mk:false})},
 {t:'Stammwechsel e → i, o → u',d:'Nur in der 3. Person: pidió, durmieron …',g:G.ci('indef',IRS3,{mk:false,only:[2,5]})},
 {t:'busqué, llegué, empecé',d:'Schreibänderung in der yo-Form.',g:()=>{const v=R(G.POOL.all.filter(v=>/(car|gar|zar)$/.test(v.i)));return{q:fin(`${R(G.MK.indef)} yo ___ ${v.c}.`),a:G.conj('indef',v.i,0),h:v.i}}},
 {t:'leer, creer, oír, construir',d:'leyó, creyeron, oyó, construyeron …',g:G.ci('indef',pick(['leer','creer','oír','construir','destruir','incluir','caer']),{mk:false})},
 {t:'Gemischt mit Zeitangaben',d:'Alle unregelmäßigen Verben.',g:G.ci('indef',[...G.POOL.irr,...G.POOL.big,...IRS3])},
 {t:'Personenwechsel',d:'Bilde die Form für die neue Person.',g:G.cx('indef',[...G.POOL.irr,...G.POOL.big])}]);

/* 4 Imperfecto */
const SEIRV=[{i:'ser',c:'muy tímido'},{i:'ser',c:'de un pueblo pequeño'},{i:'ir',c:'al colegio a pie'},{i:'ir',c:'a la playa'},{i:'ver',c:'dibujos animados'},{i:'ver',c:'a los abuelos'}];
const DESC=G.lines(`De niño, {yo|mi hermano|Pedro} ___ {muy tímido|rubio|bajito}. | era | ser
Antes {mi abuela|la vecina} ___ en un pueblo. | vivía | vivir
Cuando {era|éramos} pequeños, ___ al parque cada día. | íbamos | ir
{Hacía|Llovía} mucho y ___ mucho frío. | hacía | hacer
La casa ___ grande y tenía un jardín. | era | ser
{Eran|Serían} las diez cuando ___ a casa. | llegaba | (Hintergrund) llegar
Mi abuelo siempre ___ historias. | contaba | contar
En aquella época no ___ móviles. | había | haber (hay → había)
Todos los veranos ___ a la playa. | íbamos | ir (nosotros)
{Yo|Ella} ___ cansad{o|a} y no quería salir. | estaba | estar
Mis padres ___ en una fábrica. | trabajaban | trabajar
De pequeña, Ana ___ al tenis. | jugaba | jugar
Antes nosotros ___ mucha televisión. | veíamos | ver
El cielo ___ azul y hacía sol. | estaba | estar
{Mi profesor|Mi jefe} ___ muy simpático. | era | ser
Cuando vivía en {C}, ___ en bici al trabajo. | iba | ir (yo)
Siempre ___ (nosotros) en casa de los abuelos. | comíamos | comer
Antes ___ (yo) muy temprano. | me levantaba | levantarse
Mi madre ___ el pelo largo. | tenía | tener
¿Qué ___ (tú) de niño? | querías ser | querer ser
Cada domingo ___ (ellos) a misa. | iban | ir
Antes no ___ (yo) nada de español. | sabía | saber
Mi perro ___ Max. | se llamaba | llamarse
En el colegio ___ (nosotros) uniforme. | llevábamos | llevar`);
tp('a2-imperf','Pretérito imperfecto (hablaba)',`<p>Für <b>Gewohnheiten</b>, <b>Beschreibungen</b> und den <b>Hintergrund</b> in der Vergangenheit: <i>De niño jugaba al fútbol. La casa era grande. Hacía sol.</i></p>
<table><tr><th></th><th>-ar</th><th>-er / -ir</th></tr><tr><td>yo</td><td>hablaba</td><td>comía</td></tr><tr><td>tú</td><td>hablabas</td><td>comías</td></tr><tr><td>él</td><td>hablaba</td><td>comía</td></tr><tr><td>nosotros</td><td>hablábamos</td><td>comíamos</td></tr><tr><td>vosotros</td><td>hablabais</td><td>comíais</td></tr><tr><td>ellos</td><td>hablaban</td><td>comían</td></tr></table>
<p>Nur drei unregelmäßige Verben: <b>ser</b> (era), <b>ir</b> (iba), <b>ver</b> (veía). Signalwörter: <i>antes, de niño, siempre, todos los días, en aquella época, normalmente</i>.</p>`,ov(G.conjSets('imperf'),{
 3:{t:'ser, ir, ver',d:'Die einzigen unregelmäßigen: era, iba, veía.',g:G.ci('imperf',SEIRV,{mk:false})},
 4:{t:'Beschreiben und erinnern',d:'Setze das Imperfecto ein.',g:G.bt(DESC.join('\n'))}}));

/* 5 Vergangenheiten im Vergleich */
const TMK={indef:G.MK.indef,imperf:G.MK.imperf,perf:G.MK.perf};
const pastGen=(ts,o={})=>()=>{const t=R(ts);const v=R(o.pool||G.POOL.all);const[p,s]=G.subj();const mk=R(TMK[t]);const f=G.conj(t,v.i,p);
 const q=o.ask?`¿${mk} ___ ${s} ${v.c}?`:`${mk} ${s} ${o.neg?'no ':''}___ ${v.c}.`;return{q:fin(q),a:f,h:v.i}};
const BG=[['dormía','dormir','sonó el teléfono'],['cocinaba','cocinar','llegó mi hermano'],['leía','leer','se fue la luz'],['estudiaba','estudiar','me llamó Ana'],['paseaba','pasear','empezó a llover'],['veía la tele','ver','alguien llamó a la puerta'],['hacía los deberes','hacer','entró mi madre'],['trabajaba','trabajar','tuve una idea'],['me duchaba','ducharse','sonó el timbre'],['cenábamos','cenar','se rompió un vaso']];
const BGgen=()=>{const v=R(G.POOL.act),w=R(G.POOL.act);const[p,s]=G.subj();const[p2,s2]=G.subj();if(Math.random()<.5)return{q:fin(`Mientras ${s} ${G.conj('imperf',v.i,p)} ${v.c}, ${s2} ___ ${w.c}.`),a:G.conj('indef',w.i,p2),h:w.i+' (neue Handlung)'};return{q:fin(`Cuando ${s} ${G.conj('indef',v.i,p)} ${v.c}, ${s2} ___ ${w.c}.`),a:G.conj('imperf',w.i,p2),h:w.i+' (lief gerade)'}};
const STORY=G.lines(`{Era|Fue} un día bonito. ___ sol y hacía calor. | Hacía | hacer (Beschreibung)
Ayer ___ (yo) al cine con Ana. | fui | ir (einmalig)
De niño ___ (yo) al cine todos los sábados. | iba | ir (Gewohnheit)
Hoy ___ (yo) al cine con Ana. | he ido | ir (heute)
Cuando ___ (yo) pequeño, vivía en {C}. | era | ser (Hintergrund)
En 2010 ___ (nosotros) a vivir a {C}. | nos mudamos | mudarse (Zeitpunkt)
Esta mañana ___ (yo) tarde. | me he levantado | levantarse (heute)
Anoche ___ (yo) muy tarde. | me acosté | acostarse (gestern)
Antes ___ (yo) muy tarde todos los días. | me acostaba | acostarse (Gewohnheit)
La chica ___ alta y tenía el pelo rubio. | era | ser (Beschreibung)
El ladrón ___ por la ventana y salió corriendo. | entró | entrar (Handlung)
¿Alguna vez ___ (tú) en México? | has estado | estar (Lebenserfahrung)
El año pasado ___ (yo) en México. | estuve | estar (abgeschlossen)
Cuando llegué, ___ mucha gente en la fiesta. | había | haber (Hintergrund)
De repente ___ un ruido. | oímos | oír (plötzlich)
Siempre ___ (nosotros) en la playa en verano. | estábamos | estar (Gewohnheit)
Ya ___ (yo) los deberes. | he hecho | hacer (ya)
El lunes pasado ___ (yo) los deberes. | hice | hacer (Zeitpunkt)
Mi abuelo ___ en 1990. | murió | morir (Zeitpunkt)
Todavía no ___ (nosotros) la película. | hemos visto | ver (todavía no)
Hace dos años ___ (nosotros) la película. | vimos | ver (hace …)
___ las once de la noche cuando llegamos. | Eran | ser (Uhrzeit, Hintergrund)
Nunca ___ (yo) paella. | he comido | comer (nie bis jetzt)
Mientras yo cocinaba, Pedro ___ la mesa. | ponía | poner (gleichzeitig, Hintergrund)
Mientras yo cocinaba, ___ el teléfono. | sonó | sonar (Unterbrechung)
Ayer no ___ (yo) a clase porque estaba enfermo. | fui | ir
Ayer no fui a clase porque ___ (yo) enfermo. | estaba | estar (Grund/Zustand)
Esta semana ___ (yo) mucho. | he trabajado | trabajar
El verano pasado ___ (yo) mucho. | trabajé | trabajar
De joven mi padre ___ mucho. | trabajaba | trabajar (damals regelmäßig)`);
tp('a2-pasados','Vergangenheiten im Vergleich',`<ul><li><b>Perfecto</b> (he hablado): Zeitraum noch nicht vorbei, Lebenserfahrung: <i>hoy, esta semana, ya, todavía no, nunca, alguna vez</i>.</li>
<li><b>Indefinido</b> (hablé): abgeschlossene Handlung, Zeitpunkt vorbei, neue Ereignisse in einer Geschichte: <i>ayer, el año pasado, en 2019, de repente</i>.</li>
<li><b>Imperfecto</b> (hablaba): Gewohnheit, Beschreibung, Hintergrund, laufende Handlung: <i>antes, siempre, de niño, mientras</i>.</li>
<li>Typisch: <i>Mientras <b>dormía</b> (Hintergrund), <b>sonó</b> el teléfono (neue Handlung).</i></li></ul>`,[
 {t:'Indefinido oder Imperfecto?',d:'Die Zeitangabe zeigt dir die Zeitform.',g:pastGen(['indef','imperf'])},
 {t:'Perfecto oder Indefinido?',d:'heute/diese Woche oder gestern/letztes Jahr?',g:pastGen(['perf','indef'])},
 {t:'Alle drei Zeiten',d:'Perfecto, Indefinido oder Imperfecto?',g:pastGen(['perf','indef','imperf'])},
 {t:'Hintergrund und neue Handlung',d:'Mientras … (Imperfecto) / Cuando … (Indefinido).',g:BGgen},
 {t:'Erzählen',d:'Setze die passende Vergangenheitsform ein.',g:G.bt(STORY.join('\n'))},
 {t:'Verneint',d:'Perfecto, Indefinido oder Imperfecto? Das "no" steht schon da.',g:pastGen(['perf','indef','imperf'],{neg:true})},
 {t:'Fragen',d:'Setze die passende Zeit in der Frage ein.',g:pastGen(['perf','indef','imperf'],{ask:true})},
 {t:'Unregelmäßige Verben',d:'Unregelmäßige Verben in allen drei Zeiten.',g:pastGen(['perf','indef','imperf'],{pool:[...G.POOL.irr,...G.POOL.big]})},
 {t:'Reflexive Verben',d:'Pronomen + Verb in der passenden Zeit.',g:pastGen(['perf','indef','imperf'],{pool:G.POOL.refl})},
 {t:'Gemischte Übung',d:'Alles zu den Vergangenheiten.',g:G.any(pastGen(['perf','indef','imperf']),BGgen,G.bt(STORY.join('\n')))}]);

/* 6 Direkte Objektpronomen */
const DOV=pick(['comprar','buscar','necesitar','limpiar','usar','preparar','olvidar','vender','abrir','cerrar','traer','romper']).concat([{i:'tener',c:''},{i:'ver',c:''},{i:'querer',c:''}]);
const doP=(g,pl)=>(g==='f'?'la':'lo')+(pl?'s':'');
const DOX=()=>{const n=NP();const pl=Math.random()<.4;return{n,pl,w:(pl?G.art.def[n.g][1]+' '+G.plural(n.w):G.art.def[n.g][0]+' '+n.w)}};
const PERSDO=G.lines(`a Ana|la
a Pedro|lo
a tus padres|los
a mis amigas|las
a la profesora|la
al médico|lo
a los niños|los
a tu hermana|la
a las vecinas|las
a mi jefe|lo
a tus abuelos|los
a María|la`).map(l=>l.split('|'));
const PVERB=['ver','llamar','visitar','esperar','ayudar','conocer','invitar','buscar'];
const MTN=[['¿Me ___?','te','me'],['¿Te ___?','me','te'],['¿Nos ___?','os/nos','nos'],['¿Os ___?','nos','os']];
const NEUT=G.lines(`¿Sabes que Ana se casa? – Sí, ya ___ sé. | lo | neutrales lo
¿Es verdad? – No ___ creo. | lo | neutrales lo
¿Puedes repetir{lo| la frase}? – Sí, ahora ___ repito. | lo | neutrales lo (Satz)
¿Estás cansado? – Sí, ___ estoy. | lo | lo ersetzt Adjektiv
¿Es {fácil|difícil}? – Sí, ___ es. | lo | lo ersetzt Adjektiv
No ___ entiendo. (das, was du sagst) | lo | neutrales lo
¿Quién ___ ha dicho? (es) | lo | neutrales lo
Ya ___ sabía. (das) | lo | neutrales lo
¿Lo has pensado bien? – Sí, ___ he pensado. | lo | neutrales lo
Te ___ prometo. (es) | lo | neutrales lo
¿Estáis {listos|preparados|cansados}? – Sí, ___ estamos. | lo | lo ersetzt Adjektiv
¿Es {simpática|guapa|lista} tu hermana? – Sí, ___ es. | lo | lo ersetzt Adjektiv
¿Sabías que {Pedro|Ana|el jefe} {se va|está enfermo|tiene novia}? – No, no ___ sabía. | lo | neutrales lo
{Si quieres|Cuando puedas}, ___ hablamos. (darüber) | lo | neutrales lo
¿{Pedro|Ana} es médic{o|a}? – Sí, ___ es. | lo | lo ersetzt Beruf
Si quieres, ___ hacemos mañana. (es) | lo | neutrales lo
No ___ olvides. (das) | lo | neutrales lo
¡___ siento mucho! (es tut mir leid) | Lo | lo siento
¿Cómo ___ sabes? (das) | lo | neutrales lo`);
const doQ=(neg)=>()=>{const x=DOX();const v=R(DOV);const p=doP(x.n.g,x.pl);return{q:`¿${G.conj('pres',v.i,1)} ${x.w}? – ${neg?'No, no':'Sí,'} ___ ${G.conj('pres',v.i,0)}.`,a:p,h:'Objektpronomen'}};
tp('a2-od','Direkte Objektpronomen (lo, la, los, las)',`<p>Das direkte Objekt (wen/was?) wird ersetzt durch:</p>
<table><tr><td>me</td><td>mich</td><td>nos</td><td>uns</td></tr><tr><td>te</td><td>dich</td><td>os</td><td>euch</td></tr><tr><td>lo / la</td><td>ihn, es / sie, Sie</td><td>los / las</td><td>sie, Sie (Pl.)</td></tr></table>
<ul><li>Stellung: <b>vor</b> dem konjugierten Verb: <i>¿El pan? Lo compro yo. No la veo.</i></li>
<li>Beim Infinitiv und Gerundium <b>hinten dran</b> oder vor dem Hilfsverb: <i>Voy a comprarlo / Lo voy a comprar.</i></li>
<li><b>lo</b> ersetzt auch ganze Sätze oder Adjektive: <i>Ya lo sé. ¿Es fácil? – Sí, lo es.</i></li>
<li>In Spanien sagt man für männliche Personen oft auch <i>le</i> (<i>le veo</i>). Hier üben wir <i>lo</i>.</li></ul>`,[
 {t:'lo, la, los, las',d:'Ersetze das Objekt durch ein Pronomen.',g:doQ(false)},
 {t:'Personen',d:'Personen als direktes Objekt.',g:()=>{const x=R(PERSDO);const v=R(PVERB);return{q:`¿${G.conj('pres',v,1)} ${x[0]}? – Sí, ___ ${G.conj('pres',v,0)}.`,a:x[1],h:v}}},
 {t:'me, te, nos, os',d:'Antworte mit dem passenden Pronomen.',g:()=>{const x=R(MTN);const v=R(PVERB);const q=x[0].replace('___',G.conj('pres',v,x[2]==='nos'||x[2]==='os'?(x[2]==='os'?3:4):x[2]==='me'?1:0));return{q:`${q} – Sí, ___ ${G.conj('pres',v,x[2]==='me'?0:x[2]==='te'?1:x[2]==='nos'?4:3)}.`,a:x[1].split('/')[0],h:v}}},
 {t:'Pronomen + Verb',d:'Schreibe Pronomen und Verb (z. B. "lo compro").',g:()=>{const x=DOX();const v=R(DOV);return{q:`¿${G.conj('pres',v.i,1)} ${x.w}? – Sí, ___.`,a:`${doP(x.n.g,x.pl)} ${G.conj('pres',v.i,0)}`,h:v.i}}},
 {t:'Verneint',d:'No + Pronomen + Verb.',g:doQ(true)},
 {t:'Mit Infinitiv',d:'Hänge das Pronomen an den Infinitiv (oder stelle es vor "voy").',g:()=>{const x=DOX();const v=R(DOV);const p=doP(x.n.g,x.pl);return{q:`¿Vas a ${v.i} ${x.w}? – Sí, voy a ___.`,a:G.attach(v.i,p),h:v.i}}},
 {t:'Mit Perfekt',d:'Pronomen vor haber: "ya lo he comprado".',g:()=>{const x=DOX();const v=R(DOV);const p=doP(x.n.g,x.pl);return{q:`¿Has ${G.T.pp(v.i)} ${x.w}? – Sí, ya ___.`,a:`${p} he ${G.T.pp(v.i)}`,h:v.i}}},
 {t:'Satz umformen',d:'Ersetze das Objekt (nur das Pronomen schreiben).',g:()=>{const x=DOX();const v=R(DOV);const[p,s]=G.subj();const f=G.conj('pres',v.i,p);return{q:fin(`${s} ${f} ${x.w}. → ${s} ___ ${f}.`),a:doP(x.n.g,x.pl),h:'Pronomen'}}},
 {t:'Neutrales lo',d:'lo ersetzt Sätze und Adjektive.',g:G.bt(NEUT.join('\n'))},
 {t:'Gemischte Übung',d:'Alles zu den direkten Objektpronomen.',g:()=>null}]);
{const T=G.TOPICS[G.TOPICS.length-1];T.sets[9].g=G.any(...T.sets.slice(0,9).map(s=>s.g))}

/* 7 Indirekte Objektpronomen */
const IOV=G.lines(`dar|un regalo
regalar|flores
escribir|una carta
mandar|un mensaje
decir|la verdad
explicar|el problema
prestar|dinero
enseñar|las fotos
preguntar|la hora
comprar|un helado
traer|un café
contar|una historia
devolver|el libro
pedir|ayuda
recomendar|un restaurante`).map(l=>{const[i,c]=l.split('|');return{i,c}});
const IOP=G.lines(`a Ana|le|Ana
a Pedro|le|Pedro
a mis padres|les|meinen Eltern
a la profesora|le|der Lehrerin
a los niños|les|den Kindern
a mi abuela|le|meiner Oma
a usted|le|Ihnen
a ustedes|les|Ihnen (Pl.)
a las vecinas|les|den Nachbarinnen
a mi jefe|le|meinem Chef`).map(l=>l.split('|'));
const IO_ME=[[0,'me','mir'],[1,'te','dir'],[3,'nos','uns'],[4,'os','euch']];
tp('a2-oi','Indirekte Objektpronomen (le, les)',`<p>Das indirekte Objekt (wem?) wird ersetzt durch <b>me, te, le, nos, os, les</b>.</p>
<ul><li><i>Doy un libro a Ana. → <b>Le</b> doy un libro.</i> <i>Escribo a mis padres. → <b>Les</b> escribo.</i></li>
<li>Oft stehen Pronomen und Person zusammen (Verdopplung): <i><b>Le</b> doy el libro <b>a Ana</b>.</i> Das ist normal und richtig.</li>
<li>Stellung wie beim direkten Objekt: vor dem konjugierten Verb, hinten am Infinitiv/Gerundium.</li>
<li>Typische Verben: <i>dar, regalar, escribir, decir, explicar, prestar, preguntar, mandar, contar</i>.</li></ul>`,[
 {t:'le oder les?',d:'Ersetze die Person durch le oder les.',g:()=>{const v=R(IOV),x=R(IOP);const[p,s]=G.subj();const f=G.conj('pres',v.i,p);return{q:fin(`${s} ${f} ${v.c} ${x[0]}. → ${s} ___ ${f} ${v.c}.`),a:x[1],h:'wem?'}}},
 {t:'me, te, nos, os',d:'Setze das passende Pronomen ein.',g:()=>{const v=R(IOV),x=R(IO_ME);const[p,s]=G.subj();if(p===x[0]||(p===3&&x[0]===3)||(p===4&&x[0]===4))return null;return{q:fin(`${s} ___ ${G.conj('pres',v.i,p)} ${v.c}.`),a:x[1],h:x[2]}}},
 {t:'Verdopplung',d:'Pronomen + Person: "Le doy el libro a Ana."',g:()=>{const v=R(IOV),x=R(IOP);const[p,s]=G.subj();return{q:fin(`${s} ___ ${G.conj('pres',v.i,p)} ${v.c} ${x[0]}.`),a:x[1],h:x[2]}}},
 {t:'Pronomen + Verb',d:'Schreibe Pronomen und Verb.',g:()=>{const v=R(IOV),x=R(IOP);const[p,s]=G.subj();return{q:fin(`${s} ___ ${v.c} ${x[0]}.`),a:`${x[1]} ${G.conj('pres',v.i,p)}`,h:v.i}}},
 {t:'Verneint',d:'no + Pronomen + Verb.',g:()=>{const v=R(IOV),x=R(IOP);const[p,s]=G.subj();return{q:fin(`${s} no ___ ${v.c} ${x[0]}.`),a:`${x[1]} ${G.conj('pres',v.i,p)}`,h:v.i}}},
 {t:'Mit Infinitiv',d:'Hänge das Pronomen an den Infinitiv.',g:()=>{const v=R(IOV),x=R([...IOP,...IO_ME.map(y=>['',y[1],y[2]])]);const m=R([['Quiero',0],['Voy a',0],['Tienes que',1],['Podemos',3],['Necesito',0]]);return{q:`${m[0]} ___ ${v.c}. (${x[2]})`,a:G.attach(v.i,x[1]),h:v.i}}},
 {t:'Mit Perfekt',d:'Pronomen vor haber.',g:()=>{const v=R(IOV),x=R(IOP);const[p,s]=G.subj();return{q:fin(`${R(G.MK.perf)} ${s} ___ ${v.c} ${x[0]}.`),a:`${x[1]} ${G.conj('perf',v.i,p)}`,h:v.i}}},
 {t:'lo/la oder le?',d:'Direktes (wen/was) oder indirektes (wem) Objekt?',g:()=>{if(Math.random()<.5){const x=R(PERSDO);const v=R(['veo','llamo','visito','espero','ayudo','invito']);return{q:`${cap(v)} ${x[0]}. → ___ ${v}.`,a:x[1],h:'wen? (direkt)'}}const v=R(IOV),x=R(IOP);const f=G.conj('pres',v.i,0);return{q:`${cap(f)} ${v.c} ${x[0]}. → ___ ${f} ${v.c}.`,a:x[1],h:'wem? (indirekt)'}}},
 {t:'Fehler verbessern',d:'Das Pronomen in [Klammern] ist falsch.',g:()=>{const v=R(IOV),x=R(IOP);const[p,s]=G.subj();const w=x[1]==='le'?R(['les','lo','la']):R(['le','los','las']);return{q:fin(`${s} [${w}] ${G.conj('pres',v.i,p)} ${v.c} ${x[0]}.`)+' → richtig: ___',a:x[1],h:'wem?'}}},
 {t:'Gemischte Übung',d:'Alles zu den indirekten Objektpronomen.',g:()=>null}]);
{const T=G.TOPICS[G.TOPICS.length-1];T.sets[9].g=G.any(...T.sets.slice(0,9).map(s=>s.g))}

/* 8 Kombinierte Pronomen */
const COV=G.lines(`dar|dar
regalar|schenken
prestar|leihen
mandar|schicken
explicar|erklären
enseñar|zeigen
devolver|zurückgeben
traer|bringen
comprar|kaufen
recomendar|empfehlen`).map(l=>l.split('|'));
const IOALL=[[0,'me','mir'],[1,'te','dir'],[2,'se','ihm/ihr','le'],[3,'nos','uns'],[4,'os','euch'],[5,'se','ihnen','les']];
const combo=()=>{const io=R(IOALL),x=DOX(),v=R(COV);const sp=io[0];let p=RN(0,5);if(p===sp&&sp!==2&&sp!==5)p=(p+2)%6;return{io,x,v,p,s:G.subjP(p),dp:doP(x.n.g,x.pl)}};
tp('a2-combo','Kombinierte Pronomen (se lo, te la …)',`<p>Indirektes vor direktem Objekt: <b>me lo, te la, nos los, os las …</b></p>
<ul><li><i>Te doy el libro. → <b>Te lo</b> doy.</i></li>
<li><b>le/les + lo/la/los/las → se lo / se la / se los / se las</b>: <i>Le doy el libro a Ana. → <b>Se lo</b> doy.</i> (Nie "le lo"!)</li>
<li>Stellung: vor dem konjugierten Verb oder zusammen hinten am Infinitiv/Gerundium. Dann Akzent: <i>dármelo, explicándoselo</i>.</li></ul>`,[
 {t:'me lo, te la, nos los …',d:'Schreibe beide Pronomen (z. B. "te lo").',g:()=>{const{io,x,v,p,s,dp}=combo();if(io[1]==='se')return null;return{q:fin(`${s} ${io[1]} ${G.conj('pres',v[0],p)} ${x.w}. → ${s} ___ ${G.conj('pres',v[0],p)}.`),a:`${io[1]} ${dp}`,h:'zwei Pronomen'}}},
 {t:'le lo → se lo',d:'le/les + lo/la wird zu se lo/se la.',g:()=>{const x=DOX(),v=R(COV),io=R(IOP);const[p,s]=G.subj();const f=G.conj('pres',v[0],p);return{q:fin(`${s} ${io[1]} ${f} ${x.w} ${io[0]}. → ${s} ___ ${f}.`),a:`se ${doP(x.n.g,x.pl)}`,h:'se + lo/la'}}},
 {t:'Plural-Objekte',d:'los/las in Kombination.',g:()=>{const n=NP(),v=R(COV),io=R(IOALL);const w=G.art.def[n.g][1]+' '+G.plural(n.w);const[p,s]=G.subj();if(p===io[0]&&io[0]!==2&&io[0]!==5)return null;const f=G.conj('pres',v[0],p);return{q:fin(`${s} ${io[3]||io[1]} ${f} ${w}. → ${s} ___ ${f}.`),a:`${io[1]} ${doP(n.g,1)}`,h:io[2]}}},
 {t:'Verneint',d:'no + zwei Pronomen + Verb: "no te lo doy".',g:()=>{const{io,x,v,p,s,dp}=combo();const f=G.conj('pres',v[0],p);return{q:fin(`${s} no ${io[3]||io[1]} ${f} ${x.w}. → ${s} ___ ${f}.`),a:`no ${io[1]} ${dp}`,h:'verneint'}}},
 {t:'Am Infinitiv',d:'Beide Pronomen hinten dran, mit Akzent: "dártelo".',g:()=>{const{io,x,v,dp}=combo();return{q:`Voy a ${v[0]} ${x.w} (${io[2]}). → Voy a ___.`,a:G.attach(v[0],io[1]+dp),h:v[0]}}},
 {t:'Mit Perfekt',d:'"ya te lo he dado"',g:()=>{const{io,x,v,p,s,dp}=combo();const f=G.conj('perf',v[0],p);return{q:fin(`¿${s} ya ${io[3]||io[1]} ${f} ${x.w}? – Sí, ya ___.`),a:`${io[1]} ${dp} ${f}`,h:v[0]}}},
 {t:'Frage und Antwort',d:'Antworte mit zwei Pronomen + Verb.',g:()=>{const x=DOX(),v=R(COV);const k=R([['¿Me',0,'te',0],['¿Le',2,'se',0],['¿Nos',3,'os',0],['¿Les',5,'se',0]]);return{q:`${k[0]} ${G.conj('pres',v[0],1)} ${x.w}? – Sí, ___.`,a:`${k[2]} ${doP(x.n.g,x.pl)} ${G.conj('pres',v[0],0)}`,h:v[0]}}},
 {t:'Ganz ersetzen',d:'Ersetze beide Objekte: nur Pronomen + Verb schreiben.',g:()=>{const x=DOX(),v=R(COV),io=R(IOP);const[p,s]=G.subj();const f=G.conj('pres',v[0],p);return{q:fin(`${s} ${f} ${x.w} ${io[0]}. → ___`),a:`${cap('se '+doP(x.n.g,x.pl)+' '+f)}/${'se '+doP(x.n.g,x.pl)+' '+f}`,h:'se lo …'}}},
 {t:'Fehler verbessern',d:'"le lo" gibt es nicht. Verbessere.',g:()=>{const x=DOX(),v=R(COV);const[p,s]=G.subj();const dp=doP(x.n.g,x.pl);const w=R(['le','les'])+' '+dp;return{q:fin(`${s} [${w}] ${G.conj('pres',v[0],p)}.`)+' → richtig: ___',a:'se '+dp,h:'se lo …'}}},
 {t:'Gemischte Übung',d:'Alles zu kombinierten Pronomen.',g:()=>null}]);
{const T=G.TOPICS[G.TOPICS.length-1];T.sets[9].g=G.any(...T.sets.slice(0,9).map(s=>s.g))}

/* 9 Pronomenstellung */
const PSV=G.POOL.tr.filter(v=>v.c&&!/se$/.test(v.i));
tp('a2-pronpos','Stellung der Pronomen',`<ul><li><b>Vor</b> dem konjugierten Verb: <i>Lo compro. No lo he visto.</i></li>
<li><b>Hinten dran</b> beim Infinitiv, Gerundium und bejahten Imperativ: <i>comprarlo, comprándolo, ¡cómpralo!</i></li>
<li>Bei Verb + Infinitiv/Gerundium hast du die Wahl: <i>Lo quiero comprar = Quiero comprarlo. Lo estoy leyendo = Estoy leyéndolo.</i></li>
<li>Beim verneinten Imperativ immer <b>davor</b>: <i>¡No lo compres!</i></li>
<li>Wenn durch das Anhängen die Betonung auf die drittletzte Silbe rutscht, braucht es einen <b>Akzent</b>: <i>compra + lo → cómpralo, comprando + lo → comprándolo</i>.</li></ul>`,[
 {t:'Am Infinitiv',d:'Hänge das Pronomen an.',g:()=>{const v=R(PSV);const x=DOX();const m=R(['Quiero','Tengo que','Voy a','Puedo','Necesito','Prefiero']);return{q:`${m} ${v.i} ${x.w}. → ${m} ___.`,a:G.attach(v.i,doP(x.n.g,x.pl)),h:'Pronomen hinten'}}},
 {t:'Vor das Hilfsverb',d:'Stelle das Pronomen vor das konjugierte Verb.',g:()=>{const v=R(PSV);const x=DOX();const m=R([['Quiero','querer'],['Voy a','ir'],['Puedo','poder'],['Tengo que','tener']]);return{q:`${m[0]} ${v.i} ${x.w}. → ___ ${m[0].toLowerCase()} ${v.i}.`,a:cap(doP(x.n.g,x.pl)),h:'Pronomen vorne'}}},
 {t:'Am Gerundium',d:'estoy + Gerundium + Pronomen, mit Akzent.',g:()=>{const v=R(PSV.filter(v=>G.POOL.act.includes(v)));const x=DOX();return{q:`Estoy ${G.T.ger(v.i)} ${x.w}. → Estoy ___.`,a:G.attach(G.T.ger(v.i),doP(x.n.g,x.pl)),h:'Akzent!'}}},
 {t:'Bejahter Imperativ',d:'Hänge das Pronomen an den Imperativ (tú).',g:()=>{const v=R(PSV);const x=DOX();return{q:`¡${cap(G.T.impTu(v.i))} ${x.w}! → ¡___!`,a:cap(G.attach(G.T.impTu(v.i),doP(x.n.g,x.pl))),h:'Akzent!'}}},
 {t:'Verneinter Imperativ',d:'Pronomen vor das Verb: "¡No lo compres!"',g:()=>{const v=R(PSV);const x=DOX();return{q:`¡No ${G.conj('subj',v.i,1)} ${x.w}! → ¡No ___!`,a:`${doP(x.n.g,x.pl)} ${G.conj('subj',v.i,1)}`,h:'Pronomen vorne'}}},
 {t:'Im Perfekt',d:'Pronomen vor haber.',g:()=>{const v=R(PSV);const x=DOX();const[p,s]=G.subj();const f=G.conj('perf',v.i,p);return{q:fin(`${s} ${f} ${x.w}. → ${s} ___.`),a:`${doP(x.n.g,x.pl)} ${f}`,h:'Pronomen vor haber'}}},
 {t:'Akzent beim Anhängen',d:'Verbinde Verb und Pronomen und setze den Akzent.',g:()=>{const v=R(PSV);const pr=R(['lo','la','los','las','me','te','nos','le','les','melo','telo','selo','noslo']);const form=R([G.T.impTu(v.i),G.T.ger(v.i),v.i]);return{q:`${form} + ${pr} → ___`,a:G.attach(form,pr),h:'Akzent?'}}},
 {t:'Reflexive Verben',d:'Pronomen hinten am Infinitiv oder Gerundium.',g:()=>{const v=R(G.POOL.refl);const[p,s]=G.subj();const b=v.i.slice(0,-2);const k=Math.random()<.5;const aux=k?G.conj('pres','ir',p)+' a':G.conj('pres','estar',p);const form=k?b:G.T.ger(b);return{q:fin(`${s} ${aux} ___ ${v.c}.`),a:G.attach(form,RP[p]),h:v.i}}},
 {t:'Zwei Pronomen am Verb',d:'Beide Pronomen hinten, mit Akzent.',g:()=>{const v=R(COV);const x=DOX();const io=R(IOALL);const form=R([v[0],G.T.ger(v[0])]);return{q:`${form} + ${io[1]} + ${doP(x.n.g,x.pl)} → ___`,a:G.attach(form,io[1]+doP(x.n.g,x.pl)),h:io[2]}}},
 {t:'Gemischte Übung',d:'Alles zur Pronomenstellung.',g:()=>null}]);
{const T=G.TOPICS[G.TOPICS.length-1];T.sets[9].g=G.any(...T.sets.slice(0,9).map(s=>s.g))}

/* 10 Imperativ */
const IMPV=G.POOL.all.filter(v=>v.c&&!['poder','querer','saber','deber','parecer','costar','llover','morir'].includes(v.i));
const IMPC={decir:['la verdad','algo','la respuesta','adiós a la abuela'],hacer:['los deberes','la cama','la cena','un esfuerzo'],ir:['a casa','al médico','a la cama','a la tienda'],poner:['la mesa','la tele','la música','el abrigo'],salir:['ahora','de aquí','con tus amigos','temprano'],ser:['bueno','amable','puntual','paciente'],tener:['paciencia','cuidado','calma','fe'],venir:['aquí','conmigo','mañana','a la fiesta']};
const IMPIRR=[];for(const i in IMPC)for(const c of IMPC[i]){IMPIRR.push({i,c});IMPIRR.push({i,c:c+', por favor'})}
const imp=(v,who)=>({tu:G.T.impTu(v.i),ud:G.T.impUd(v.i),vos:G.T.impVos(v.i),uds:G.T.impUds(v.i)})[who];
const impNeg=(v,who)=>'no '+G.conj('subj',v.i,{tu:1,ud:2,vos:4,uds:5}[who]);
const WHO={tu:['tú','zu einem Freund'],ud:['usted','höflich zu einer Person'],vos:['vosotros','zu Freunden (Spanien)'],uds:['ustedes','höflich zu mehreren / Lateinamerika']};
const impG=(who,pool,neg)=>()=>{const v=R(pool);const f=neg?impNeg(v,who):imp(v,who);return{q:`(${WHO[who][0]}) ¡___ ${v.c}!`,a:f,h:v.i}};
const RECIPE=G.lines(`(cortar, tú) ¡___ la cebolla en trozos pequeños! | Corta
(poner, tú) ¡___ aceite en la sartén! | Pon
(añadir, usted) ___ sal y pimienta. | Añada
(mezclar, tú) ___ los huevos con la leche. | Mezcla
(hervir, usted) ___ el agua. | Hierva
(lavar, vosotros) ___ las verduras. | Lavad
(abrir, usted) ___ el libro en la página 20. | Abra
(escuchar, ustedes) ___ con atención. | Escuchen
(repetir, tú) ___ la frase, por favor. | Repite
(girar, usted) ___ a la derecha. | Gire
(seguir, usted) ___ todo recto. | Siga
(cruzar, tú) ___ la calle. | Cruza
(tomar, usted) ___ la segunda calle. | Tome
(sentarse, usted) ___, por favor. | Siéntese
(pasar, ustedes) ___, por favor. | Pasen
(venir, tú) ¡___ aquí! | Ven
(hacer, tú) ¡___ los deberes! | Haz
(decir, tú) ___ la verdad. | Di
(salir, vosotros) ¡___ de aquí! | Salid
(tener, tú) ___ cuidado. | Ten
(ser, tú) ___ bueno. | Sé
(ir, tú) ___ a la cama. | Ve
(esperar, usted) ___ un momento. | Espere
(llamar, ustedes) ___ al 112. | Llamen
(no tocar, tú) ¡No ___ eso! | toques
(no fumar, usted) No ___ aquí. | fume
(no hablar, vosotros) No ___ en clase. | habléis
(no correr, tú) ¡No ___! | corras
(no olvidar, ustedes) No ___ el pasaporte. | olviden
(no gritar, tú) ¡No ___! | grites`);
tp('a2-imp','Imperativ',`<table><tr><th></th><th>hablar</th><th>comer</th><th>escribir</th></tr>
<tr><td>tú</td><td>habla</td><td>come</td><td>escribe</td></tr><tr><td>usted</td><td>hable</td><td>coma</td><td>escriba</td></tr><tr><td>vosotros</td><td>hablad</td><td>comed</td><td>escribid</td></tr><tr><td>ustedes</td><td>hablen</td><td>coman</td><td>escriban</td></tr></table>
<ul><li><b>tú</b> = 3. Person Präsens (<i>habla</i>). Unregelmäßig: <i>di, haz, ve, pon, sal, sé, ten, ven</i>.</li>
<li><b>usted/ustedes</b> = Subjuntivo (<i>hable, hablen; haga, vaya, venga</i>).</li>
<li><b>vosotros</b>: Infinitiv -r → -d (<i>hablad, comed, id</i>).</li>
<li><b>Verneint</b> immer Subjuntivo: <i>no hables, no hable, no habléis, no hablen</i>.</li></ul>`,[
 {t:'tú: regelmäßig',d:'Bilde den Imperativ für tú.',g:impG('tu',[...G.POOL.reg,...G.POOL.stem.filter(v=>!['poder','querer'].includes(v.i))])},
 {t:'tú: unregelmäßig',d:'di, haz, ve, pon, sal, sé, ten, ven',g:impG('tu',IMPIRR)},
 {t:'usted',d:'Imperativ für usted (= Subjuntivo).',g:impG('ud',IMPV)},
 {t:'ustedes',d:'Imperativ für ustedes.',g:impG('uds',IMPV)},
 {t:'vosotros',d:'Infinitiv -r → -d.',g:impG('vos',IMPV)},
 {t:'Verneint: tú',d:'no + Subjuntivo (no hables).',g:impG('tu',IMPV,true)},
 {t:'Verneint: usted, vosotros, ustedes',d:'no + Subjuntivo.',g:()=>impG(R(['ud','vos','uds']),IMPV,true)()},
 {t:'Anweisungen und Rezepte',d:'Setze den Imperativ ein.',g:G.bt(RECIPE.join('\n'))},
 {t:'tú → usted',d:'Mache aus der Bitte an einen Freund eine höfliche Bitte.',g:()=>{const v=R(IMPV);return{q:`¡${cap(imp(v,'tu'))} ${v.c}! → ¡___ ${v.c}!`,a:cap(imp(v,'ud')),h:'usted'}}},
 {t:'Gemischte Übung',d:'Alle Formen, bejaht und verneint.',g:()=>{const who=R(['tu','ud','vos','uds']);const neg=Math.random()<.35;return impG(who,[...IMPV,...IMPIRR],neg)()}}]);

/* 11 estar + Gerundio */
const GIRR=pick(['leer','dormir','pedir','decir','construir','servir','seguir','repetir','venir','traer','mentir','vestir','destruir','elegir','incluir']).concat([{i:'ir',c:'a casa'},{i:'oír',c:'la radio'},{i:'reír',c:'mucho'}].filter(v=>v.i!=='reír'));
const NOWQ=()=>{const v=R(G.POOL.act);const[p,s]=G.subj();const now=Math.random()<.5;const mk=now?R(['Ahora mismo','En este momento','Ahora','Mira,']):R(['Normalmente','Siempre','Todos los días','Los lunes']);return{q:fin(`${mk} ${s} ___ ${v.c}.`),a:now?`${G.conj('pres','estar',p)} ${G.T.ger(v.i)}`:G.conj('pres',v.i,p),h:v.i+(now?' (gerade)':' (gewöhnlich)')}};
const egen=(o={})=>()=>{const v=R(o.pool||G.POOL.act);const[p,s]=G.subj();let a=`${G.conj('pres','estar',p)} ${G.T.ger(v.i.replace(/se$/,''))}`;if(/se$/.test(v.i))a=`${RP[p]} ${a}/${G.conj('pres','estar',p)} ${G.attach(G.T.ger(v.i.slice(0,-2)),RP[p])}`;const mk=o.mk?R(['Ahora','Ahora mismo','En este momento'])+' ':'';const q=o.ask?`¿${mk}___ ${s} ${v.c}?`:`${mk}${s} ${o.neg?'no ':''}___ ${v.c}.`;return{q:fin(q),a,h:v.i}};
tp('a2-gerund','estar + Gerundio',`<p>Was gerade passiert: <b>estar</b> + <b>Gerundium</b>: <i>Estoy leyendo. ¿Qué estás haciendo?</i></p>
<ul><li>Gerundium: <b>-ar → -ando</b>, <b>-er/-ir → -iendo</b>.</li>
<li>Nach Vokal wird -iendo zu <b>-yendo</b>: <i>leyendo, oyendo, construyendo, cayendo</i>. Und <i>ir → yendo</i>.</li>
<li>-ir-Verben mit Stammwechsel: <i>durmiendo, pidiendo, diciendo, sintiendo, viniendo</i>.</li>
<li><b>seguir</b> + Gerundium = weiterhin tun (<i>sigo estudiando</i>). <b>llevar</b> + Zeit + Gerundium = schon seit … tun (<i>llevo dos años estudiando</i>).</li>
<li>Pronomen vorne oder hinten: <i>Me estoy duchando / Estoy duchándome.</i></li></ul>`,[
 {t:'Gerundium regelmäßig',d:'Bilde das Gerundium.',g:()=>{const v=R(G.POOL.reg.filter(v=>G.POOL.act.includes(v)));return{q:`${v.i} → ___`,a:G.T.ger(v.i),h:'Gerundium'}}},
 {t:'Gerundium unregelmäßig',d:'leyendo, durmiendo, pidiendo, diciendo … Schreibe nur das Gerundium.',g:()=>{const v=R(GIRR);const[p,s]=G.subj();return{q:fin(`${s} ${G.conj('pres','estar',p)} ___ ${v.c}.`),a:G.T.ger(v.i),h:v.i}}},
 {t:'estar + Gerundium',d:'Schreibe estar + Gerundium.',g:egen()},
 {t:'Was passiert gerade?',d:'Mit "ahora", "en este momento" …',g:egen({mk:true})},
 {t:'Verneint',d:'Das "no" steht schon im Satz.',g:egen({neg:true})},
 {t:'Fragen',d:'Schreibe estar + Gerundium in der Frage.',g:egen({ask:true})},
 {t:'Reflexive Verben',d:'Beide Stellungen sind richtig.',g:egen({pool:G.POOL.refl})},
 {t:'seguir + Gerundium',d:'Schreibe seguir + Gerundium (weiterhin).',g:()=>{const v=R(G.POOL.act);const[p,s]=G.subj();return{q:fin(`${s} ___ ${v.c}. (weiterhin)`),a:`${G.conj('pres','seguir',p)} ${G.T.ger(v.i)}`,h:v.i}}},
 {t:'llevar + Zeit + Gerundium',d:'Schreibe llevar + Zeit + Gerundium.',g:()=>{const v=R(G.POOL.act);const[p,s]=G.subj();const t=R(['dos años','tres meses','una hora','mucho tiempo','diez minutos','una semana']);return{q:fin(`${s} ___ ${v.c}. (seit ${t})`),a:`${G.conj('pres','llevar',p)} ${t} ${G.T.ger(v.i)}`,h:v.i}}},
 {t:'Präsens oder estar + Gerundium?',d:'Gewohnheit (Präsens) oder gerade jetzt (estar + Gerundium)?',g:NOWQ}]);

/* 12 Vergleiche */
const CPP=[['mi hermano','m',0],['mi hermana','f',0],['Pedro','m',0],['Ana','f',0],['mis padres','m',1],['mis primas','f',1],['tu novio','m',0],['la profesora','f',0]];const CPT=[['este coche','m',0],['esta casa','f',0],['estas sillas','f',1],['Madrid','f',0],['el tren','m',0],['la bici','f',0],['estos zapatos','m',1],['este hotel','m',0],['esta ciudad','f',0]];const CP=[...CPP,...CPT];const CPAIR=()=>{const L=Math.random()<.5?CPP:CPT;const a=R(L),b=R(L);return a===b?null:[a,b]};
const CA=['alto','rápido','caro','grande','bonito','moderno','cómodo','simpático','interesante','barato','antiguo','tranquilo','fuerte','joven'];
const SER3=n=>n?'son':'es';
const CMPN=G.lines(`libros|m
amigas|f
dinero|m
tiempo|m
hermanos|m
paciencia|f
ropa|f
coches|m
clases|f
trabajo|m
energía|f
zapatos|m
fotos|f
problemas|m`).map(l=>l.split('|'));
const tanto=(w,g)=>{const pl=/s$/.test(w);return'tant'+(g==='f'?'a':'o')+(pl?'s':'')};
const IRRC=G.lines(`bueno|mejor|mejores|besser
malo|peor|peores|schlechter
grande (Alter)|mayor|mayores|älter
pequeño (Alter)|menor|menores|jünger`).map(l=>l.split('|'));
tp('a2-comp','Vergleiche',`<ul><li><b>más … que</b> (mehr … als), <b>menos … que</b> (weniger … als): <i>Ana es más alta que Pedro.</i></li>
<li><b>tan + Adjektiv + como</b> (so … wie): <i>Es tan caro como el otro.</i></li>
<li><b>tanto/tanta/tantos/tantas + Nomen + como</b>: <i>Tengo tantos libros como tú.</i> Bei Verben: <i>Trabajo tanto como tú.</i></li>
<li>Unregelmäßig: <b>mejor</b> (besser), <b>peor</b> (schlechter), <b>mayor</b> (älter), <b>menor</b> (jünger).</li>
<li>Vor Zahlen: <b>más de / menos de</b>: <i>más de cien personas</i>.</li>
<li>Superlativ: <i>el/la/los/las más … de</i>: <i>Es la ciudad más bonita de España.</i></li></ul>`,[
 {t:'más … que / menos … que',d:'Schreibe "más" oder "menos" + Adjektiv (angeglichen).',g:()=>{const pr=CPAIR();if(!pr)return null;const[a,b]=pr;const adj=R(CA);const m=Math.random()<.5;return{q:`${cap(a[0])} ${SER3(a[2])} ___ que ${b[0]}. (${m?'+':'−'} ${adj})`,a:`${m?'más':'menos'} ${G.adj(adj,a[1],a[2])}`,h:m?'mehr':'weniger'}}},
 {t:'tan … como',d:'Schreibe "tan" + Adjektiv.',g:()=>{const pr=CPAIR();if(!pr)return null;const[a,b]=pr;const adj=R(CA);return{q:`${cap(a[0])} ${SER3(a[2])} ___ como ${b[0]}. (= ${adj})`,a:`tan ${G.adj(adj,a[1],a[2])}`,h:'so … wie'}}},
 {t:'tanto, tanta, tantos, tantas',d:'Mit Nomen: tanto richtet sich nach dem Nomen.',g:()=>{const n=R(CMPN);const[p,s]=G.subj();return{q:fin(`${s} ${G.conj('pres','tener',p)} ___ ${n[0]} como tú.`),a:tanto(n[0],n[1]),h:'so viel(e) … wie'}}},
 {t:'mejor, peor, mayor, menor',d:'Setze die unregelmäßige Form ein.',g:()=>{const x=R(IRRC);const pr=CPAIR();if(!pr)return null;const[a,b]=pr;if(/Alter/.test(x[0])&&CPT.includes(a))return null;return{q:`${cap(a[0])} ${SER3(a[2])} ___ que ${b[0]}. (${x[3]})`,a:a[2]?x[2]:x[1],h:x[0]}}},
 {t:'Angleichung im Vergleich',d:'Schreibe nur das Adjektiv in der richtigen Form.',g:()=>{const pr=CPAIR();if(!pr)return null;const[a,b]=pr;const adj=R(CA);const w=R(['más','menos','tan']);return{q:`${cap(a[0])} ${SER3(a[2])} ${w} ___ ${w==='tan'?'como':'que'} ${b[0]}.`,a:G.adj(adj,a[1],a[2]),h:adj}}},
 {t:'Mit Verben',d:'más que / menos que / tanto como nach dem Verb.',g:()=>{const v=R(['trabaja','estudia','duerme','come','corre','lee','gana','habla','viaja']);const a=R(CP.filter(c=>/^(mi|Pedro|Ana)/.test(c[0]))),b=R(['yo','tú','su hermano','su jefe','nosotros']);const k=RN(0,2);return{q:`${cap(a[0])} ${v} ___ ${b}. (${['+','−','=='][k]})`,a:['más que','menos que','tanto como'][k],h:'Vergleich mit Verb'}}},
 {t:'más de oder más que?',d:'Vor Zahlen: más de / menos de.',g:()=>{if(Math.random()<.5){const n=R([10,20,50,100,1000,3,5]);const o=R(['personas','euros','kilómetros','horas','años','libros']);const m=Math.random()<.5;return{q:`Hay ___ ${G.num(n)} ${o}. (${m?'mehr als':'weniger als'})`,a:m?'más de':'menos de',h:'+ Zahl'}}const pr=CPAIR();if(!pr)return null;const[a,b]=pr;const m=Math.random()<.5;return{q:`${cap(a[0])} ${SER3(a[2])} ${m?'más':'menos'} ${G.adj(R(CA),a[1],a[2])} ___ ${b[0]}.`,a:'que',h:'Vergleich'}}},
 {t:'Superlativ: el más … de',d:'Schreibe Artikel + más + Adjektiv.',g:()=>{const n=NP();const pl=Math.random()<.4;const adj=R(CA);const w=pl?G.plural(n.w):n.w;return{q:`Es${pl?'tos son':'te/a es'} ${w==='-'?'':''}${G.art.def[n.g][pl?1:0]} ${w} ___ de la ciudad.`.replace('Este/a es','Es').replace('Estos son','Son'),a:`más ${G.adj(adj,n.g,pl?1:0)}`,h:adj+' (am …sten)'}}},
 {t:'Fehler verbessern',d:'Das Wort in [Klammern] ist falsch.',g:()=>{const pr=CPAIR();if(!pr)return null;const[a,b]=pr;const k=RN(0,2);const adj=R(CA);if(k===0)return{q:`${cap(a[0])} ${SER3(a[2])} más ${G.adj(adj,a[1],a[2])} [como] ${b[0]}. → richtig: ___`,a:'que',h:'más … que'};if(k===1)return{q:`${cap(a[0])} ${SER3(a[2])} tan ${G.adj(adj,a[1],a[2])} [que] ${b[0]}. → richtig: ___`,a:'como',h:'tan … como'};return{q:`${cap(a[0])} ${SER3(a[2])} [más bueno] que ${b[0]}. → richtig: ___`,a:a[2]?'mejores':'mejor',h:'bueno → mejor'}}},
 {t:'Gemischte Übung',d:'Alles zu Vergleichen.',g:()=>null}]);
{const T=G.TOPICS[G.TOPICS.length-1];T.sets[9].g=G.any(...T.sets.slice(0,9).map(s=>s.g))}

/* 13 Superlativ -ísimo */
const isimo=(w)=>{const SP={antiguo:'antiquísimo',joven:'jovencísimo',amable:'amabilísimo',fiel:'fidelísimo',simple:'simplísimo',sabio:'sapientísimo'};if(SP[w])return SP[w];let s=G.stripAcc(w);if(/ble$/.test(s))return s.replace(/ble$/,'bilísimo');if(/[aeo]$/.test(s))s=s.slice(0,-1);if(/i$/.test(s)&&!/(rapi|limpi|sucii)$/.test(s))s=s;if(/c$/.test(s))s=s.slice(0,-1)+'qu';else if(/g$/.test(s))s=s+'u';else if(/z$/.test(s))s=s.slice(0,-1)+'c';if(/io$/.test(w))s=s.replace(/i$/,'');return s+'ísimo'};
const isF=(w,g,n)=>{const b=isimo(w).replace(/o$/,'');return b+(g==='f'?'a':'o')+(n?'s':'')};
const ISA=['bonito','caro','barato','grande','alto','rico','largo','feliz','fácil','difícil','rápido','lento','limpio','sucio','cansado','guapo','bueno','malo','interesante','importante','amable','tranquilo','simpático','pequeño','viejo','nuevo','famoso','fuerte','blanco','poco','mucho','cerca','lejos','tarde','pronto','temprano'];
const ADVIS={mucho:'muchísimo',poco:'poquísimo',cerca:'cerquísima',lejos:'lejísimos',tarde:'tardísimo',pronto:'prontísimo',temprano:'tempranísimo'};
tp('a2-isimo','Superlativ: -ísimo und el más',`<ul><li><b>-ísimo</b> heißt "sehr, äußerst": <i>caro → carísimo, fácil → facilísimo, grande → grandísimo</i>. Es gleicht sich an: <i>una casa bonitísima, unos libros carísimos</i>.</li>
<li>Schreibung: <i>rico → riquísimo, largo → larguísimo, feliz → felicísimo, amable → amabilísimo, antiguo → antiquísimo</i>. Der alte Akzent fällt weg.</li>
<li>Auch bei Adverbien: <i>muchísimo, poquísimo, tardísimo, cerquísima, lejísimos</i>.</li>
<li><i>bueno → buenísimo</i> (umgangssprachlich auch <i>óptimo</i>), <i>malo → malísimo</i>.</li>
<li>Relativer Superlativ: <i>el/la … más … de</i>: <i>el edificio más alto de la ciudad</i>, <i>el mejor / el peor</i>.</li></ul>`,[
 {t:'-ísimo (Grundform)',d:'Bilde die -ísimo-Form (männlich Singular).',g:()=>{const a=R(ISA.slice(0,29));const s=R(['El libro','El hotel','El chico','El día','El viaje','Mi coche','El examen','El perro']);return{q:`${s} es muy ${a}. → ${s} es ___.`,a:isimo(a),h:'-ísimo'}}},
 {t:'Angleichung',d:'Passe die -ísimo-Form an.',g:()=>{const n=NP();const pl=Math.random()<.4;const a=R(['bonito','caro','barato','grande','limpio','sucio','famoso','interesante','importante','nuevo','viejo','pequeño','largo','rico']);return{q:`${G.art.def[n.g][pl?1:0]} ${pl?G.plural(n.w):n.w} ___`,a:isF(a,n.g,pl),h:a+' (sehr)'}}},
 {t:'Schreibänderungen',d:'c → qu, g → gu, z → c, -ble → -bilísimo. Passe an.',g:()=>{const a=R(['rico','largo','feliz','amable','blanco','antiguo','simpático','agradable','terrible','loco','seco','fresco','amargo','increíble','flaco','fácil','difícil']);const s=R([['El pastel','m',0],['La sopa','f',0],['Los días','m',1],['Las noches','f',1],['El camino','m',0],['La película','f',0]]);return{q:`${s[0]} ${s[2]?'son':'es'} ___. (${a}, sehr)`,a:isF(a,s[1],s[2]),h:'Schreibung'}}},
 {t:'muy → -ísimo',d:'Ersetze "muy + Adjektiv" durch die -ísimo-Form.',g:()=>{const s=R([['mi hermano','m',0],['la película','f',0],['estos zapatos','m',1],['las casas','f',1],['el examen','m',0],['la sopa','f',0],['mis amigas','f',1],['el hotel','m',0]]);const a=R(['bonito','caro','barato','grande','fácil','difícil','rico','largo','interesante','aburrido','limpio','guapo','alto','simpático','feo']);return{q:`${cap(s[0])} ${s[2]?'son':'es'} muy ${G.adj(a,s[1],s[2])}. → ${cap(s[0])} ${s[2]?'son':'es'} ___.`,a:isF(a,s[1],s[2]),h:'-ísimo'}}},
 {t:'el más … de',d:'Schreibe "más" + Adjektiv (angeglichen).',g:()=>{const x=R([['el edificio','m','la ciudad'],['la montaña','f','España'],['el río','m','Europa'],['los alumnos','m','la clase'],['las playas','f','la costa'],['el restaurante','m','la calle'],['la tienda','f','el barrio'],['el chico','m','el grupo']]);const pl=/^(los|las)/.test(x[0]);const a=R(['alto','largo','bonito','caro','famoso','grande','antiguo','moderno','inteligente','simpático']);return{q:`${pl?'Son':'Es'} ${x[0]} ___ de ${x[2]}.`,a:`más ${G.adj(a,x[1],pl?1:0)}`,h:a}}},
 {t:'el mejor, el peor',d:'Setze mejor/peor (+ Plural) ein.',g:()=>{const x=R([['el','restaurante','m',0],['la','película','f',0],['los','jugadores','m',1],['las','canciones','f',1],['el','año','m',0],['la','idea','f',0],['los','momentos','m',1],['las','notas','f',1]]);const b=Math.random()<.5;return{q:`Es${x[3]?' son':''} ${x[0]} ___ ${x[1]} del mundo. (${b?'beste':'schlechteste'})`.replace('Es son','Son'),a:(b?'mejor':'peor')+(x[3]?'es':''),h:b?'bueno':'malo'}}},
 {t:'Adverbien und Mengen',d:'muchísimo, poquísimo, tardísimo …',g:()=>{const a=R(['mucho','poco','cerca','lejos','tarde','pronto','temprano']);const ctx={mucho:['Te quiero ___.','Trabajo ___.','Me gusta ___.','Llueve ___.','Lo siento ___.'],poco:['Duermo ___.','Como ___.','Estudia ___.','Habla ___.'],cerca:['La playa está ___.','El metro está ___.','Vivimos ___.','El hotel está ___ del centro.'],lejos:['Vive ___.','El aeropuerto está ___.','Mis padres viven ___.','La estación está ___.'],tarde:['Llegamos ___.','Me acosté ___.','Cenamos ___.','Volvió ___.'],pronto:['Termino ___.','Llegó ___.','Nos vemos ___.'],temprano:['Me levanto ___.','Salimos ___.','Abren ___.']}[a];return{q:`(${a}) ${R(ctx)}`,a:ADVIS[a],h:'-ísimo'}}},
 {t:'Mit Nomen',d:'Setze die -ísimo-Form ein (angeglichen).',g:()=>{const n=N();const a=R(['bonito','caro','barato','grande','limpio','famoso','interesante','largo','rico','bueno','malo','nuevo','viejo']);return{q:`${cap(G.art.ind[n.g][0])} ${n.w} ___ (${a}, sehr)`,a:isF(a,n.g,0),h:'-ísimo'}}},
 {t:'Fehler verbessern',d:'Die Form in [Klammern] ist falsch.',g:()=>{const a=R(['rico','largo','feliz','fácil','amable','blanco','difícil','rápido','poco','antiguo','simpático','terrible','agradable','loco','fresco']);const n=N();const r=isF(a,n.g,0);const w=R([G.stripAcc(a).replace(/[aeo]$/,'')+'ísim'+(n.g==='f'?'a':'o'),isF(a,n.g==='f'?'m':'f',0),a+'ísim'+(n.g==='f'?'a':'o')]);if(w===r)return null;return{q:`${G.art.ind[n.g][0]} ${n.w} [${w}] → richtig: ___`,a:r,h:a+' (sehr)'}}},
 {t:'Gemischte Übung',d:'Alles zum Superlativ.',g:()=>null}]);
{const T=G.TOPICS[G.TOPICS.length-1];T.sets[9].g=G.any(...T.sets.slice(0,9).map(s=>s.g))}

/* 14 Relativpronomen */
const RELB=G.lines(`El chico ___ vive al lado es {simpático|muy alto|mi primo}. | que | que
La película ___ vimos ayer era {buenísima|aburrida|larga}. | que | que
Tengo un amigo ___ habla {cinco idiomas|chino|ruso}. | que | que
Los libros ___ compré son {caros|interesantes|de historia}. | que | que
La mujer ___ trabaja en la tienda es {mi tía|muy amable|de Perú}. | que | que
El coche ___ quiero es {rojo|eléctrico|carísimo}. | que | que
La ciudad ___ nací es {pequeña|preciosa|muy antigua}. | donde/en la que | Ort
El bar ___ nos conocimos ya no existe. | donde/en el que | Ort
Este es el pueblo ___ vivían mis abuelos. | donde/en el que | Ort
La playa ___ vamos siempre está {lejos|limpia|llena}. | donde/a la que | Ort
El hotel ___ dormimos era {barato|bonito|horrible}. | donde/en el que | Ort
La persona con ___ hablé era {la directora|muy amable|tu madre}. | quien/la que | nach Präposition
El amigo con ___ viajo se llama {Pedro|Luis|Diego}. | quien/el que | nach Präposition
Las chicas con ___ salgo son {de Madrid|muy divertidas|estudiantes}. | quienes/las que | nach Präposition (Pl.)
El profesor de ___ te hablé viene mañana. | quien/el que | nach Präposition
Mi hermana, ___ vive en {C}, es médica. | que/quien | Einschub
Mis padres, ___ son jubilados, viajan mucho. | que/quienes | Einschub (Pl.)
No entiendo ___ dices. | lo que | das, was
___ me gusta es viajar. | Lo que | das, was
Haz ___ quieras. | lo que | das, was
Eso es todo ___ sé. | lo que | das, was
¿Es esto ___ buscas? | lo que | das, was
La razón por ___ no vine es {simple|complicada|personal}. | la que | Präposition + la que
El tema sobre ___ hablamos es {importante|difícil|nuevo}. | el que | Präposition + el que
Es la empresa para ___ trabajo. | la que | Präposition + la que
Los amigos a ___ invité no vinieron. | los que/quienes | a + Person
La casa ___ compramos tiene jardín. | que | que
El momento en ___ llegó fue perfecto. | que/el que | Zeit
El año en ___ nací fue 1995. | que/el que | Zeit
Es la chica ___ conocí en la fiesta. | que/a la que | que`);
const RELC=G.lines(`Tengo un amigo. El amigo vive en {1:Lima|Quito|Bogotá|Sevilla}. → Tengo un amigo ___ vive en {1:Lima|Quito|Bogotá|Sevilla}. | que
Compré un libro. El libro es muy bueno. → El libro ___ compré es muy bueno. | que
Esta es la casa. Vivo en la casa. → Esta es la casa ___ vivo. | donde/en la que
Conozco a una chica. La chica habla japonés. → Conozco a una chica ___ habla japonés. | que
Vimos una película. La película era larga. → La película ___ vimos era larga. | que
Hablé con un hombre. El hombre era médico. → El hombre con ___ hablé era médico. | quien/el que
Es un restaurante. Comemos allí los domingos. → Es el restaurante ___ comemos los domingos. | donde/en el que
Tengo una vecina. La vecina tiene tres gatos. → Tengo una vecina ___ tiene tres gatos. | que
Me regalaron un reloj. El reloj es suizo. → El reloj ___ me regalaron es suizo. | que
Trabajo con unas personas. Las personas son simpáticas. → Las personas con ___ trabajo son simpáticas. | quienes/las que
Es el parque. Juego al fútbol allí. → Es el parque ___ juego al fútbol. | donde/en el que
Leí un artículo. El artículo hablaba de ti. → El artículo ___ leí hablaba de ti. | que
Tenemos un perro. El perro se llama Max. → Tenemos un perro ___ se llama Max. | que
Es la calle. Mi abuela vivía en esa calle. → Es la calle ___ vivía mi abuela. | donde/en la que
Visité a una amiga. La amiga estaba enferma. → Visité a una amiga ___ estaba enferma. | que`);

const RN_PL=G.lines(`ciudad|f\npueblo|m\nbar|m\nrestaurante|m\nhotel|m\nplaya|f\ncasa|f\noficina|f\nparque|m\nbarrio|m\ncalle|f\nescuela|f\nplaza|f\npiso|m\nmuseo|m`).map(l=>l.split('|'));
const RVERB=['vivo','trabajo','nací','comemos','estudiamos','nos conocimos','pasamos las vacaciones','vive mi abuela','jugábamos de niños'];
const RADJ=['bonito','pequeño','grande','antiguo','famoso','tranquilo','caro','moderno'];
const RQUE=()=>{const n=N();const v=R(['compré','vimos','quiero','me gusta','buscas','tienes','necesito','me regalaron','perdiste','encontramos']);return{q:fin(`${G.art.def[n.g][0]} ${n.w} ___ ${v} es ${G.adj(R(RADJ),n.g,0)}.`),a:'que',h:n.de}};
const RQUE2=()=>{const x=R([['El chico','m'],['La chica','f'],['El señor','m'],['La profesora','f'],['El médico','m'],['La vecina','f'],['El camarero','m'],['La mujer','f']]);const v=R(['vive al lado','trabaja en el banco','habla tres idiomas','me ayudó','canta en el bar','conocí ayer','llamó anoche','viene mañana']);return{q:`${x[0]} ___ ${v} es ${G.adj(R(['simpático','alto','joven','amable','famoso','alemán']),x[1],0)}.`,a:'que',h:'Person'}};
const RDON=()=>{const p=R(RN_PL);return{q:fin(`${G.art.def[p[1]][0]} ${p[0]} ___ ${R(RVERB)} es muy ${G.adj(R(RADJ),p[1],0)}.`),a:`donde/en ${p[1]==='m'?'el':'la'} que`,h:'Ort'}};
const RQUI=()=>{const x=R([['El chico','m',0],['La chica','f',0],['Los amigos','m',1],['Las chicas','f',1],['El profesor','m',0],['La mujer','f',0],['Los compañeros','m',1],['Las vecinas','f',1]]);const pr=R(['con','de','para','sin']);const v=R({con:['hablo','trabajo','vivo','salgo','viajo'],de:['te hablé','me acuerdo','me enamoré'],para:['trabajo','compré el regalo','cocino'],sin:['no puedo vivir','no voy a ninguna parte']}[pr]);const art=x[1]==='m'?(x[2]?'los':'el'):(x[2]?'las':'la');return{q:`${x[0]} ${pr} ___ ${v} ${x[2]?'son':'es'} ${G.adj(R(['simpático','alemán','joven','divertido','amable']),x[1],x[2])}.`,a:`${x[2]?'quienes':'quien'}/${art} que`,h:'Person nach Präposition'}};
tp('a2-rel','Relativpronomen: que, donde, quien',`<ul><li><b>que</b> ist das häufigste Relativpronomen, für Personen und Sachen: <i>El chico que vive aquí. El libro que leo.</i></li>
<li><b>donde</b> für Orte (= en el que / en la que): <i>La ciudad donde nací.</i></li>
<li>Nach Präpositionen bei Personen: <b>quien/quienes</b> oder <b>el/la/los/las que</b>: <i>La chica con quien hablo.</i></li>
<li><b>lo que</b> = das, was: <i>No entiendo lo que dices.</i></li>
<li>Relativpronomen haben <b>keinen</b> Akzent (anders als Fragewörter).</li></ul>`,[
 {t:'que',d:'Setze das Relativpronomen ein.',g:G.any(RQUE,RQUE2,G.bt(RELB.filter(l=>/\| que \| que$/.test(l)).join('\n')))},
 {t:'donde',d:'Relativsätze mit Ortsangabe.',g:G.any(RDON,G.bt(RELB.filter(l=>/\| Ort$/.test(l)).join('\n')))},
 {t:'quien nach Präposition',d:'Personen nach Präposition: quien(es) oder el/la que.',g:G.any(RQUI,G.bt(RELB.filter(l=>/Präposition|Einschub|a \+ Person/.test(l)).join('\n')))},
 {t:'Sätze verbinden',d:'Verbinde die beiden Sätze mit einem Relativpronomen.',g:G.bt(RELC.join('\n'))},
 {t:'lo que',d:'das, was = lo que',g:()=>{const s=R(['No entiendo ___ dices.','___ me gusta es viajar.','Haz ___ quieras.','Eso es todo ___ sé.','¿Es esto ___ buscas?','___ necesito es dormir.','Dime ___ piensas.','No me importa ___ digan.','___ más me gusta de España es la comida.','Hago ___ puedo.','No sé ___ quiero.','___ pasó ayer fue horrible.','Escucha ___ te digo.','Me encanta ___ haces.','¿Has visto ___ ha hecho Pedro?','___ dices es verdad.','Todo ___ tengo es tuyo.','___ importa es la salud.','No entiendo ___ pasa.','Explícame ___ quieres decir.','___ más odio es el frío.','Ya sé ___ vas a decir.','___ quiero es descansar.','Compra ___ necesites.']);return{q:s,a:/^___/.test(s)?'Lo que':'lo que',h:'das, was'}}},
 {t:'que oder donde?',d:'Wähle das passende Relativpronomen.',g:G.any(RQUE,RDON,RQUE2)},
 {t:'Relativpronomen oder Fragewort?',d:'Mit oder ohne Akzent?',g:()=>{const x=R([['¿___ vives?','Dónde'],['La casa ___ vivo es grande.','donde'],['¿___ quieres?','Qué'],['El libro ___ quiero es caro.','que'],['¿Con ___ hablas?','quién'],['La chica con ___ hablo es Ana.','quien'],['No sé ___ vive.','dónde'],['El pueblo ___ vive es bonito.','donde'],['Dime ___ quieres.','qué'],['Es el chico ___ te dije.','que'],['¿___ es ese señor?','Quién'],['El señor, ___ es médico, vive aquí.','quien'],['¿___ hora es?','Qué'],['Es la hora ___ más me gusta.','que'],['Pregúntale ___ trabaja.','dónde'],['La oficina ___ trabaja está lejos.','donde'],['¿___ llegas?','Cuándo'],['El día ___ llegaste llovía.','que'],['¿___ son tus amigos?','Quiénes'],['Mis amigos, ___ son de Perú, vienen hoy.','quienes'],['No sé ___ es ese chico.','quién'],['El chico ___ vive aquí es Luis.','que'],['¿Por ___ no vienes?','qué'],['La razón por la ___ no vengo es simple.','que'],['¿___ es tu casa?','Cuál'],['¿En ___ piso vives?','qué'],['El piso en ___ vivo es pequeño.','que']]);return{q:x[0],a:x[1],h:'Akzent?'}}},
 {t:'Präposition + el que, la que',d:'Setze den passenden Artikel + que ein.',g:()=>{const n=N();const p=R(['con','en','de','para','sobre','por']);return{q:`${cap(G.art.def[n.g][0])} ${n.w} ${p} ___ ${R(['hablamos','pienso','trabajo','te hablé','escribo'])} es importante.`,a:`${G.art.def[n.g][0]} que`,h:n.de}}},
 {t:'Alle Relativpronomen',d:'Gemischt.',g:G.bt(RELB.join('\n'))},
 {t:'Gemischte Übung',d:'Alles zu Relativpronomen.',g:()=>null}]);
{const T=G.TOPICS[G.TOPICS.length-1];T.sets[9].g=G.any(...T.sets.slice(0,9).map(s=>s.g))}

/* 15 Unbestimmte Pronomen */
const alg=(b,g,n,short)=>{if(b==='cada')return'cada';if(b==='cualquier')return n?null:'cualquier';let s=b.replace(/o$/,'')+(g==='f'?'a':'o')+(n?'s':'');if(short&&!n&&g==='m'&&/^(alguno|ninguno)$/.test(b))s=b.replace(/o$/,'').replace(/un$/,'ún');return s};
const QW2=[['alguno','irgendein(e)'],['ninguno','kein(e)'],['todo','ganz/alle'],['otro','andere(r)'],['mucho','viel(e)'],['poco','wenig(e)'],['varios','mehrere'],['cada','jede(r)'],['cualquier','irgendein beliebiger'],['mismo','gleiche(r)'],['demasiado','zu viel(e)']];
const INDB=G.lines(`¿Hay ___ en casa? – No, no hay nadie. | alguien | jemand
¿Quieres ___ de beber? – No, nada, gracias. | algo | etwas
___ ha llamado por teléfono. | Alguien | jemand
No necesito ___. | nada | nichts
¿Tienes ___ pregunta? | alguna | irgendeine
¿Conoces a ___ aquí? | alguien | jemanden
¿Hay ___ problema? | algún | irgendein (m)
No hay ___ problema. | ningún | kein (m)
___ los días voy en bici. | Todos | alle/jeden
Me he comido ___ la tarta. | toda | ganz
Quiero ___ café, por favor. | otro | noch einen (nie "un otro")
¿Tienes ___ idea? | otra | andere
___ persona tiene su opinión. | Cada | jede
Puedes venir ___ día. | cualquier | irgendeinen beliebigen
Tenemos el ___ coche. | mismo | gleiche
Hay ___ gente en la calle. | mucha | viel (f)
Tengo ___ amigos aquí. | pocos | wenige
He visto ___ películas de él. | varias | mehrere
___ de mis amigos son de Perú. | Algunos | einige
No conozco a ___ de ellos. | ninguno | keinen
Hace ___ calor hoy. | demasiado | zu viel
¿Hay ___ más? – No, nadie más. | alguien | noch jemand
___ sabe la respuesta. | Nadie | niemand
¿___ más? – No, nada más, gracias. | Algo | noch etwas
Ya lo sabe ___ el mundo. | todo | alle (todo el mundo)
Lo hago ___ vez que puedo. | cada | jedes Mal
___ días son mejores que otros. | Algunos | manche
Dame ___ cosa, me da igual. | cualquier | irgendeine
Hablamos de ___ un poco. | todo | alles
No tengo ___ ganas. | ningunas | keine (Pl., Lust)`);
tp('a2-indefpron','Unbestimmte Pronomen und Begleiter',`<table><tr><td>algo – nada</td><td>etwas – nichts</td></tr><tr><td>alguien – nadie</td><td>jemand – niemand</td></tr><tr><td>alguno/a/os/as – ninguno/a</td><td>irgendein – kein</td></tr><tr><td>todo/a/os/as</td><td>ganz, alle</td></tr><tr><td>otro/a/os/as</td><td>andere(r), noch ein</td></tr><tr><td>cada</td><td>jede(r) (unveränderlich)</td></tr><tr><td>cualquier(a)</td><td>irgendein beliebiger</td></tr><tr><td>mucho, poco, varios, demasiado, mismo</td><td>viel, wenig, mehrere, zu viel, gleich</td></tr></table>
<ul><li><i>alguno/ninguno</i> werden vor männlichem Singular zu <b>algún/ningún</b>.</li><li><b>otro</b> nie mit <i>un</i>: <i>otro café</i> (noch einen Kaffee).</li><li><i>todo el día</i> (den ganzen Tag), <i>todos los días</i> (jeden Tag).</li></ul>`,[
 {t:'algo, alguien, nada, nadie',d:'Setze das passende Wort ein.',g:G.bt(`¿{Quieres|Necesitas|Buscas|Ves} ___? (etwas) | algo | etwas
No {quiero|necesito|veo|entiendo|sé} ___. | nada | nichts
¿{Conoces|Ves|Esperas|Buscas} a ___? (jemanden) | alguien | jemanden
No {conozco|veo|espero|busco} a ___. | nadie | niemanden
___ {llama|canta|grita|viene} {a la puerta|en la calle|por la escalera}. (jemand) | Alguien | jemand
___ {sabe|entiende|dice} nada. (niemand) | Nadie | niemand
¿Hay ___ {interesante|nuevo|bueno} en la tele? | algo | etwas
No hay ___ {interesante|nuevo|bueno} en la tele. | nada | nichts
¿Hay ___ en {casa|la oficina|el baño}? | alguien | jemand
No hay ___ en {casa|la oficina|el baño}. | nadie | niemand
{Pedro|Ana|Mi hermano} no hace ___ en todo el día. | nada | nichts
¿___ quiere {café|té|agua}? | Alguien | jemand`)},
 {t:'algún, alguna, algunos …',d:'Passe alguno an das Nomen an.',g:()=>{const n=NP();const pl=Math.random()<.4;return{q:`¿Tienes ___ ${pl?G.plural(n.w):n.w}?`,a:alg('alguno',n.g,pl,true),h:'irgendein / einige'}}},
 {t:'ningún, ninguna',d:'Passe ninguno an das Nomen an.',g:()=>{const n=N();return{q:`No ${R(['tengo','hay','veo','necesito','encuentro'])} ___ ${n.w}.`,a:alg('ninguno',n.g,0,true),h:'kein(e)'}}},
 {t:'todo, toda, todos, todas',d:'Setze todo in der richtigen Form ein.',g:()=>{const n=NP();const pl=Math.random()<.5;return{q:`___ ${G.art.def[n.g][pl?1:0]} ${pl?G.plural(n.w):n.w}`,a:alg('todo',n.g,pl),h:pl?'alle':'ganz'}}},
 {t:'otro, otra …',d:'Nie "un otro"! Setze otro in der richtigen Form ein.',g:()=>{const n=NP();const pl=Math.random()<.35;return{q:`Quiero ___ ${pl?G.plural(n.w):n.w}, por favor.`,a:alg('otro',n.g,pl),h:pl?'andere':'noch ein(e) / ein(e) andere(r)'}}},
 {t:'mucho, poco, varios, demasiado',d:'Passe an das Nomen an.',g:()=>{const x=R(QW2.filter(q=>['mucho','poco','varios','demasiado','mismo'].includes(q[0])));const n=NP();const pl=x[0]==='varios'?1:Math.random()<.6;if(x[0]==='varios'){return{q:`Tengo ___ ${G.plural(n.w)}.`,a:n.g==='f'?'varias':'varios',h:x[1]}}if(x[0]==='mismo')return{q:`Tenemos ${G.art.def[n.g][pl?1:0]} ___ ${pl?G.plural(n.w):n.w}.`,a:alg('mismo',n.g,pl),h:x[1]};return{q:`Hay ___ ${pl?G.plural(n.w):n.w}.`,a:alg(x[0],n.g,pl),h:x[1]}}},
 {t:'cada und cualquier',d:'cada (jede) und cualquier (irgendein) sind unveränderlich.',g:()=>{const n=N();const c=Math.random()<.5;return{q:c?`___ ${n.w} es diferente.`:`Dame ___ ${n.w}, me da igual.`,a:c?'Cada':'cualquier',h:c?'jede(r)':'irgendein(e)'}}},
 {t:'Im Satz',d:'Setze das passende unbestimmte Wort ein.',g:G.bt(INDB.join('\n'))},
 {t:'Gegenteil',d:'Bilde das Gegenteil.',g:()=>{const x=R([['Hay alguien. → No hay ___.','nadie'],['Quiero algo. → No quiero ___.','nada'],['Tengo algún libro. → No tengo ___ libro.','ningún'],['Tengo alguna idea. → No tengo ___ idea.','ninguna'],['Viene alguien. → No viene ___.','nadie'],['¿Ves algo? → No veo ___.','nada'],['Todos vienen. → ___ viene.','Nadie'],['Lo sabe todo. → No sabe ___.','nada'],['Tengo muchos amigos. → Tengo ___ amigos.','pocos'],['Hay mucha gente. → Hay ___ gente.','poca'],['Nadie lo sabe. → ___ lo saben.','Todos'],['No hay nada. → Hay ___.','algo'],['No hay ningún bar. → Hay ___ bar.','algún'],['Pocas personas vienen. → ___ personas vienen.','Muchas'],['Siempre hay alguien. → Nunca hay ___.','nadie'],['Tengo algunas fotos. → No tengo ___ foto.','ninguna'],['Todas las tiendas abren. → ___ tienda abre.','Ninguna'],['Alguien llama. → ___ llama.','Nadie'],['Sé algo de él. → No sé ___ de él.','nada'],['Hay muchos coches. → Hay ___ coches.','pocos'],['Tengo poco tiempo. → Tengo ___ tiempo.','mucho'],['Hay algún problema. → No hay ___ problema.','ningún'],['Todo el mundo lo sabe. → ___ lo sabe.','Nadie'],['Alguna vez lo he visto. → ___ lo he visto.','Nunca']]);return{q:x[0],a:x[1],h:'Gegenteil'}}},
 {t:'Gemischte Übung',d:'Alles zu unbestimmten Pronomen.',g:()=>null}]);
{const T=G.TOPICS[G.TOPICS.length-1];T.sets[9].g=G.any(...T.sets.slice(0,9).map(s=>s.g))}

/* 16 Zeit-, Grund- und Bedingungssätze */
const EV=G.lines(`llego a casa|ceno
termino el trabajo|voy al gimnasio
hace buen tiempo|vamos a la playa
tengo tiempo|leo un libro
me levanto|tomo un café
estoy cansado|me acuesto pronto
llueve|me quedo en casa
salgo de clase|llamo a mi madre
tengo hambre|como algo
estoy de vacaciones|duermo mucho
hace frío|me pongo el abrigo
me duele la cabeza|tomo una pastilla
veo a mis amigos|estoy contento
no entiendo algo|pregunto
hay mucho tráfico|voy en metro
estoy aburrido|veo una película
mi hermano viene|cocinamos juntos
empieza el verano|vamos a la playa
tengo sed|bebo agua
suena el despertador|me levanto
hace calor|abro la ventana
tengo un examen|estudio mucho
me siento solo|llamo a un amigo
llega el fin de semana|salgo con amigos
está nublado|cojo el paraguas`).map(l=>l.split('|'));
const SUB=G.lines(`Me quedo en casa ___ estoy enfermo. | porque | weil
___ estoy enfermo, me quedo en casa. | Como | da (am Satzanfang)
___ llueve, no salimos. | Si | wenn/falls
___ llego a casa, me ducho. | Cuando | wenn (zeitlich)
___ yo cocino, tú pones la mesa. | Mientras | während
Lávate las manos ___ comer. | antes de | vor
___ comer, dormimos la siesta. | Después de | nach
Vivo aquí ___ tenía diez años. | desde que | seit
___ no tengo coche, voy en bus. | Como | da
No fui ___ estaba cansado. | porque | weil
___ quieres, te ayudo. | Si | wenn
___ era niño, vivía en el campo. | Cuando | als
Te llamo ___ llegue. | cuando | sobald (Zukunft: Subjuntivo!)
Llámame ___ necesitas algo. | si | falls
Leo ___ espero el autobús. | mientras | während
Estudia mucho, ___ aprobarás. | así | so (Folge)
No salgo ___ llueve. | porque | weil
___ hace frío, me pongo el abrigo. | Como | da
___ termines, avísame. | Cuando | wenn (Zukunft)
Ve al médico ___ te duele. | si | wenn
Siempre leo ___ dormirme. | antes de | vor
___ llegar a Madrid, me llamó. | Al | als/sobald (al + Inf.)
___ salir de casa, cierra la puerta. | Al | beim (al + Inf.)
No como ___ tengo hambre. | hasta que | bis
Esperé ___ llegó el tren. | hasta que | bis
___ tengo móvil, no uso el reloj. | Desde que | seit
Voy a la playa ___ puedo. | siempre que | immer wenn
___ no vienes, me voy solo. | Si | wenn
Me fui a casa ___ terminó la fiesta. | cuando | als
Ahorro ___ quiero viajar. | porque | weil`);
tp('a2-satz','Zeit-, Grund- und Bedingungssätze',`<ul><li><b>Zeit:</b> <i>cuando</i> (wenn, als), <i>mientras</i> (während), <i>desde que</i> (seit), <i>hasta que</i> (bis), <i>antes de / después de / al</i> + Infinitiv. Achtung: <i>cuando</i> mit Zukunftsbezug braucht Subjuntivo (<i>cuando llegue</i>), das kommt in B1.</li>
<li><b>Grund:</b> <i>porque</i> (weil, nach dem Hauptsatz), <i>como</i> (da, am Satzanfang): <i>Como llueve, me quedo en casa.</i></li>
<li><b>Bedingung:</b> <i>si</i> + Präsens: <i>Si tengo tiempo, voy.</i></li></ul>`,[
 {t:'cuando oder si?',d:'Zeit oder Bedingung?',g:()=>{const e=R(EV);const k=Math.random()<.5;return{q:`___ ${e[0]}, ${e[1]}.`,a:k?'Cuando':'Si',h:k?'wenn (immer wenn, zeitlich)':'wenn (falls)'}}},
 {t:'porque oder como?',d:'porque nach dem Hauptsatz, como am Satzanfang.',g:()=>{const e=R(EV);if(Math.random()<.5)return{q:`${cap(e[1])} ___ ${e[0]}.`,a:'porque',h:'weil'};return{q:`___ ${e[0]}, ${e[1]}.`,a:'Como',h:'da'}}},
 {t:'antes de, después de, al',d:'+ Infinitiv',g:()=>{const v=R(G.POOL.all),w=R(G.POOL.all);const k=RN(0,2);const lab=['vor','nach','beim / als'][k];return{q:fin(`___ ${v.i} ${v.c}, ${G.conj('pres',w.i,0)} ${w.c}.`),a:['Antes de','Después de','Al'][k],h:lab}}},
 {t:'mientras, desde que, hasta que',d:'während, seit, bis',g:()=>{const k=RN(0,2);const v=R(G.POOL.all),w=R(G.POOL.all);const[p,s]=G.subj();if(k===0)return{q:fin(`___ ${s} ${G.conj('pres',v.i,p)} ${v.c}, yo ${G.conj('pres',w.i,0)} ${w.c}.`),a:'Mientras',h:'während'};if(k===1)return{q:fin(`${G.conj('pres',w.i,0)} ${w.c} ___ ${R(['vivo aquí','tengo trabajo','soy mayor','conozco a Ana'])}.`),a:'desde que',h:'seit'};return{q:fin(`Esperé ___ ${s} ${G.conj('indef',v.i,p)} ${v.c}.`),a:'hasta que',h:'bis'}}},
 {t:'Si-Sätze (real)',d:'Si + Präsens, Hauptsatz im Präsens: Konjugiere.',g:()=>{const e=R(EV);const v=R(G.POOL.all);const[p,s]=G.subj();return{q:fin(`Si ${s} ___ ${v.c}, ${e[1]}.`),a:G.conj('pres',v.i,p),h:v.i}}},
 {t:'Si-Sätze: Folge',d:'Hauptsatz im Präsens oder Futur (ir a).',g:()=>{const v=R(G.POOL.all);const[p,s]=G.subj();return{q:fin(`Si ${R(['tengo tiempo','hace sol','me llamas','ganamos','no llueve'])}, ${s} ___ ${v.c}.`),a:`${G.conj('pres',v.i,p)}/${G.conj('pres','ir',p)} a ${v.i}/${G.conj('fut',v.i,p)}`,h:v.i+' (Präsens oder Futur)'}}},
 {t:'Cuando in der Vergangenheit',d:'cuando + Indefinido/Imperfecto: Konjugiere.',g:()=>{const v=R(G.POOL.all);const[p,s]=G.subj();const imp=Math.random()<.5;return{q:fin(`Cuando ${s} ___ ${v.c}, ${imp?'siempre estaba contento':'pasó algo raro'}.`),a:G.conj(imp?'imperf':'indef',v.i,p),h:v.i+(imp?' (immer wenn, damals)':' (einmal)')}}},
 {t:'Alle Konjunktionen',d:'Setze die passende Konjunktion ein.',g:G.bt(SUB.join('\n'))},
 {t:'Satzanfang: Como, Si, Cuando',d:'Welche Konjunktion passt am Anfang?',g:()=>{const e=R(EV);const k=RN(0,2);return{q:`___ ${e[0]}, ${e[1]}.`,a:['Como','Si','Cuando'][k],h:['da (Grund)','falls (Bedingung)','immer wenn (Zeit)'][k]}}},
 {t:'Gemischte Übung',d:'Alles zu Nebensätzen.',g:()=>null}]);
{const T=G.TOPICS[G.TOPICS.length-1];T.sets[9].g=G.any(...T.sets.slice(0,9).map(s=>s.g))}

/* 17 Unpersönliche Konstruktionen */
const SEV=G.lines(`hablar|español|0
vender|pisos|1
comer|bien|0
alquilar|habitaciones|1
buscar|camarero|0
necesitar|profesores|1
cenar|tarde|0
reparar|bicicletas|1
vivir|bien|0
comprar|oro|0
hacer|fotocopias|1
aceptar|tarjetas|1
prohibir|fumar|0
dar|clases de inglés|1
servir|desayunos|1
trabajar|mucho|0
beber|mucho vino|0
celebrar|fiestas|1
ver|las montañas|1
oír|el mar|0`).map(l=>l.split('|'));
const PLACE=['En España','Aquí','En este bar','En mi pueblo','En esta tienda','En Alemania','En la playa','En este hotel','En México'];
const seForm=v=>'se '+G.conj('pres',v[0],v[2]==='1'?5:2);
const ESADJ=G.lines(`importante|wichtig
necesario|nötig
fácil|leicht
difícil|schwierig
mejor|besser
posible|möglich
peligroso|gefährlich
bueno|gut
obligatorio|Pflicht
prohibido|verboten`).map(l=>l.split('|'));
tp('a2-unpers','Unpersönliche Konstruktionen',`<ul><li><b>se + Verb (3. Person)</b> = "man": <i>Aquí se habla español. En España se cena tarde.</i> Bei einem Nomen im Plural steht das Verb im Plural: <i>Se venden pisos.</i></li>
<li><b>hay que</b> + Infinitiv = man muss.</li>
<li><b>es + Adjektiv + Infinitiv</b>: <i>Es importante dormir bien.</i></li>
<li><b>3. Person Plural</b> ohne Subjekt: <i>Dicen que va a llover. Llaman a la puerta.</i></li>
<li><b>uno</b> + Verb (3. Sg.): <i>Uno nunca sabe.</i> Auch: <i>se puede / no se puede</i> + Infinitiv.</li></ul>`,[
 {t:'se + Verb (Singular)',d:'Schreibe se + Verb.',g:()=>{const v=R(SEV.filter(x=>x[2]==='0'));return{q:`${R(PLACE)} ___ ${v[1]}.`,a:seForm(v),h:v[0]}}},
 {t:'se + Verb (Plural)',d:'Bei Plural-Nomen steht das Verb im Plural.',g:()=>{const v=R(SEV.filter(x=>x[2]==='1'));return{q:`${R(PLACE)} ___ ${v[1]}.`,a:seForm(v),h:v[0]}}},
 {t:'Singular oder Plural?',d:'se + Verb, passend zum Nomen.',g:()=>{const v=R(SEV);return{q:`${R(PLACE)} ___ ${v[1]}.`,a:seForm(v),h:v[0]}}},
 {t:'hay que',d:'Schreibe "hay que" + Infinitiv.',g:()=>{const v=R(G.POOL.all);return{q:fin(`(man muss) ___ ${v.c}.`),a:`hay que ${v.i}/Hay que ${v.i}`,h:v.d.split('/')[0]}}},
 {t:'es + Adjektiv + Infinitiv',d:'Schreibe "es" + Adjektiv.',g:()=>{const a=R(ESADJ),v=R(G.POOL.all);return{q:`___ ${v.i} ${v.c}. (${a[1]})`,a:`Es ${a[0]}`,h:'es + Adjektiv'}}},
 {t:'3. Person Plural',d:'Unpersönlich mit "sie" (Plural): Konjugiere.',g:()=>{const x=R([['decir','que va a llover'],['llamar','a la puerta'],['poner','una película nueva en el cine'],['construir','un hotel en la playa'],['decir','que el jefe se va'],['vender','la casa de al lado'],['abrir','un restaurante nuevo'],['cerrar','la tienda a las ocho'],['hablar','mucho de ese tema'],['robar','muchas bicis aquí'],['decir','que la película es buena'],['anunciar','lluvia para mañana'],['buscar','profesores de español'],['pagar','muy poco en ese trabajo'],['servir','la cena a las nueve'],['subir','los precios otra vez'],['arreglar','la calle esta semana'],['cambiar','el horario del tren']]);return{q:`(man) ___ ${x[1]}.`,a:G.conj('pres',x[0],5),h:x[0]}}},
 {t:'se puede / no se puede',d:'Darf man das?',g:()=>{const x=R(['fumar','aparcar','hacer fotos','entrar con perros','comer','usar el móvil','nadar','pagar con tarjeta','beber alcohol','correr']);const ok=Math.random()<.5;return{q:`${R(PLACE)} ___ ${x}. (${ok?'erlaubt':'verboten'})`,a:ok?'se puede':'no se puede',h:'poder'}}},
 {t:'uno + Verb',d:'uno + 3. Person Singular.',g:()=>{const v=R(G.POOL.all);return{q:fin(`Cuando ${R(['vive solo','es joven','está de vacaciones','tiene hijos','trabaja mucho'])}, uno ___ ${v.c}.`),a:G.conj('pres',v.i,2),h:v.i}}},
 {t:'Schilder',d:'Wie steht es auf dem Schild? (se + Verb)',g:()=>{const x=R([['Zu vermieten','Se alquila'],['Zu verkaufen','Se vende'],['Kellner gesucht','Se busca camarero'],['Rauchen verboten','Se prohíbe fumar'],['Wir sprechen Englisch','Se habla inglés'],['Wohnungen zu verkaufen','Se venden pisos'],['Zimmer zu vermieten','Se alquilan habitaciones'],['Wir reparieren Handys','Se reparan móviles'],['Hier werden Kreditkarten akzeptiert','Se aceptan tarjetas'],['Mitarbeiter gesucht','Se necesitan trabajadores'],['Wir kaufen Gold','Se compra oro'],['Hier wird Frühstück serviert','Se sirven desayunos'],['Haus zu verkaufen','Se vende casa'],['Autos zu verkaufen','Se venden coches'],['Wir geben Spanischunterricht','Se dan clases de español'],['Wohnung zu vermieten','Se alquila piso'],['Wir reparieren Fahrräder','Se reparan bicicletas'],['Hier wird Deutsch gesprochen','Se habla alemán'],['Babysitter gesucht','Se busca canguro'],['Lehrer gesucht','Se necesitan profesores'],['Wir machen Fotokopien','Se hacen fotocopias'],['Hunde verboten','Se prohíben perros']]);return{q:`${x[0]} → ___`,a:x[1],h:'Schild'}}},
 {t:'Gemischte Übung',d:'Alles zu unpersönlichen Konstruktionen.',g:()=>null}]);
{const T=G.TOPICS[G.TOPICS.length-1];T.sets[9].g=G.any(...T.sets.slice(0,9).map(s=>s.g))}
})();
