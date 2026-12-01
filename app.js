(function(){
const D=[
["Prototipo: se puede navegar; los formularios aún no guardan datos.","Prototype: you can browse it; forms don't save data yet.","Prototyp: Navigation möglich; Formulare speichern noch keine Daten.","Prototyp: du kan navigera; formulär sparar ännu inga data."],
["Inicio","Home","Startseite","Hem"],["Eventos","Events","Veranstaltungen","Evenemang"],["Inscripción","Registration","Anmeldung","Anmälan"],["Resultados","Results","Ergebnisse","Resultat"],["Mi cuenta","My account","Mein Konto","Mitt konto"],["Nosotros","About us","Über uns","Om oss"],["Contacto","Contact","Kontakt","Kontakt"],["Panel admin","Admin panel","Admin-Bereich","Adminpanel"],["Ingresar","Log in","Anmelden","Logga in"],["Salir","Log out","Abmelden","Logga ut"],["Administrador","Administrator","Administrator","Administratör"],["Usuario","User","Nutzer","Användare"],
["Desafía tus límites. Conquista el sur de Chile.","Challenge your limits. Conquer the south of Chile.","Fordere deine Grenzen heraus. Erobere den Süden Chiles.","Utmana dina gränser. Erövra södra Chile."],
["Eventos deportivos sostenibles en la Región de Los Lagos. Elige tu evento, inscríbete y guarda tu historial en una sola cuenta.","Sustainable sports events in the Los Lagos Region. Pick your event, register and keep your history in one account.","Nachhaltige Sportveranstaltungen in der Región de Los Lagos. Wähle dein Event, melde dich an und speichere deinen Verlauf in einem Konto.","Hållbara sportevenemang i regionen Los Lagos. Välj ditt evenemang, anmäl dig och spara din historik i ett konto."],
["Ver eventos","See events","Events ansehen","Se evenemang"],["Inscribirme al CVO 2027","Register for CVO 2027","Zum CVO 2027 anmelden","Anmäl mig till CVO 2027"],
["eventos al año","events per year","Veranstaltungen pro Jahr","evenemang per år"],["disciplinas","disciplines","Disziplinen","discipliner"],["años organizando","years organizing","Jahre Erfahrung","år som arrangör"],["impacto EDS®","EDS® impact","EDS®-Wirkung","EDS®-effekt"],
["Próximos desafíos","Upcoming challenges","Kommende Herausforderungen","Kommande utmaningar"],["Inscribirme","Register","Anmelden","Anmäl mig"],["Ver ficha","View details","Details ansehen","Visa detaljer"],
["Lo que mejora en esta plataforma","What this platform improves","Was diese Plattform verbessert","Vad plattformen förbättrar"],["Todo en un solo lugar","Everything in one place","Alles an einem Ort","Allt på ett ställe"],["Pack familia automático","Automatic family pack","Automatisches Familienpaket","Automatiskt familjepaket"],["Inscríbete sin riesgo","Register risk-free","Risikofrei anmelden","Anmäl dig utan risk"],
["Todos","All","Alle","Alla"],["Ciclismo","Cycling","Radsport","Cykling"],["Trote","Running","Laufen","Löpning"],["Natación","Swimming","Schwimmen","Simning"],["Vela","Sailing","Segeln","Segling"],["Kids","Kids","Kinder","Barn"],["Nueva","New","Neu","Ny"],
["Todos los meses","All months","Alle Monate","Alla månader"],["Todas las distancias","All distances","Alle Distanzen","Alla distanser"],["Todas las categorías","All categories","Alle Kategorien","Alla kategorier"],["Inclusiva","Inclusive","Inklusiv","Inkluderande"],
["← Volver a eventos","← Back to events","← Zurück zu den Veranstaltungen","← Tillbaka till evenemang"],["Ficha técnica","Technical sheet","Technische Daten","Teknisk info"],["Fechas","Dates","Termine","Datum"],["Lugar","Venue","Ort","Plats"],["Precio","Price","Preis","Pris"],
["Seguridad y plan por clima","Safety and weather plan","Sicherheit und Wetterplan","Säkerhet och väderplan"],["Cómo llegar y recorrido","Getting there and route","Anreise und Strecke","Hitta hit och rutten"],["Inscripción abierta","Registration open","Anmeldung geöffnet","Anmälan öppen"],
["Categoría","Category","Kategorie","Kategori"],["Edad","Age","Alter","Ålder"],["Recorrido","Route","Strecke","Sträcka"],
["Evento y categoría","Event and category","Event und Kategorie","Evenemang och kategori"],["Tus datos","Your details","Deine Daten","Dina uppgifter"],["Pack y pago","Pack and payment","Paket und Zahlung","Paket och betalning"],["Evento","Event","Event","Evenemang"],
["Nombre","Name","Name","Namn"],["Apellido","Surname","Nachname","Efternamn"],["Correo electrónico","Email","E-Mail","E-post"],["País","Country","Land","Land"],["Fecha de nacimiento","Date of birth","Geburtsdatum","Födelsedatum"],["Medio de pago","Payment method","Zahlungsart","Betalningssätt"],["Confirmar inscripción","Confirm registration","Anmeldung bestätigen","Bekräfta anmälan"],
["Puesto","Place","Platz","Plats"],["Tiempo","Time","Zeit","Tid"],["Buscar por nombre","Search by name","Nach Namen suchen","Sök på namn"],
["Mis inscripciones","My registrations","Meine Anmeldungen","Mina anmälningar"],["Historial y resultados","History and results","Verlauf und Ergebnisse","Historik och resultat"],["Cuadro de honor","Hall of fame","Ehrentafel","Hederslista"],["Estado","Status","Status","Status"],["Año","Year","Jahr","År"],["Traspasar cupo","Transfer spot","Startplatz übertragen","Överlåt plats"],["Editar datos","Edit details","Daten bearbeiten","Redigera uppgifter"],
["Más que una carrera. Un modelo que deja huella.","More than a race. A model that leaves a mark.","Mehr als ein Rennen. Ein Modell mit Wirkung.","Mer än ett lopp. En modell som sätter avtryck."],["Nuestro quíntuple impacto","Our five-fold impact","Unsere fünffache Wirkung","Vår femfaldiga effekt"],["Social","Social","Sozial","Socialt"],["Económico","Economic","Wirtschaftlich","Ekonomiskt"],["Turístico y cultural","Tourism and culture","Tourismus und Kultur","Turism och kultur"],["Medioambiental","Environmental","Umwelt","Miljö"],["Imagen país","Country image","Länderimage","Landets image"],["Indicadores por evento","Indicators per event","Kennzahlen pro Event","Nyckeltal per evenemang"],
["Motivo","Reason","Anliegen","Ärende"],["Mensaje","Message","Nachricht","Meddelande"],["Enviar mensaje","Send message","Nachricht senden","Skicka meddelande"],["Preguntas frecuentes","FAQ","Häufige Fragen","Vanliga frågor"],
["Bases generales","General rules","Allgemeine Bedingungen","Allmänna regler"],["Términos y condiciones","Terms and conditions","Geschäftsbedingungen","Villkor"],["Política de privacidad","Privacy policy","Datenschutz","Integritetspolicy"],
["Contraseña","Password","Passwort","Lösenord"],["Entrar como usuario","Log in as user","Als Nutzer anmelden","Logga in som användare"],["Entrar como administrador","Log in as administrator","Als Administrator anmelden","Logga in som administratör"],
["Panel de administración","Administration panel","Verwaltungsbereich","Administrationspanel"],["Esta sección es solo para administradores.","This section is for administrators only.","Dieser Bereich ist nur für Administratoren.","Det här området är endast för administratörer."],
["Base de datos de Welcu","Welcu database","Welcu-Datenbank","Welcu-databas"],["Base de datos de Cronometraje Chile","Cronometraje Chile database","Datenbank von Cronometraje Chile","Cronometraje Chile-databas"],
["Inscripciones del evento (archivo CSV)","Event registrations (CSV file)","Anmeldungen des Events (CSV-Datei)","Evenemangsanmälningar (CSV-fil)"],["Resultados y tiempos (archivo CSV)","Results and times (CSV file)","Ergebnisse und Zeiten (CSV-Datei)","Resultat och tider (CSV-fil)"],
["filas cargadas","rows loaded","Zeilen geladen","rader inlästa"],["Guardado en este navegador (demostración).","Saved in this browser (demo).","In diesem Browser gespeichert (Demo).","Sparat i den här webbläsaren (demo)."],["Datos cargados por el administrador.","Data uploaded by the administrator.","Vom Administrator hochgeladene Daten.","Data uppladdad av administratören."]
];
const M={};D.forEach(r=>M[r[0]]={en:r[1],de:r[2],sv:r[3]});
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){return null}};
let lang=LS('cc_lang')||'es';
const T=s=>lang==='es'?s:((M[s]&&M[s][lang])||s);
function apply(){
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),L=[];let n;
 while(n=w.nextNode())L.push(n);
 L.forEach(n=>{if(/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))return;
  if(n._es===undefined)n._es=n.nodeValue;const k=n._es.trim();if(!k)return;
  n.nodeValue=n._es.replace(k,T(k));});
 document.querySelectorAll('[placeholder]').forEach(e=>{if(!e._ph)e._ph=e.getAttribute('placeholder');e.setAttribute('placeholder',T(e._ph))});
 document.documentElement.lang=lang;
}
function table(rows,max){const t=document.createElement('table');
 rows.slice(0,max||rows.length).forEach((r,i)=>{const tr=t.insertRow();r.forEach(c=>{const x=document.createElement(i?'td':'th');x.textContent=c;tr.appendChild(x)})});
 const d=document.createElement('div');d.className='scroll';d.appendChild(t);return d}
