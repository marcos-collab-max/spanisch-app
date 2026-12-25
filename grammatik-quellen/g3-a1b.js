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
