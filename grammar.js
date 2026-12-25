// Grammatik-Engine: Konjugation, Hilfsfunktionen, Wortmaterial. Erzeugt Übungen zufällig.
(function(){
const G=window.G={};
const R=G.R=a=>a[Math.random()*a.length|0];
const RN=G.RN=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
G.shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const cap=G.cap=s=>s.charAt(0).toUpperCase()+s.slice(1);

/* ---------- Personen ---------- */
// p = Index 0..5 (yo, tú, él, nosotros, vosotros, ellos)
G.SUBJ=[[0,'yo'],[1,'tú'],[2,'él'],[2,'ella'],[2,'usted'],[3,'nosotros'],[3,'nosotras'],[4,'vosotros'],[5,'ellos'],[5,'ellas'],[5,'ustedes']];
G.PRON=['yo','tú','él/ella/usted','nosotros/nosotras','vosotros/vosotras','ellos/ellas/ustedes'];
G.NAMES=['Ana','Pedro','Lucía','Carlos','María','Javier','Elena','Pablo','Sofía','Diego','mi madre','mi hermano','el profesor','la vecina','mi jefe'];
G.NAMES_PL=['Ana y Pedro','mis padres','los niños','mis amigos','las vecinas','los estudiantes','mis hermanos'];
G.subj=()=>{const r=Math.random();if(r<.15){return[2,R(G.NAMES)]}if(r<.25)return[5,R(G.NAMES_PL)];return R(G.SUBJ)};

/* ---------- Verben ---------- */
// [Infinitiv, Deutsch, Flags, Ergänzung]  Flags: ie, ue, i, u (jugar), zc, y (-uir), g (yo -go), j (yo -jo)
const VL=`hablar|sprechen||español
trabajar|arbeiten||en una oficina
estudiar|studieren/lernen||matemáticas
comprar|kaufen||pan
escuchar|hören||música
mirar|anschauen||la tele
cocinar|kochen||paella
viajar|reisen||a México
llamar|anrufen||a su madre
tomar|nehmen/trinken||un café
bailar|tanzen||salsa
cantar|singen||en un coro
caminar|gehen||por el parque
nadar|schwimmen||en el mar
llegar|ankommen||a casa
buscar|suchen||las llaves
pagar|bezahlen||la cuenta
esperar|warten||el autobús
ayudar|helfen||a los vecinos
preparar|vorbereiten||la cena
lavar|waschen||la ropa
limpiar|putzen||la cocina
visitar|besuchen||a los abuelos
necesitar|brauchen||ayuda
ganar|verdienen/gewinnen||dinero
enseñar|lehren/zeigen||inglés
usar|benutzen||el ordenador
olvidar|vergessen||el paraguas
terminar|beenden||el trabajo
desayunar|frühstücken||en casa
cenar|zu Abend essen||tarde
practicar|üben||deporte
tocar|spielen (Instrument)||la guitarra
explicar|erklären||el problema
organizar|organisieren||una fiesta
empezar|anfangen|ie|el curso
pensar|denken|ie|en el futuro
cerrar|schließen|ie|la puerta
despertar|wecken|ie|a los niños
recomendar|empfehlen|ie|un restaurante
contar|erzählen/zählen|ue|una historia
encontrar|finden|ue|un piso
recordar|sich erinnern|ue|su nombre
probar|probieren|ue|la sopa
mostrar|zeigen|ue|las fotos
costar|kosten|ue|
jugar|spielen|u|al fútbol
comer|essen||verdura
beber|trinken||agua
leer|lesen||el periódico
aprender|lernen||alemán
vender|verkaufen||su coche
correr|laufen||en el parque
comprender|verstehen||la pregunta
creer|glauben||la historia
deber|müssen/sollen||estudiar más
responder|antworten||rápido
romper|zerbrechen||un vaso
querer|wollen/lieben|ie|un helado
entender|verstehen|ie|el español
perder|verlieren|ie|el tren
volver|zurückkommen|ue|a casa
poder|können|ue|venir
llover|regnen|ue|
mover|bewegen|ue|la mesa
conocer|kennen|zc|a mucha gente
parecer|scheinen|zc|
ofrecer|anbieten|zc|ayuda
vivir|leben/wohnen||en Madrid
escribir|schreiben||un correo
abrir|öffnen||la ventana
subir|hinaufgehen||la escalera
recibir|bekommen||un regalo
compartir|teilen||el piso
decidir|entscheiden||rápido
permitir|erlauben||muchas cosas
discutir|diskutieren||de política
describir|beschreiben||la casa
dormir|schlafen|ue|ocho horas
morir|sterben|ue|
pedir|bestellen/bitten|i|una pizza
repetir|wiederholen|i|la frase
servir|servieren/dienen|i|la comida
vestir|anziehen|i|a los niños
seguir|folgen/weitermachen|i|las instrucciones
elegir|wählen|i|un regalo
sentir|fühlen/bedauern|ie|mucho frío
preferir|vorziehen|ie|el té
mentir|lügen|ie|a menudo
construir|bauen|y|una casa
destruir|zerstören|y|el puente
incluir|einschließen|y|todo
conducir|fahren (Auto)|zc|un coche
traducir|übersetzen|zc|un texto
ser|sein (dauerhaft)||
estar|sein (Zustand/Ort)||
ir|gehen/fahren||al cine
tener|haben||dos hermanos
hacer|machen||los deberes
venir|kommen||a la fiesta
decir|sagen||la verdad
poner|setzen/stellen||la mesa
salir|ausgehen||con amigos
traer|bringen||vino
oír|hören||un ruido
ver|sehen||una película
dar|geben||un regalo
saber|wissen||la respuesta
haber|haben (Hilfsverb)||
caer|fallen||
andar|gehen||por la calle
levantar|heben||
duchar|duschen||
acostar|hinlegen|ue|
sentar|setzen|ie|
divertir|unterhalten|ie|
aburrir|langweilen||
preocupar|beunruhigen||
peinar|kämmen||
quedar|bleiben/sich treffen||
doler|wehtun|ue|
devolver|zurückgeben|ue|el libro
soler|pflegen|ue|`;
const VERBS=G.VERBS=VL.split('\n').map(l=>{const[i,d,f,c]=l.split('|');return{i,d,f,c}});
const VB=G.VB=Object.fromEntries(VERBS.map(v=>[v.i,v]));

const END={
 pres:{ar:['o','as','a','amos','áis','an'],er:['o','es','e','emos','éis','en'],ir:['o','es','e','imos','ís','en']},
 indef:{ar:['é','aste','ó','amos','asteis','aron'],er:['í','iste','ió','imos','isteis','ieron'],ir:['í','iste','ió','imos','isteis','ieron']},
 imperf:{ar:['aba','abas','aba','ábamos','abais','aban'],er:['ía','ías','ía','íamos','íais','ían'],ir:['ía','ías','ía','íamos','íais','ían']},
 fut:['é','ás','á','emos','éis','án'],cond:['ía','ías','ía','íamos','íais','ían'],
 subj:{ar:['e','es','e','emos','éis','en'],er:['a','as','a','amos','áis','an'],ir:['a','as','a','amos','áis','an']}
};
const IRR={
 ser:{pres:'soy eres es somos sois son',indef:'fui fuiste fue fuimos fuisteis fueron',imperf:'era eras era éramos erais eran',subj:'sea seas sea seamos seáis sean',tu:'sé',pp:'sido',ger:'siendo'},
 estar:{pres:'estoy estás está estamos estáis están',indefS:'estuv',subj:'esté estés esté estemos estéis estén'},
 ir:{pres:'voy vas va vamos vais van',indef:'fui fuiste fue fuimos fuisteis fueron',imperf:'iba ibas iba íbamos ibais iban',subj:'vaya vayas vaya vayamos vayáis vayan',tu:'ve',ger:'yendo'},
 haber:{pres:'he has ha hemos habéis han',indefS:'hub',fut:'habr',subj:'haya hayas haya hayamos hayáis hayan'},
 dar:{pres:'doy das da damos dais dan',indef:'di diste dio dimos disteis dieron',subj:'dé des dé demos deis den'},
 saber:{pres:'sé sabes sabe sabemos sabéis saben',indefS:'sup',fut:'sabr',subj:'sepa sepas sepa sepamos sepáis sepan'},
 ver:{pres:'veo ves ve vemos veis ven',indef:'vi viste vio vimos visteis vieron',imperf:'veía veías veía veíamos veíais veían',pp:'visto'},
 tener:{pres:'tengo tienes tiene tenemos tenéis tienen',indefS:'tuv',fut:'tendr',tu:'ten'},
 venir:{pres:'vengo vienes viene venimos venís vienen',indefS:'vin',fut:'vendr',tu:'ven',ger:'viniendo'},
 decir:{pres:'digo dices dice decimos decís dicen',indefS:'dij',fut:'dir',tu:'di',pp:'dicho',ger:'diciendo'},
 hacer:{yo:'hago',indefS:'hic',fut:'har',tu:'haz',pp:'hecho'},
 poner:{yo:'pongo',indefS:'pus',fut:'pondr',tu:'pon',pp:'puesto'},
 salir:{yo:'salgo',fut:'saldr',tu:'sal'},
 traer:{yo:'traigo',indefS:'traj'},
 caer:{yo:'caigo'},
 oír:{pres:'oigo oyes oye oímos oís oyen'},
 poder:{indefS:'pud',fut:'podr',ger:'pudiendo'},
 querer:{indefS:'quis',fut:'querr'},
 andar:{indefS:'anduv'},
 conducir:{indefS:'conduj'},traducir:{indefS:'traduj'},
 elegir:{yo:'elijo'},
 seguir:{yo:'sigo'},
 prohibir:{pres:'prohíbo prohíbes prohíbe prohibimos prohibís prohíben',subj:'prohíba prohíbas prohíba prohibamos prohibáis prohíban'},
 reunir:{pres:'reúno reúnes reúne reunimos reunís reúnen',subj:'reúna reúnas reúna reunamos reunáis reúnan'}
};
const PP={abrir:'abierto',escribir:'escrito',romper:'roto',volver:'vuelto',morir:'muerto',describir:'descrito',ver:'visto',hacer:'hecho',decir:'dicho',poner:'puesto',devolver:'devuelto',resolver:'resuelto',descubrir:'descubierto',cubrir:'cubierto',envolver:'envuelto',deshacer:'deshecho',proponer:'propuesto',componer:'compuesto',suponer:'supuesto',imponer:'impuesto',prever:'previsto',satisfacer:'satisfecho',freír:'frito',imprimir:'impreso'};
const grp=inf=>{const e=inf.replace(/se$/,'').slice(-2);return e==='ír'?'ir':e};
const stemOf=inf=>inf.replace(/se$/,'').slice(0,-2);
function irr(inf){return IRR[inf]}
function changeStem(st,f){ // letzte Stammvokal ändern
 const from={ie:'e',ue:'o',i:'e',u:'u'}[f],to={ie:'ie',ue:'ue',i:'i',u:'ue'}[f];if(!from)return st;
 const k=st.lastIndexOf(from);return k<0?st:st.slice(0,k)+to+st.slice(k+1)}
function spellPres(inf,yo){ // -ger/-gir -> jo, -cer/-cir (zc), -guir -> go
 return yo}
const T={};
T.pres=(inf,p)=>{const I=irr(inf);if(I?.pres)return I.pres.split(' ')[p];
 const v=VB[inf]||{f:''},g=grp(inf);let st=stemOf(inf);
 if(p===0&&I?.yo)return I.yo;
 if(p===0&&v.f==='zc')return st.slice(0,-1)+'zco';
 if(v.f==='y'&&p!==3&&p!==4)st=st+'y';
 if(['ie','ue','i','u'].includes(v.f)&&p!==3&&p!==4)st=changeStem(st,v.f);
 if(p===0&&/g$/.test(st)&&g!=='ar'&&!/gu$/.test(st))st=st.replace(/g$/,'j');
 if(p===0&&/gu$/.test(st)&&g==='ir')st=st.replace(/gu$/,'g');
 return st+END.pres[g][p]};
T.indef=(inf,p)=>{const I=irr(inf);if(I?.indef)return I.indef.split(' ')[p];
 if(I?.indefS){const s=I.indefS;let e=['e','iste','o','imos','isteis','ieron'][p];if(/j$/.test(s)&&p===5)e='eron';if(s==='hic'&&p===2)return'hizo';return s+e}
 const v=VB[inf]||{f:''},g=grp(inf);let st=stemOf(inf);
 if(p===0&&g==='ar'){if(/c$/.test(st))st=st.slice(0,-1)+'qu';else if(/g$/.test(st))st=st+'u';else if(/z$/.test(st))st=st.slice(0,-1)+'c'}
 let e=END.indef[g][p];
 if(g==='ir'&&(p===2||p===5)&&['ie','ue','i'].includes(v.f)){const k=v.f==='ue'?st.lastIndexOf('o'):st.lastIndexOf('e');if(k>=0)st=st.slice(0,k)+(v.f==='ue'?'u':'i')+st.slice(k+1)}
 if(/[aeo]$/.test(st)||v.f==='y'){if(p===2)e='yó';if(p===5)e='yeron';if(/[aeo]$/.test(st)&&[1,3,4].includes(p))e=e.replace(/^i/,'í')}
 return st+e};
T.imperf=(inf,p)=>{const I=irr(inf);if(I?.imperf)return I.imperf.split(' ')[p];const g=grp(inf);return stemOf(inf)+END.imperf[g][p]};
const futStem=inf=>{const I=irr(inf);return I?.fut||inf.replace(/se$/,'').replace(/ír$/,'ir')};
T.fut=(inf,p)=>futStem(inf)+END.fut[p];
T.cond=(inf,p)=>futStem(inf)+END.cond[p];
T.subj=(inf,p)=>{const I=irr(inf);if(I?.subj)return I.subj.split(' ')[p];
 const v=VB[inf]||{f:''},g=grp(inf);const yo=T.pres(inf,0);let st=yo.replace(/o$/,'');
 if(p===3||p===4){ if(['ie','ue','i','u'].includes(v.f)){st=stemOf(inf);if(g==='ir'){const k=v.f==='ue'?st.lastIndexOf('o'):st.lastIndexOf('e');if(k>=0&&v.f!=='u')st=st.slice(0,k)+(v.f==='ue'?'u':'i')+st.slice(k+1)}
   if(/g$/.test(st)&&g!=='ar'&&/j$/.test(yo.replace(/o$/,'')))st=st.replace(/g$/,'j');if(/gu$/.test(stemOf(inf))&&g==='ir')st=st.replace(/gu$/,'g')} }
 let e=END.subj[g][p];
 if(g==='ar'){if(/c$/.test(st))st=st.slice(0,-1)+'qu';else if(/g$/.test(st))st=st+'u';else if(/z$/.test(st))st=st.slice(0,-1)+'c'}
 return st+e};
T.subjImp=(inf,p)=>{const b=T.indef(inf,5).replace(/ron$/,'');if(p===3){return b.replace(/([ae])$/,m=>m==='a'?'á':'é')+'ramos'}return b+['ra','ras','ra','','rais','ran'][p]};
T.pp=inf=>{const i=inf.replace(/se$/,'');if(PP[i])return PP[i];if(IRR[i]?.pp)return IRR[i].pp;const g=grp(i),st=stemOf(i);if(g==='ar')return st+'ado';if(/[aeo]$/.test(st))return st+'ído';return st+'ido'};
T.ger=inf=>{const i=inf.replace(/se$/,'');if(IRR[i]?.ger)return IRR[i].ger;const v=VB[i]||{f:''},g=grp(i);let st=stemOf(i);if(g==='ar')return st+'ando';
 if(/[aeo]$/.test(st)||v.f==='y')return st+'yendo';
 if(g==='ir'&&['ie','ue','i'].includes(v.f)){const k=v.f==='ue'?st.lastIndexOf('o'):st.lastIndexOf('e');if(k>=0)st=st.slice(0,k)+(v.f==='ue'?'u':'i')+st.slice(k+1)}
 return st+'iendo'};
const HAB={perf:'he has ha hemos habéis han',plus:'había habías había habíamos habíais habían',futp:'habré habrás habrá habremos habréis habrán',condp:'habría habrías habría habríamos habríais habrían',subjp:'haya hayas haya hayamos hayáis hayan',subjpl:'hubiera hubieras hubiera hubiéramos hubierais hubieran'};
for(const k in HAB)T[k]=(inf,p)=>HAB[k].split(' ')[p]+' '+T.pp(inf);
T.impTu=inf=>{const i=inf.replace(/se$/,'');return IRR[i]?.tu||T.pres(i,2)};
T.impVos=inf=>{const i=inf.replace(/se$/,'');return i.replace(/r$/,'d').replace(/íd$/,'íd')};
T.impUd=inf=>T.subj(inf.replace(/se$/,''),2);T.impUds=inf=>T.subj(inf.replace(/se$/,''),5);
G.T=T;G.IRR=IRR;G.grp=grp;
G.conj=(tense,inf,p)=>{const refl=/se$/.test(inf)&&inf!=='ser';const base=refl?inf.slice(0,-2):inf;const f=T[tense](base,p);return refl?['me','te','se','nos','os','se'][p]+' '+f:f};
G.TNAME={pres:'Präsens',indef:'Indefinido',imperf:'Imperfecto',perf:'Perfecto',plus:'Pluscuamperfecto',fut:'Futur',cond:'Konditional',subj:'Subjuntivo Präsens',subjImp:'Subjuntivo Imperfekt',futp:'Futuro perfecto',condp:'Condicional compuesto',subjp:'Subjuntivo Perfekt',subjpl:'Subjuntivo Plusquamperfekt'};

/* ---------- Betonung beim Anhängen von Pronomen ---------- */
const VOW='aeiouáéíóú',STRONG='aeoáéó',ACC={a:'á',e:'é',i:'í',o:'ó',u:'ú'};
function nuclei(w){const isV=(i)=>{const c=w[i];if(!VOW.includes(c))return false;if(c==='u'&&i>0&&(w[i-1]==='q'||(w[i-1]==='g'&&'eéií'.includes(w[i+1]||''))))return false;return true};
 const r=[];let i=0;while(i<w.length){if(isV(i)){let j=i;while(j+1<w.length&&isV(j+1)&&!(STRONG.includes(w[j])&&STRONG.includes(w[j+1]))&&!'íú'.includes(w[j+1])&&!'íú'.includes(w[j]))j++;r.push([i,j]);i=j+1}else i++}return r}
function stressIdx(w){ // Index des betonten Nukleus
 const n=nuclei(w);for(let k=0;k<n.length;k++){for(let x=n[k][0];x<=n[k][1];x++)if('áéíóú'.includes(w[x]))return k}
 if(n.length<2)return n.length-1;return /[aeiouns]$/.test(w)?n.length-2:n.length-1}
G.attach=(form,pron)=>{ // form + enklitische Pronomen, Akzent setzen
 const n=nuclei(form),si=stressIdx(form);let w=form+pron;const n2=nuclei(w);const fromEnd=n2.length-1-si;
 if('áéíóú'.split('').some(c=>form.includes(c)))return w;
 if(fromEnd>=2){const[a,b]=n2[si];let pos=a;for(let x=a;x<=b;x++)if(STRONG.includes(w[x])){pos=x;break}if(a!==b&&!STRONG.includes(w[pos]))pos=b;w=w.slice(0,pos)+(ACC[w[pos]]||w[pos])+w.slice(pos+1)}
 return w};
G.stressIdx=stressIdx;G.nuclei=nuclei;

/* ---------- Nomen aus dem Wortschatz ---------- */
G.NOUNS=[];
(function(){const raw=window.VOCAB_RAW||'';let lvl='';for(const line of raw.split('\n')){const l=line.trim();if(l[0]==='#'){lvl=/Deine Liste/.test(l)?'':l.slice(1,3);continue}
 const m=l.match(/^(el|la) ([a-záéíóúñü]+) = ([^/(]+)/);if(!m||!['A1','A2'].includes(lvl))continue;if(/\(f\)/.test(l))continue;
 const w=m[2];if(w.length<3)continue;G.NOUNS.push({w,g:m[1]==='el'?'m':'f',de:m[3].trim()})}
 const seen=new Set();G.NOUNS=G.NOUNS.filter(n=>!seen.has(n.w)&&seen.add(n.w))})();
G.plural=w=>{if(/[aeoáéó]$/.test(w)&&!/(í|ú)$/.test(w))return w+'s';if(/z$/.test(w))return w.slice(0,-1)+'ces';
 if(/(ión|ón|án|én|ín|és|ás)$/.test(w)){const s=w.normalize('NFD').replace(/[\u0301]/g,'').normalize('NFC');return s+'es'}
 if(/[lrdjy]$/.test(w))return w+'es';if(/n$/.test(w))return null;if(/[sx]$/.test(w))return null;return null};
G.nounsPl=()=>G.NOUNS.filter(n=>G.plural(n.w));
G.art={def:{m:['el','los'],f:['la','las']},ind:{m:['un','unos'],f:['una','unas']}};

/* ---------- Adjektive ---------- */
const AL=`bonito|schön
nuevo|neu
viejo|alt
pequeño|klein
alto|hoch/groß
bajo|niedrig/klein
caro|teuer
barato|billig
rojo|rot
blanco|weiß
negro|schwarz
amarillo|gelb
moderno|modern
antiguo|alt (antik)
limpio|sauber
sucio|schmutzig
largo|lang
corto|kurz
cómodo|bequem
famoso|berühmt
simpático|sympathisch
tranquilo|ruhig
rápido|schnell
lento|langsam
delicioso|köstlich
precioso|wunderschön
grande|groß
verde|grün
inteligente|intelligent
interesante|interessant
importante|wichtig
alegre|fröhlich
fuerte|stark
dulce|süß
azul|blau
gris|grau
fácil|leicht
difícil|schwierig
útil|nützlich
feliz|glücklich
joven|jung
español|spanisch
alemán|deutsch
francés|französisch
inglés|englisch
trabajador|fleißig
hablador|gesprächig`;
G.ADJ=AL.split('\n').map(l=>{const[w,d]=l.split('|');return{w,d}});
G.adj=(w,g,n)=>{ // n: 0 sg, 1 pl
 let f=w;const plain=w.normalize('NFD').replace(/\u0301/g,'').normalize('NFC');
 if(/o$/.test(w))f=g==='f'?w.slice(0,-1)+'a':w;
 else if(/(és|án|ol|or)$/.test(w)&&!/^(mejor|peor|mayor|menor|exterior|interior)$/.test(w)){if(g==='f')f=plain+'a';else f=w}
 if(!n)return f;
 if(/[aeiouáéó]$/.test(f))return f+'s';if(/z$/.test(f))return f.slice(0,-1)+'ces';
 if(f===w&&/(és|án)$/.test(w))return plain+'es';if(w==='joven')return'jóvenes';return f+'es'};

/* ---------- Zahlen ---------- */
const U=['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte','veintiuno','veintidós','veintitrés','veinticuatro','veinticinco','veintiséis','veintisiete','veintiocho','veintinueve'];
const D=['','','','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa'];
const C=['','ciento','doscientos','trescientos','cuatrocientos','quinientos','seiscientos','setecientos','ochocientos','novecientos'];
G.num=n=>{if(n<30)return U[n];if(n<100){const d=n/10|0,u=n%10;return D[d]+(u?' y '+U[u]:'')}
 if(n===100)return'cien';if(n<1000){const c=n/100|0,r=n%100;return C[c]+(r?' '+G.num(r):'')}
 if(n<1000000){const m=n/1000|0,r=n%1000;return(m===1?'mil':G.num(m).replace(/veintiuno$/,'veintiún').replace(/uno$/,'un')+' mil')+(r?' '+G.num(r):'')}return String(n)};
G.ORD=['primero','segundo','tercero','cuarto','quinto','sexto','séptimo','octavo','noveno','décimo'];
G.DIAS=[['lunes','Montag'],['martes','Dienstag'],['miércoles','Mittwoch'],['jueves','Donnerstag'],['viernes','Freitag'],['sábado','Samstag'],['domingo','Sonntag']];
G.MESES=[['enero','Januar'],['febrero','Februar'],['marzo','März'],['abril','April'],['mayo','Mai'],['junio','Juni'],['julio','Juli'],['agosto','August'],['septiembre','September'],['octubre','Oktober'],['noviembre','November'],['diciembre','Dezember']];

/* ---------- Übungs-Registry ---------- */
G.TOPICS=[];
G.topic=(id,lvl,t,x,sets)=>G.TOPICS.push({id,lvl,t,x,sets});
// Ein Item: {q:'Satz mit ___', a:'Antwort(en) mit /', h:'Hinweis'}
G.round=(gen,n=50)=>{const out=[],seen=new Set();let tries=0;while(out.length<n&&tries<n*40){tries++;let it;try{it=gen()}catch(e){continue}if(!it||!it.a)continue;const k=it.q+'|'+it.a;if(seen.has(k))continue;seen.add(k);out.push(it)}
 if(out.length&&out.length<n){const base=out.slice();let k=0;const sh=G.shuffle(base);while(out.length<n){out.push({...sh[k%sh.length]});k++}}
 return G.shuffle(out)};
// Bank-Helfer: Liste von "Satz mit ___ | Antwort" Zeilen
G.bank=txt=>txt.trim().split('\n').map(l=>{const[q,a,h]=l.split(' | ');return{q:q.trim(),a:(a||'').trim(),h:h&&h.trim()}}).filter(x=>x.a);
G.pick=arr=>()=>({...R(arr)});
G.mix=(...gens)=>()=>R(gens)();
})();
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
// A1, Teil 1: Orthografie, Nomen, Artikel, Adjektive, Pronomen, Possessiv, Demonstrativ, Fragewörter, Präsens
(function(){const G=window.G,{R,RN,cap,fin,T}=G;const tp=(id,t,x,s)=>G.topic(id,'A1',t,x,s);

/* ---------- gemeinsames Wortmaterial ---------- */
// Vokabeln A1/A2 als Paare
G.VOC=[];(function(){let lvl='';for(const line of (window.VOCAB_RAW||'').split('\n')){const l=line.trim();if(l[0]==='#'){lvl=l.slice(1,3);continue}
 const m=l.match(/^([^=]+?) = (.+)$/);if(!m||!['A1','A2'].includes(lvl))continue;G.VOC.push({es:m[1].replace(/\s*\(.*?\)/g,'').split('/')[0].trim(),de:m[2].replace(/\s*\(.*?\)/g,'').split('/')[0].trim()})}})();
const word=e=>e.es.replace(/^(el|la|los|las) /,'');
G.ACCW=[...new Set(G.VOC.map(word).filter(w=>/^[a-záéíóúñü]{4,}$/.test(w)&&/[áéíóú]/.test(w)))];
G.PLAINW=[...new Set(G.VOC.map(word).filter(w=>/^[a-zñ]{4,}$/.test(w)))];
const strip=s=>s.normalize('NFD').replace(/[\u0301]/g,'').normalize('NFC');G.stripAcc=strip;
// Subjekte mit Genus: [Person, Text, Genus]
G.SG=[[0,'yo','m'],[0,'yo','f'],[1,'tú','m'],[1,'tú','f'],[2,'él','m'],[2,'ella','f'],[2,'usted','m'],[2,'usted','f'],[3,'nosotros','m'],[3,'nosotras','f'],[4,'vosotros','m'],[4,'vosotras','f'],[5,'ellos','m'],[5,'ellas','f'],[5,'ustedes','m'],
 [2,'Pedro','m'],[2,'Ana','f'],[2,'mi hermano','m'],[2,'mi madre','f'],[2,'el profesor','m'],[2,'la vecina','f'],[5,'mis padres','m'],[5,'mis amigas','f'],[5,'los niños','m'],[5,'las chicas','f']];
G.sg=()=>R(G.SG);
const N=()=>R(G.NOUNS);const NP=()=>R(G.nounsPl());
const ART=G.art;
const artN=(n,def,pl)=>(def?ART.def:ART.ind)[n.g][pl?1:0];
const nform=(n,pl)=>pl?G.plural(n.w):n.w;
const OBJADJ=['bonito','nuevo','viejo','pequeño','grande','caro','barato','moderno','antiguo','limpio','sucio','importante','interesante','famoso','precioso','rojo','blanco','negro','largo','corto','cómodo','verde','azul','útil','fácil','difícil'];const ADJ=()=>R(OBJADJ);
const GN={Pedro:'m',Ana:'f',Lucía:'f',Carlos:'m',María:'f',Javier:'m',Elena:'f',Pablo:'m',Sofía:'f',Diego:'m','mi madre':'f','mi hermano':'m','el profesor':'m','la vecina':'f','mi jefe':'m','Ana y Pedro':'m','mis padres':'m','los niños':'m','mis amigos':'m','las vecinas':'f','los estudiantes':'m','mis hermanos':'m'};
G.GN=GN;

/* 1 Aussprache und Rechtschreibung */
const LET=[['a','a'],['b','be'],['c','ce'],['d','de'],['e','e'],['f','efe'],['g','ge'],['h','hache'],['i','i'],['j','jota'],['k','ka'],['l','ele'],['m','eme'],['n','ene'],['ñ','eñe'],['o','o'],['p','pe'],['q','cu'],['r','erre'],['s','ese'],['t','te'],['u','u'],['v','uve'],['w','uve doble'],['x','equis'],['y','i griega/ye'],['z','zeta']];
const stressShow=w=>{const n=G.nuclei(w),si=G.stressIdx(w);if(si<0)return null;const[a,b]=n[si];const p=strip(w);return p.slice(0,a)+p.slice(a,b+1).toUpperCase()+p.slice(b+1)};
const accPl=G.NOUNS.filter(n=>/(ión|ón|án|én|és)$/.test(n.w)).map(n=>[n.w,G.plural(n.w)]).concat([['joven','jóvenes'],['examen','exámenes'],['imagen','imágenes'],['orden','órdenes'],['origen','orígenes'],['volumen','volúmenes'],['crimen','crímenes'],['margen','márgenes'],['carácter','caracteres'],['régimen','regímenes']]);
const DIACR=G.lines(`¿Quieres ___ o café? | té | Tee: té – dich: te
___ llamo Ana. | Me | mich/mir: me
¿Esto es para ___? | mí | mich: mí – mein: mi
___ casa es grande. | Mi | mein: mi – mich: mí
___ trabaja en un banco. | Él | er: él – der: el
___ coche de Pedro es rojo. | El | der: el – er: él
¿___ hermano vive aquí? | Tu | dein: tu – du: tú
¿___ vives en {C}? | Tú | du: tú – dein: tu
No ___ la respuesta. | sé | ich weiß: sé
¿___ o no? | Sí | ja: sí – wenn: si
___ tengo tiempo, voy. | Si | wenn: si – ja: sí
Quiero ___ café, por favor. | más | mehr: más
¿___ hora es? | Qué | was/welche: qué
Creo ___ es tarde. | que | dass: que
¿___ vives? | Dónde | wo (Frage): dónde
La ciudad ___ vivo es bonita. | donde | wo (Relativ): donde
¿___ vienes? – Porque quiero. | Por qué | warum: por qué
Vengo ___ tengo tiempo. | porque | weil: porque
¿___ te llamas? | Cómo | wie (Frage): cómo
Hago ___ tú. | como | wie (Vergleich): como
¿___ llegas? | Cuándo | wann (Frage): cuándo
___ llego, te llamo. | Cuando | wenn/als: cuando
Esto es para ___, Pedro. | ti | dich: ti (ohne Akzent)
El libro es de ___, de Carlos. | él | ihm/er: él
___ lo digo yo. | Se | sich/es: se
Aún ___ tengo dinero. | no | nicht: no
___ de {C}. | Soy | ich bin: soy`);
const QW=G.lines(`hola, {N} | ¡ | Ausruf
qué {bonito|grande|caro|bueno} es | ¡ | Ausruf
cómo te llamas | ¿ | Frage
dónde está {el baño|la estación|mi móvil|Pedro} | ¿ | Frage
qué {bien|mal|frío|suerte} | ¡ | Ausruf
tienes {tiempo|frío|sueño|sed} | ¿ | Frage
qué bonito | ¡ | Ausruf
cómo estás | ¿ | Frage
dónde vives | ¿ | Frage
qué hora es | ¿ | Frage
feliz cumpleaños | ¡ | Ausruf
qué tal | ¿ | Frage
cuántos años tienes | ¿ | Frage
buen viaje | ¡ | Ausruf
cuidado | ¡ | Ausruf
de dónde eres | ¿ | Frage
qué rico | ¡ | Ausruf
vienes mañana | ¿ | Frage
qué pena | ¡ | Ausruf
tienes hambre | ¿ | Frage
socorro | ¡ | Ausruf
cuál es tu nombre | ¿ | Frage
muchas gracias | ¡ | Ausruf
quieres un café | ¿ | Frage
enhorabuena | ¡ | Ausruf
por qué no vienes | ¿ | Frage
qué sorpresa | ¡ | Ausruf
a qué hora empieza | ¿ | Frage
bienvenidos | ¡ | Ausruf
hablas español | ¿ | Frage
vamos | ¡ | Ausruf
cuándo llegas | ¿ | Frage
qué calor | ¡ | Ausruf`);
const CQ=G.lines(`___eso | qu | Käse (k vor e)
___asa | c | Haus (k vor a)
___iero | qu | ich will (k vor i)
___orazón | c | Herz (k vor o)
___uchara | c | Löffel (k vor u)
___apato | z | Schuh (th vor a)
___ielo | c | Himmel (th vor i)
___ena | c | Abendessen (th vor e)
___umo | z | Saft (th vor u)
___orro | z | Fuchs (th vor o)
___ímica | qu | Chemie (k vor i)
___ilo | k | Kilo (Fremdwort)
___ato | g | Katze (g vor a)
___erra | gu | Krieg (g vor e)
___itarra | gu | Gitarre (g vor i)
___ente | g | Leute (ch vor e)
___irafa | j | Giraffe (ch vor i)
___amón | j | Schinken
___orra | g | Mütze (g vor o)
___usano | g | Wurm (g vor u)
pin___üino | g | Pinguin (gü)
ver___üenza | g | Scham (gü)
___ueso | qu | Käse
pe___eño | qu | klein
lá___iz | p | Bleistift
___ebra | c | Zebra (cebra)
cer___a | c | nah (cerca)
ma___ana | ñ | morgen (ñ)
espa___ol | ñ | spanisch
a___o | ñ | Jahr
ca___e | ll | Straße
po___o | ll | Hähnchen
pe___o | rr | Hund
to___e | rr | Turm
co___er | rr | laufen
mu___o | ch | viel
le___e | ch | Milch
___ora | h | jetzt (stummes h)
___ermano | h | Bruder (stummes h)
___ospital | h | Krankenhaus
___uevo | h | Ei
___ola | h | hallo
___ielo | h | Eis (hielo)
___aca | v | Kuh
___ueno | b | gut
___ino | v | Wein
___iaje | v | Reise
___arco | b | Schiff
___ida | v | Leben`);
const CAP=[['lunes','Montag'],['martes','Dienstag'],['miércoles','Mittwoch'],['jueves','Donnerstag'],['viernes','Freitag'],['sábado','Samstag'],['domingo','Sonntag'],['enero','Januar'],['marzo','März'],['mayo','Mai'],['julio','Juli'],['agosto','August'],['octubre','Oktober'],['diciembre','Dezember'],['alemán','Deutsch (Sprache)'],['inglés','Englisch'],['francés','Französisch'],['español','Spanisch'],['italiano','Italienisch']];
const CAPS=['Hoy es ___.','Mañana es ___.','Mi día favorito es el ___.','Nos vemos el ___.'];
const NAT=[['alemán','alemana','alemanes','alemanas','deutsch'],['español','española','españoles','españolas','spanisch'],['francés','francesa','franceses','francesas','französisch'],['inglés','inglesa','ingleses','inglesas','englisch'],['italiano','italiana','italianos','italianas','italienisch'],['suizo','suiza','suizos','suizas','schweizerisch'],['austriaco','austriaca','austriacos','austriacas','österreichisch'],['mexicano','mexicana','mexicanos','mexicanas','mexikanisch'],['argentino','argentina','argentinos','argentinas','argentinisch'],['portugués','portuguesa','portugueses','portuguesas','portugiesisch'],['japonés','japonesa','japoneses','japonesas','japanisch'],['chino','china','chinos','chinas','chinesisch'],['colombiano','colombiana','colombianos','colombianas','kolumbianisch'],['peruano','peruana','peruanos','peruanas','peruanisch'],['canadiense','canadiense','canadienses','canadienses','kanadisch'],['estadounidense','estadounidense','estadounidenses','estadounidenses','US-amerikanisch'],['cubano','cubana','cubanos','cubanas','kubanisch'],['chileno','chilena','chilenos','chilenas','chilenisch']];
G.NAT=NAT;
const SPEC=G.lines(`ñ|ll|rr|ch`)[0];
const SPW=G.VOC.filter(e=>/(ñ|ll|rr|ch)/.test(e.es)&&e.es.split(' ').length<=3);
tp('a1-ortho','Aussprache und Rechtschreibung',`<p>Spanisch schreibt man fast so, wie man spricht. Wichtig sind die <b>Akzente</b>, die Sonderzeichen <b>ñ</b>, <b>¿ ¡</b> und einige Buchstabenregeln.</p>
<ul><li><b>Betonung:</b> Wörter auf Vokal, -n oder -s werden auf der vorletzten Silbe betont (<i>casa, hablan</i>). Alle anderen auf der letzten (<i>hablar, ciudad</i>). Weicht ein Wort ab, steht ein Akzent: <i>café, lámpara, árbol, canción</i>.</li>
<li>Im Plural kann der Akzent wegfallen oder dazukommen: <i>canción → canciones, joven → jóvenes</i>.</li>
<li>Kleine Wörter unterscheiden sich durch den Akzent: <i>tú</i> (du) / <i>tu</i> (dein), <i>él</i> (er) / <i>el</i> (der), <i>sí</i> (ja) / <i>si</i> (wenn), <i>mí</i> / <i>mi</i>, <i>té</i> / <i>te</i>, <i>sé</i> / <i>se</i>, <i>más</i>. Fragewörter tragen immer einen Akzent: <i>qué, dónde, cómo</i>.</li>
<li>Fragen und Ausrufe beginnen mit <b>¿</b> bzw. <b>¡</b>.</li>
<li>k-Laut: <b>ca, que, qui, co, cu</b>. th-Laut (Spanien): <b>za, ce, ci, zo, zu</b>. g-Laut: <b>ga, gue, gui, go, gu</b>. ch-Laut (wie in "Bach"): <b>ja, ge/je, gi/ji, jo, ju</b>. Das <b>h</b> ist stumm.</li>
<li>Wochentage, Monate, Sprachen und Nationalitäten schreibt man <b>klein</b>.</li></ul>`,[
 {t:'Akzent setzen',d:'Schreibe das Wort mit dem richtigen Akzent.',g:()=>{const w=R(G.ACCW);return{q:`${strip(w)} → ___`,a:w,h:'Akzent'}}},
 {t:'Betonung hören, Akzent schreiben',d:'Der betonte Vokal steht in GROSSBUCHSTABEN. Schreibe das Wort korrekt (mit oder ohne Akzent).',g:()=>{const w=Math.random()<.55?R(G.ACCW):R(G.PLAINW);const s=stressShow(w);if(!s||s===w)return null;return{q:`${s} → ___`,a:w,h:'Betonungsregel'}}},
 {t:'Plural mit Akzentwechsel',d:'Bilde den Plural. Achte darauf, ob der Akzent wegfällt oder dazukommt.',g:()=>{const[a,b]=R(accPl);return{q:`${a} → ___`,a:b,h:'Plural'}}},
 {t:'¿ oder ¡',d:'Welches Zeichen steht am Satzanfang?',g:()=>{const[a,b,h]=G.tpl(R(QW)).split(' | ');const end=b==='¿'?'?':'!';return{q:`___${a}${end}`,a:b,h}}},
 {t:'Akzent unterscheidet Wörter',d:'tú/tu, él/el, sí/si, mí/mi, té/te …',g:G.bt(DIACR.join('\n'))},
 {t:'c, qu, z, g, gu, j, h …',d:'Ergänze die fehlenden Buchstaben.',g:G.bt(CQ.join('\n'),{raw:true})},
 {t:'Buchstaben-Namen',d:'Wie heißt der Anfangsbuchstabe auf Spanisch? (z. B. "jota")',g:()=>{const w=R([...G.ACCW,...G.PLAINW]);const L=LET.find(l=>l[0]===strip(w)[0]);if(!L)return null;return{q:`${w} beginnt mit ___`,a:L[1],h:'Buchstabenname'}}},
 {t:'Klein- und Großschreibung',d:'Schreibe das Wort auf Spanisch (klein!).',g:()=>{const x=R(CAP);if(/Spra|Deutsch|Englisch|Franz|Spanisch|Italien/.test(x[1]))return{q:G.tpl(`{Pedro|Ana|Mi madre|El profesor} habla ___.`),a:x[0],h:x[1]};if(/[a-z]$/.test(x[0])&&['enero','marzo','mayo','julio','agosto','octubre','diciembre'].includes(x[0]))return{q:`Mi cumpleaños es en ___.`,a:x[0],h:x[1]};return{q:R(CAPS),a:x[0],h:x[1]}}},
 {t:'Nationalitäten klein geschrieben',d:'Setze die passende Form ein.',g:()=>{const n=R(NAT);const s=R([[0,'Pedro es'],[1,'Ana es'],[2,'Mis amigos son'],[3,'Las chicas son'],[0,'Mi padre es'],[1,'Mi profesora es'],[2,'Ellos son'],[3,'Ellas son'],[1,'La paella es'],[0,'El vino es']]);return{q:`${s[1]} ___.`,a:n[s[0]],h:n[4]}}},
 {t:'ñ, ll, rr, ch',d:'Übersetze. Achte auf ñ, ll, rr und ch.',g:()=>{const e=R(SPW);return{q:`${e.de} → ___`,a:e.es,h:'ñ / ll / rr / ch'}}}]);

/* 2 Nomen */
const IRRG=G.lines(`problema|m|Problem
sistema|m|System
tema|m|Thema
idioma|m|Sprache
programa|m|Programm
mapa|m|Landkarte
día|m|Tag
clima|m|Klima
planeta|m|Planet
sofá|m|Sofa
drama|m|Drama
poema|m|Gedicht
mano|f|Hand
foto|f|Foto
moto|f|Motorrad
radio|f|Radio
calle|f|Straße
noche|f|Nacht
leche|f|Milch
gente|f|Leute
carne|f|Fleisch
llave|f|Schlüssel
clase|f|Unterricht
nube|f|Wolke
parte|f|Teil
flor|f|Blume
sal|f|Salz
luz|f|Licht
voz|f|Stimme
vez|f|Mal
paz|f|Frieden
ciudad|f|Stadt
universidad|f|Universität
canción|f|Lied
estación|f|Bahnhof/Jahreszeit
costumbre|f|Gewohnheit
coche|m|Auto
café|m|Kaffee
pie|m|Fuß
lápiz|m|Bleistift
árbol|m|Baum
hotel|m|Hotel
color|m|Farbe
amor|m|Liebe
viaje|m|Reise
garaje|m|Garage
paisaje|m|Landschaft
mar|m|Meer
sol|m|Sonne
avión|m|Flugzeug
camión|m|Lastwagen
corazón|m|Herz`).map(l=>{const[w,g,de]=l.split('|');return{w,g,de}});
const PAIRS=G.lines(`el profesor|la profesora
el alumno|la alumna
el niño|la niña
el hermano|la hermana
el hijo|la hija
el abuelo|la abuela
el tío|la tía
el amigo|la amiga
el vecino|la vecina
el camarero|la camarera
el médico|la médica
el cocinero|la cocinera
el actor|la actriz
el rey|la reina
el padre|la madre
el hombre|la mujer
el marido|la mujer
el yerno|la nuera
el príncipe|la princesa
el gallo|la gallina
el toro|la vaca
el estudiante|la estudiante
el cantante|la cantante
el periodista|la periodista
el turista|la turista
el pianista|la pianista
el jefe|la jefa
el doctor|la doctora
el señor|la señora
el chico|la chica
el gato|la gata
el perro|la perra
el primo|la prima
el sobrino|la sobrina
el nieto|la nieta
el novio|la novia
el compañero|la compañera
el dependiente|la dependienta
el enfermero|la enfermera
el abogado|la abogada
el ingeniero|la ingeniera
el pintor|la pintora
el escritor|la escritora
el director|la directora
el conductor|la conductora
el ciudadano|la ciudadana
el campeón|la campeona
el alemán|la alemana
el inglés|la inglesa
el poeta|la poetisa`).map(l=>l.split('|'));
const ENDS=G.nounsPl().filter(n=>/(z|ión|n|l|r|d|s)$/.test(n.w));
tp('a1-nomen','Nomen: Genus und Plural',`<p>Jedes Nomen ist <b>männlich (el)</b> oder <b>weiblich (la)</b>. Faustregeln:</p>
<ul><li>Auf <b>-o</b> meist männlich (<i>el libro</i>), auf <b>-a</b> meist weiblich (<i>la casa</i>).</li>
<li>Weiblich sind fast alle auf <b>-ción, -sión, -dad, -tad, -tud, -umbre</b> (<i>la canción, la ciudad</i>).</li>
<li>Männlich sind meist die auf <b>-aje, -or</b> und viele griechische auf <b>-ma</b> (<i>el viaje, el color, el problema</i>).</li>
<li>Ausnahmen lernen: <i>el día, el mapa, el sofá, la mano, la foto, la moto, la radio</i>. Wörter auf -e oder Konsonant: einzeln lernen (<i>la calle, el coche, la flor</i>).</li></ul>
<p><b>Plural:</b> Vokal → <b>+s</b> (<i>casas</i>), Konsonant → <b>+es</b> (<i>ciudades</i>), <b>-z → -ces</b> (<i>luz → luces</i>). Auf -s in unbetonter Silbe bleibt gleich (<i>el lunes → los lunes</i>).</p>`,[
 {t:'el oder la?',d:'Setze den bestimmten Artikel ein.',g:()=>{const n=N();return{q:`___ ${n.w}`,a:ART.def[n.g][0],h:n.de}}},
 {t:'Plural bilden',d:'Schreibe den Plural (ohne Artikel).',g:()=>{const n=NP();return{q:`${ART.def[n.g][0]} ${n.w} → ${ART.def[n.g][1]} ___`,a:G.plural(n.w),h:n.de}}},
 {t:'Plural mit Artikel',d:'Schreibe Artikel + Plural.',g:()=>{const n=NP();return{q:`${ART.def[n.g][0]} ${n.w} → ___`,a:`${ART.def[n.g][1]} ${G.plural(n.w)}`,h:'Plural'}}},
 {t:'Singular bilden',d:'Schreibe Artikel + Singular.',g:()=>{const n=NP();return{q:`${ART.def[n.g][1]} ${G.plural(n.w)} → ___`,a:`${ART.def[n.g][0]} ${n.w}`,h:'Singular'}}},
 {t:'Ausnahmen und Endungen',d:'el oder la? Achte auf die Endungsregeln und Ausnahmen.',g:()=>{const n=R(IRRG);return{q:`___ ${n.w}`,a:ART.def[n.g][0],h:n.de}}},
 {t:'Übersetzen mit Artikel',d:'Schreibe das spanische Nomen mit Artikel.',g:()=>{const n=N();return{q:`${n.de} → ___`,a:`${ART.def[n.g][0]} ${n.w}`,h:'mit el/la'}}},
 {t:'Männlich ↔ weiblich',d:'Bilde die andere Form (mit Artikel).',g:()=>{const p=R(PAIRS),k=Math.random()<.5?0:1;return{q:`${p[k]} → ___`,a:p[1-k],h:k?'männlich':'weiblich'}}},
 {t:'Plural nach Konsonant und -z',d:'Plural von Wörtern auf Konsonant.',g:()=>{const n=R(ENDS);return{q:`${ART.def[n.g][0]} ${n.w} → ___`,a:`${ART.def[n.g][1]} ${G.plural(n.w)}`,h:n.de}}},
 {t:'Zahl + Nomen',d:'Setze das Nomen im Plural ein.',g:()=>{const n=NP();const k=RN(2,12);return{q:`${G.num(k)} ___`,a:G.plural(n.w),h:n.de}}},
 {t:'un oder una?',d:'Setze den unbestimmten Artikel ein.',g:()=>{const n=Math.random()<.3?R(IRRG):N();return{q:`___ ${n.w}`,a:ART.ind[n.g][0],h:n.de}}}]);

/* 3 Artikel */
const PLC=G.lines(`cine|m
parque|m
mercado|m
supermercado|m
banco|m
hospital|m
museo|m
aeropuerto|m
centro|m
restaurante|m
médico|m
trabajo|m
colegio|m
gimnasio|m
teatro|m
bar|m
hotel|m
estadio|m
playa|f
escuela|f
oficina|f
farmacia|f
estación|f
universidad|f
biblioteca|f
plaza|f
piscina|f
tienda|f
panadería|f
iglesia|f
fiesta|f
montaña|f`).map(l=>l.split('|'));
const DIR=[['Voy','a'],['Vamos','a'],['Llego','a'],['Mis padres van','a'],['¿Vienes','a'],['Ana camina','a'],['Vengo','de'],['Salgo','de'],['Volvemos','de'],['Pedro sale','de'],['Los niños vuelven','de'],['Estoy lejos','de'],['Vivo cerca','de']];
const AGUA=G.lines(`agua|frío|Wasser
águila|negro|Adler
aula|grande|Klassenzimmer
hambre|terrible|Hunger
arma|peligroso|Waffe
alma|bueno|Seele
área|pequeño|Bereich
hacha|viejo|Axt
ala|roto|Flügel
ancla|pesado|Anker`).map(l=>l.split('|'));
const DEFIND=G.lines(`Busco ___ farmacia. ¿Hay una cerca? | una | irgendeine
¿Dónde está ___ baño, por favor? | el | das bestimmte
Me gusta mucho ___ música latina. | la | allgemein
Tengo ___ perro y un gato. | un | eins von vielen
___ perro de Ana se llama Max. | El | bestimmt
Mi hermano es ___ profesor muy bueno. | un | mit Adjektiv
¿Tienes ___ bolígrafo? | un | irgendeins
___ capital de España es Madrid. | La | bestimmt
Quiero ___ café con leche. | un | eins
___ café de este bar es muy bueno. | El | bestimmt
Hay ___ problema con el coche. | un | irgendeins
___ problema es el precio. | El | bestimmt
Vivo en ___ piso pequeño. | un | eins
___ piso de mis padres es grande. | El | bestimmt
Necesito ___ llaves de casa. | las | bestimmte
¿Tienes ___ hermanos? | – | keine Artikel bei "Hast du Geschwister?"
Hoy es ___ lunes. | – | kein Artikel nach "hoy es"
___ lunes tengo clase de yoga. | Los | jeden Montag
___ martes vamos al cine. | El | an diesem Dienstag
Son ___ tres y media. | las | Uhrzeit
Es ___ una. | la | Uhrzeit
___ señor García no está. | El | Titel + Name
Buenos días, señora López. ¿Cómo ___ usted? | está | (kein Artikel bei Anrede)
Hablo ___ alemán y español. | – | Sprache nach hablar: ohne Artikel
___ español es una lengua bonita. | El | Sprache als Subjekt
Me duele ___ cabeza. | la | Körperteil
Me lavo ___ manos. | las | Körperteil
Mi madre es ___ médica. | – | Beruf nach ser: ohne Artikel
Es ___ médica muy famosa. | una | Beruf mit Adjektiv
Tengo ___ coche nuevo. | un | eins
¿Dónde están ___ niños? | los | bestimmte
Compro ___ pan todos los días. | – | unbestimmte Menge: ohne Artikel
No bebo ___ alcohol. | – | allgemein, verneint
___ vida es bella. | La | allgemein
Me encantan ___ películas de terror. | las | allgemein mit gustar
Hay ___ niños en el parque. | – | unbestimmte Menge
___ niños de mi vecina son simpáticos. | Los | bestimmte
Hay ___ restaurante italiano en mi calle. | un | eins
¿Cuál es ___ restaurante más caro? | el | bestimmt
Juego ___ fútbol los sábados. | al | jugar a + el
Toco ___ guitarra. | la | Instrument
Llamo ___ médico. | al | a + el
Vengo ___ cine. | del | de + el`);
const TRICK=IRRG.filter(n=>!['gente','leche','sal','paz','carne','clima','amor','hambre'].includes(n.w));
tp('a1-artikel','Artikel',`<table><tr><th></th><th>männlich</th><th>weiblich</th></tr><tr><td>bestimmt Sg.</td><td>el</td><td>la</td></tr><tr><td>bestimmt Pl.</td><td>los</td><td>las</td></tr><tr><td>unbestimmt Sg.</td><td>un</td><td>una</td></tr><tr><td>unbestimmt Pl.</td><td>unos</td><td>unas</td></tr></table>
<ul><li><b>a + el = al</b>, <b>de + el = del</b> (<i>voy al cine, vengo del trabajo</i>). Mit <i>la</i> wird nichts zusammengezogen.</li>
<li>Weibliche Nomen mit betontem <b>a-</b>/<b>ha-</b> bekommen im Singular <b>el</b>: <i>el agua fría, el aula grande</i>. Im Plural wieder <i>las aguas</i>.</li>
<li>Bestimmter Artikel bei Allgemeinem (<i>Me gusta la música</i>), Uhrzeit (<i>son las tres</i>), Wochentagen (<i>el lunes</i>), Titeln (<i>el señor López</i>), Körperteilen (<i>me duele la cabeza</i>).</li>
<li><b>Kein</b> Artikel bei Berufen nach ser (<i>es médica</i>), Sprachen nach hablar und unbestimmten Mengen (<i>compro pan</i>). Wenn keiner hingehört, schreibe <b>–</b>.</li></ul>`,[
 {t:'el / la im Satz',d:'Setze den bestimmten Artikel ein.',g:()=>{const n=N();return{q:G.tpl(`{¿Dónde está|Me gusta|Busco|Necesito|Veo} ___ ${n.w}`)+(/¿/.test('')?'':''),a:ART.def[n.g][0],h:n.de}}},
 {t:'los / las',d:'Setze den bestimmten Artikel im Plural ein.',g:()=>{const n=NP();return{q:G.tpl(`{¿Dónde están|Me gustan|Compro|Necesito|Limpio} ___ ${G.plural(n.w)}`),a:ART.def[n.g][1],h:n.de}}},
 {t:'un / una',d:'Setze den unbestimmten Artikel ein.',g:()=>{const n=N();return{q:G.tpl(`{Tengo|Quiero|Busco|Hay|Necesito} ___ ${n.w}.`),a:ART.ind[n.g][0],h:n.de}}},
 {t:'unos / unas',d:'Setze den unbestimmten Artikel im Plural ein ("einige").',g:()=>{const n=NP();return{q:G.tpl(`{Tengo|Compro|Veo|Hay|Necesito} ___ ${G.plural(n.w)}.`),a:ART.ind[n.g][1],h:n.de}}},
 {t:'al / a la / del / de la',d:'Setze a/de + Artikel ein. Achtung: a + el = al, de + el = del.',g:()=>{const p=R(PLC),d=R(DIR);const a=d[1]==='a'?(p[1]==='m'?'al':'a la'):(p[1]==='m'?'del':'de la');const q=`${d[0]} ___ ${p[0]}${d[0][0]==='¿'?'?':'.'}`;return{q,a,h:d[1]+' + Artikel'}}},
 {t:'Bestimmt, unbestimmt oder keiner?',d:'Setze den passenden Artikel ein. Wenn keiner hingehört, schreibe –.',g:G.bt(DEFIND.join('\n'))},
 {t:'Artikel + Adjektiv',d:'Setze den bestimmten Artikel ein. Das Adjektiv hilft dir beim Genus.',g:()=>{const n=Math.random()<.5?R(TRICK):N();const a=ADJ();return{q:`___ ${n.w} es muy ${G.adj(a,n.g,0)}.`,a:cap(ART.def[n.g][0]),h:n.de}}},
 {t:'el agua, el aula …',d:'Betontes a-: el im Singular, las im Plural. Setze den Artikel ein.',g:()=>{const x=R(AGUA);const pl=Math.random()<.35;const def=Math.random()<.6;let art=pl?(def?'las':'unas'):(def?'el':'un');const w=pl?(x[0]==='hambre'?null:G.plural(x[0])||x[0]+'s'):x[0];if(!w)return null;return{q:`___ ${w} ${G.adj(x[1],'f',pl?1:0)}`,a:art,h:`${x[2]}, ${def?'bestimmt':'unbestimmt'}`}}},
 {t:'Artikel + Nomen übersetzen',d:'Schreibe Artikel und Nomen auf Spanisch.',g:()=>{const n=NP();const k=RN(0,3);const lab=['bestimmt, Sg.','bestimmt, Pl.','unbestimmt, Sg.','unbestimmt, Pl.'][k];const def=k<2,pl=k%2;return{q:`${n.de} (${lab}) → ___`,a:`${artN(n,def,pl)} ${nform(n,pl)}`,h:lab}}},
 {t:'Schwierige Nomen',d:'Setze un oder una ein. Achte auf Ausnahmen wie el día, la mano.',g:()=>{const n=R(TRICK);const a=ADJ();return{q:G.tpl(`{Es|Tengo|Veo|Busco} ___ ${n.w} ${G.adj(a,n.g,0)}.`),a:ART.ind[n.g][0],h:n.de}}}]);

/* 4 Adjektive */
const ANT=[['nuevo','viejo'],['grande','pequeño'],['alto','bajo'],['caro','barato'],['limpio','sucio'],['largo','corto'],['rápido','lento'],['fácil','difícil'],['blanco','negro'],['moderno','antiguo'],['bonito','feo'],['bueno','malo'],['frío','caliente'],['lleno','vacío'],['abierto','cerrado'],['tranquilo','ruidoso'],['claro','oscuro'],['fuerte','débil'],['alegre','triste'],['ancho','estrecho']];
const COL=[['rojo','rot'],['blanco','weiß'],['negro','schwarz'],['amarillo','gelb'],['verde','grün'],['azul','blau'],['gris','grau'],['rosa','rosa'],['naranja','orange'],['marrón','braun'],['morado','lila']];
const colF=(c,g,n)=>c==='rosa'||c==='naranja'?c:c==='marrón'?(n?'marrones':'marrón'):G.adj(c,g,n);
const CLOTH=[['camisa','f','Hemd'],['pantalón','m','Hose'],['falda','f','Rock'],['zapato','m','Schuh'],['vestido','m','Kleid'],['chaqueta','f','Jacke'],['abrigo','m','Mantel'],['coche','m','Auto'],['flor','f','Blume'],['casa','f','Haus'],['mesa','f','Tisch'],['bolso','m','Tasche'],['bicicleta','f','Fahrrad'],['jersey','m','Pullover'],['puerta','f','Tür'],['silla','f','Stuhl'],['libro','m','Buch'],['camiseta','f','T-Shirt'],['gorra','f','Mütze'],['sofá','m','Sofa']];
const clPl=w=>w==='pantalón'?'pantalones':w==='jersey'?'jerséis':w==='flor'?'flores':G.plural(w)||w+'s';
const PERS=[['mi hermano','m',0],['mi hermana','f',0],['mis padres','m',1],['mis amigas','f',1],['el profesor','m',0],['la profesora','f',0],['nosotras','f',1],['ellos','m',1],['Pedro','m',0],['Ana','f',0],['los niños','m',1],['las chicas','f',1],['mi abuela','f',0],['tu novio','m',0]];
const PADJ=['simpático','inteligente','alegre','trabajador','hablador','joven','tranquilo','famoso','feliz','fuerte','alto','bajo','guapo','divertido','serio','tímido','amable','perezoso','gordo','delgado','rubio','moreno'];
const SHORT=[['bueno','gut'],['malo','schlecht'],['grande','groß (großartig)'],['primero','erste'],['tercero','dritte']];
const shortF=(a,g,n)=>{if(a==='grande')return n?'grandes':'gran';if(a==='primero'||a==='tercero')return g==='m'?a.slice(0,-1):a.slice(0,-1)+'a';const s=a.slice(0,-1);if(n)return s+(g==='m'?'os':'as');return g==='m'?s:s+'a'};
const EADJ=['grande','verde','inteligente','interesante','importante','alegre','fuerte','dulce','azul','gris','fácil','difícil','útil','feliz','joven','genial','normal','especial','popular','amable','elegante','agradable','posible','horrible','increíble','terrible','azul'];
const forms=a=>[G.adj(a,'m',0),G.adj(a,'f',0),G.adj(a,'m',1),G.adj(a,'f',1)];
tp('a1-adj','Adjektive',`<p>Adjektive richten sich in <b>Genus und Zahl</b> nach dem Nomen und stehen meist <b>dahinter</b>: <i>una casa blanca, unos coches rojos</i>.</p>
<ul><li>Auf <b>-o</b>: vier Formen (<i>bonito, bonita, bonitos, bonitas</i>).</li>
<li>Auf <b>-e</b> oder Konsonant: nur Singular/Plural (<i>grande – grandes, azul – azules, feliz – felices</i>).</li>
<li>Nationalitäten und Adjektive auf <b>-or, -án, -és</b> bekommen eine weibliche Form: <i>alemán – alemana, trabajador – trabajadora</i>.</li>
<li>Vor männlichen Nomen im Singular werden <i>bueno, malo, primero, tercero</i> gekürzt: <i>un buen día, el primer piso</i>. <i>grande</i> wird vor jedem Nomen im Singular zu <b>gran</b> und heißt dann "großartig": <i>una gran ciudad</i>.</li>
<li><i>rosa</i> und <i>naranja</i> sind unveränderlich.</li></ul>`,[
 {t:'Angleichung im Singular',d:'Setze das Adjektiv in der richtigen Form ein.',g:()=>{const n=N(),a=ADJ();return{q:`${artN(n,Math.random()<.5,0)} ${n.w} ___`,a:G.adj(a,n.g,0),h:a}}},
 {t:'Angleichung im Plural',d:'Setze das Adjektiv im Plural ein.',g:()=>{const n=NP(),a=ADJ();return{q:`${artN(n,Math.random()<.5,1)} ${G.plural(n.w)} ___`,a:G.adj(a,n.g,1),h:a}}},
 {t:'Nationalitäten',d:'Setze die passende Nationalität ein.',g:()=>{const x=R(NAT);const s=R(PERS);const k=(s[1]==='f'?1:0)+(s[2]?2:0);return{q:`${cap(s[0])} ${s[2]?'son':'es'} ___.`,a:x[k],h:x[4]}}},
 {t:'buen, mal, gran, primer',d:'Das Adjektiv steht vor dem Nomen. Kürze, wo nötig.',g:()=>{const s=R(SHORT);const n=N();const ord=/ero$/.test(s[0]);const pl=ord?0:Math.random()<.3?1:0;if(pl&&!G.plural(n.w))return null;return{q:`${artN(n,ord,pl)} ___ ${nform(n,pl)}`,a:shortF(s[0],n.g,pl),h:s[0]}}},
 {t:'Gegenteil',d:'Setze das Gegenteil in der richtigen Form ein.',g:()=>{const n=N();const p=R(ANT),k=Math.random()<.5?0:1;const pl=Math.random()<.35&&G.plural(n.w);return{q:`${cap(artN(n,1,pl))} ${nform(n,pl)} no ${pl?'son':'es'} ${G.adj(p[k],n.g,pl?1:0)}, ${pl?'son':'es'} ___.`,a:G.adj(p[1-k],n.g,pl?1:0),h:'Gegenteil'}}},
 {t:'Personen beschreiben',d:'Setze das Adjektiv passend zur Person ein.',g:()=>{const s=R(PERS),a=R(PADJ);return{q:`${cap(s[0])} ${s[2]?'son':'es'} muy ___.`,a:G.adj(a,s[1],s[2]),h:a}}},
 {t:'Farben',d:'Setze die Farbe ein.',g:()=>{const c=R(COL),o=R(CLOTH);const pl=Math.random()<.4;return{q:`${artN({g:o[1]},Math.random()<.5,pl)} ${pl?clPl(o[0]):o[0]} ___`,a:colF(c[0],o[1],pl),h:c[1]}}},
 {t:'Gleiches Adjektiv, anderes Nomen',d:'Passe das Adjektiv an das neue Nomen an.',g:()=>{const n1=N(),n2=N(),a=ADJ();if(n1.g===n2.g&&Math.random()<.6)return null;const p1=Math.random()<.3&&G.plural(n1.w),p2=Math.random()<.4&&G.plural(n2.w);return{q:`${artN(n1,1,p1)} ${nform(n1,p1)} ${G.adj(a,n1.g,p1?1:0)} → ${artN(n2,1,p2)} ${nform(n2,p2)} ___`,a:G.adj(a,n2.g,p2?1:0),h:a}}},
 {t:'Adjektive auf -e und Konsonant',d:'Diese Adjektive haben keine eigene weibliche Form.',g:()=>{const n=N(),a=R(EADJ);const pl=Math.random()<.5&&G.plural(n.w);return{q:`${artN(n,Math.random()<.5,pl)} ${nform(n,pl)} ___`,a:G.adj(a,n.g,pl?1:0),h:a}}},
 {t:'Fehler verbessern',d:'Das Adjektiv in [Klammern] ist falsch. Schreibe die richtige Form.',g:()=>{const n=N(),a=ADJ();const pl=Math.random()<.4&&G.plural(n.w);const right=G.adj(a,n.g,pl?1:0);const wrong=forms(a).filter(f=>f!==right);if(!wrong.length)return null;return{q:`${artN(n,1,pl)} ${nform(n,pl)} [${R(wrong)}] → richtig: ___`,a:right,h:a}}}]);

/* 5 Personalpronomen */
const PALL=['yo','tú','él/ella/usted','nosotros/nosotras','vosotros/vosotras','ellos/ellas/ustedes'];
const PREPP=[['Este regalo es para','.'],['¿Vienes con','?'],['Hablamos de','.'],['No puedo vivir sin','.'],['Pedro piensa en','.'],['La carta es para','.'],['Mis padres viven cerca de','.'],['¿Quieres bailar con','?'],['Siempre habla mal de','.'],['El paquete es de','.'],['Voy al cine con','.'],['Ana está delante de','.']];
const PPR=[['ich','mí','conmigo'],['du','ti','contigo'],['er','él'],['sie (Sg.)','ella'],['Sie (höflich)','usted'],['wir','nosotros/nosotras'],['ihr','vosotros/vosotras'],['sie (Pl.)','ellos/ellas']];
const SIT=[[1,'zu deinem Freund'],[1,'zu deiner Schwester'],[1,'zu einem Kind'],[2,'zu deiner Chefin (höflich)'],[2,'zu einem älteren Herrn (höflich)'],[2,'zum Arzt (höflich)'],[4,'zu zwei Freunden (Spanien)'],[4,'zu deinen Geschwistern (Spanien)'],[5,'zu zwei Kunden (höflich)'],[5,'zu einer Gruppe (Lateinamerika)']];
const SUBP=[[1,'tú'],[2,'usted'],[4,'vosotros/vosotras'],[5,'ustedes']];
const WHO=['¿Quién quiere café?','¿Quién habla alemán?','¿Quién tiene hambre?','¿Quién viene a la fiesta?','¿Quién paga hoy?','¿Quién está cansado?','¿Quién tiene las llaves?','¿Quién cocina hoy?','¿Quién es el primero?','¿Quién sabe la respuesta?','¿Quién quiere helado?','¿Quién lava los platos?'];
const WHOA=[['ich','yo'],['du','tú'],['er','él'],['sie (Sg.)','ella'],['wir (Männer/gemischt)','nosotros'],['wir (Frauen)','nosotras'],['ihr (gemischt)','vosotros'],['sie (Pl., Frauen)','ellas'],['sie (Pl., gemischt)','ellos'],['Sie (höflich)','usted']];
const TUTU=G.lines(`¿___ hablas español? | Tú | du
___ hermano es muy alto. | Tu | dein
¿Es ___ coche? | tu | dein
¿Y ___, qué quieres? | tú | du
¿Dónde está ___ casa? | tu | dein
___ eres de {C}, ¿verdad? | Tú | du
Me gusta ___ camisa. | tu | dein
¿Vienes ___ también? | tú | du
___ vive en {C}. | Él | er
___ libro está en la mesa. | El | der
Para ___ es un regalo bonito. | él | ihn
¿Es ___ padre de Ana? | el | der
¿Conoces a ___? Es mi primo. | él | ihn
Voy con ___ y con su hermana. | él | er/ihm
___ profesor es simpático. | El | der
___ es mi mejor amigo. | Él | er
Este regalo es para ___. | ti | dich
¿Es para ___? Sí, es para mí. | mí | mich
___ madre es muy simpática. | Mi | meine
¿Vienes con ___? | migo | Hinweis: con + mí = con___
Voy con___, si quieres. | tigo | con + ti = con___
Esto es para ___ y para ti. | mí | mich
___ amigos son de {C}. | Mis | meine
¿Son ___ hermanos? | tus | deine`);
tp('a1-perspron','Personalpronomen',`<table><tr><th>Subjekt</th><th>nach Präposition</th></tr>
<tr><td>yo</td><td>mí (con: <b>conmigo</b>)</td></tr><tr><td>tú</td><td>ti (con: <b>contigo</b>)</td></tr><tr><td>él / ella / usted</td><td>él / ella / usted</td></tr><tr><td>nosotros / nosotras</td><td>nosotros / nosotras</td></tr><tr><td>vosotros / vosotras</td><td>vosotros / vosotras</td></tr><tr><td>ellos / ellas / ustedes</td><td>ellos / ellas / ustedes</td></tr></table>
<ul><li>Das Subjektpronomen fällt meist weg, weil die Verbform die Person zeigt: <i>Hablo español.</i> Man benutzt es zur Betonung oder Unterscheidung.</li>
<li><b>usted / ustedes</b> sind die Höflichkeitsform und haben die Verbform der 3. Person. In Lateinamerika ist <i>ustedes</i> auch das normale "ihr".</li>
<li>Weibliche Gruppen: <i>nosotras, vosotras, ellas</i>. Sobald ein Mann dabei ist: männliche Form.</li></ul>`,[
 {t:'Welches Pronomen?',d:'Ersetze die Person durch ein Pronomen.',g:()=>{const r=Math.random();if(r<.5){const n=R(Object.keys(GN));const pl=/ y |^(mis|los|las) /.test(n);return{q:`${n} → ___`,a:pl?(GN[n]==='f'?'ellas':'ellos'):(GN[n]==='f'?'ella':'él'),h:'Pronomen'}}return G.tpl(R(['{1:Ana y yo|Pedro y yo|mi madre y yo|mis hermanos y yo} → ___ | {1:nosotras|nosotros|nosotras|nosotros}','{1:Ana y tú|Pedro y tú|tú y tus amigos} → ___ (Spanien) | {1:vosotras|vosotros|vosotros}','{1:Lucía y Elena|Carlos y Ana|las niñas|los chicos} → ___ | {1:ellas|ellos|ellas|ellos}','{el señor López|la señora Ruiz|el doctor} (höflich angesprochen) → ___ | usted'])).split(' | ').reduce((o,v,i)=>(i?o.a=v:o.q=v,o),{h:'Pronomen'})}},
 {t:'Pronomen zur Verbform',d:'Welches Subjektpronomen passt? (Mehrere Lösungen sind möglich.)',g:()=>{const v=R(G.POOL.all),p=RN(0,5);return{q:`___ ${G.conj('pres',v.i,p)} ${v.c}.`,a:PALL[p],h:v.i}}},
 {t:'Verbform zum Pronomen',d:'Konjugiere das Verb im Präsens.',g:G.ci('pres',G.POOL.reg,{mk:false})},
 {t:'tú, usted, vosotros, ustedes',d:'Mit wem sprichst du? Setze das passende Pronomen ein.',g:()=>{const s=R(SIT),v=R(G.POOL.all);const pr=SUBP.find(x=>x[0]===s[0])[1];return{q:fin(`¿${G.conj('pres',v.i,s[0])} ___ ${v.c}?`),a:pr,h:s[1]}}},
 {t:'Pronomen nach Präposition',d:'Setze das Pronomen nach der Präposition ein (con + ich = conmigo).',g:()=>{const p=R(PREPP),x=R(PPR);let a=x[1];let q=`${p[0]} ___${p[1]}`;if(/con$/.test(p[0])&&x[2]){q=`${p[0].replace(/ con$/,'')} ___${p[1]}`;a=x[2]}return{q,a,h:x[0]}}},
 {t:'Subjekt mit Verb',d:'Setze das Pronomen ein, das zum Hinweis passt.',g:()=>{const x=R(WHOA),v=R(G.POOL.all);const p={yo:0,tú:1,él:2,ella:2,usted:2,nosotros:3,nosotras:3,vosotros:4,ellas:5,ellos:5}[x[1]];return{q:`___ ${G.conj('pres',v.i,p)} ${v.c}.`,a:x[1],h:x[0]}}},
 {t:'Person durch Pronomen ersetzen',d:'Ersetze das Subjekt durch ein Pronomen.',g:()=>{const n=R(Object.keys(GN)),v=R(G.POOL.all);const pl=/ y |^(mis|los|las) /.test(n);const p=pl?5:2;return{q:`${cap(n)} ${G.conj('pres',v.i,p)} ${v.c}. → ___ ${G.conj('pres',v.i,p)} ${v.c}.`,a:pl?(GN[n]==='f'?'ellas':'ellos'):(GN[n]==='f'?'ella':'él'),h:'Pronomen'}}},
 {t:'Kurze Antworten',d:'Antworte nur mit dem Pronomen.',g:()=>{const w=R(WHO),x=R(WHOA);return{q:`${w} – ¡___!`,a:x[1],h:x[0]}}},
 {t:'tú/tu, él/el, mí/mi',d:'Mit oder ohne Akzent?',g:G.bt(TUTU.join('\n'))},
 {t:'Gemischte Übung',d:'Alles zu Personalpronomen.',g:()=>null}]);
{const T5=G.TOPICS[G.TOPICS.length-1];T5.sets[9].g=G.any(...T5.sets.slice(0,9).map(s=>s.g))}

/* 6 Possessivbegleiter */
const OWN=[['ich',0],['du',1],['er',2],['sie (Sg.)',2],['Sie',2],['wir',3],['ihr',4],['sie (Pl.)',5]];
const possF=(p,g,n)=>{if(p===3||p===4){const b=p===3?'nuestr':'vuestr';return b+(g==='f'?'a':'o')+(n?'s':'')}const b=['mi','tu','su',0,0,'su'][p];return n?b+'s':b};
const possT=(p,g,n)=>{const b=['mí','tuy','suy','nuestr','vuestr','suy'][p];const s=p===0?'mí':b;return(p===0?'mí':b)+(p===0?(g==='f'?'a':'o'):(g==='f'?'a':'o'))+(n?'s':'')};
const tonic=(p,g,n)=>(['mí','tuy','suy','nuestr','vuestr','suy'][p])+(g==='f'?'a':'o')+(n?'s':'');
const POSS_NOUN=()=>{const n=NP();const pl=Math.random()<.4;return{n,pl,w:nform(n,pl)}};
tp('a1-poss','Possessivbegleiter',`<table><tr><th></th><th>Singular</th><th>Plural</th></tr>
<tr><td>mein</td><td>mi</td><td>mis</td></tr><tr><td>dein</td><td>tu</td><td>tus</td></tr><tr><td>sein/ihr/Ihr</td><td>su</td><td>sus</td></tr><tr><td>unser</td><td>nuestro/nuestra</td><td>nuestros/nuestras</td></tr><tr><td>euer</td><td>vuestro/vuestra</td><td>vuestros/vuestras</td></tr><tr><td>ihr (Pl.)/Ihr</td><td>su</td><td>sus</td></tr></table>
<ul><li>Die Form richtet sich nach dem <b>Besitz</b>, nicht nach dem Besitzer: <i>mis libros</i> (meine Bücher), <i>nuestra casa</i>.</li>
<li><i>su</i> kann "sein, ihr, Ihr, ihr (Pl.)" heißen. Bei Unklarheit: <i>la casa de él</i>.</li>
<li>Nach dem Nomen oder nach ser steht die betonte Form: <i>un amigo mío, ¿Es tuyo? – Sí, es mío.</i> (mío, tuyo, suyo, nuestro, vuestro, suyo + Angleichung).</li></ul>`,[
 {t:'mi, tu, su …',d:'Setze den Possessivbegleiter ein.',g:()=>{const o=R(OWN),x=POSS_NOUN();return{q:`(${o[0]}) ___ ${x.w}`,a:possF(o[1],x.n.g,x.pl),h:x.n.de}}},
 {t:'Im Satz',d:'Setze den passenden Possessivbegleiter ein.',g:()=>{const s=R(G.SG),x=POSS_NOUN();const v=R(['busca','limpia','necesita','vende','tiene']);const vf=G.conj('pres',{busca:'buscar',limpia:'limpiar',necesita:'necesitar',vende:'vender',tiene:'tener'}[v],s[0]);return{q:`${cap(s[1])} ${vf} ___ ${x.w}.`,a:possF(s[0],x.n.g,x.pl),h:`eigene(s) – ${x.n.de}`}}},
 {t:'nuestro und vuestro',d:'Achte auf Genus und Zahl.',g:()=>{const p=R([3,4]),x=POSS_NOUN();return{q:`(${p===3?'wir':'ihr'}) ___ ${x.w}`,a:possF(p,x.n.g,x.pl),h:x.n.de}}},
 {t:'de + Person → su',d:'Ersetze "de + Person" durch einen Possessivbegleiter.',g:()=>{const x=POSS_NOUN();const o=R([['Pedro',2],['mis padres',5],['Ana',2],['nosotros',3],['vosotros',4],['usted',2],['los vecinos',5]]);return{q:`${artN(x.n,1,x.pl)} ${x.w} de ${o[0]} → ___ ${x.w}`,a:possF(o[1],x.n.g,x.pl),h:'Possessiv'}}},
 {t:'mío, tuyo, suyo …',d:'Setze die betonte Form nach ser ein.',g:()=>{const o=R(OWN),x=POSS_NOUN();return{q:`${x.pl?'Estos':'Est'+(x.n.g==='f'?'a':'e')} ${x.w} ${x.pl?'son':'es'} ___.`,a:tonic(o[1],x.n.g,x.pl),h:o[0]}}},
 {t:'¿De quién es?',d:'Antworte mit der betonten Form.',g:()=>{const o=R(OWN),x=POSS_NOUN();return{q:`¿De quién ${x.pl?'son':'es'} ${artN(x.n,1,x.pl)} ${x.w}? – ${x.pl?'Son':'Es'} ___.`,a:tonic(o[1],x.n.g,x.pl),h:o[0]}}},
 {t:'Fehler verbessern',d:'Der Begleiter in [Klammern] ist falsch.',g:()=>{const o=R(OWN),x=POSS_NOUN();const r=possF(o[1],x.n.g,x.pl);const w=[possF(o[1],x.n.g,!x.pl),possF(o[1],x.n.g==='m'?'f':'m',x.pl)].filter(f=>f!==r);if(!w.length)return null;return{q:`(${o[0]}) [${R(w)}] ${x.w} → richtig: ___`,a:r,h:x.n.de}}},
 {t:'Singular → Plural',d:'Setze den Begleiter in den Plural.',g:()=>{const o=R(OWN),n=NP();return{q:`${possF(o[1],n.g,0)} ${n.w} → ___ ${G.plural(n.w)}`,a:possF(o[1],n.g,1),h:'Plural'}}},
 {t:'Besitzer wechseln',d:'Setze den Begleiter für den neuen Besitzer ein.',g:()=>{const a=R(OWN),b=R(OWN);if(a[1]===b[1])return null;const x=POSS_NOUN();return{q:`${possF(a[1],x.n.g,x.pl)} ${x.w} → (${b[0]}) ___ ${x.w}`,a:possF(b[1],x.n.g,x.pl),h:x.n.de}}},
 {t:'Gemischte Übung',d:'Alles zu Possessivbegleitern.',g:()=>null}]);
{const T6=G.TOPICS[G.TOPICS.length-1];T6.sets[9].g=G.any(...T6.sets.slice(0,9).map(s=>s.g))}

/* 7 Demonstrativ */
const DEM={0:['este','esta','estos','estas'],1:['ese','esa','esos','esas'],2:['aquel','aquella','aquellos','aquellas']};
const DCUE=['hier','da','dort'];const ADV=['aquí','ahí','allí'];
const dem=(d,g,pl)=>DEM[d][(g==='f'?1:0)+(pl?2:0)];
const DN=()=>{const n=NP();const pl=Math.random()<.4;return{n,pl,w:nform(n,pl)}};
const NEU=G.lines(`¿Qué es ___? (das hier, ich zeige darauf) | esto | hier, neutral
¿{Qué es|Qué significa|De quién es|Para quién es|Cuánto cuesta} ___? ({1:das hier|das da|das dort}) | {1:esto|eso|aquello} | neutral
{No me gusta|Me encanta|No entiendo|No creo} ___ ({1:das hier|das da|das damals}) | {1:esto|eso|aquello} | neutral
¿Qué es ___? (das da bei dir) | eso | da, neutral
¿Qué es ___ de allí? (das dort) | aquello | dort, neutral
___ es muy interesante. (das, was du sagst) | Eso | neutral
No entiendo ___. (das hier, dieses Formular) | esto | neutral, hier
¿Cuánto cuesta ___? (das hier) | esto | neutral
¡___ es! (genau das!) | Eso | neutral
___ que dices es verdad. | Eso | das, was …
¿Para qué es ___? (das Ding hier) | esto | neutral
¿Ves ___ de allí arriba? | aquello | dort, neutral
Todo ___ es mío. (das hier) | esto | neutral
¿Y ___? ¿Qué es? (das da) | eso | neutral
Por ___ no vengo. (deshalb) | eso | "por eso" = deshalb
___ me parece raro. (das da) | Eso | neutral
¿Qué significa ___? (das Wort hier) | esto | neutral
No quiero hablar de ___. (das, was passiert ist) | eso | neutral
Mira ___. (das hier) | esto | neutral
___ fue hace muchos años. (das damals) | Aquello | neutral, weit weg in der Zeit`);
tp('a1-dem','Demonstrativbegleiter',`<table><tr><th>Entfernung</th><th>m. Sg.</th><th>f. Sg.</th><th>m. Pl.</th><th>f. Pl.</th><th>neutral</th></tr>
<tr><td>hier (aquí)</td><td>este</td><td>esta</td><td>estos</td><td>estas</td><td>esto</td></tr>
<tr><td>da (ahí)</td><td>ese</td><td>esa</td><td>esos</td><td>esas</td><td>eso</td></tr>
<tr><td>dort (allí)</td><td>aquel</td><td>aquella</td><td>aquellos</td><td>aquellas</td><td>aquello</td></tr></table>
<ul><li><b>este</b> = beim Sprecher, <b>ese</b> = beim Gesprächspartner oder etwas weiter weg, <b>aquel</b> = weit weg (auch zeitlich: <i>en aquella época</i>).</li>
<li>Ohne Nomen sind sie Pronomen: <i>No quiero esta, quiero aquella.</i></li>
<li><b>esto, eso, aquello</b> beziehen sich auf etwas Unbekanntes oder eine ganze Sache: <i>¿Qué es esto? Eso es verdad.</i></li></ul>`,[
 {t:'este, esta, estos, estas',d:'Setze den Begleiter für "hier" ein.',g:()=>{const x=DN();return{q:`___ ${x.w}`,a:dem(0,x.n.g,x.pl),h:`hier – ${x.n.de}`}}},
 {t:'ese, esa, esos, esas',d:'Setze den Begleiter für "da" ein.',g:()=>{const x=DN();return{q:`___ ${x.w}`,a:dem(1,x.n.g,x.pl),h:`da – ${x.n.de}`}}},
 {t:'aquel, aquella …',d:'Setze den Begleiter für "dort" ein.',g:()=>{const x=DN();return{q:`___ ${x.w}`,a:dem(2,x.n.g,x.pl),h:`dort – ${x.n.de}`}}},
 {t:'Gemischt nach Entfernung',d:'Hier, da oder dort? Setze die passende Form ein.',g:()=>{const x=DN(),d=RN(0,2);return{q:`___ ${x.w} (${DCUE[d]})`,a:dem(d,x.n.g,x.pl),h:x.n.de}}},
 {t:'esto, eso, aquello',d:'Setze das neutrale Pronomen ein.',g:G.bt(NEU.join('\n'))},
 {t:'Singular → Plural',d:'Setze den Begleiter in den Plural.',g:()=>{const n=NP(),d=RN(0,2);return{q:`${dem(d,n.g,0)} ${n.w} → ___ ${G.plural(n.w)}`,a:dem(d,n.g,1),h:'Plural'}}},
 {t:'Im Satz',d:'Setze die passende Form ein.',g:()=>{const x=DN(),d=RN(0,2);const st=R([`Me gusta${x.pl?'n':''}`,`¿Cuánto cuesta${x.pl?'n':''}`,'Quiero','Necesito','¿Me das','Compro','¿Ves']);return{q:`${st} ___ ${x.w} de ${ADV[d]}${st[0]==='¿'?'?':'.'}`,a:dem(d,x.n.g,x.pl),h:DCUE[d]}}},
 {t:'Als Pronomen',d:'Ohne Nomen: Setze die passende Form ein.',g:()=>{const x=DN(),d1=RN(0,2);let d2=RN(0,2);if(d1===d2)d2=(d1+1)%3;return{q:`No quiero ${dem(d1,x.n.g,x.pl)} ${x.w}, quiero ___ (${DCUE[d2]}).`,a:dem(d2,x.n.g,x.pl),h:'Pronomen'}}},
 {t:'Fehler verbessern',d:'Die Form in [Klammern] ist falsch.',g:()=>{const x=DN(),d=RN(0,2);const r=dem(d,x.n.g,x.pl);const w=DEM[d].filter(f=>f!==r);return{q:`[${R(w)}] ${x.w} (${DCUE[d]}) → richtig: ___`,a:r,h:x.n.de}}},
 {t:'aquí, ahí, allí',d:'Welches Ortsadverb passt zum Demonstrativ?',g:()=>{const x=DN(),d=RN(0,2);return{q:`${cap(dem(d,x.n.g,x.pl))} ${x.w} ${x.pl?'están':'está'} ___.`,a:ADV[d],h:'Ort'}}}]);

/* 8 Fragewörter */
const QB=G.lines(`¿___ te llamas? – Me llamo {N}. | Cómo | wie | c
¿___ estás? – Muy bien, gracias. | Cómo | wie | c
¿___ es tu casa? – Es grande y bonita. | Cómo | wie | c
¿___ se dice "Haus" en español? | Cómo | wie | c
¿___ vas al trabajo? – En metro. | Cómo | wie | c
¿___ vives? – En {C}. | Dónde | wo | o
¿___ está el baño? – Allí, a la derecha. | Dónde | wo | o
¿___ trabajas? – En un hospital. | Dónde | wo | o
¿___ vas? – Al cine. | Adónde | wohin | o
¿___ vamos esta noche? – A un bar. | Adónde | wohin | o
¿De ___ eres? – Soy de {C}. | dónde | woher | o
¿De ___ viene el tren? – De {C}. | dónde | woher | o
¿___ es tu cumpleaños? – El 3 de mayo. | Cuándo | wann | c
¿___ llegas? – Mañana por la tarde. | Cuándo | wann | c
¿___ empieza la clase? – A las nueve. | Cuándo | wann | c
¿___ es eso? – Es un regalo. | Qué | was | q
¿___ haces? – Leo un libro. | Qué | was | q
¿___ quieres comer? – Pescado. | Qué | was | q
¿A ___ hora sale el tren? – A las ocho. | qué | welche (Uhrzeit) | q
¿___ hora es? – Son las tres. | Qué | wie spät | q
¿___ es ella? – Es mi hermana. | Quién | wer | q
¿___ son ellos? – Son mis primos. | Quiénes | wer (Pl.) | q
¿Con ___ vives? – Con mis padres. | quién | mit wem | q
¿Para ___ es el regalo? – Para Ana. | quién | für wen | q
¿___ cuesta el libro? – Diez euros. | Cuánto | wie viel | u
¿___ hermanos tienes? – Dos. | Cuántos | wie viele (m) | u
¿___ hermanas tienes? – Tres. | Cuántas | wie viele (f) | u
¿___ años tienes? – Veinte. | Cuántos | wie viele | u
¿___ personas vienen? – Diez. | Cuántas | wie viele (f) | u
¿___ dinero necesitas? – Cien euros. | Cuánto | wie viel (m) | u
¿___ leche quieres? – Un poco. | Cuánta | wie viel (f) | u
¿___ horas trabajas? – Ocho. | Cuántas | wie viele (f) | u
¿___ días te quedas? – Cinco. | Cuántos | wie viele (m) | u
¿___ agua bebes al día? – Dos litros. | Cuánta | wie viel (f, el agua!) | u
¿___ es tu número de teléfono? | Cuál | welche (aus mehreren) | q
¿___ es tu color favorito? – El azul. | Cuál | welche | q
¿___ son tus zapatos? – Los negros. | Cuáles | welche (Pl.) | q
¿___ de los dos prefieres? | Cuál | welche(r) | q
¿___ no vienes? – Porque estoy enfermo. | Por qué | warum | c
¿___ estudias español? – Porque me gusta. | Por qué | warum | c
¿___ sirve esto? – Para abrir botellas. | Para qué | wozu | c
¿___ trabajas tanto? – Para ganar dinero. | Para qué | wozu | c
¿___ película vemos? – Una comedia. | Qué | welchen (+ Nomen) | q
¿___ libro quieres? – El rojo. | Qué | welches (+ Nomen) | q
¿De ___ es este bolso? – Es de Ana. | quién | wessen | q
¿A ___ llamas? – A mi madre. | quién | wen | q
¿Desde ___ vives aquí? – Desde 2020. | cuándo | seit wann | c
¿Hasta ___ te quedas? – Hasta el lunes. | cuándo | bis wann | c
¿___ tal? – Bien. | Qué | wie geht's | c
¿___ es el museo? – Es muy interesante. | Cómo | wie | c
¿___ {haces|cocinas|lees|estudias|buscas} {hoy|esta tarde|ahora}? | Qué | was | q
¿___ {quieres|necesitas|prefieres} para {tu cumpleaños|Navidad|la fiesta}? | Qué | was | q
¿___ {es|son} {ese chico|esa chica|esos señores|esas mujeres}? | {Quién|Quién|Quiénes|Quiénes} | wer | q
¿___ {vive|trabaja|canta} en {la casa azul|el tercer piso|esa tienda}? | Quién | wer | q
¿___ {viene|llama|paga} {hoy|mañana|esta noche}? | Quién | wer | q
¿___ {vienen|llaman|pagan} {hoy|mañana|esta noche}? | Quiénes | wer (Pl.) | q
¿___ {deporte|música|comida} te gusta? | Qué | welche(n) + Nomen | q
¿___ {idiomas|instrumentos|películas} {conoces|tocas|ves}? | Qué | welche + Nomen | q
¿___ es {tu|su} {dirección|correo|apellido}? | Cuál | welche(r) + ser | q
¿___ es {el mejor|el más barato|el más rápido}? | Cuál | welcher | q
¿___ significa "{piso|coche|perro|mesa}"? | Qué | was | q
¿___ tal {estás|el trabajo|tus padres|el viaje}? | Qué | wie | c
¿___ {está|vive|trabaja} {tu hermano|tu madre|Ana|Pedro}? | Dónde | wo | o
¿___ {van|vais|vas} {este verano|el sábado|después}? | Adónde | wohin | o
¿De ___ {son|es} {tus padres|tu profesor|la paella|el tango}? | dónde | woher | o
¿___ {se come|se compra|se baila} mejor? | Dónde | wo | o
¿___ {está|queda} {el museo|la estación|el hotel|la farmacia}? | Dónde | wo | o
¿___ {cuestan|valen} {los zapatos|las entradas|los billetes}? | Cuánto | wie viel | u
¿___ {libros|amigos|coches|primos} tienes? | Cuántos | wie viele (m) | u
¿___ {casas|hermanas|tías|clases} tienes? | Cuántas | wie viele (f) | u
¿___ {veces|semanas|horas} {estudias|trabajas|entrenas}? | Cuántas | wie viele (f) | u
¿___ {tiempo|café|azúcar} {necesitas|quieres|tomas}? | Cuánto | wie viel (m) | u
¿___ {fruta|gente|comida} hay? | Cuánta | wie viel (f) | u
¿___ {llega|sale|empieza} {el tren|la película|el concierto}? | Cuándo | wann | c
¿___ {estás|vienes|lloras} {tan triste|tan tarde|hoy}? | Por qué | warum | c
¿___ {se escribe|se pronuncia|se dice} "{casa|mañana|España}"? | Cómo | wie | c
¿___ {es|son} {tu novio|tus padres|tu ciudad|tus amigos}? | Cómo | wie (Charakter) | c
¿___ {vuelves|terminas|empiezas} {a casa|el trabajo|el curso}? | Cuándo | wann | c`);
const QBy=c=>QB.filter(l=>c.includes(l.split(' | ')[3])).join('\n');
const QPREP=G.lines(`¿___ vives? – Con mis padres. | Con quién | mit wem
¿___ es el regalo? – Para mi madre. | Para quién | für wen
¿___ es el coche? – De Pedro. | De quién | wessen
¿___ empieza? – A las ocho. | A qué hora | um wie viel Uhr
¿___ eres? – De {C}. | De dónde | woher
¿___ vas? – Al cine. | Adónde | wohin
¿___ trabajas aquí? – Desde mayo. | Desde cuándo | seit wann
¿___ te quedas? – Hasta el domingo. | Hasta cuándo | bis wann
¿___ piso vives? – En el tercero. | En qué | in welchem
¿___ hablas? – De mi viaje. | De qué | worüber
¿___ piensas? – En las vacaciones. | En qué | woran
¿___ sirve? – Para cortar. | Para qué | wozu
¿___ pasa el autobús? – Por la plaza. | Por dónde | wo entlang
¿___ esperas? – A mi hermana. | A quién | auf wen
¿___ juegas? – Al tenis. | A qué | was (spielen)
¿___ trabajas? – Para una empresa alemana. | Para quién | für wen
¿___ es la carta? – De mi abuela. | De quién | von wem
¿___ sales? – Con {N}. | Con quién | mit wem
¿___ viajas? – En tren. | Cómo | wie
¿___ ciudad vives? – En {C}. | En qué | in welcher`);
const QIND=G.lines(`No sé ___ {vive|trabaja|está} {Pedro|Ana|tu hermano|el profesor}. | dónde | wo
No sé ___ {viene|llega|vuelve} {Pedro|Ana|el tren|mi madre}. | cuándo | wann
No sé ___ {está triste|no viene|llora|grita} {Pedro|Ana|el niño}. | por qué | warum
{Dime|Explícame|No sé} ___ {se dice|se escribe|se pronuncia} "{casa|perro|mañana}". | cómo | wie
{No sé|Dime|Pregúntale} ___ {cuesta|vale} {el billete|la entrada|el coche}. | cuánto | wie viel
Dime ___ te llamas. | cómo | wie
No sé ___ hora es. | qué | wie spät
Pregúntale ___ viene. | cuándo | wann
No entiendo ___ estás triste. | por qué | warum
¿Sabes ___ cuesta? | cuánto | wie viel
No sé ___ es ese chico. | quién | wer
Explícame ___ funciona. | cómo | wie
Quiero saber ___ vas mañana. | adónde | wohin
No recuerdo ___ es su número. | cuál | welche
No sé ___ quiero comer. | qué | was
Dime ___ hermanos tienes. | cuántos | wie viele
¿Sabes ___ está la estación? | dónde | wo
No sé ___ llega el tren. | cuándo | wann
Pregunta ___ son esas personas. | quiénes | wer (Pl.)
No sé de ___ es. | dónde | woher
Me pregunto ___ hace. | qué | was
No sé ___ decir. | qué | was`);
const CUALQUE=G.lines(`¿___ es la capital de {Perú|Chile|Colombia|Argentina|Cuba|España}? | Cuál | welche (ser + Nomen)
¿___ {coche|casa|libro|color|equipo} prefieres? | Qué | + Nomen
¿___ de {los dos|las dos|estos|estas} prefieres? | Cuál | Auswahl
¿___ es tu {número|correo|apellido|dirección|película favorita}? | Cuál | ser + Nomen
¿___ {quieres|necesitas|buscas|haces}? | Qué | was
¿___ es una capital? | Qué | was ist … (Definition)
¿___ es tu dirección? | Cuál | welche
¿___ es tu nombre? | Cuál | wie (welcher)
¿___ coche es el tuyo? | Qué | + Nomen
¿___ es el tuyo, este o ese? | Cuál | welcher (Auswahl)
¿___ prefieres, el té o el café? | Cuál | welches (Auswahl)
¿___ quieres beber? | Qué | was
¿___ libros has leído? | Qué | + Nomen
¿___ son tus hermanos, los rubios? | Cuáles | welche (Pl.)
¿___ es un "ordenador"? | Qué | Definition
¿___ es tu problema? | Cuál | welches
¿___ idioma hablas? | Qué | + Nomen
¿___ es tu película favorita? | Cuál | welche
¿___ de estas camisas te gusta? | Cuál | welche (Auswahl)
¿___ significa "piso"? | Qué | was
¿___ número tienes? | Qué | + Nomen
¿___ es la mejor opción? | Cuál | welche
¿___ te pasa? | Qué | was
¿___ son las reglas? | Cuáles | welche (Pl.)`);
const QX=QB.map(l=>{const p=l.split(' | ');return p[0]+' | '+p[1]+' | '+p[2]+' | '+G.stripAcc(p[1])}).filter(l=>{const p=l.split(' | ');return p[1]!==p[3]});
tp('a1-frage','Fragewörter',`<p>Fragewörter tragen <b>immer einen Akzent</b>, auch in indirekten Fragen (<i>No sé dónde vive</i>).</p>
<table><tr><td>qué</td><td>was, welche(r) + Nomen</td></tr><tr><td>quién / quiénes</td><td>wer</td></tr><tr><td>cuál / cuáles</td><td>welche(r) (Auswahl), was ist … (+ ser)</td></tr><tr><td>cómo</td><td>wie</td></tr><tr><td>dónde / adónde / de dónde</td><td>wo / wohin / woher</td></tr><tr><td>cuándo</td><td>wann</td></tr><tr><td>cuánto, cuánta, cuántos, cuántas</td><td>wie viel(e), richtet sich nach dem Nomen</td></tr><tr><td>por qué / para qué</td><td>warum / wozu</td></tr></table>
<p>Präpositionen stehen <b>vor</b> dem Fragewort: <i>¿Con quién? ¿De dónde? ¿A qué hora?</i> Antwort auf <i>por qué</i>: <i>porque</i> (zusammen, ohne Akzent).</p>`,[
 {t:'qué, quién, cuál',d:'Setze das passende Fragewort ein.',g:G.bt(QBy('q'))},
 {t:'dónde, adónde, de dónde',d:'Wo, wohin oder woher?',g:G.bt(QBy('o'))},
 {t:'cuánto, cuánta, cuántos, cuántas',d:'Achte auf Genus und Zahl des Nomens.',g:G.bt(QBy('u'))},
 {t:'cómo, cuándo, por qué',d:'Setze das passende Fragewort ein.',g:G.bt(QBy('c'))},
 {t:'Alle Fragewörter',d:'Gemischte Fragen.',g:G.bt(QB.join('\n'))},
 {t:'Präposition + Fragewort',d:'Schreibe Präposition und Fragewort.',g:G.bt(QPREP.join('\n'))},
 {t:'Akzent nicht vergessen',d:'Im Satz fehlt der Akzent. Schreibe das Fragewort richtig.',g:()=>{const[q,a,h,w]=G.tpl(R(QX)).split(' | ');return{q:fin(q.replace('___','['+w+']'))+' → richtig: ___',a,h}}},
 {t:'Indirekte Fragen',d:'Auch in indirekten Fragen mit Akzent.',g:G.bt(QIND.join('\n'))},
 {t:'qué oder cuál?',d:'qué + Nomen / Definition, cuál bei Auswahl und mit ser.',g:G.bt(CUALQUE.join('\n'))},
 {t:'Fragewort nach Hinweis',d:'Der deutsche Hinweis sagt, welches Fragewort gemeint ist.',g:()=>{const[q,a,h]=G.tpl(R([...QB,...QPREP])).split(' | ');return{q:fin(q),a,h:h}}}]);

/* 9 Präsens regelmäßig */
const ENDQ=()=>{const v=R(G.POOL.reg),p=RN(0,5);const f=G.T.pres(v.i,p),st=v.i.slice(0,-2);return{q:`(${G.PRON[p].split('/')[0]}) ${st}___`,a:f.slice(st.length),h:v.i}};
tp('a1-pres','Präsens: regelmäßige Verben',`<p>Infinitiv-Endung weg, Personalendung dran:</p>
<table><tr><th></th><th>hablar</th><th>comer</th><th>vivir</th></tr>
<tr><td>yo</td><td>hablo</td><td>como</td><td>vivo</td></tr><tr><td>tú</td><td>hablas</td><td>comes</td><td>vives</td></tr><tr><td>él/ella/usted</td><td>habla</td><td>come</td><td>vive</td></tr><tr><td>nosotros</td><td>hablamos</td><td>comemos</td><td>vivimos</td></tr><tr><td>vosotros</td><td>habláis</td><td>coméis</td><td>vivís</td></tr><tr><td>ellos/ellas/ustedes</td><td>hablan</td><td>comen</td><td>viven</td></tr></table>
<p>Verneinung mit <b>no</b> vor dem Verb. Fragen: oft nur Satzmelodie und <b>¿…?</b>: <i>¿Hablas español?</i></p>`,[
 {t:'Verben auf -ar',d:'Konjugiere im Präsens.',g:G.ci('pres',G.POOL.ar,{mk:false})},
 {t:'Verben auf -er',d:'Konjugiere im Präsens.',g:G.ci('pres',G.POOL.er,{mk:false})},
 {t:'Verben auf -ir',d:'Konjugiere im Präsens.',g:G.ci('pres',G.POOL.ir,{mk:false})},
 {t:'Nur die Endung',d:'Ergänze die Endung.',g:ENDQ},
 {t:'Mit Zeitangaben',d:'Gemischte regelmäßige Verben.',g:G.ci('pres',G.POOL.reg)},
 {t:'Verneinung',d:'Das "no" steht schon im Satz.',g:G.ci('pres',G.POOL.reg,{neg:true})},
 {t:'Fragen',d:'Setze das Verb in der Frage ein.',g:G.ci('pres',G.POOL.reg,{ask:true})},
 {t:'Personenwechsel',d:'Bilde die Form für die neue Person.',g:G.cx('pres',G.POOL.reg)},
 {t:'Infinitiv erkennen',d:'Welcher Infinitiv steckt in der Form?',g:G.cr('pres',G.POOL.reg)},
 {t:'Deutsches Verb als Hinweis',d:'Übersetze und konjugiere.',g:()=>{const v=R(G.POOL.reg);const[p,s]=G.subj();return{q:fin(`${s} ___ ${v.c}.`),a:G.conj('pres',v.i,p),h:v.d.split('/')[0]}}}]);

/* 10 Unregelmäßige Verben im Präsens */
const VB=G.VB;const pick=a=>a.map(i=>VB[i]).filter(Boolean);
const IRRP={a:pick(['ir','dar','ver','saber']).concat([{i:'ser',c:'de Alemania'},{i:'estar',c:'en casa'}]),b:pick(['tener','venir','decir']),c:pick(['hacer','poner','salir','traer','oír','caer']).filter(v=>v.c),d:pick(['poder','querer','saber']),
 ie:G.POOL.stem.filter(v=>v.f==='ie'),ue:G.POOL.stem.filter(v=>v.f==='ue'||v.f==='u'),i:G.POOL.stem.filter(v=>v.f==='i'),
 yo:pick(['conocer','saber','hacer','poner','salir','traer','dar','ver','conducir','traducir','ofrecer','elegir','seguir','tener','venir','decir']).filter(v=>v.c)};
const TOP10=pick(['ser','estar','tener','ir','hacer','venir','decir','poder','querer','saber']).map(v=>v.c?v:{...v,c:v.i==='ser'?'de Alemania':'en casa'});
tp('a1-irr','Präsens: unregelmäßige Verben',`<p>Die wichtigsten zehn: <b>ser, estar, tener, ir, hacer, venir, decir, poder, querer, saber</b>.</p>
<table><tr><th></th><th>ser</th><th>estar</th><th>ir</th><th>tener</th><th>hacer</th></tr>
<tr><td>yo</td><td>soy</td><td>estoy</td><td>voy</td><td>tengo</td><td>hago</td></tr><tr><td>tú</td><td>eres</td><td>estás</td><td>vas</td><td>tienes</td><td>haces</td></tr><tr><td>él</td><td>es</td><td>está</td><td>va</td><td>tiene</td><td>hace</td></tr><tr><td>nosotros</td><td>somos</td><td>estamos</td><td>vamos</td><td>tenemos</td><td>hacemos</td></tr><tr><td>vosotros</td><td>sois</td><td>estáis</td><td>vais</td><td>tenéis</td><td>hacéis</td></tr><tr><td>ellos</td><td>son</td><td>están</td><td>van</td><td>tienen</td><td>hacen</td></tr></table>
<ul><li><b>Stammwechsel</b> (nicht bei nosotros/vosotros): e→ie <i>quiero, pienso</i>; o→ue <i>puedo, duermo</i>; e→i <i>pido</i>; u→ue <i>juego</i>.</li>
<li><b>Unregelmäßige yo-Form:</b> <i>hago, pongo, salgo, traigo, tengo, vengo, digo, sé, doy, veo, conozco, conduzco</i>.</li></ul>`,[
 {t:'Die zehn wichtigsten',d:'ser, estar, tener, ir, hacer, venir, decir, poder, querer, saber',g:G.ci('pres',TOP10,{mk:false})},
 {t:'ser, estar, ir, dar, ver, saber',d:'Ganz unregelmäßige Formen.',g:G.ci('pres',IRRP.a,{mk:false})},
 {t:'tener, venir, decir',d:'yo -go und Stammwechsel.',g:G.ci('pres',IRRP.b,{mk:false})},
 {t:'hacer, poner, salir, traer …',d:'Nur die yo-Form ist unregelmäßig.',g:G.ci('pres',IRRP.c,{mk:false})},
 {t:'e → ie',d:'querer, pensar, empezar, preferir …',g:G.ci('pres',IRRP.ie,{mk:false})},
 {t:'o → ue und u → ue',d:'poder, dormir, volver, jugar …',g:G.ci('pres',IRRP.ue,{mk:false})},
 {t:'e → i',d:'pedir, repetir, servir, seguir …',g:G.ci('pres',IRRP.i,{mk:false})},
 {t:'Die yo-Form',d:'Schreibe nur die yo-Form.',g:()=>{const v=R(IRRP.yo);return{q:fin(`${R(G.MK.pres)} yo ___ ${v.c}.`),a:G.conj('pres',v.i,0),h:v.i}}},
 {t:'Gemischt mit Zeitangaben',d:'Alle unregelmäßigen Verben.',g:G.ci('pres',[...G.POOL.irr,...G.POOL.stem,...TOP10])},
 {t:'Personenwechsel',d:'Bilde die Form für die neue Person.',g:G.cx('pres',[...G.POOL.irr,...G.POOL.stem,...TOP10])}]);
})();
// A1, Teil 2: ser/estar, hay, reflexiv, gustar, Verneinung, Präpositionen, Ort/Zeit, Zahlen, ir a, Konjunktionen
(function(){const G=window.G,{R,RN,cap,fin}=G;const tp=(id,t,x,s)=>G.topic(id,'A1',t,x,s);
const pl=p=>p>=3;const NP=()=>R(G.nounsPl());const N=()=>R(G.NOUNS);
const artN=(n,def,p)=>(def?G.art.def:G.art.ind)[n.g][p?1:0];
const SER=x=>G.conj('pres','ser',x),EST=x=>G.conj('pres','estar',x);
const PROF=G.lines(`profesor|profesora|profesores|profesoras|Lehrer
médico|médica|médicos|médicas|Arzt
estudiante|estudiante|estudiantes|estudiantes|Student
enfermero|enfermera|enfermeros|enfermeras|Pfleger
abogado|abogada|abogados|abogadas|Anwalt
ingeniero|ingeniera|ingenieros|ingenieras|Ingenieur
camarero|camarera|camareros|camareras|Kellner
cocinero|cocinera|cocineros|cocineras|Koch
periodista|periodista|periodistas|periodistas|Journalist
arquitecto|arquitecta|arquitectos|arquitectas|Architekt
dependiente|dependienta|dependientes|dependientas|Verkäufer
peluquero|peluquera|peluqueros|peluqueras|Friseur`).map(l=>l.split('|'));
const STATE=['cansado','enfermo','contento','nervioso','triste','ocupado','preocupado','enfadado','aburrido','sentado','listo','solo','casado','resfriado','tranquilo','sorprendido','despierto','dormido'];
const CHAR=['simpático','inteligente','alegre','trabajador','alto','bajo','guapo','divertido','serio','tímido','amable','joven','rubio','moreno','delgado','generoso','optimista','responsable'];
const LOC=['en casa','en el trabajo','en {C}','en la playa','de vacaciones','en el hospital','en clase','en el jardín','en la oficina','en el centro','en el supermercado','con mis abuelos','de viaje'];
const idx=(g,p)=>(g==='f'?1:0)+(pl(p)?2:0);
const SE={origin:(s)=>({v:'ser',c:G.tpl('de {C}')}),prof:(s)=>{const x=R(PROF);return{v:'ser',c:x[idx(s[2],s[0])],h:x[4]}},nat:(s)=>{const x=R(G.NAT);return{v:'ser',c:x[idx(s[2],s[0])],h:x[4]}},
 char:(s)=>{const a=R(CHAR);return{v:'ser',c:G.adj(a,s[2],pl(s[0])?1:0)}},loc:(s)=>({v:'estar',c:G.tpl(R(LOC))}),state:(s)=>{const a=R(STATE);return{v:'estar',c:G.adj(a,s[2],pl(s[0])?1:0)}},
 wellb:(s)=>({v:'estar',c:R(['bien','mal','muy bien','regular','de buen humor','de mal humor','fatal'])})};
const seGen=(cats,o={})=>()=>{const s=G.sg();const c=SE[R(cats)](s);const a=G.conj('pres',c.v,s[0]);
 return{q:fin(`${s[1]} ${o.neg?'no ':''}___ ${c.c}.`),a,h:o.h?o.h(c):'ser oder estar'}};
const SEBANK=G.lines(`Hoy ___ lunes. | es | Wochentag
___ las {tres|cinco|ocho|diez} y media. | Son | Uhrzeit
___ la una y cuarto. | Es | Uhrzeit
¿Qué hora ___? | es | Uhrzeit
Hoy ___ {3|10|25} de {mayo|julio|marzo}. | es | Datum
¿Cuánto ___ todo? | es | Preis (gesamt)
La fiesta ___ en mi casa. | es | Ereignis: ser
El concierto ___ en el estadio. | es | Ereignis: ser
La boda ___ en la iglesia. | es | Ereignis: ser
La reunión ___ a las diez. | es | Ereignis
El examen ___ el viernes. | es | Ereignis
Mi casa ___ en el centro. | está | Lage: estar
La iglesia ___ en la plaza. | está | Lage
{Madrid|Sevilla|Valencia} ___ en España. | está | Lage
La sopa ___ fría. | está | Zustand
El hielo ___ frío. | es | Eigenschaft
La tienda ___ abierta. | está | Zustand
La puerta ___ cerrada. | está | Zustand
El vaso ___ de cristal. | es | Material
La mesa ___ de madera. | es | Material
Este coche ___ de {Pedro|mi padre|Ana}. | es | Besitz
___ verano. | Es | Jahreszeit
___ prohibido fumar aquí. | Está | Zustand/Ergebnis
___ importante estudiar. | Es | Bewertung
___ muy tarde. | Es | Zeit
{Mi hermana|Ana|La vecina} ___ embarazada. | está | Zustand
El café ___ muy caliente. | está | Zustand
{Mis padres|Mis abuelos} ___ jubilados. | están | Zustand
El cielo ___ nublado. | está | Zustand
La paella ___ un plato típico. | es | Definition
{Pedro|Mi primo} ___ mi mejor amigo. | es | Identität
Nosotros ___ de acuerdo. | estamos | Redewendung
¿Dónde ___ los servicios? | están | Lage
Las llaves ___ en la mesa. | están | Lage
Los zapatos ___ de cuero. | son | Material
El problema ___ el dinero. | es | Identität
Hoy ___ a {3|10|25} de {mayo|julio|marzo}. | estamos | Datum: estamos a
___ las doce en punto. | Son | Uhrzeit
El partido ___ en el estadio nuevo. | es | Ereignis
Mi móvil ___ roto. | está | Zustand
Esta camisa ___ de algodón. | es | Material
Tu habitación ___ muy desordenada. | está | Zustand
La clase ___ en el aula 5. | es | Ereignis
Los niños ___ dormidos. | están | Zustand`);
const SEMEAN=G.lines(`{Pedro|Mi hermano} ___ muy listo, saca buenas notas. | es | klug
{Pedro|Mi hermano} ya ___ listo para salir. | está | bereit
La película ___ aburrida. | es | langweilig (Eigenschaft)
{Yo|Ana} ___ aburrid{o|a} en casa. | {estoy|está} | gelangweilt
Este pescado ___ muy rico. | está | lecker
Su familia ___ muy rica. | es | reich
El plátano todavía ___ verde. | está | unreif
El plátano ___ amarillo. | es | Farbe
{Mi abuelo|El niño} ___ malo hoy, tiene fiebre. | está | krank
Fumar ___ malo para la salud. | es | schlecht
{Ana|Ella} ___ muy guapa hoy con ese vestido. | está | sieht heute hübsch aus
{Ana|Ella} ___ muy guapa. | es | hübsch (immer)
La sopa ___ fría, caliéntala. | está | ist kalt geworden
El niño ya ___ despierto. | está | wach
{Luis|Él} ___ un chico muy despierto. | es | aufgeweckt
Mi abuela ___ muy viva para su edad. | es | lebhaft
El pez todavía ___ vivo. | está | lebendig
El profesor ___ muy atento con todos. | es | aufmerksam/höflich
Los alumnos ___ atentos en clase. | están | passen auf
Esta silla ___ libre. | está | frei (nicht besetzt)
Yo ___ seguro de que viene. | estoy | sicher (überzeugt)
Este barrio ___ seguro. | es | sicher (ungefährlich)
Mi tío ___ un hombre muy orgulloso. | es | stolz (Charakter)
Mi madre ___ orgullosa de mí. | está | stolz auf
La fruta ___ madura. | está | reif
{Carlos|Él} ___ muy maduro para su edad. | es | reif (Person)
La tienda ___ abierta hasta las nueve. | está | geöffnet
{Ana|Ella} ___ una persona muy abierta. | es | offen`);
tp('a1-serestar','ser und estar',`<p>Beide heißen "sein".</p>
<ul><li><b>ser</b>: Identität, Herkunft, Beruf, Nationalität, Charakter und Aussehen, Material, Besitz, Uhrzeit und Datum, Preis, Ort von <b>Ereignissen</b> (<i>La fiesta es en mi casa</i>).</li>
<li><b>estar</b>: Ort von Personen und Dingen (<i>Madrid está en España</i>), Zustand, Befinden, Gefühle, Ergebnis einer Handlung (<i>la puerta está cerrada</i>).</li>
<li>Manche Adjektive ändern die Bedeutung: <i>ser listo</i> (klug) / <i>estar listo</i> (bereit), <i>ser rico</i> (reich) / <i>estar rico</i> (lecker), <i>ser malo</i> (schlecht) / <i>estar malo</i> (krank), <i>ser aburrido</i> (langweilig) / <i>estar aburrido</i> (gelangweilt).</li></ul>`,[
 {t:'Herkunft, Beruf oder Ort?',d:'ser für Herkunft/Beruf/Nationalität, estar für den Ort.',g:seGen(['origin','prof','nat','loc','loc'])},
 {t:'Charakter oder Zustand?',d:'ser für Eigenschaften, estar für Zustände.',g:seGen(['char','state'])},
 {t:'Uhrzeit, Datum, Ereignis, Material',d:'Setze ser oder estar in der richtigen Form ein.',g:G.bt(SEBANK.join('\n'))},
 {t:'Befinden und Gefühle',d:'estar für Befinden und Gefühle.',g:seGen(['state','wellb'])},
 {t:'ser konjugieren',d:'Setze ser in der richtigen Form ein.',g:seGen(['origin','prof','nat','char'],{h:()=>'ser'})},
 {t:'estar konjugieren',d:'Setze estar in der richtigen Form ein.',g:seGen(['loc','state','wellb'],{h:()=>'estar'})},
 {t:'Verneint',d:'ser oder estar? Das "no" steht schon im Satz.',g:seGen(['origin','prof','nat','char','loc','state'],{neg:true})},
 {t:'Bedeutung ändert sich',d:'listo, rico, malo, aburrido …: Achte auf die deutsche Bedeutung.',g:G.bt(SEMEAN.join('\n'))},
 {t:'Fehler verbessern',d:'Das Verb in [Klammern] ist falsch. Schreibe das richtige.',g:()=>{const s=G.sg();const c=SE[R(Object.keys(SE))](s);const a=G.conj('pres',c.v,s[0]);const w=G.conj('pres',c.v==='ser'?'estar':'ser',s[0]);return{q:fin(`${s[1]} [${w}] ${c.c}`)+' → richtig: ___',a,h:'ser/estar'}}},
 {t:'Gemischte Übung',d:'Alles zu ser und estar.',g:G.any(seGen(Object.keys(SE)),G.bt(SEBANK.join('\n')),G.bt(SEMEAN.join('\n')))}]);

/* 12 hay / estar */
const PLC=['en la mesa','en la calle','cerca de aquí','en la cocina','en el centro','en mi barrio','al lado del banco','en la nevera','en el parque','en la plaza','en el salón','en mi calle','delante de la escuela','en el armario'];
const PLN=G.lines(`banco|m|Bank
farmacia|f|Apotheke
supermercado|m|Supermarkt
parque|m|Park
museo|m|Museum
hotel|m|Hotel
restaurante|m|Restaurant
estación|f|Bahnhof
cine|m|Kino
iglesia|f|Kirche
escuela|f|Schule
hospital|m|Krankenhaus
panadería|f|Bäckerei
biblioteca|f|Bibliothek
gimnasio|m|Fitnessstudio
mercado|m|Markt
bar|m|Bar
piscina|f|Schwimmbad
tienda|f|Laden
parada|f|Haltestelle`).map(l=>{const[w,g,de]=l.split('|');return{w,g,de}});
const THINGS=G.lines(`libro|m
llave|f
gato|m
silla|f
vaso|m
botella|f
lámpara|f
ordenador|m
foto|f
plato|m
manzana|f
mesa|f
sofá|m
cama|f
cuadro|m
planta|f
televisor|m
ventana|f
alfombra|f
espejo|m`).map(l=>{const[w,g]=l.split('|');return{w,g}});
const plw=w=>w==='ordenador'?'ordenadores':w==='sofá'?'sofás':G.plural(w)||w+'s';
const PLC_B=['en la plaza','en el centro','cerca de aquí','en mi barrio','al lado del banco','en mi calle','delante de la escuela','en la calle Mayor','enfrente del parque'];const PLC_T=['en la mesa','en la cocina','en el salón','en el armario','en mi habitación','al lado de la puerta','en el suelo','debajo de la cama'];
const hayGen=(mode)=>()=>{const bld=Math.random()<.5;const n=bld?R(PLN):R(THINGS);const place=R(bld?PLC_B:PLC_T);const p=Math.random()<.4;const w=p?plw(n.w):n.w;
 const k=mode||R(['hay','est']);
 if(k==='hay'){const det=p?R(['muchos','dos','tres','algunos','unos','varios']):R(['un','un']);const d=det==='un'?(n.g==='f'?'una':'un'):det==='muchos'?(n.g==='f'?'muchas':'muchos'):det==='algunos'?(n.g==='f'?'algunas':'algunos'):det==='unos'?(n.g==='f'?'unas':'unos'):det==='varios'?(n.g==='f'?'varias':'varios'):det;return{q:fin(`${place} ___ ${d} ${w}.`),a:'hay',h:'hay / está / están'}}
 const det=bld?'def':R(['def','def','poss']);const d=det==='def'?artN(n,1,p):(p?R(['mis','tus','sus']):R(['mi','tu','su']));return{q:fin(`${d} ${w} ___ ${place}.`),a:p?'están':'está',h:'hay / está / están'}};
const HAYQ=()=>{const n=R(PLN);if(Math.random()<.5)return{q:`¿___ ${n.g==='f'?'una':'un'} ${n.w} por aquí?`,a:'Hay',h:n.de};return{q:`¿Dónde ___ ${artN(n,1,0)} ${n.w}?`,a:'está',h:n.de}};
const HAYNEG=()=>{const n=R(PLN);if(Math.random()<.5)return{q:`En mi barrio no ___ ningun${n.g==='f'?'a':''} ${n.w}.`,a:'hay',h:'kein … vorhanden'};return{q:`${cap(artN(n,1,0))} ${n.w} no ___ ${R(['aquí','en el centro','cerca','en esta calle'])}.`,a:'está',h:'bestimmtes Gebäude'}};
const HAYQUE=()=>{const v=R(G.POOL.all);if(Math.random()<.45)return{q:fin(`(allgemein) ___ ${v.i} ${v.c}.`),a:'Hay que',h:'man muss'};const s=G.sg();return{q:fin(`${s[1]} ___ ${v.i} ${v.c}.`),a:G.conj('pres','tener',s[0])+' que',h:'tener que'}};
const ESTP=()=>{const s=G.sg();return{q:fin(`${s[1]} ___ ${G.tpl(R(LOC))}.`),a:EST(s[0]),h:'estar'}};
const HAYDE=()=>{const n=R(PLN);const p=Math.random()<.3;const w=p?plw(n.w):n.w;if(Math.random()<.5)return{q:`(Es gibt) ___ ${p?(n.g==='f'?'dos':'dos'):(n.g==='f'?'una':'un')} ${w} cerca.`,a:'Hay',h:'es gibt'};return{q:`(… ist/sind) ${cap(artN(n,1,p))} ${w} ___ cerca.`,a:p?'están':'está',h:'befindet sich'}};
const ROOM=()=>{const t=R(THINGS);const p=Math.random()<.4;const room=R(['En mi habitación','En la cocina','En el salón','En el baño','En la oficina']);if(Math.random()<.5){return{q:`${room} ___ ${p?R(['dos','tres','muchas','unas']).replace(/^(muchas|unas)$/,m=>t.g==='m'?m.replace('as','os'):m):(t.g==='f'?'una':'un')} ${p?plw(t.w):t.w}.`,a:'hay',h:'Zimmer beschreiben'}}return{q:`${cap(artN(t,1,p))} ${p?plw(t.w):t.w} ___ ${room.toLowerCase()}.`,a:p?'están':'está',h:'Zimmer beschreiben'}};
const SEH=G.lines(`La {fiesta|cena|reunión|boda} ___ en {el jardín|mi casa|el hotel|la playa}. | es | Ereignis
{El jardín|El hotel|Mi casa|La playa} ___ {cerca|lejos|detrás de la iglesia|en el centro}. | está | Lage
En {el jardín|mi casa|el hotel|la playa} ___ {una fiesta|mucha gente|dos perros|un bar}. | hay | es gibt
El jardín ___ detrás de la casa. | está | Lage
En el jardín ___ una fiesta. | hay | es gibt
El concierto ___ a las nueve. | es | Ereignis
___ un concierto esta noche. | Hay | es gibt
El estadio ___ lejos del centro. | está | Lage
La reunión ___ en la sala 3. | es | Ereignis
En la sala 3 ___ muchas sillas. | hay | es gibt
Las sillas ___ en la sala 3. | están | Lage
¿Dónde ___ la clase de yoga? | es | Ereignis
¿Dónde ___ el profesor? | está | Lage einer Person
¿___ clase mañana? | Hay | gibt es
Mi casa ___ grande. | es | Eigenschaft
Mi casa ___ en la calle Mayor. | está | Lage
En mi calle ___ un bar. | hay | es gibt
La cena ___ a las nueve. | es | Ereignis
La cena ___ en la mesa. | está | Lage (Essen ist fertig)
___ comida en la nevera. | Hay | es gibt
El examen ___ difícil. | es | Eigenschaft
El examen ___ el lunes. | es | Ereignis/Zeit
___ un examen el lunes. | Hay | es gibt
Los niños ___ en el parque. | están | Lage
En el parque ___ muchos niños. | hay | es gibt
El partido ___ en el estadio. | es | Ereignis
___ mucha gente en el estadio. | Hay | es gibt
La boda ___ en la playa. | es | Ereignis
La playa ___ muy limpia. | está | Zustand
En la playa ___ muchos turistas. | hay | es gibt`);
tp('a1-hay','hay und estar',`<ul><li><b>hay</b> (es gibt) für etwas <b>Unbestimmtes</b>: mit <i>un/una, unos, números, mucho, algunos</i> oder ohne Artikel. Immer gleiche Form, auch im Plural: <i>Hay dos bancos.</i></li>
<li><b>está / están</b> für etwas <b>Bestimmtes</b>: mit <i>el/la</i>, Possessiv oder Namen: <i>El banco está en la plaza. Mis llaves están aquí.</i></li>
<li><b>hay que</b> + Infinitiv = man muss (allgemein). <b>tener que</b> + Infinitiv = jemand muss.</li>
<li>Ereignisse "finden statt" mit <b>ser</b>: <i>La fiesta es en mi casa.</i></li></ul>`,[
 {t:'hay, está oder están?',d:'Unbestimmt: hay. Bestimmt: está/están.',g:hayGen()},
 {t:'está oder están',d:'Etwas Bestimmtes befindet sich irgendwo.',g:hayGen('est')},
 {t:'Fragen',d:'¿Hay …? oder ¿Dónde está …?',g:HAYQ},
 {t:'Verneinung',d:'no hay ningún … / … no está …',g:HAYNEG},
 {t:'hay que oder tener que',d:'Allgemein: hay que. Bestimmte Person: tener que (konjugiert).',g:HAYQUE},
 {t:'Personen: estar',d:'Wo sind die Personen? Konjugiere estar.',g:ESTP},
 {t:'Mit deutschem Hinweis',d:'"es gibt" oder "befindet sich"?',g:HAYDE},
 {t:'Ein Zimmer beschreiben',d:'hay oder está/están?',g:ROOM},
 {t:'ser, estar oder hay?',d:'Ereignis: ser. Lage: estar. Existenz: hay.',g:G.bt(SEH.join('\n'))},
 {t:'Gemischte Übung',d:'Alles zu hay und estar.',g:G.any(hayGen(),HAYQ,HAYNEG,HAYQUE,ROOM)}]);

/* 13 Reflexive Verben */
const RF=G.POOL.refl;const RP=['me','te','se','nos','os','se'];
const attach=(inf,p)=>G.attach(inf.replace(/se$/,''),RP[p]);
const TIME=()=>{const h=RN(5,11),m=R([0,15,30,45]);return`a las ${G.num(h)}${m===15?' y cuarto':m===30?' y media':m===45?' menos cuarto':''}`};
const REFNO=G.lines(`lavar|el coche|lavarse|las manos
llamar|a mi madre|llamarse|Ana
poner|la mesa|ponerse|el abrigo
despertar|a los niños|despertarse|temprano
acostar|al bebé|acostarse|tarde
sentar|al niño en la silla|sentarse|en el sofá
peinar|a mi hija|peinarse|rápido
ir|al cine|irse|de casa
quedar|con amigos|quedarse|en casa
preocupar|a mis padres|preocuparse|mucho
duchar|al perro|ducharse|por la mañana
levantar|la mano|levantarse|temprano`).map(l=>l.split('|'));
tp('a1-refl','Reflexive Verben',`<p>Reflexive Verben haben das Pronomen <b>me, te, se, nos, os, se</b>. Es steht <b>vor</b> dem konjugierten Verb:</p>
<p><i>levantarse: me levanto, te levantas, se levanta, nos levantamos, os levantáis, se levantan</i></p>
<ul><li>Beim Infinitiv und Gerundium hängt es <b>hinten</b> dran oder steht vor dem Hilfsverb: <i>Voy a ducharme / Me voy a duchar.</i></li>
<li>Verneinung: <i>no</i> vor das Pronomen: <i>No me levanto temprano.</i></li>
<li>Stammwechsel bleibt: <i>me despierto, me acuesto, me visto, me siento, me divierto</i>.</li>
<li>Viele Verben gibt es auch ohne se mit anderer Bedeutung: <i>lavar el coche</i> / <i>lavarse las manos</i>.</li></ul>`,[
 {t:'Präsens: Pronomen + Verb',d:'Schreibe Pronomen und Verb, z. B. "me levanto".',g:G.ci('pres',RF,{mk:false})},
 {t:'Tagesablauf mit Uhrzeit',d:'Schreibe Pronomen und Verb.',g:()=>{const v=R(RF);const[p,s]=G.subj();return{q:fin(`${s} ___ ${TIME()}.`),a:G.conj('pres',v.i,p),h:v.i}}},
 {t:'Verneinung',d:'no + Pronomen + Verb. Das "no" steht schon da.',g:G.ci('pres',RF,{neg:true})},
 {t:'Fragen',d:'Setze Pronomen + Verb in die Frage ein.',g:G.ci('pres',RF,{ask:true})},
 {t:'Nur das Pronomen',d:'me, te, se, nos, os oder se?',g:()=>{const v=R(RF);const[p,s]=G.subj();const f=G.conj('pres',v.i,p).split(' ')[1];return{q:fin(`${s} ___ ${f} ${v.c}.`),a:RP[p],h:v.i}}},
 {t:'Infinitiv mit Pronomen',d:'Hänge das Pronomen an den Infinitiv (z. B. "ducharme").',g:()=>{const v=R(RF);const[p,s]=G.subj();const m=R(['quiere','tiene que','necesita','puede','va a','prefiere']);const mv={quiere:'querer','tiene que':'tener','necesita':'necesitar','puede':'poder','va a':'ir','prefiere':'preferir'}[m];const mf=G.conj('pres',mv,p)+(m==='tiene que'?' que':m==='va a'?' a':'');return{q:fin(`${s} ${mf} ___ ${v.c}.`),a:attach(v.i,p),h:v.i}}},
 {t:'Reflexiv oder nicht?',d:'Mit oder ohne Pronomen? Konjugiere.',g:()=>{const x=R(REFNO);const r=Math.random()<.5;const inf=r?x[2]:x[0];const[p,s]=G.subj();return{q:fin(`${s} ___ ${r?x[3]:x[1]}.`),a:G.conj('pres',inf,p),h:inf}}},
 {t:'Personenwechsel',d:'Bilde die Form für die neue Person.',g:G.cx('pres',RF)},
 {t:'Mit Stammwechsel',d:'despertarse, acostarse, vestirse, sentarse, divertirse',g:G.ci('pres',RF.filter(v=>/despert|acost|vest|sent|divert/.test(v.i)),{mk:false})},
 {t:'Mit Zeitangaben',d:'Gemischt mit Signalwörtern.',g:G.ci('pres',RF)}]);

/* 14 gustar & Co. */
const GP=[['ich','A mí','me'],['du','A ti','te'],['er','A él','le'],['sie','A ella','le'],['Sie','A usted','le'],['wir','A nosotros','nos'],['ihr','A vosotros','os'],['sie (Pl.)','A ellos','les'],[null,'A Pedro','le'],[null,'A mis padres','les'],[null,'A Ana','le'],[null,'A los niños','les']];
const GT=G.lines(`el chocolate|0|Schokolade
la música|0|Musik
el fútbol|0|Fußball
el cine|0|Kino
la playa|0|Strand
el café|0|Kaffee
la pizza|0|Pizza
el verano|0|Sommer
esta ciudad|0|diese Stadt
el español|0|Spanisch
el arte moderno|0|moderne Kunst
la comida picante|0|scharfes Essen
los perros|1|Hunde
las películas de terror|1|Horrorfilme
los gatos|1|Katzen
las flores|1|Blumen
los deportes|1|Sport
las fiestas|1|Partys
los libros de historia|1|Geschichtsbücher
las matemáticas|1|Mathe
los viajes|1|Reisen
las verduras|1|Gemüse
los lunes|1|Montage
las series españolas|1|spanische Serien
bailar|0|tanzen
leer|0|lesen
viajar|0|reisen
cocinar|0|kochen
nadar en el mar|0|im Meer schwimmen
ir de compras|0|einkaufen gehen`).map(l=>l.split('|'));
const GV=[['gustar','gefallen'],['encantar','sehr gefallen'],['interesar','interessieren'],['molestar','stören'],['fascinar','faszinieren'],['aburrir','langweilen']];
const BODY=G.lines(`la cabeza|0|Kopf
el estómago|0|Magen
la espalda|0|Rücken
los pies|1|Füße
las piernas|1|Beine
los ojos|1|Augen
la garganta|0|Hals
el brazo|0|Arm
las muelas|1|Backenzähne
la rodilla|0|Knie
los oídos|1|Ohren
el cuello|0|Nacken`).map(l=>l.split('|'));
const gf=(v,p)=>G.conj('pres',v,p?5:2);
const gx=()=>{const p=R(GP),t=R(GT);return{p,t}};
tp('a1-gustar','gustar und ähnliche Verben',`<p>Bei <b>gustar</b> ist die Sache das Subjekt, die Person steht als indirektes Objekt davor:</p>
<p><i>Me gusta el café.</i> (Mir gefällt der Kaffee.) <i>Me gustan los perros.</i> (Mir gefallen die Hunde.)</p>
<ul><li>Pronomen: <b>me, te, le, nos, os, les</b>.</li>
<li>Verb: <b>gusta</b> bei Singular und Infinitiv, <b>gustan</b> bei Plural.</li>
<li>Zur Betonung oder Klarheit: <i>A mí me gusta, A Pedro le gusta, A mis padres les gusta</i>.</li>
<li>Genauso: <i>encantar, interesar, molestar, fascinar, aburrir, doler</i> (<i>Me duele la cabeza, me duelen los pies</i>).</li>
<li>Zustimmung: <i>A mí también</i> / <i>A mí tampoco</i>. Widerspruch: <i>A mí sí</i> / <i>A mí no</i>.</li></ul>`,[
 {t:'gusta oder gustan?',d:'Setze gusta oder gustan ein.',g:()=>{const{p,t}=gx();return{q:`${p[1]} ${p[2]} ___ ${t[0]}.`,a:gf('gustar',+t[1]),h:t[2]}}},
 {t:'Das Pronomen',d:'me, te, le, nos, os, les',g:()=>{const{p,t}=gx();return{q:`${p[1]} ___ ${gf('gustar',+t[1])} ${t[0]}.`,a:p[2],h:p[0]||'Pronomen'}}},
 {t:'Pronomen + Verb',d:'Schreibe Pronomen und Verb (z. B. "me gustan").',g:()=>{const{p,t}=gx();if(!p[0])return null;return{q:`(${p[0]}) ___ ${t[0]}.`,a:`${p[2]} ${gf('gustar',+t[1])}`,h:t[2]}}},
 {t:'encantar, interesar, molestar …',d:'Pronomen + Verb in der richtigen Form.',g:()=>{const{p,t}=gx();const v=R(GV);return{q:`${p[1]} ___ ${t[0]}.`,a:`${p[2]} ${gf(v[0],+t[1])}`,h:v[0]}}},
 {t:'doler',d:'Was tut weh? Schreibe Pronomen + duele/duelen.',g:()=>{const p=R(GP),b=R(BODY);return{q:`${p[1]} ___ ${b[0]}.`,a:`${p[2]} ${gf('doler',+b[1])}`,h:b[2]}}},
 {t:'también, tampoco, sí, no',d:'Reagiere: gleiche Meinung (también/tampoco) oder andere (sí/no).',g:()=>{const t=R(GT);const neg=Math.random()<.5,same=Math.random()<.5;const v=gf('gustar',+t[1]);const a=same?(neg?'tampoco':'también'):(neg?'sí':'no');return{q:`${neg?'No me':'Me'} ${v} ${t[0]}. – A mí ___.`,a,h:same?'ich auch so':'ich anders'}}},
 {t:'a mí, a ti, a él …',d:'Setze die Betonung "a + Pronomen" ein (z. B. "A mí").',g:()=>{const p=R(GP.filter(x=>x[0]));const t=R(GT);return{q:`___ ${p[2]} ${gf('gustar',+t[1])} ${t[0]}.`,a:p[1],h:p[0]}}},
 {t:'Fehler verbessern',d:'Das Verb in [Klammern] ist falsch.',g:()=>{const{p,t}=gx();const v=R(GV)[0];const a=gf(v,+t[1]),w=gf(v,!+t[1]);return{q:`${p[1]} ${p[2]} [${w}] ${t[0]} → richtig: ___`,a,h:v}}},
 {t:'Mit Infinitiv',d:'Pronomen + gusta (immer Singular beim Infinitiv).',g:()=>{const p=R(GP);const v=R(G.POOL.all);const vb=R(GV);return{q:`${p[1]} ___ ${v.i} ${v.c}.`,a:`${p[2]} ${gf(vb[0],0)}`,h:vb[0]}}},
 {t:'Gemischte Übung',d:'Alles zu gustar & Co.',g:()=>null}]);
{const T=G.TOPICS[G.TOPICS.length-1];T.sets[9].g=G.any(...T.sets.slice(0,9).map(s=>s.g))}

/* 15 Verneinung */
const NEGW=G.lines(`No veo a ___ en la calle. | nadie | niemanden
No quiero ___, gracias. | nada | nichts
No ___ voy al gimnasio. | nunca | nie
___ llama por teléfono. | Nadie | niemand
___ como carne. | Nunca | nie
No hay ___ en la nevera. | nada | nichts
No conozco a ___ aquí. | nadie | niemanden
No tengo ___ libro de español. | ningún | kein (m)
No tengo ___ idea. | ninguna | keine (f)
No hay ___ problema. | ningún | kein (m)
¿Tienes amigos aquí? – No, ___. | ninguno | keinen
No me gusta el café. – A mí ___. | tampoco | auch nicht
Yo ___ hablo francés. – Ni yo. | no | nicht
{Pedro|Ana} no come carne ___ pescado. | ni | noch
No bebo ___ café ni té. | ni | weder
___ {Pedro|Ana} ni {Lucía|Carlos} vienen. | Ni | weder
¿Quieres algo más? – No, ___ más. | nada | nichts
No vamos ___ al cine. | nunca | nie
No hay ___ tienda abierta. | ninguna | keine (f)
No hay ___ en casa. | nadie | niemand
Ellos ___ vienen a la fiesta. | no | nicht
No tengo ___ hermano. | ningún | keinen (m)
No he visto ___ película de ese director. | ninguna | keinen (f)
___ de mis amigos habla alemán. | Ninguno | keiner
No sé ___ de matemáticas. | nada | nichts
No me ayuda ___. | nadie | niemand
¿Has estado en México? – No, ___. | nunca | nie
Yo no fumo. – Yo ___. | tampoco | auch nicht
No ___ gusta el fútbol. | me | mir
No vengo porque no tengo ___ tiempo. | – | kein Artikel nötig: schreibe –
Todavía ___ he terminado. | no | noch nicht
No ___ nada. (ich verstehe) | entiendo | entender
¿No vienes? – ___, no puedo. | No | nein
No es rojo, ___ azul. | sino | sondern`);
const OPP=[['siempre','nunca'],['algo','nada'],['alguien','nadie'],['también','tampoco'],['algún','ningún'],['alguna','ninguna']];
const OPPS=G.lines(`{Siempre|También} {1:como carne|bebo café|voy en bici} → ___ {1:como carne|bebo café|voy en bici}. | {Nunca|Tampoco} | Gegenteil
Quiero algo. → No quiero ___. | nada | Gegenteil
Hay alguien en casa. → No hay ___ en casa. | nadie | Gegenteil
Tengo algún problema. → No tengo ___ problema. | ningún | Gegenteil
Tengo alguna pregunta. → No tengo ___ pregunta. | ninguna | Gegenteil
Siempre {llego tarde|estudio por la noche|ceno en casa}. → ___ {llego tarde|estudio por la noche|ceno en casa}. | Nunca | Gegenteil
Alguien {llama|canta|grita}. → ___ {llama|canta|grita}. | Nadie | Gegenteil
Yo también {trabajo|voy|leo}. → Yo ___ {trabajo|voy|leo}. | tampoco | Gegenteil
Veo algo. → No veo ___. | nada | Gegenteil
Conozco a alguien aquí. → No conozco a ___ aquí. | nadie | Gegenteil
Siempre {me levanto|me ducho|me acuesto} {temprano|tarde}. → ___ me {levanto|ducho|acuesto} {temprano|tarde}. | Nunca | Gegenteil
{Pedro|Ana} come algo. → {Pedro|Ana} no come ___. | nada | Gegenteil
{Ellos|Mis amigos} siempre vienen. → {Ellos|Mis amigos} no vienen ___. | nunca | Gegenteil
Algún amigo viene. → ___ amigo viene. | Ningún | Gegenteil`);
tp('a1-neg','Verneinung',`<ul><li><b>no</b> steht direkt vor dem Verb (und vor Objektpronomen): <i>No hablo alemán. No me gusta.</i></li>
<li>Doppelte Verneinung ist normal: <i>No veo nada. No viene nadie. No voy nunca.</i></li>
<li>Steht das Negationswort vor dem Verb, fällt <i>no</i> weg: <i>Nadie viene. Nunca voy.</i></li>
<li><b>ninguno</b> richtet sich nach dem Nomen und wird vor männlichem Singular zu <b>ningún</b>: <i>ningún libro, ninguna idea</i>.</li>
<li>Gegensatzpaare: <i>algo – nada, alguien – nadie, siempre – nunca, también – tampoco, alguno – ninguno</i>. <i>ni … ni</i> = weder … noch.</li></ul>`,[
 {t:'no + Verb',d:'Schreibe "no" + konjugiertes Verb.',g:()=>{const v=R(G.POOL.all);const[p,s]=G.subj();return{q:fin(`${s} ___ ${v.c}.`),a:'no '+G.conj('pres',v.i,p),h:v.i+' (verneint)'}}},
 {t:'nada, nadie, nunca …',d:'Setze das passende Negationswort ein.',g:G.bt(NEGW.join('\n'))},
 {t:'ningún, ninguna',d:'Setze ningún/ninguna/ningunos ein.',g:()=>{const n=N();return{q:fin(`No ${R(['tengo','hay','veo','necesito','conozco'])} ___ ${n.w}.`),a:n.g==='m'?'ningún':'ninguna',h:n.de}}},
 {t:'Gegenteil bilden',d:'Verneine den Satz.',g:G.bt(OPPS.join('\n'))},
 {t:'Verneinung mit Pronomen',d:'no + Pronomen + Verb (z. B. "no me levanto").',g:()=>{const v=R(G.POOL.refl);const[p,s]=G.subj();return{q:fin(`${s} ___ ${v.c}.`),a:'no '+G.conj('pres',v.i,p),h:v.i+' (verneint)'}}},
 {t:'Nunca am Satzanfang',d:'Ohne "no": Nunca/Nadie + Verb.',g:()=>{const v=R(G.POOL.all);const[p,s]=G.subj();return{q:fin(`Nunca ${s} ___ ${v.c}.`),a:G.conj('pres',v.i,p),h:v.i}}},
 {t:'Verneinte Fragen',d:'Verneinte Frage: ¿No … ?',g:()=>{const v=R(G.POOL.all);const[p,s]=G.subj();return{q:fin(`¿No ___ ${s} ${v.c}?`),a:G.conj('pres',v.i,p),h:v.i}}},
 {t:'tampoco und también',d:'Reagiere mit también, tampoco, sí oder no.',g:()=>{const v=R(G.POOL.all);const neg=Math.random()<.5,same=Math.random()<.5;return{q:`${neg?'No ':''}${G.conj('pres',v.i,0)} ${v.c}. – Yo ___.`,a:same?(neg?'tampoco':'también'):(neg?'sí':'no'),h:same?'gleich':'anders'}}},
 {t:'Verneinung mit gustar',d:'no + Pronomen + gusta(n).',g:()=>{const p=R(GP),t=R(GT);return{q:`${p[1]} ___ ${t[0]}.`,a:`no ${p[2]} ${gf('gustar',+t[1])}`,h:'nicht gefallen'}}},
 {t:'Gemischte Übung',d:'Alles zur Verneinung.',g:()=>null}]);
{const T=G.TOPICS[G.TOPICS.length-1];T.sets[9].g=G.any(...T.sets.slice(0,9).map(s=>s.g))}

/* 16 Präpositionen */
const PB=G.lines(`Voy ___ {Madrid|la playa|casa de Ana}. | a | Richtung | ae
Estoy ___ {Madrid|la playa|casa}. | en | Ort | ae
Vivimos ___ un piso pequeño. | en | Ort | ae
Llegamos ___ {Sevilla|la estación|casa} a las diez. | a | Ziel | ae
El libro está ___ la mesa. | en | auf/in | ae
Viajamos ___ {México|Perú|Italia} en verano. | a | Ziel | ae
{Pedro|Ana} trabaja ___ un banco. | en | Ort | ae
Subo ___ la montaña. | a | Richtung | ae
Entramos ___ el museo. | en | hinein (entrar en) | ae
Voy ___ trabajar. | a | Zweck nach ir | ae
Soy ___ {Alemania|Suiza|Austria}. | de | Herkunft | d
El coche ___ mi padre es rojo. | de | Besitz | d
Es una mesa ___ madera. | de | Material | d
Un vaso ___ agua, por favor. | de | Inhalt | d
La clase ___ español es los lunes. | de | Art | d
Vengo ___ la oficina. | de | woher | d
Trabajo ___ nueve a cinco. | de | von … bis | d
Es el libro ___ {Ana|Pedro}. | de | Besitz | d
Una camisa ___ algodón. | de | Material | d
Salgo ___ casa a las ocho. | de | woher | d
Tomo café ___ leche. | con | mit | cs
Quiero un té ___ azúcar. | sin | ohne | cs
Voy al cine ___ mis amigos. | con | mit | cs
No puedo vivir ___ música. | sin | ohne | cs
Un bocadillo ___ jamón, por favor. | de | aus/mit (Füllung) | d
Hablo ___ mi madre por teléfono. | con | mit | cs
Una habitación ___ baño. | con | mit | cs
Agua ___ gas, por favor. | sin | ohne (stilles Wasser) | cs
{Ana|Pedro} sale ___ paraguas. | sin | ohne | cs
Escribo ___ un bolígrafo azul. | con | mit (Werkzeug) | cs
Este regalo es ___ ti. | para | für | pp
Estudio ___ aprobar el examen. | para | um zu | pp
Gracias ___ tu ayuda. | por | für (Dank) | pp
Paseo ___ el parque. | por | durch | pp
El tren ___ {Madrid|Sevilla} sale a las tres. | para | nach (Richtung) | pp
Te llamo ___ la tarde. | por | am (Tageszeit) | pp
Trabajo ___ la mañana. | por | am (Tageszeit) | pp
Necesito el informe ___ el lunes. | para | bis (Frist) | pp
Lo compro ___ diez euros. | por | für (Preis) | pp
Hablamos ___ teléfono. | por | per | pp
___ mí, el café es mejor. | Para | für mich (Meinung) | pp
Voy a la farmacia ___ comprar aspirinas. | para | um zu | pp
Veo ___ mi abuela los domingos. | a | a personal (Person als Objekt) | ap
Busco ___ mi hermano. | a | a personal | ap
Llamo ___ {Pedro|Ana|mi jefe}. | a | a personal | ap
Conozco ___ tu profesora. | a | a personal | ap
Visitamos ___ nuestros abuelos. | a | a personal | ap
Espero ___ {Lucía|Carlos} en la parada. | a | a personal | ap
Ayudo ___ mi vecina. | a | a personal | ap
Quiero mucho ___ mis padres. | a | a personal | ap
Veo ___ televisión. | la | kein a bei Sachen: Artikel! | ap
Busco ___ llaves. | mis | kein a bei Sachen | ap
Voy ___ pie. | a | zu Fuß | t
Voy ___ coche. | en | mit dem Auto | t
Viajamos ___ tren. | en | mit dem Zug | t
Vamos ___ avión. | en | mit dem Flugzeug | t
Voy al trabajo ___ bici. | en | mit dem Fahrrad | t
Va ___ caballo. | a | zu Pferd | t
Vamos ___ metro. | en | mit der U-Bahn | t
Llega ___ autobús. | en | mit dem Bus | t
Pienso ___ ti. | en | an (pensar en) | v
Sueño ___ un viaje a Cuba. | con | von (soñar con) | v
Empiezo ___ estudiar. | a | anfangen zu (empezar a) | v
Aprendo ___ cocinar. | a | lernen zu | v
Termino ___ trabajar a las seis. | de | aufhören (terminar de) | v
Me acuerdo ___ ti. | de | sich erinnern an | v
Hablamos ___ política. | de | über | v
Quedo ___ Ana a las ocho. | con | sich treffen mit | v
Juego ___ fútbol. | al | jugar a + el | v
Dependo ___ mis padres. | de | abhängen von | v`);
const PBy=c=>PB.filter(l=>c.split(',').includes(l.split(' | ')[3])).join('\n');

const CITY=['Madrid','Sevilla','Lima','Bogotá','Roma','París','Berlín','Londres','México','Valencia'];
const PLA=G.lines(`la playa\nel centro\nla oficina\nel museo\nla universidad\nel hospital\nla estación\nel parque\nla biblioteca\nel mercado\ncasa\nel cine\nla montaña\nel restaurante`);
const MOT=[['ir','a'],['viajar','a'],['llegar','a'],['volver','a'],['subir','a'],['bajar','a'],['vivir','en'],['trabajar','en'],['estar','en'],['quedarse','en'],['comer','en'],['dormir','en'],['entrar','en']];
const GAE=()=>{const m=R(MOT);const[p,s]=G.subj();let pl=Math.random()<.35?R(CITY):R(PLA);let pre=m[1];let ph=pl;if(pre==='a'&&/^el /.test(pl)){return{q:fin(`${s} ${G.conj('pres',m[0],p)} ___ ${pl.slice(3)}.`),a:'al',h:'a + el'}}return{q:fin(`${s} ${G.conj('pres',m[0],p)} ___ ${pl}.`),a:pre,h:m[0]==='entrar'?'entrar en':pre==='a'?'Richtung/Ziel':'Ort'}};
const GDE=()=>G.bt(`Soy ___ {Alemania|Suiza|Austria|{C}}. | de | Herkunft
{Pedro|Ana|Mi profesor|Mi vecina} es ___ {C}. | de | Herkunft
Es una {mesa|silla|puerta|caja} ___ {madera|metal|plástico|cristal}. | de | Material
Es una {camisa|chaqueta|bufanda|falda} ___ {algodón|lana|seda|cuero}. | de | Material
{El coche|La casa|El perro|El móvil|La bici} ___ {Pedro|Ana|mi padre|mi abuela|Carlos} es {nuevo|bonito|grande|viejo}. | de | Besitz
Un {vaso|litro|poco} ___ {agua|vino|leche|zumo}, por favor. | de | Inhalt/Menge
Una {taza|botella|lata} ___ {café|té|agua|cerveza|leche}. | de | Inhalt
{La clase|El libro|El profesor|El examen} ___ {español|historia|matemáticas|música|física} es {difícil|interesante|aburrido}. | de | Art/Fach
Trabajo ___ {nueve|ocho|diez} a {cinco|seis|siete}. | de | von … bis
{Vengo|Salgo|Vuelvo} ___ {la oficina|la escuela|casa|la playa}. | de | woher
Un bocadillo ___ {jamón|queso|tortilla|atún}. | de | Füllung
La ciudad ___ {mis padres|mi novia|mi infancia} es bonita. | de | Zugehörigkeit`)();
const GCS=()=>{const x=R([['Café','leche','Milch'],['Té','azúcar','Zucker'],['Agua','gas','Kohlensäure'],['Un bocadillo','tomate','Tomate'],['Una habitación','baño','Bad'],['Una pizza','champiñones','Pilzen'],['Un piso','terraza','Terrasse'],['Una casa','jardín','Garten'],['Pasta','salsa','Soße'],['Un café','hielo','Eis'],['Una ensalada','cebolla','Zwiebel'],['Un coche','aire acondicionado','Klimaanlage']]);const c=Math.random()<.5;if(Math.random()<.35){const pp=R(['mis amigos','mi hermana','mi perro','mis padres','paraguas','dinero','gafas','prisa']);const v=R(['Voy al cine','Salgo','Viajo','Paseo','Vivo']);return{q:`${v} ___ ${pp}.`,a:c?'con':'sin',h:c?'mit':'ohne'}}return{q:`${x[0]} ___ ${x[1]}, por favor.`,a:c?'con':'sin',h:(c?'mit ':'ohne ')+x[2]}};
const GPP=G.bt(`Este {regalo|libro|pastel|café} es ___ {ti|mi madre|Ana|los niños}. | para | für (Empfänger)
{Estudio|Trabajo|Ahorro} ___ {aprobar el examen|ganar dinero|viajar a México|comprar un coche}. | para | um zu
Gracias ___ {tu ayuda|el regalo|todo|la invitación|venir}. | por | Dank
{Paseo|Corro|Camino|Voy} ___ el {parque|centro|bosque}. | por | durch
El {tren|avión|autobús} ___ {Madrid|Sevilla|Lima|Roma} sale a las {tres|ocho|diez}. | para | nach (Ziel)
Te llamo ___ la {mañana|tarde|noche}. | por | Tageszeit
Necesito el informe ___ el {lunes|martes|viernes}. | para | bis (Frist)
Lo compro ___ {diez|veinte|cincuenta|cien} euros. | por | Preis
Hablamos ___ {teléfono|correo|Skype}. | por | per
___ {mí|ti|él|nosotros}, el café es mejor. | Para | Meinung
Voy a la {farmacia|panadería|tienda} ___ comprar {aspirinas|pan|leche}. | para | um zu
No salgo ___ la lluvia. | por | wegen
Trabajo ___ una empresa {alemana|española|grande}. | para | für (Arbeitgeber)
Te cambio mi {libro|bici|móvil} ___ tu {libro|bici|móvil}. | por | gegen (Tausch)
Estoy aquí ___ {dos semanas|un mes|unos días}. | por | Zeitraum (oder: durante)
{La tarea|El pastel|La cena} es ___ mañana. | para | Frist/Zeitpunkt
Lo hago ___ ti. | por | dir zuliebe
Pasamos ___ {Madrid|Toledo|Burgos} en el viaje. | por | über (Durchreise)`);
const GAP=()=>{const v=R(['veo','busco','llamo','conozco','visito','espero','ayudo','quiero','escucho','miro']);const per=Math.random()<.55;if(per){const pp=R(['mi abuela','Pedro','Ana','mi hermano','los vecinos','mis amigos','la profesora','mi jefe','el médico','mis padres','tu hermana']);return{q:`${cap(v)} ___ ${pp}.`,a:'a',h:'Person: a'}}const th=R(['la televisión','mi coche','las llaves','un piso','el autobús','la radio','la casa','una película','el museo','mi móvil','un regalo','la música']);return{q:`${cap(v)} ___ ${th}.`,a:'–',h:'Sache: kein a (schreibe –)'}};
const GTR=()=>{const s=G.sg();const m=R([['coche','en'],['tren','en'],['avión','en'],['bici','en'],['metro','en'],['autobús','en'],['barco','en'],['taxi','en'],['moto','en'],['pie','a'],['caballo','a']]);const d=R(['al trabajo','a la playa','a la universidad','a casa','al centro','a Madrid','al colegio']);return{q:fin(`${s[1]} ${G.conj('pres','ir',s[0])} ${d} ___ ${m[0]}.`),a:m[1],h:'Verkehrsmittel'}};
const GVP=G.bt(`Pienso ___ {ti|mis padres|el examen|las vacaciones}. | en | pensar en
Sueño ___ {un viaje a Cuba|una casa grande|ser famoso|ti}. | con | soñar con
{Empiezo|Empezamos|Empiezan} ___ {estudiar|trabajar|cocinar|leer}. | a | empezar a
{Aprendo|Aprende|Aprendemos} ___ {cocinar|nadar|bailar|conducir}. | a | aprender a
{Termino|Terminamos|Terminan} ___ {trabajar|comer|estudiar} a las {seis|ocho}. | de | terminar de
Me acuerdo ___ {ti|mi infancia|ese día|tu nombre}. | de | acordarse de
Hablamos ___ {política|fútbol|música|nuestros planes}. | de | hablar de
{Quedo|Quedamos} ___ {Ana|mis amigos|Pedro} a las {ocho|nueve}. | con | quedar con
{Juego|Jugamos|Juegan} ___ fútbol. | al | jugar a + el
{Juego|Jugamos} ___ cartas. | a las | jugar a + las
Dependo ___ {mis padres|ti|el tiempo}. | de | depender de
{Llego|Llegamos} ___ casa tarde. | a | llegar a
Me caso ___ {Pedro|Ana|mi novio|mi novia}. | con | casarse con
Ayudo a mi madre ___ cocinar. | a | ayudar a
Vuelvo ___ {llamar|intentarlo|escribir} mañana. | a | volver a (wieder)
Trato ___ {ayudar|entender|llegar puntual}. | de | tratar de (versuchen)
Me enamoro ___ {ella|él|la ciudad}. | de | enamorarse de
Confío ___ {ti|mis amigos|el médico}. | en | confiar en
Me río ___ {sus chistes|la película|todo}. | de | reírse de
Insisto ___ pagar yo. | en | insistir en`);
tp('a1-prep','Präpositionen: a, de, en, con, sin, para, por',`<ul><li><b>a</b>: Richtung/Ziel (<i>voy a Madrid</i>), Uhrzeit (<i>a las tres</i>), vor Personen als Objekt (<i>veo a Ana</i>).</li>
<li><b>en</b>: Ort (<i>estoy en casa</i>), Verkehrsmittel (<i>en tren</i>; aber <i>a pie</i>), Monate und Jahre (<i>en mayo</i>).</li>
<li><b>de</b>: Herkunft, Besitz, Material, von … bis (<i>de nueve a cinco</i>).</li>
<li><b>con / sin</b>: mit / ohne. <i>conmigo, contigo</i>.</li>
<li><b>para</b>: für (Empfänger), um zu, Richtung, Frist. <b>por</b>: durch, wegen, Dank, Preis, per, Tageszeit (<i>por la mañana</i>).</li>
<li><b>a + el = al, de + el = del</b>.</li></ul>`,[
 {t:'a oder en?',d:'Richtung (a) oder Ort (en)? Achtung: a + el = al.',g:GAE},
 {t:'de',d:'Herkunft, Besitz, Material, Inhalt.',g:GDE},
 {t:'con oder sin?',d:'mit oder ohne? Der Hinweis sagt es dir.',g:GCS},
 {t:'para oder por?',d:'Die Grundbedeutungen von para und por.',g:GPP},
 {t:'a vor Personen',d:'Persönliches a vor Personen. Bei Sachen kein a: dann schreibe –.',g:GAP},
 {t:'Verkehrsmittel',d:'en coche, a pie …',g:GTR},
 {t:'Verben mit Präposition',d:'pensar en, soñar con, empezar a …',g:GVP},
 {t:'al und del',d:'a/de + Artikel zusammenziehen.',g:()=>{const pl=R(G.lines(`cine|m\nmercado|m\nbanco|m\nmédico|m\naeropuerto|m\nmuseo|m\nparque|m\ncolegio|m\ntrabajo|m\nplaya|f\nestación|f\nfarmacia|f\nescuela|f\nuniversidad|f\noficina|f\npiscina|f`)).split('|');const v=R([['Voy','a'],['Vamos','a'],['Llegamos','a'],['Vengo','de'],['Salimos','de'],['Volvéis','de'],['Te espero delante','de'],['Vivo cerca','de'],['Estamos lejos','de']]);return{q:`${v[0]} ___ ${pl[0]}.`,a:v[1]==='a'?(pl[1]==='m'?'al':'a la'):(pl[1]==='m'?'del':'de la'),h:v[1]+' + Artikel'}}},
 {t:'Zeit: a, en, por, de',d:'a las tres, en mayo, por la mañana, de noche',g:()=>{const k=RN(0,4);if(k===0){const h=RN(2,11);return{q:`La clase empieza ___ las ${G.num(h)}.`,a:'a',h:'Uhrzeit'}}if(k===1){return{q:`Mi cumpleaños es ___ ${R(G.MESES)[0]}.`,a:'en',h:'Monat'}}if(k===2){return{q:`${R(['Estudio','Trabajo','Corro','Leo','Salgo'])} ___ la ${R(['mañana','tarde','noche'])}.`,a:'por',h:'Tageszeit'}}if(k===3){return{q:`Son las ${G.num(RN(2,11))} ___ la ${R(['mañana','tarde','noche'])}.`,a:'de',h:'Uhrzeit + Tageszeit'}}return{q:`Nací ___ ${RN(1950,2010)}.`,a:'en',h:'Jahr'}}},
 {t:'Gemischte Übung',d:'Alle Präpositionen.',g:G.any(GAE,GDE,GCS,GPP,GAP,GTR,GVP,G.bt(PB.join('\n')))}]);

/* 17 Orts- und Zeitangaben */
const POS=[['debajo de','unter'],['encima de','auf'],['delante de','vor'],['detrás de','hinter'],['al lado de','neben'],['cerca de','nahe bei'],['lejos de','weit weg von'],['enfrente de','gegenüber von'],['dentro de','in (drinnen)'],['fuera de','außerhalb von'],['a la derecha de','rechts von'],['a la izquierda de','links von'],['entre','zwischen'],['alrededor de','um … herum']];
const OBJ=['El gato','La pelota','El perro','Mi bolso','Las llaves','El coche','La bici','Los zapatos','El niño','La lámpara'];
const REF=G.lines(`mesa|f
sofá|m
cama|f
árbol|m
coche|m
puerta|f
casa|f
banco|m
ventana|f
armario|m
silla|f
supermercado|m
parque|m
estación|f`).map(l=>l.split('|'));
const posPhr=(prep,r)=>{let art=r[1]==='m'?'el':'la';if(prep==='entre')return null;if(/de$/.test(prep)&&art==='el')return prep.replace(/de$/,'del')+' '+r[0];return prep+' '+art+' '+r[0]};
const hora=(h,m)=>{let H=h,M=m,menos=false;if(m>30){H=h%12+1;M=60-m;menos=true}const hh=H%12||12;const art=hh===1?'la':'las';const w=hh===1?'una':G.num(hh);let tail='';if(M===0)tail='';else if(M===15)tail=menos?' menos cuarto':' y cuarto';else if(M===30)tail=' y media';else tail=(menos?' menos ':' y ')+G.num(M);return{art,txt:`${art} ${w}${tail}`,one:hh===1}};
const horaD=(h,m)=>{const hh=h%12||12;const w=hh===1?'una':G.num(hh);return`${hh===1?'la':'las'} ${w}${m?' y '+G.num(m):''}`};
const FREQ=G.lines(`(immer) ___ desayuno en casa. | Siempre
(nie) ___ voy al gimnasio. | Nunca
(manchmal) ___ ceno fuera. | A veces
(oft) ___ leo en el tren. | A menudo
(jeden Tag) Estudio español ___. | todos los días
(einmal pro Woche) Voy al mercado ___. | una vez a la semana
(zweimal im Monat) Visito a mis abuelos ___. | dos veces al mes
(fast nie) ___ como carne. | Casi nunca
(normalerweise) ___ me levanto a las siete. | Normalmente
(jeden Montag) ___ tengo clase de inglés. | Los lunes
(jedes Wochenende) Salgo con amigos ___. | todos los fines de semana
(jedes Jahr) Viajamos a España ___. | todos los años
(dreimal am Tag) Me lavo los dientes ___. | tres veces al día
(fast immer) ___ llego puntual. | Casi siempre
(selten) ___ veo la tele. | Pocas veces
(jeden Morgen) Corro ___. | todas las mañanas
(jeden Abend) Leo ___. | todas las noches
(von Zeit zu Zeit) Voy al teatro ___. | de vez en cuando
(einmal im Jahr) Voy al médico ___. | una vez al año
(sonntags) ___ comemos con la familia. | Los domingos`);
const TW=G.lines(`(vor) Me lavo las manos ___ comer. | antes de
(nach) ___ la clase, tomamos un café. | Después de
(seit) Vivo aquí ___ 2015. | desde
(bis) Trabajo ___ las seis. | hasta
(vor … Jahren) Llegué ___ dos años. | hace
(seit … ) Estudio español ___ hace un año. | desde
(von … bis) Abierto ___ lunes a viernes. | de
(während) No hablo ___ la película. | durante
(in … Tagen) Vuelvo ___ tres días. | dentro de
(jetzt) ___ no tengo tiempo. | Ahora
(später) Te llamo ___. | luego/más tarde
(bald) Nos vemos ___. | pronto
(gestern) ___ fui al cine. | Ayer
(morgen) ___ trabajo. | Mañana
(heute) ___ es lunes. | Hoy
(übermorgen) Llegan ___. | pasado mañana
(vorgestern) Llegaron ___. | anteayer
(früh) Me levanto ___. | temprano
(spät) Me acuesto ___. | tarde
(schon) ___ son las diez. | Ya
(noch) ___ no he comido. | Todavía/Aún
(nachher) Lo hago ___. | después/luego
(vorher) ___ tengo que llamar a Ana. | Antes
(bis morgen) ¡___! | Hasta mañana
(nach dem Essen) Duermo la siesta ___ comer. | después de
(vor dem Schlafen) Leo ___ dormir. | antes de
(um Mitternacht) Volvemos ___. | a medianoche
(mittags) Comemos ___. | al mediodía
(am Wochenende) ___ descanso. | El fin de semana
(nächste Woche) Empiezo ___. | la semana que viene/la próxima semana`);
const DIRS=G.lines(`(geradeaus) {Siga|Vaya|Sigue} ___ hasta {la plaza|el semáforo|el puente|la iglesia}. | todo recto
(rechts) {Gire|Gira} a la ___ en la {primera|segunda|tercera} calle. | derecha
(links) {La farmacia|El banco|El hotel|La parada} está a la ___. | izquierda
(hier) El baño está ___. | aquí
(dort) El museo está ___, al final de la calle. | allí
(nah) {El hotel|La playa|El metro|Mi casa} está ___. | cerca
(weit) {La playa|El aeropuerto|El estadio} está muy ___. | lejos
(an der Ecke) {El banco|El bar|La tienda} está en la ___. | esquina
(oben) Mi habitación está ___. | arriba
(unten) La cocina está ___. | abajo
(gegenüber) El parque está ___ del hotel. | enfrente
(draußen) Los niños juegan ___. | fuera
(drinnen) Hace frío, mejor estamos ___. | dentro
(zurück) Vuelve ___ y gira a la derecha. | atrás
(bis zur Ampel) Siga ___ el semáforo. | hasta
(die zweite Straße) Tome la ___ calle a la izquierda. | segunda
(die erste Straße) Gire en la ___ calle. | primera
(überqueren) ___ la plaza. | Cruce
(neben) La tienda está al ___ del bar. | lado
(in der Mitte) La fuente está en el ___ de la plaza. | centro`);
tp('a1-ortzeit','Orts- und Zeitangaben',`<p><b>Ort:</b> <i>delante de, detrás de, al lado de, encima de, debajo de, cerca de, lejos de, enfrente de, entre, a la derecha/izquierda de</i>. Mit <i>el</i> wird <b>de + el = del</b>: <i>al lado del banco</i>.</p>
<p><b>Uhrzeit:</b> <i>Es la una. Son las tres y cuarto / y media / menos cuarto. Son las cinco y diez.</i> "Um" = <b>a</b>: <i>a las ocho</i>.</p>
<p><b>Datum:</b> <i>el tres de mayo</i>, Wochentage mit Artikel: <i>el lunes</i> (an diesem Montag), <i>los lunes</i> (montags). Monate und Jahre mit <i>en</i>.</p>
<p><b>Häufigkeit:</b> <i>siempre, a menudo, a veces, casi nunca, nunca, todos los días, una vez a la semana</i>.</p>`,[
 {t:'Wo ist das?',d:'Setze die Ortsangabe mit Artikel ein (z. B. "debajo de la mesa").',g:()=>{const p=R(POS),r=R(REF),o=R(OBJ);const ph=posPhr(p[0],r);if(!ph)return null;return{q:`${o} ${/^(Las|Los)/.test(o)?'están':'está'} ___.`,a:ph,h:`${p[1]} – ${r[0]}`}}},
 {t:'del oder de la?',d:'Setze nur "del" oder "de la" ein.',g:()=>{const p=R(POS.filter(x=>/de$/.test(x[0]))),r=R(REF),o=R(OBJ);return{q:`${o} ${/^(Las|Los)/.test(o)?'están':'está'} ${p[0].replace(/ de$/,'')} ___ ${r[0]}.`,a:r[1]==='m'?'del':'de la',h:p[1]}}},
 {t:'Wie spät ist es?',d:'Schreibe die Uhrzeit (z. B. "Son las tres y cuarto").',g:()=>{const h=RN(1,12),m=R([0,5,10,15,20,25,30,35,40,45,50,55]);const x=hora(h,m);const pre=x.one?'Es':'Son';const alt=m>30?[`${h===1?'Es':'Son'} ${horaD(h,m)}`]:[];return{q:`${h}:${String(m).padStart(2,'0')} → ___`,a:[`${pre} ${x.txt}`+(m===0?'':''),...(m===0?[`${pre} ${x.txt} en punto`]:[]),...alt].join('/'),h:'Uhrzeit'}}},
 {t:'Um wie viel Uhr?',d:'Schreibe "a la(s) …".',g:()=>{const h=RN(1,12),m=R([0,15,30,45,10,20]);const x=hora(h,m);return{q:`${R(['La película empieza','Quedamos','El tren sale','Como','Me levanto','La tienda abre'])} ___. (${h}:${String(m).padStart(2,'0')})`,a:`a ${x.txt}`,h:'a + Uhrzeit'}}},
 {t:'Wochentage',d:'el lunes (einmal) oder los lunes (jeden)?',g:()=>{const d=R(G.DIAS);const every=Math.random()<.5;return{q:`(${every?'jeden '+d[1]:'am '+d[1]+', einmal'}) ___ ${R(['voy al gimnasio','tengo clase','trabajo en casa','como con mis padres','juego al tenis'])}.`,a:fin(`${every?'los':'el'} ${d[0]}`),h:d[1]}}},
 {t:'Datum',d:'Schreibe das Datum (z. B. "el tres de mayo").',g:()=>{const d=RN(1,31),m=R(G.MESES);return{q:`${d}. ${m[1]} → ___`,a:`el ${G.num(d)} de ${m[0]}`+(d===1?`/el primero de ${m[0]}`:''),h:'Datum'}}},
 {t:'Häufigkeit',d:'Übersetze die Häufigkeitsangabe.',g:()=>{const f=R(FREQ).split(' | ');const de=f[0].match(/\((.*?)\)/)[1];const es=f[1];const act=R(['desayuno en casa','voy al gimnasio','ceno fuera','leo en el tren','estudio español','visito a mis abuelos','como carne','llego tarde','veo la tele','corro en el parque','llamo a mi madre','cocino','voy al cine','juego al tenis']);const start=/^[A-ZÁ]/.test(es);return{q:start?`(${de}) ___ ${act}.`:`(${de}) ${cap(act)} ___.`,a:start?es:es,h:'Häufigkeit'}}},
 {t:'vor, nach, seit, bis …',d:'Übersetze die Zeitangabe.',g:G.bt(TW.join('\n'),{raw:true})},
 {t:'Weg beschreiben',d:'Übersetze die Richtungsangabe.',g:G.bt(DIRS.join('\n'),{raw:true})},
 {t:'Gemischte Übung',d:'Ort und Zeit gemischt.',g:()=>null}]);
{const T=G.TOPICS[G.TOPICS.length-1];T.sets[9].g=G.any(...T.sets.slice(0,9).map(s=>s.g))}

/* 18 Zahlen und Mengen */
const QTY=G.lines(`eine Flasche|una botella de
ein Kilo|un kilo de
ein halbes Kilo|medio kilo de
ein Liter|un litro de
ein Dutzend|una docena de
eine Packung|un paquete de
eine Dose|una lata de
ein Glas|un vaso de
eine Tasse|una taza de
ein Stück|un trozo de
eine Scheibe|una loncha de
zwei Kilo|dos kilos de
hundert Gramm|cien gramos de
ein Becher|un yogur de
eine Tüte|una bolsa de`).map(l=>l.split('|'));
const FOOD=[['Wasser','agua'],['Milch','leche'],['Wein','vino'],['Tomaten','tomates'],['Äpfel','manzanas'],['Eier','huevos'],['Reis','arroz'],['Käse','queso'],['Schinken','jamón'],['Kaffee','café'],['Brot','pan'],['Kartoffeln','patatas'],['Zucker','azúcar'],['Bier','cerveza'],['Orangen','naranjas'],['Thunfisch','atún'],['Kekse','galletas']];
const MUCHO=[['viel','mucho'],['wenig','poco'],['zu viel','demasiado'],['genug','bastante'],['wie viel','cuánto']];
const muchoF=(b,g,p)=>{if(b==='bastante')return p?'bastantes':'bastante';return b.replace(/o$/,'')+(g==='f'?'a':'o')+(p?'s':'')};
const UNO=()=>{const n=Math.random()<.5?R(G.NOUNS):R(G.nounsPl());const k=R([1,21,31,41,51,61,71,81,91,101]);if(k===1){return{q:`___ ${n.w}`,a:n.g==='m'?'un':'una',h:'1'}}const p=G.plural(n.w);if(!p)return null;let w=G.num(k);w=n.g==='m'?w.replace(/uno$/,'ún').replace(/ y ún$/,' y un').replace(/veintiún$/,'veintiún'):w.replace(/uno$/,'una').replace(/veintiuna$/,'veintiuna');if(k===101)w=n.g==='m'?'ciento un':'ciento una';return{q:`${k} ${p} → ___ ${p}`,a:w,h:'Zahl + Nomen'}};
tp('a1-zahl','Zahlen und Mengen',`<ul><li>0–30 einzeln lernen: <i>uno, dos … quince, dieciséis … veintiuno, veintidós …</i></li>
<li>Ab 31 mit <b>y</b>: <i>treinta y uno, cuarenta y cinco</i>. Hunderter: <i>cien, ciento uno, doscientos, quinientos, setecientos, novecientos</i>. Tausend: <i>mil, dos mil</i>.</li>
<li><b>uno</b> wird vor männlichen Nomen zu <b>un</b>, vor weiblichen zu <b>una</b>: <i>veintiún libros, veintiuna casas</i>. Hunderter richten sich nach dem Genus: <i>doscientas personas</i>.</li>
<li>Ordnungszahlen: <i>primero, segundo, tercero, cuarto, quinto …</i>; <i>primer/tercer</i> vor männlichem Nomen.</li>
<li>Mengen: <i>un kilo de, una botella de, medio kilo de, una docena de</i>. <i>mucho/poco/demasiado</i> richten sich nach dem Nomen: <i>muchas gracias, pocos días</i>.</li></ul>`,[
 {t:'0 bis 30',d:'Schreibe die Zahl als Wort.',g:()=>{const n=RN(0,30);const t=R(['${n} → ___','Mi número es el ${n}: ___','(${n}) Calle Mayor, número ___','Página ${n}: página ___']);return{q:t.replace('${n}',n),a:G.num(n),h:'Zahl'}}},
 {t:'31 bis 100',d:'Schreibe die Zahl als Wort.',g:()=>{const n=RN(31,100);return{q:`${n} → ___`,a:G.num(n),h:'Zahl'}}},
 {t:'100 bis 1000',d:'Schreibe die Zahl als Wort.',g:()=>{const n=RN(100,1000);return{q:`${n} → ___`,a:G.num(n),h:'Zahl'}}},
 {t:'Große Zahlen und Jahre',d:'Schreibe die Zahl als Wort.',g:()=>{const n=Math.random()<.5?RN(1900,2030):RN(1001,99999);return{q:`${n} → ___`,a:G.num(n),h:n<2031&&n>1899?'Jahr':'Zahl'}}},
 {t:'Preise',d:'Schreibe den Preis (z. B. "tres euros con cincuenta").',g:()=>{const e=RN(1,99),c=R([0,10,20,25,50,75,90,95]);const ew=e===1?'un euro':`${G.num(e).replace(/uno$/,'ún').replace(/veintiún$/,'veintiún')} euros`;const a=c?`${ew} con ${G.num(c)}/${ew} ${G.num(c)}`:ew;return{q:`${e},${String(c).padStart(2,'0')} € → ___`,a,h:'Preis'}}},
 {t:'Ordnungszahlen',d:'Setze die Ordnungszahl ein (primer, segunda …).',g:()=>{const k=RN(1,10);const n=R(G.NOUNS);let w=G.ORD[k-1];if(n.g==='f')w=w.replace(/o$/,'a');else if(k===1||k===3)w=w.slice(0,-1);return{q:`el/la ${k}. ${n.w} → ${n.g==='m'?'el':'la'} ___ ${n.w}`,a:w,h:'Ordnungszahl'}}},
 {t:'Mengenangaben',d:'Übersetze die Menge (z. B. "una botella de agua").',g:()=>{const q=R(QTY),f=R(FOOD);return{q:`${q[0]} ${f[0]} → ___`,a:`${q[1]} ${f[1]}`,h:'Menge'}}},
 {t:'mucho, poco, demasiado …',d:'Passe an das Nomen an.',g:()=>{const m=R(MUCHO);const n=R(G.nounsPl());const p=Math.random()<.6;const w=p?G.plural(n.w):n.w;const f=muchoF(m[1],n.g,p);return{q:`${m[1]==='cuánto'?'¿':''}${m[1]==='cuánto'?'___':'Tengo ___'} ${w}${m[1]==='cuánto'?' tienes?':'.'}`,a:m[1]==='cuánto'?cap(f.replace(/^c/,'c')).replace('Cuant','Cuánt'):f,h:m[0]}}},
 {t:'un, una, veintiún …',d:'Schreibe die Zahl passend zum Nomen.',g:UNO},
 {t:'Alter und Rechnen',d:'Schreibe die Zahl als Wort.',g:()=>{if(Math.random()<.5){const n=RN(1,99);return{q:`(${n}) Tengo ___ años.`,a:G.num(n).replace(/uno$/,'un').replace(/veintiun$/,'veintiún'),h:'Alter'}}const a=RN(1,50),b=RN(1,50);const pl=Math.random()<.5;const r=pl?a+b:a*b>1000?null:a*b;if(r==null)return null;return{q:`${G.num(a)} ${pl?'más':'por'} ${G.num(b)} son ___`,a:G.num(r),h:pl?'+':'×'}}}]);

/* 19 ir a + Infinitiv */
const IRA=(p,inf)=>G.conj('pres','ir',p)+' a '+inf;
const iraGen=(o={})=>()=>{const v=R(o.pool||G.POOL.all);const[p,s]=G.subj();let a=IRA(p,v.i);if(/se$/.test(v.i)){const b=v.i.slice(0,-2);a=`${G.conj('pres','ir',p)} a ${G.attach(b,RP[p])}/${RP[p]} ${G.conj('pres','ir',p)} a ${b}`}
 const mk=o.mk?R(G.MK.fut)+' ':'';let q=o.ask?`¿${mk}___ ${s} ${v.c}?`:`${mk}${s} ${o.neg?'no ':''}___ ${v.c}.`;return{q:fin(q),a,h:v.i}};
tp('a1-ira','ir a + Infinitiv (nahe Zukunft)',`<p>Für Pläne und die nahe Zukunft: <b>ir</b> (konjugiert) + <b>a</b> + Infinitiv.</p>
<p><i>voy a comer, vas a comer, va a comer, vamos a comer, vais a comer, van a comer</i></p>
<ul><li>Typische Zeitangaben: <i>mañana, esta tarde, el fin de semana, la semana que viene, pronto</i>.</li>
<li>Reflexive Pronomen hinten dran oder davor: <i>Voy a ducharme / Me voy a duchar.</i></li>
<li>Verneint: <i>No voy a ir.</i></li></ul>`,[
 {t:'Formen von ir',d:'Setze nur die Form von ir ein.',g:()=>{const v=R(G.POOL.all);const[p,s]=G.subj();return{q:fin(`${s} ___ a ${v.i} ${v.c}.`),a:G.conj('pres','ir',p),h:'ir'}}},
 {t:'ir a + Infinitiv',d:'Schreibe die ganze Form (z. B. "voy a comer").',g:iraGen()},
 {t:'Mit Zeitangaben',d:'Schreibe ir a + Infinitiv.',g:iraGen({mk:true})},
 {t:'Verneinung',d:'Das "no" steht schon im Satz.',g:iraGen({neg:true})},
 {t:'Fragen',d:'Schreibe ir a + Infinitiv in der Frage.',g:iraGen({ask:true})},
 {t:'Reflexive Verben',d:'Beide Stellungen sind richtig: "voy a ducharme" oder "me voy a duchar".',g:iraGen({pool:G.POOL.refl})},
 {t:'Personenwechsel',d:'Bilde die Form für die neue Person.',g:()=>{const v=R(G.POOL.all);const a=G.subj(),b=G.subj();if(a[0]===b[0])return null;return{q:`${a[1]} ${IRA(a[0],v.i)} → ${b[1]} ___`,a:IRA(b[0],v.i),h:v.i}}},
 {t:'Präsens → Plan',d:'Mache aus dem Präsens einen Plan mit ir a.',g:()=>{const v=R(G.POOL.all);const[p,s]=G.subj();const mk=R(G.MK.fut);return{q:fin(`${mk} ${s} ${G.conj('pres',v.i,p)} ${v.c}. → ${mk} ${s} ___ ${v.c}.`),a:IRA(p,v.i),h:v.i}}},
 {t:'Deutscher Hinweis',d:'Übersetze das Verb und bilde ir a + Infinitiv.',g:()=>{const v=R(G.POOL.all);const[p,s]=G.subj();return{q:fin(`${R(G.MK.fut)} ${s} ___ ${v.c}.`),a:IRA(p,v.i),h:v.d.split('/')[0]+' (werden)'}}},
 {t:'ir a + Ort oder + Infinitiv',d:'Setze "a", "al" oder "a la" ein.',g:()=>{if(Math.random()<.5){const v=R(G.POOL.all);const[p,s]=G.subj();return{q:fin(`${s} ${G.conj('pres','ir',p)} ___ ${v.i} ${v.c}.`),a:'a',h:'+ Infinitiv'}}const pl=R(G.lines(`cine|m\nmercado|m\nparque|m\nmédico|m\nplaya|f\npiscina|f\nfiesta|f\nuniversidad|f`)).split('|');const[p,s]=G.subj();return{q:fin(`${s} ${G.conj('pres','ir',p)} ___ ${pl[0]}.`),a:pl[1]==='m'?'al':'a la',h:'+ Ort'}}}]);

/* 20 Grundkonjunktionen */
const YE=()=>{const a=R(['Pedro','Ana','padre','madre','agua','geografía','francés','sal','niños','hermanos']),b=R(['Isabel','Inés','hijo','Hilda','hielo','historia','inglés','hierro','Irene','Ignacio','Carlos','Marta','pan','arte','vino','hijas']);const ab=/^(h?i)(?!e)/i.test(b);return{q:`${a} ___ ${b}`,a:ab?'e':'y',h:'y / e'}};
const OU=()=>{const a=R(['siete','uno','plata','mujer','ayer','este','diez','agua','minutos','días']),b=R(['ocho','otro','oro','hombre','hoy','oeste','once','aceite','horas','semanas','tres','vino','mañana']);const ob=/^h?o/i.test(b);return{q:`${a} ___ ${b}`,a:ob?'u':'o',h:'o / u'}};
const CJ=G.lines(`Me gusta el café ___ no el té. | pero | aber
Tengo hambre ___ no tengo dinero. | pero | aber
Estudio mucho ___ quiero aprobar. | porque | weil
No voy a la fiesta ___ estoy cansado. | porque | weil
¿___ no vienes? – Porque no puedo. | Por qué | warum
___ llueve, me quedo en casa. | Si | wenn (Bedingung)
___ llego a casa, ceno. | Cuando | wenn/sobald (Zeit)
Creo ___ tienes razón. | que | dass
Dice ___ viene mañana. | que | dass
¿Quieres té ___ café? | o | oder
Compro pan, leche ___ huevos. | y | und
No es caro, ___ barato. | sino | sondern
No bebo café ___ té. | ni | noch
Es simpático ___ un poco tímido. | pero | aber
Llámame ___ tienes tiempo. | si | wenn/falls
Voy a la playa ___ hace sol. | cuando | wenn (immer wenn)
Me levanto temprano ___ trabajo a las siete. | porque | weil
No tengo coche, ___ voy en bici. | así que | also/deshalb
Hace frío, ___ me pongo el abrigo. | así que | also
Estoy cansado ___ feliz. | pero | aber
{Pedro|Ana} habla inglés ___ alemán. | y | und
¿Vienes hoy ___ mañana? | o | oder
No es mi hermano, ___ mi primo. | sino | sondern
Sé ___ es difícil. | que | dass
No sé ___ puedo venir. | si | ob
Pregunta ___ hay mesa libre. | si | ob
___ tengo tiempo, leo. | Cuando | wenn (Zeit)
Trabaja mucho ___ gana poco. | pero | aber
Vamos al cine ___ a cenar. | y | und
Me quedo en casa ___ estoy enfermo. | porque | weil
Quiero ir, ___ no puedo. | pero | aber
Espero ___ te guste. | que | dass
Tú cocinas ___ yo lavo los platos. | y | und
¿Prefieres ir en tren ___ en coche? | o | oder
También hablo francés. – Yo ___. | también | auch
No me gusta. – A mí ___. | tampoco | auch nicht
Ana ___ Pedro son amigos. | y | und
No como carne ___ pescado. | ni | noch`);
tp('a1-konj','Grundkonjunktionen',`<ul><li><b>y</b> (und) wird vor <i>i-/hi-</i> zu <b>e</b>: <i>padre e hijo, español e inglés</i>.</li>
<li><b>o</b> (oder) wird vor <i>o-/ho-</i> zu <b>u</b>: <i>siete u ocho, mujer u hombre</i>.</li>
<li><b>pero</b> = aber. <b>sino</b> = sondern (nach Verneinung).</li>
<li><b>porque</b> = weil (Antwort), <b>por qué</b> = warum (Frage).</li>
<li><b>si</b> = wenn/falls, ob. <b>cuando</b> = wenn (zeitlich), als. <b>que</b> = dass. <b>ni … ni</b> = weder … noch. <b>así que</b> = also, deshalb.</li></ul>`,[
 {t:'y oder e?',d:'Vor i-/hi- wird y zu e.',g:YE},
 {t:'o oder u?',d:'Vor o-/ho- wird o zu u.',g:OU},
 {t:'pero, sino',d:'aber oder sondern?',g:()=>{const A=[['caro','barato'],['rojo','azul'],['grande','pequeño'],['alemán','suizo'],['fácil','difícil'],['nuevo','viejo'],['mi hermano','mi primo'],['profesor','médico'],['el lunes','el martes'],['en Madrid','en Sevilla'],['verde','amarillo'],['mi coche','el coche de Ana'],['hoy','mañana'],['de Perú','de Chile'],['mi novia','mi hermana'],['un perro','un gato'],['para mí','para ti'],['a las tres','a las cuatro']];const x=R(A);const su=R(['Es','No es']);if(su==='No es')return{q:`${R(['','Creo que ','Mira, ','Perdona, '])}${'no es'} ${x[0]}, ___ ${x[1]}.`,a:'sino',h:'sondern'};const B=[['caro','bonito'],['pequeño','cómodo'],['simpático','un poco tímido'],['difícil','interesante'],['viejo','bonito'],['lejos','barato'],['tarde','quiero ir'],['bueno','muy caro'],['bonita','muy ruidosa'],['rápido','incómodo'],['joven','muy serio']];const y=R(B);const sb=R(['El piso','Mi coche','La ciudad','El curso','Mi jefe','El hotel','Este móvil']);return{q:`${sb} es ${y[0]}, ___ ${y[1]}.`,a:'pero',h:'aber'}}},
 {t:'porque oder por qué?',d:'weil oder warum?',g:()=>{const v=R(G.POOL.all);const[p,s]=G.subj();if(Math.random()<.5)return{q:fin(`¿___ ${G.conj('pres',v.i,p)} ${s} ${v.c}?`),a:'Por qué',h:'warum'};return{q:fin(`${s} ${G.conj('pres',v.i,p)} ${v.c} ___ ${R(['quiere','le gusta','es necesario','tiene tiempo'])}.`),a:'porque',h:'weil'}}},
 {t:'si oder cuando?',d:'Bedingung (si) oder Zeit (cuando)?',g:()=>{const c=Math.random()<.5;const x=c?R(['llego a casa','termino el trabajo','me levanto','salgo de clase','es verano']):R(['llueve','tengo tiempo','quieres','hace buen tiempo','no estás cansado']);const y=R(['te llamo','voy a la playa','leo un libro','cenamos juntos','salimos']);return{q:`___ ${x}, ${y}.`,a:c?'Cuando':'Si',h:c?'zeitlich':'Bedingung'}}},
 {t:'que (dass)',d:'Setze "que" oder "si" (ob) ein.',g:()=>{const o=Math.random()<.5;const m=o?R(['No sé','Pregunta','No recuerdo','Quiero saber']):R(['Creo','Dice','Sé','Pienso','Es verdad']);const v=R(G.POOL.all);const[p,s]=G.subj();return{q:fin(`${m} ___ ${s} ${G.conj('pres',v.i,p)} ${v.c}.`),a:o?'si':'que',h:o?'ob':'dass'}}},
 {t:'y, o, ni',d:'und, oder, noch?',g:()=>{const F=['café','té','pan','queso','vino','cerveza','agua','zumo','pescado','carne','fruta','leche'];const a=R(F),b=R(F);if(a===b)return null;const k=RN(0,2);if(k===0)return{q:`Compro ${a} ___ ${b}.`,a:/^h?i/.test(b)?'e':'y',h:'und'};if(k===1)return{q:`¿Quieres ${a} ___ ${b}?`,a:/^h?o/.test(b)?'u':'o',h:'oder'};return{q:`No tomo ${a} ___ ${b}.`,a:'ni',h:'noch'}}},
 {t:'así que, porque',d:'Grund oder Folge?',g:()=>{const pairs=[['tengo hambre','como algo'],['estoy cansado','me acuesto'],['llueve','cojo el paraguas'],['no tengo dinero','no salgo'],['hace calor','voy a la playa'],['es tarde','tomo un taxi'],['mañana tengo examen','estudio'],['estoy enfermo','no voy a trabajar'],['tengo sed','bebo agua'],['hace frío','me pongo el abrigo'],['el bar está cerrado','vamos a casa'],['no entiendo','pregunto al profesor'],['tengo sueño','tomo un café'],['el tren no llega','llamo a un taxi'],['es el cumpleaños de Ana','compro un regalo'],['no hay leche','voy al supermercado'],['quiero aprender','practico mucho'],['está lloviendo','no salimos']];const x=R(pairs);if(Math.random()<.5)return{q:`${cap(x[0])}, ___ ${x[1]}.`,a:'así que',h:'Folge'};return{q:`${cap(x[1])} ___ ${x[0]}.`,a:'porque',h:'Grund'}}},
 {t:'Gemischte Übung',d:'Alle Konjunktionen.',g:G.bt(CJ.join('\n'))},
 {t:'Mit deutschem Hinweis',d:'Der Hinweis sagt, welche Konjunktion gemeint ist.',g:G.any(G.bt(CJ.join('\n')),YE,OU)}]);
})();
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
