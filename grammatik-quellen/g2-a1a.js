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