function parseCSV(t){const f=t.split('\n')[0],d=f.split(';').length>f.split(',').length?';':',',rows=[];let r=[],c='',q=false;
 for(let i=0;i<t.length;i++){const ch=t[i];
  if(q){if(ch=='"'){if(t[i+1]=='"'){c+='"';i++}else q=false}else c+=ch}
  else if(ch=='"')q=true;else if(ch==d){r.push(c);c=''}
  else if(ch=='\n'||ch=='\r'){if(ch=='\r'&&t[i+1]=='\n')i++;r.push(c);c='';rows.push(r);r=[]}else c+=ch}
 if(c||r.length){r.push(c);rows.push(r)}return rows.filter(x=>x.join('').trim())}
// ---- idioma
const sel=document.getElementById('lang');
if(sel){sel.value=lang;sel.onchange=()=>{lang=sel.value;LS('cc_lang',lang);apply()}}
// ---- rol (simulado)
const role=LS('cc_role'),acc=document.getElementById('acc'),nav=document.querySelector('nav');
if(role&&acc){
 if(role==='admin'){const a=document.createElement('a');a.href='admin.html';a.textContent='Panel admin';
  if(/admin\.html$/.test(location.pathname))a.setAttribute('aria-current','page');nav.appendChild(a)}
 const b=document.createElement('span');b.className='rol';b.textContent=role==='admin'?'Administrador':'Usuario';acc.before(b);
 acc.textContent='Salir';acc.href='#';acc.onclick=e=>{e.preventDefault();LS('cc_role',null);location.href='index.html'};
}
document.querySelectorAll('[data-role]').forEach(b=>b.onclick=()=>{LS('cc_role',b.dataset.role);location.href=b.dataset.role==='admin'?'admin.html':'perfil.html'});
// ---- panel admin: cargar bases de datos
const gate=document.getElementById('gate'),panel=document.getElementById('panel');
if(gate){const ok=role==='admin';gate.hidden=ok;panel.hidden=!ok;
 if(ok)['welcu','crono'].forEach(k=>{const inp=document.getElementById('f-'+k),out=document.getElementById('p-'+k);
  const show=(o)=>{out.textContent='';const p=document.createElement('p');p.className='dato';p.textContent=o.name+' · '+o.rows.length+' filas cargadas. Guardado en este navegador (demostración).';out.append(p,table(o.rows,6));apply()};
  try{const s=JSON.parse(LS('cc_'+k)||'null');if(s)show(s)}catch(e){}
  inp.onchange=()=>{const f=inp.files[0];if(!f)return;const r=new FileReader();
   r.onload=()=>{const o={name:f.name,rows:parseCSV(String(r.result))};LS('cc_'+k,JSON.stringify(o));show(o)};r.readAsText(f)}})}
// ---- resultados con datos de Cronometraje Chile
const res=document.getElementById('res');
if(res){try{const s=JSON.parse(LS('cc_crono')||'null');if(s&&s.rows.length){const d=table(s.rows,200);res.replaceWith(d);
 const p=document.createElement('p');p.className='dato';p.textContent='Datos cargados por el administrador.';d.after(p)}}catch(e){}}
apply();
})();
