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
