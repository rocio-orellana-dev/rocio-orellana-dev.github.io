(function(){
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function(s,r){return (r||document).querySelector(s)};
  var $$ = function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var esc = function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};

  /* ---------- ajuste de texto grande al ancho disponible ---------- */
  function fitEl(el, avail, max, indentEm){
    var fi = el.querySelector('.fi') || el;
    el.style.fontSize = '100px';
    var w = fi.getBoundingClientRect().width;
    if(!w || !avail){ return; }
    var size = 100 * avail / (w + (indentEm||0) * 100);
    el.style.fontSize = Math.max(28, Math.min(max, size * 0.985)) + 'px';
  }
  function fitName(){
    var el = $('#name'), wrap = el.parentElement, cs = getComputedStyle(wrap);
    if(!wrap.clientWidth){ return; }
    var avail = wrap.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    el.style.setProperty('--nm','100px');
    var w1 = $('.l1',el).getBoundingClientRect().width, w2 = $('.l2',el).getBoundingClientRect().width;
    var total = Math.max(w1, w2 + 0.4 * 100);
    var size = 100 * avail / total;
    el.style.setProperty('--nm', Math.max(40, Math.min(300, size * 0.985)) + 'px');
  }
  function fitAll(){
    fitName();
    $$('.fit').forEach(function(el){
      if(!el.offsetParent && el.id !== 'rTitle'){ return; }
      var avail = el.parentElement.clientWidth - (parseFloat(getComputedStyle(el.parentElement).paddingLeft)||0) - (parseFloat(getComputedStyle(el.parentElement).paddingRight)||0);
      if(el.closest('.ph')){ avail = $('.wrap', el.closest('section')).clientWidth - 2 * parseFloat(getComputedStyle($('.wrap', el.closest('section'))).paddingLeft); }
      if(el.closest('.sheet-in')){ avail = el.closest('.sheet-in').clientWidth; }
      fitEl(el, avail, parseFloat(el.dataset.max) || 240, 0);
    });
  }
  var rz; addEventListener('resize', function(){ clearTimeout(rz); rz = setTimeout(fitAll, 80); });
  fitAll();
  if(document.fonts && document.fonts.ready){ document.fonts.ready.then(fitAll); }
  addEventListener('load', fitAll);


  /* ---------- tilde: solo a pedido del visitante ---------- */
  var nameEl = $('#name'), gI = $('#ltI .g'), out = $('#probeOut'), tProbe, probing = false;
  function setProbe(s){
    nameEl.dataset.state = s;
    gI.textContent = s === 'defect' ? 'I' : 'Í';
    out.innerHTML = s === 'defect'
      ? 'Caso: tilde en la Í · observado: «ROCIO» · <span class="st bad">✗ DEFECTO</span>'
      : 'Caso: tilde en la Í · observado: «ROCÍO» · <span class="st good">✓ VERIFICADO</span>';
  }
  $('#replay').addEventListener('click', function(){
    if(probing) return;
    probing = true; nameEl.classList.remove('landed');
    setProbe('defect');
    tProbe = setTimeout(function(){ setProbe('fixed'); nameEl.classList.add('landed'); probing = false; }, 1600);
  });

  /* ---------- CV: enlace HTML estándar (<a href download>), sin JavaScript ---------- */

  /* ---------- perspectivas + mosaico ---------- */
  var LENSES = [
    {id:'todo',label:'Todo'},
    {id:'qa',label:'QA',pri:true},
    {id:'soporte',label:'Soporte'},
    {id:'analisis',label:'Análisis funcional'},
    {id:'front',label:'Frontend'}
  ];
  var SYM = {practica:'●', equipo:'◐', formacion:'○'};
  var TIER = {practica:'Práctica', equipo:'Proyecto en equipo', formacion:'Formación'};
  var EV = [
    {cls:'m1 big',tier:'equipo',when:'2026',title:'Ayenhue',lenses:['qa','analisis','front'],
      text:{base:'Sistema web de gestión documental, pedagógica e institucional para un jardín infantil y sala cuna real. Proyecto de título en equipo de tres.',
        qa:'Participé en pruebas funcionales, reproducción de errores y corrección de defectos. El informe del equipo cubre 22 historias de usuario y 69 criterios; cuatro defectos tienen corrección y re-prueba documentadas dentro de su alcance.',
        analisis:'Participé en el diagnóstico, el levantamiento de requerimientos y el modelado de procesos BPMN. El equipo trabajó con una encuesta a diez funcionarias, entrevistas y Scrum adaptado.',
        front:'Participé en el desarrollo frontend con Next.js, React y TypeScript, sobre una base PostgreSQL y con permisos por rol y nivel educativo. Probado en entorno local.'}},
    {cls:'m2',tier:'equipo',when:'2026',title:'Artemet',lenses:['analisis','front'],
      text:{base:'Pasaporte digital para seguir los pedidos de una empresa de hojalatería con dos sucursales. Equipo de cinco; prototipo con datos demostrativos.',
        analisis:'Análisis de necesidades con la empresa, propuesta de solución y validación con un representante. El prototipo pasó de la versión 1 a la 3.0.',
        front:'Prototipo de alta fidelidad con ficha de pedido, código QR, historial y perfiles por sucursal, con datos demostrativos.'}},
    {cls:'m3',tier:'practica',when:'Feb – abr 2026',title:'Municipalidad de Codegua',lenses:['soporte'],
      text:{base:'Práctica de Ingeniería en Informática: atención a usuarios, resolución de incidencias, instalación y configuración de equipos y apoyo en Nextcloud.'}},
    {cls:'m4',tier:'formacion',when:'Formación práctica',title:'Test IO',lenses:['qa'],
      text:{base:'Formación práctica para encontrar errores funcionales, visuales y de contenido, reproducirlos y confirmar correcciones. Es formación, no experiencia laboral.'}},
    {cls:'m5',tier:'formacion',when:'2025',title:'Redes y nube',lenses:['soporte'],
      text:{base:'CCNA: Introduction to Networks (julio 2025) y AWS Academy Cloud Foundations (20 horas).'}},
    {cls:'m6',tier:'formacion',when:'2026',title:'Ciberseguridad, USACH',lenses:['soporte','analisis'],
      text:{base:'Marco legal, estándares y respuesta ante incidentes. 25 horas, aprobado con nota 7,0.'}},
    {cls:'m7',tier:'formacion',when:'2025',title:'Certificaciones INACAP',lenses:['front','soporte'],
      text:{base:'Desarrollador Full Stack (162 h), Aplicaciones básicas (162 h), Bases de datos (126 h), Diseño ágil de sistemas (126 h) y Soporte computacional (126 h).'}},
    {cls:'m8',tier:'formacion',when:'Junio 2026',title:'Gestión de proyectos, PMI',lenses:['analisis'],
      text:{base:'Introducción a la gestión de proyectos basada en PMI y PMBOK (TEDI LATAM).'}},
    {cls:'m9',tier:'formacion',when:'2025',title:'Oracle Next Education',lenses:[],
      text:{base:'Data Science, 307 horas: Python, ETL, estadística y machine learning.'}},
    {cls:'m10',tier:'formacion',when:'2023 y 2024',title:'Clínica del PC y taller de TIC',lenses:['soporte'],
      text:{base:'Participación como estudiante en dos actividades del programa Fortalecimiento Sostenible del Territorio: una clínica de equipos computacionales y un taller de herramientas digitales para emprendedoras.'}}
  ];
  var lens = 'todo', lensBox = $('#lens'), mz = $('#mz'), countEl = $('#count');
  LENSES.forEach(function(l){
    var b = document.createElement('button');
    b.type = 'button'; b.dataset.l = l.id;
    b.setAttribute('aria-pressed', l.id === lens ? 'true' : 'false');
    b.innerHTML = esc(l.label) + (l.pri ? '<span class="pri">prioridad</span>' : '');
    lensBox.appendChild(b);
  });
  function paintMz(){
    var n = 0;
    mz.innerHTML = EV.map(function(e){
      var on = lens !== 'todo' && e.lenses.indexOf(lens) > -1; if(on) n++;
      var cls = 'mb ' + e.cls + (lens === 'todo' ? '' : (on ? ' on' : ' off'));
      return '<article class="'+cls+'"><div class="meta mono"><span><span aria-hidden="true">'+SYM[e.tier]+'</span> '+TIER[e.tier]+'</span><span>'+esc(e.when)+'</span></div><h3>'+esc(e.title)+'</h3><p>'+esc(e.text[lens] || e.text.base)+'</p></article>';
    }).join('');
    var label = LENSES.filter(function(l){return l.id === lens})[0].label;
    countEl.textContent = lens === 'todo'
      ? 'Diez bloques: de la práctica a la formación. ● práctica · ◐ proyecto académico en equipo · ○ formación y cursos.'
      : n + ' de ' + EV.length + ' bloques respaldan «' + label + '». Los demás siguen disponibles.';
  }
  var lens2 = $('#lens2'), SHORT = {todo:'Todo',qa:'QA',soporte:'Soporte',analisis:'Análisis',front:'Frontend'};
  LENSES.forEach(function(l){
    var b = document.createElement('button');
    b.type = 'button'; b.dataset.l = l.id; b.textContent = SHORT[l.id];
    b.setAttribute('aria-pressed', l.id === lens ? 'true' : 'false');
    lens2.appendChild(b);
  });
  /* Mi participación por capítulo y perspectiva. Solo actividades confirmadas por Rocío; sin porcentajes, módulos exclusivos ni autoría de commits. */
  var MINE = {
    1:{base:'Participé en el levantamiento de requerimientos y en el diagnóstico y análisis del problema, junto con el equipo.',
       qa:'Participé en el diagnóstico y en el levantamiento de requerimientos. Para quien prueba, ahí empieza todo: sin entender cómo trabajaba el jardín no se sabe qué debería hacer el sistema.',
       soporte:'Participé en el diagnóstico: entender cómo buscaban y dónde guardaban la información las funcionarias antes de proponer cambios.',
       analisis:'Participé en el levantamiento de requerimientos y en el análisis del problema, de los que salieron 22 historias de usuario y 69 criterios de aceptación.',
       front:'Participé en el diagnóstico y en el levantamiento de requerimientos que orientaron lo que cada pantalla debía mostrar.'},
    2:{base:'Colaboré en el diagnóstico y en el levantamiento de requerimientos. La encuesta, las entrevistas y la revisión documental son trabajo del equipo.',
       qa:'Colaboré en el diagnóstico y en el levantamiento de requerimientos. De ahí salieron los criterios de aceptación contra los que después se probó.',
       soporte:'Colaboré en el diagnóstico: escuchar cómo trabajan las funcionarias y dónde se les dificulta es la base de un buen soporte.',
       analisis:'Colaboré en el diagnóstico y en el levantamiento de requerimientos. La encuesta, las entrevistas y la revisión documental son trabajo del equipo.',
       front:'Colaboré en el diagnóstico y en el levantamiento de requerimientos que definieron qué información debía encontrarse rápido.'},
    3:{base:'Participé en el análisis que llevó a estas decisiones y en la configuración de permisos y seguridad. Las decisiones las tomó el equipo según los requerimientos de Dirección.',
       qa:'Participé en el análisis y en la configuración de permisos y seguridad. Cada permiso es una regla que se puede comprobar con casos positivos y negativos.',
       soporte:'Participé en la configuración de permisos y seguridad. Definir quién puede ver o hacer qué también anticipa las dudas del uso diario.',
       analisis:'Participé en el análisis del problema y en la configuración de permisos y seguridad, que traducen los requerimientos de Dirección en reglas del sistema.',
       front:'Participé en la configuración de permisos y seguridad, que se refleja en lo que cada rol ve y puede hacer en la interfaz.'},
    4:{base:'Participé en el diseño de interfaces, en el modelado de procesos BPMN y en el diseño de bases de datos. Los diagramas son trabajo del equipo.',
       qa:'Participé en el modelado de procesos y en el diseño de la base de datos. Los flujos y las relaciones permiten derivar casos de prueba.',
       soporte:'Participé en el diseño de interfaces y en el modelado de procesos, que muestran dónde se perdía tiempo al buscar información.',
       analisis:'Participé en el modelado de procesos BPMN y en el diseño de la base de datos, donde los requerimientos se vuelven procesos, roles y datos.',
       front:'Participé en el diseño de interfaces y en el diseño de la base de datos que las sostiene.'},
    5:{base:'Participé en el desarrollo frontend, en funcionalidades y módulos, en permisos y seguridad y en la documentación técnica y los manuales. También en la preparación y actualización de versiones, en ajustes funcionales, en la resolución de incidencias y en verificaciones técnicas del despliegue. No atribuyo ningún módulo a una sola persona ni afirmo una operación institucional definitiva.',
       qa:'Participé en funcionalidades y módulos, en la corrección de defectos y en verificaciones técnicas del despliegue. Saber cómo se construye y se actualiza el sistema ayuda a reproducir y acotar un error.',
       soporte:'Participé en la resolución de incidencias, en la preparación y actualización de versiones y en la documentación técnica y los manuales, que es lo que consulta quien da soporte. No equivale a mantener un sistema en producción.',
       analisis:'Participé en el desarrollo de funcionalidades y módulos y en la documentación técnica y de uso, donde los requerimientos quedan escritos.',
       front:'Participé en el desarrollo frontend, en funcionalidades y módulos y en la configuración de permisos y seguridad, con Next.js, React y TypeScript.'},
    6:{base:'Participé en pruebas funcionales, en la reproducción de errores y en la identificación y corrección de defectos. Los cuatro defectos del informe son resultado del equipo.',
       qa:'Participé en pruebas funcionales, en la reproducción de errores y en la identificación y corrección de defectos. En el laboratorio recreo uno de los cuatro para mostrar el método; no atribuyo su autoría a una persona.',
       soporte:'Participé en reproducir errores y en corregir defectos. Reproducir un problema tal como lo vive quien usa el sistema es lo que permite resolverlo.',
       analisis:'Participé en las pruebas funcionales contra las historias de usuario y en la corrección de defectos. La Tabla 40 cruza cada historia con su evidencia y su estado.',
       front:'Participé en pruebas funcionales y en la corrección de defectos. Uno de ellos, el de las fechas, se veía directamente en la pantalla.'},
    7:{base:'Los resultados son del equipo. Participé en la verificación y en la documentación técnica y los manuales que respaldan lo que aquí se afirma.',
       qa:'Los resultados son del equipo. Participé en la verificación y en la documentación. Distinguir verificación técnica de aceptación institucional es parte del trabajo de QA.',
       soporte:'Los resultados son del equipo. Participé en la documentación técnica y los manuales y en la resolución de incidencias, material de apoyo para cuando el sistema entre en uso institucional.',
       analisis:'Los resultados son del equipo. Participé en el análisis y la documentación; la validación con funcionarias y la marcha blanca cierran el ciclo de los requerimientos.',
       front:'Los resultados son del equipo. Participé en el desarrollo frontend y en la documentación técnica.'}
  };
  MINE.a1 = {base:'Participé en la investigación y el diagnóstico de la empresa, en la identificación de necesidades y problemas y en el levantamiento de requerimientos, junto con el equipo.',
    qa:'Participé en el diagnóstico y en el levantamiento de requerimientos. Entender cómo se registraban los pedidos permite después comprobar que el prototipo atiende ese problema y no otro.',
    analisis:'Participé en la investigación, en la identificación de necesidades y problemas y en el levantamiento de requerimientos. El problema quedó acotado así: no es fabricar, sino encontrar información.',
    front:'Participé en el diagnóstico y en el levantamiento de requerimientos que definieron qué debía ver cada persona al abrir un pedido.'};
  MINE.a2 = {base:'Participé en la ideación de soluciones, en el diseño del pasaporte digital y del flujo de estados de los pedidos, y en el diseño de interfaces y experiencia de usuario. La propuesta es del equipo.',
    qa:'Participé en el diseño del flujo de estados de los pedidos. Una secuencia clara (recibido, en fabricación, terminado, entregado) es también lo que se verifica paso a paso.',
    analisis:'Participé en la ideación y en el diseño del pasaporte digital y del flujo de estados, que convierten el problema en una ficha por pedido con estado, responsable y fecha estimada.',
    front:'Participé en el diseño de interfaces y de la experiencia de usuario del pasaporte: qué información lleva la ficha y cómo se recorre el estado de un pedido.'};
  MINE.a3 = {base:'Participé en el desarrollo del prototipo web, en la implementación de funcionalidades y en la integración del código QR. El prototipo es trabajo del equipo; no me atribuyo su autoría exclusiva.',
    qa:'Participé en el desarrollo del prototipo y en la implementación de funcionalidades. Saber cómo está hecho ayuda a decidir qué probar: estados, plazos y permisos.',
    analisis:'Participé en la implementación de funcionalidades y en la integración del código QR, donde los requerimientos se vuelven pantallas que se pueden recorrer.',
    front:'Participé en el desarrollo del prototipo web, en la implementación de funcionalidades y en la integración del código QR asociado a la ficha del pedido.'};
  MINE.a4 = {base:'Colaboré en las pruebas y la validación del prototipo, en el análisis de la retroalimentación y en la incorporación de mejoras. Las mejoras de la versión 3.0 son resultado del equipo.',
    qa:'Colaboré en las pruebas y la validación del prototipo. Fue una validación con un representante de la empresa, no un piloto con pedidos reales ni una prueba sistemática.',
    analisis:'Colaboré en el análisis de la retroalimentación, de la que salieron control de plazos, responsables, niveles de acceso y comunicación oportuna. Es una iteración del equipo.',
    front:'Colaboré en incorporar al prototipo las mejoras que dejó la retroalimentación, de la versión 1 a la 3.0, junto con el equipo.'};
  MINE.a5 = {base:'Participé en la documentación y en la presentación final del proyecto.'};
  function paintMine(){
    $$('.mine').forEach(function(el){ var m = MINE[el.dataset.ch]; $('p', el).textContent = m[lens] || m.base; });
  }
  function setLens(id){
    if(id === lens) return;
    lens = id;
    $$('button', lensBox).concat($$('button', lens2)).forEach(function(x){ x.setAttribute('aria-pressed', x.dataset.l === lens ? 'true' : 'false'); });
    paintMz(); paintMine();
  }
  lensBox.addEventListener('click', function(ev){ var b = ev.target.closest('button'); if(b) setLens(b.dataset.l); });
  lens2.addEventListener('click', function(ev){ var b = ev.target.closest('button'); if(b) setLens(b.dataset.l); });
  paintMz(); paintMine();

  /* ---------- Ayenhue: puntos del diagnóstico ---------- */
  var dots = $('#dots'), dotsOut = $('#dotsOut'), dotV = 8;
  for(var i=0;i<10;i++){ var d = document.createElement('span'); d.className = 'dot'; dots.appendChild(d); }
  function paintDots(){
    $$('.dot', dots).forEach(function(d,i){ d.style.transitionDelay = reduce ? '0s' : (i*35)+'ms'; d.classList.toggle('on', i < dotV); });
    dotsOut.textContent = dotV + ' de 10 funcionarias';
  }
  $('#dotSeg').addEventListener('click', function(e){
    var b = e.target.closest('button'); if(!b) return;
    dotV = +b.dataset.v;
    $$('#dotSeg button').forEach(function(x){ x.setAttribute('aria-pressed', x === b ? 'true' : 'false') });
    paintDots();
  });
  paintDots();

  /* ---------- Ayenhue: problema → decisión ---------- */
  var DEC = [
    ['Buscar un documento llevaba tiempo','Documentos, informes y planificaciones en un solo lugar, con búsqueda por filtros. Quien busca ve solo lo que su rol y su nivel permiten.'],
    ['Nadie veía el historial completo','Cada acción queda registrada con su responsable y su fecha. La auditoría y el historial permiten reconstruir quién hizo qué.'],
    ['Los datos sensibles tenían poco resguardo','Permisos por rol y por nivel educativo, definidos con Dirección, y archivos guardados en almacenamiento privado.'],
    ['Los registros se duplicaban y se actualizaban a mano','Cada proceso tiene un registro y un estado que se actualizan en la plataforma, no en planillas paralelas.']
  ];
  var decL = $('#decL'), decR = $('#decR'), decI = 0;
  DEC.forEach(function(d,i){
    var b = document.createElement('button'); b.type = 'button'; b.dataset.i = i; b.textContent = d[0];
    b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false'); decL.appendChild(b);
  });
  function paintDec(){
    decR.innerHTML = '<span class="mono dim"><span class="tl ok" aria-hidden="true"></span>Decisión del equipo</span><p>'+esc(DEC[decI][1])+'</p>';
    $$('button', decL).forEach(function(b,i){ b.setAttribute('aria-pressed', i === decI ? 'true' : 'false') });
  }
  decL.addEventListener('click', function(e){ var b = e.target.closest('button'); if(!b) return; decI = +b.dataset.i; paintDec(); });
  paintDec();

  /* ---------- Ayenhue: modelo relacional ---------- */
  (function(){
    var T = {
      profiles:{x:20,y:20,w:190,h:148,rows:[['id','PK'],['auth_user_id','FK'],['team_member_id','FK'],['email',''],['is_active',''],['last_access','']]},
      levels:{x:20,y:240,w:190,h:126,name:'educational_levels',rows:[['id','PK'],['code',''],['name',''],['is_active',''],['description','']]},
      plan:{x:310,y:100,w:200,h:216,name:'pedagogical_plannings',rows:[['id','PK'],['level_id','FK'],['educator_profile_id','FK'],['parent_planning_id','FK'],['title',''],['planning_kind',''],['period_start',''],['version_number',''],['status',''],['review_status','']]},
      exp:{x:590,y:20,w:190,h:144,name:'pedagogical_experiences',rows:[['id','PK'],['planning_id','FK'],['title',''],['sequence_number',''],['is_emergent',''],['observation_focus','']]},
      evi:{x:590,y:190,w:190,h:180,name:'pedagogical_evidences',rows:[['id','PK'],['planning_id','FK'],['level_id','FK'],['created_by_profile_id','FK'],['evidence_type',''],['storage_path',''],['privacy_confirmed_at',''],['archived_at','']]}
    };
    T.profiles.name = 'profiles';
    var L = [
      ['plan','profiles','M310 173 H260 V57 H210'],
      ['plan','levels','M310 155 H275 V277 H210'],
      ['exp','plan','M590 75 H550 V137 H510'],
      ['evi','plan','M590 245 H540 V160 H510'],
      ['evi','levels','M590 263 H570 V388 H110 V366'],
      ['evi','profiles','M590 281 H575 V10 H110 V20']
    ];
    var svg = $('#er'), h = '';
    L.forEach(function(l,i){ h += '<path data-a="'+l[0]+'" data-b="'+l[1]+'" d="'+l[2]+'"/>'; });
    Object.keys(T).forEach(function(k){
      var t = T[k];
      h += '<g class="tb" tabindex="0" role="button" aria-pressed="false" data-t="'+k+'" aria-label="Tabla '+t.name+' '+t.rows.map(function(r){ return r[0]+(r[1] ? ' '+r[1] : ''); }).join(' ')+'"><rect x="'+t.x+'" y="'+t.y+'" width="'+t.w+'" height="'+t.h+'"/><rect class="hd" x="'+t.x+'" y="'+t.y+'" width="'+t.w+'" height="24"/><text class="hdt" x="'+(t.x+8)+'" y="'+(t.y+16)+'">'+t.name+' </text>';
      t.rows.forEach(function(r,i){
        var y = t.y + 42 + i*18;
        h += '<text x="'+(t.x+8)+'" y="'+y+'"'+(r[1]==='FK'?' class="fk"':'')+'>'+r[0]+' </text>';
        if(r[1]) h += '<text x="'+(t.x+t.w-8)+'" y="'+y+'" text-anchor="end" class="'+(r[1]==='FK'?'fk':'')+'">'+r[1]+' </text>';
      });
      h += '</g>';
    });
    svg.innerHTML = h;
    var sel = null;
    function pick(g){
      var k = g.dataset.t; sel = (sel === k) ? null : k;
      $$('.tb', svg).forEach(function(x){ var on = x.dataset.t === sel; x.classList.toggle('sel', on); x.setAttribute('aria-pressed', on ? 'true':'false'); });
      $$('path', svg).forEach(function(p){ p.classList.toggle('on', !!sel && (p.dataset.a === sel || p.dataset.b === sel)); });
    }
    svg.addEventListener('click', function(e){ var g = e.target.closest('.tb'); if(g) pick(g); });
    svg.addEventListener('keydown', function(e){ if((e.key === 'Enter' || e.key === ' ') && e.target.closest('.tb')){ e.preventDefault(); pick(e.target.closest('.tb')); } });
  })();

  /* ---------- Ayenhue: mapa de historias de usuario ---------- */
  /* Fuente principal: Tabla 40 de la tesis final (pp. 186-187). Estados de verificación técnica, no aceptación institucional. */
  var HU = [
    ['01','Organización y consulta','S','Prueba de humo por módulos y consulta posterior, con protección por sesión y rol.'],
    ['02','Búsqueda','S','La cuenta de Dirección buscó «HU-14» y obtuvo el acta esperada. La cuenta de Educadora de otro nivel obtuvo 0 resultados con la misma búsqueda.'],
    ['03','Consulta por rol','S','Casos positivos y negativos por rol, incluida la URL directa.'],
    ['04','Estados de procesos','S','Cambios de estado comprobados en acuerdos, entrevistas y planificaciones con liderazgo.'],
    ['05','Acciones y responsables','S','Auditoría con historiales de usuaria, acción y fecha, y elemento afectado.'],
    ['06','Acuerdos con familias','S','Registro, recuperación posterior y control de acceso a información familiar.'],
    ['07','Seguimiento familiar','C','Registro de seguimiento y cierre reportado. Se documentó una corrección sobre entrevistas familiares cerradas, cuya correspondencia con HU-07 permanece pendiente de conciliación.','Pendiente de conciliación con DEF-03'],
    ['08','Datos sensibles familiares','S','Los perfiles de Técnico, de Educadora de otro nivel y de Administración fueron bloqueados en los casos evaluados. Dirección obtuvo acceso autorizado.'],
    ['09','Lenguaje comprensible','V','Recorridos guiados de prevalidación con observaciones sobre la comprensión de términos institucionales.'],
    ['10','Navegación consistente','V','Lista de comprobación y recorridos entre los módulos evaluados, con patrones comunes de navegación identificados.'],
    ['11','Permisos de acciones','S','Operaciones permitidas y bloqueadas sobre recursos pedagógicos, familiares y administrativos evaluados.'],
    ['12','Auditoría','S','Eventos críticos evaluados y consultables, con identificación de la usuaria, la fecha y la acción.'],
    ['13','Consulta tras ausencia','S','Escenario de prueba de una reincorporación después de una ausencia: se consultó el antecedente autorizado.'],
    ['14','Toma de conocimiento','S','Confirmación registrada con identidad y fecha, consultable posteriormente.'],
    ['15','Supervisión de Dirección','V','Panel con registros del entorno de pruebas y recorrido guiado de prevalidación sobre pendientes y avances.'],
    ['16','Calendario y avisos','S','Eventos con avisos dirigidos; navegación desde la notificación al recurso relacionado.'],
    ['17','Liderazgo Compartido','R','Iniciativa de prueba con responsable, período, avance del 40% al 70% y evidencia asociada. Se documentó la corrección del defecto de visualización de fechas.','Corrección reportada; cobertura de re-prueba pendiente de comprobación'],
    ['18','Evaluaciones pedagógicas','S','Registro y consulta por rol o nivel; acceso de otro nivel bloqueado.'],
    ['19','Familias, comunidad y redes','P','Registro de acuerdo, invitación protegida, respuesta asociada y consulta posterior con el perfil de Dirección, según un escenario de prueba documentado.','Verificación parcial; alcance y relación con DEF-03 pendientes de conciliación'],
    ['20','Consulta histórica','S','Registro de evaluación de prueba con fecha 30-06-2026, finalizado y consultable según las restricciones de nivel evaluadas.'],
    ['21','Administración restringida','S','Presupuesto de prueba por $1.000.000 y gasto de prueba por $50.000, con persistencia en PostgreSQL y acceso bloqueado para el perfil de Educadora.'],
    ['22','Ciclo de planificaciones','P','Persistencia de una contribución aceptada e incorporada a una planificación (IN-01), con cierre del hilo de colaboración. La cobertura de los seis criterios está pendiente de comprobación.','Verificación parcial']
  ];
  var STATE = {S:'Verificación técnica reportada como satisfactoria',P:'Verificación parcial',V:'Pendiente de validación institucional',C:'Pendiente de conciliación',R:'Corrección reportada; cobertura de re-prueba pendiente'};
  var huEl = $('#hu'), huDet = $('#huDet'), huSel = null;
  huEl.innerHTML = HU.map(function(r,i){ return '<li><button type="button" data-i="'+i+'" data-s="'+r[2]+'" aria-pressed="false" aria-label="Historia HU-'+r[0]+': '+esc(STATE[r[2]])+'"><span>'+r[0]+'</span></button></li>'; }).join('');
  var cnt = {}; HU.forEach(function(r){ cnt[r[2]] = (cnt[r[2]]||0)+1; });
  $('#huLeg').innerHTML = ['S','P','R','V','C'].map(function(k){ return '<li><i data-s="'+k+'"></i>'+cnt[k]+' · '+esc(STATE[k])+'</li>'; }).join('');
  function showHu(i){
    var r = HU[i]; huSel = i;
    $$('button', huEl).forEach(function(b){ b.setAttribute('aria-pressed', +b.dataset.i === i ? 'true' : 'false') });
    huDet.innerHTML = '<b>HU-'+r[0]+' · '+esc(r[1])+'</b><p style="margin:6px 0 0"><span class="st-t">'+esc(r[4] || STATE[r[2]])+'.</span> '+esc(r[3])+'</p>';
  }
  huEl.addEventListener('click', function(e){ var b = e.target.closest('button'); if(b) showHu(+b.dataset.i); });
  showHu(1);

  /* ---------- índice de capítulos ---------- */
  if('IntersectionObserver' in window){
    var ioC = new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ $$('.ay-idx a').forEach(function(a){ a.setAttribute('aria-current', 'ay-'+a.dataset.ch === e.target.id ? 'true' : 'false') }); } });
    },{rootMargin:'-30% 0px -60% 0px'});
    $$('.ch').forEach(function(c){ ioC.observe(c); });
  }

  /* ---------- defectos documentados (Tabla 41) ---------- */
  var DEFS = [
    {id:'DEF-01', a:'CB-01 · verificación estática y compilación', d:'Seis errores react-hooks/set-state-in-effect detectados por lint.', f:'Ajuste de componentes de Planificaciones. Commit 5b766c6.', r:'Lint y verify:release posteriores, sin los errores identificados, según la documentación.', e:'Corrección reportada como satisfactoria.'},
    {id:'DEF-02', a:'CB-01 · verificación estática y compilación', d:'Funciones SECURITY DEFINER identificadas por la auditoría con una configuración de search_path que requería endurecimiento.', f:'Migración de endurecimiento. Commit 08682bd.', r:'Auditoría posterior que confirmó search_path vacío en las funciones efectivas evaluadas.', e:'Corrección reportada como satisfactoria.'},
    {id:'DEF-03', a:'HU-07 · asociación registrada originalmente; pendiente de conciliación', d:'Una entrevista familiar cerrada permitía intentar un nuevo seguimiento o su reapertura.', f:'Migración 20261012155334_lock_closed_family_interviews.sql.', r:'Nuevos intentos de seguimiento o reapertura rechazados, con los datos sin cambios, según la re-prueba documentada.', e:'Corrección reportada como satisfactoria; trazabilidad con la historia pendiente de conciliación.'},
    {id:'DEF-04', a:'HU-17 · Liderazgo Compartido', d:'Las fechas AAAA-MM-DD se mostraban un día antes por la zona horaria.', f:'Corrección en src/lib/dates/format-date.ts. Commit 318b978.', r:'Visualización correcta de las fechas 12-10 y 26-10, con comprobación técnica posterior reportada.', e:'Corrección puntual reportada como satisfactoria.', lab:true}
  ];
  var defOut = $('#defOut');
  function showDef(i){
    var x = DEFS[i];
    $$('#defSeg button').forEach(function(b){ b.setAttribute('aria-pressed', +b.dataset.d === i ? 'true' : 'false'); });
    defOut.innerHTML = '<div><dt>Prueba o historia</dt><dd>'+esc(x.a)+'</dd></div><div><dt>Defecto</dt><dd>'+esc(x.d)+'</dd></div><div><dt>Corrección aplicada</dt><dd><code>'+esc(x.f)+'</code></dd></div><div><dt>Re-prueba documentada</dt><dd>'+esc(x.r)+'</dd></div><div><dt>Estado de la corrección</dt><dd><span class="st-t">'+esc(x.e)+'</span>'+(x.lab ? ' <a href="#laboratorio-qa">Reproducirlo en el laboratorio →</a>' : '')+'</dd></div>';
  }
  $('#defSeg').addEventListener('click', function(e){ var b = e.target.closest('button'); if(b) showDef(+b.dataset.d); });
  showDef(0);

  /* ---------- Artemet: pasaporte ---------- */
  var ver = 3, stage = 1;
  var STAGES = ['Recibido','En fabricación','Terminado','Entregado'];
  var passDl = $('#passDl'), stamps = $('#stamps');
  function paintPass(){
    var v3 = ver === 3;
    function added(label, val, note){
      return v3 ? '<div class="added"><dt>'+label+'</dt><dd>'+val+'</dd></div>'
                : '<div><dt>'+label+'</dt><dd><span class="ghost">Se agregó tras el testeo</span></dd></div>';
    }
    passDl.innerHTML =
      '<div><dt>Producto</dt><dd>Canaleta galvanizada</dd></div>' +
      '<div><dt>Medidas</dt><dd>3,00 m × 0,30 m</dd></div>' +
      '<div><dt>Sucursal</dt><dd>Santa Cruz</dd></div>' +
      '<div><dt>Estado</dt><dd>'+STAGES[stage]+'</dd></div>' +
      added('Responsable','Operario Santa Cruz') +
      added('Entrega estimada','21 nov 2026 · en plazo') +
      added('Acceso','Administrador u Operación, por sucursal') +
      added('Aviso al cliente','Por WhatsApp, teléfono o correo');
    stamps.innerHTML = STAGES.map(function(s,i){ return '<button type="button" data-i="'+i+'" aria-pressed="'+(i<=stage)+'" class="'+(i===stage?'cur':'')+'">'+s+'</button>'; }).join('');
    $$('#ver button').forEach(function(b){ b.setAttribute('aria-checked', (+b.dataset.v === ver) ? 'true' : 'false'); });
  }
  stamps.addEventListener('click', function(e){ var b = e.target.closest('button'); if(!b) return; stage = +b.dataset.i; paintPass(); var s = $('[data-i="'+stage+'"]', stamps); if(s) s.focus(); });
  $('#ver').addEventListener('click', function(e){ var b = e.target.closest('button'); if(!b) return; ver = +b.dataset.v; paintPass(); });
  paintPass();

  /* hoja de ruta */
  var PLAN = [
    ['Validar la línea base',1,1],['Adaptar y asegurar: base compartida, accesos y seguridad',2,3],['Probar incidencias',5,1],['Capacitar y poner en marcha',6,1],['Piloto con pedidos reales',7,4,'pilot'],['Evaluar e integrar',11,1]
  ];
  $('#plan').innerHTML = PLAN.map(function(p){
    var wk = p[2] === 1 ? 'Semana '+p[1] : 'Semanas '+p[1]+' a '+(p[1]+p[2]-1);
    return '<li class="'+(p[3]||'')+'"><span class="pl">'+esc(p[0])+'<span class="wk">'+wk+'</span></span><span class="track" aria-hidden="true"><span class="bar" style="left:'+((p[1]-1)/11*100)+'%;width:'+(p[2]/11*100)+'%"></span></span></li>';
  }).join('');

  /* ---------- Laboratorio ---------- */
  var S = {date:'2026-10-12', step:0, ran:false, fixed:false, verified:false, vres:null};
  var STEPS = ['Esperado','Reproducir','Observado','Corregir','Verificar'];
  var FMT = {day:'numeric',month:'long',year:'numeric'};
  function bug(iso){ return new Date(iso).toLocaleDateString('es-CL', {day:'numeric',month:'long',year:'numeric',timeZone:'America/Santiago'}); }
  function fix(iso){ var p = iso.split('-').map(Number); return new Date(Date.UTC(p[0],p[1]-1,p[2],12)).toLocaleDateString('es-CL', {day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}); }
  function validIso(s){ if(!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false; var p = s.split('-').map(Number); var d = new Date(Date.UTC(p[0],p[1]-1,p[2])); return d.getUTCFullYear()===p[0] && d.getUTCMonth()===p[1]-1 && d.getUTCDate()===p[2]; }
  function diff(a,b,cls){ var A = a.split(' '), B = b.split(' '); return B.map(function(t,i){ return A[i] !== t ? '<mark class="'+(cls||'')+'">'+esc(t)+'</mark>' : esc(t); }).join(' '); }
  var CASES = [['2026-10-12','informe'],['2026-10-26','informe'],['2027-01-01','límite: cambio de año'],['2028-02-29','límite: año bisiesto']];
  var stepsEl = $('#steps'), pnl = $('#pnl'), recState = $('#recState');

  function recText(){
    if(S.verified) return '<span class="st good">✓ VERIFICADO</span> corrección comprobada';
    if(S.fixed) return '<span class="st good">CORREGIDO</span> falta la re-prueba';
    if(S.ran) return '<span class="st bad">✗ REPRODUCIDO</span> sin corregir';
    return '<span class="st bad">ABIERTO</span> sin reproducir';
  }
  function drawSteps(){
    stepsEl.innerHTML = STEPS.map(function(n,i){
      var done = (i===0) || (i===1 && S.ran) || (i===2 && S.ran) || (i===3 && S.fixed) || (i===4 && S.verified);
      return '<li><button type="button" data-i="'+i+'" class="'+(done && i!==S.step?'done':'')+'"'+(i===S.step?' aria-current="step"':'')+'>'+(i+1)+' · '+n+'</button></li>';
    }).join('');
    recState.innerHTML = recText();
    $('#prev').disabled = S.step === 0;
    $('#next').disabled = S.step === STEPS.length - 1;
  }
  var MON = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  function chips(){
    return CASES.map(function(c){ var p = c[0].split('-').map(Number); return '<button class="btn" type="button" data-d="'+c[0]+'" aria-pressed="'+(S.date===c[0])+'" title="'+esc(c[1])+'">'+p[2]+' '+MON[p[1]-1]+(p[0]===2026?'':' '+p[0])+'</button>'; }).join('');
  }
  function drawPanel(animate){
    var ok = validIso(S.date), exp = ok ? fix(S.date) : '', obs = ok ? (S.fixed ? fix(S.date) : bug(S.date)) : '', h = '';
    if(S.step === 0){
      h = '<h3>Resultado esperado</h3><p>Cuando una fecha se guarda como AAAA-MM-DD, la pantalla debe mostrar ese mismo día.</p>'+
        '<div class="ctl"><label class="mono" for="labDate">Fecha guardada</label><input id="labDate" type="date" value="'+esc(S.date)+'">'+chips()+'</div>'+
        (ok ? '<p class="mono" style="color:var(--on-block-2);margin:0">La pantalla debería mostrar</p><p class="big-d good">'+esc(exp)+'</p>'
            : '<p class="big-d" style="font-size:1.4rem;color:var(--mark-b)">Elige una fecha válida para continuar.</p>');
    } else if(S.step === 1){
      h = '<h3>Reproducir el defecto</h3><p>Se ejecutan los mismos pasos que seguiría quien prueba. Todavía sin la corrección.</p>'+
        '<ol class="run" id="runList"><li class="'+(S.ran?'ok':'')+'"><span class="ck">'+(S.ran?'✓':'1')+'</span>Guardar la fecha '+esc(S.date)+'</li><li class="'+(S.ran?'ok':'')+'"><span class="ck">'+(S.ran?'✓':'2')+'</span>Abrir la pantalla que la muestra</li><li class="'+(S.ran?'ok':'')+'"><span class="ck">'+(S.ran?'✓':'3')+'</span>Leer la fecha mostrada</li></ol>'+
        '<button class="btn solid" id="runBtn" type="button"'+(ok?'':' disabled')+'>'+(S.ran?'Ejecutar de nuevo':'Ejecutar los pasos')+'</button>'+
        (ok ? '' : '<p class="small">Vuelve al paso 1 y elige una fecha válida.</p>');
    } else if(S.step === 2){
      if(!S.ran){
        h = '<h3>Resultado observado</h3><p class="small">Aún no se reprodujo el defecto. Ejecuta los pasos en la etapa 2 para ver lo que muestra la pantalla.</p><button class="btn" type="button" id="goRun">Ir a reproducir</button>';
      } else {
        var same = exp === obs;
        h = '<h3>Resultado observado</h3><dl class="cmp"><dt>Esperado</dt><dd>'+esc(exp)+'</dd><dt>Observado</dt><dd class="'+(same?'':'')+'">'+(same ? esc(obs) : diff(exp,obs))+'</dd></dl>'+
          '<p>'+(same ? '<span class="st good">✓ COINCIDE</span> Con esta fecha el síntoma no aparece.' : '<span class="st bad">✗ DEFECTO</span> La pantalla muestra un día antes de lo guardado.')+'</p>'+
          '<p class="small">'+(S.fixed ? 'El ajuste está aplicado, por eso ya coincide.' : 'Con el ajuste aplicado esta diferencia desaparece; se prueba en el paso siguiente.')+'</p>';
      }
    } else if(S.step === 3){
      h = '<h3>Corregir</h3><p>Una causa típica de este síntoma: <code style="font:500 .9rem var(--f-mono)">'+esc(S.date)+'</code> se interpreta como medianoche UTC y, en Chile, esa hora cae el día anterior. El ajuste arma la fecha con su año, mes y día, sin pasar por la hora.</p><p class="small">El informe registra la corrección real en format-date.ts. Aquí se muestra solo el efecto.</p>'+
        '<div class="ctl"><button class="sw" id="fixSw" type="button" role="switch" aria-checked="'+S.fixed+'"><i aria-hidden="true"></i>Aplicar el ajuste</button></div>'+
        (ok ? '<p class="mono" style="color:var(--on-block-2);margin:0">La pantalla ahora muestra</p><p class="big-d '+(S.fixed?'good':'bad')+'" id="fixOut">'+esc(S.fixed ? fix(S.date) : bug(S.date))+'</p>' : '');
    } else {
      var rows = CASES.map(function(c,i){
        var r = S.vres && S.vres[i];
        var e = fix(c[0]), o = S.fixed ? fix(c[0]) : bug(c[0]);
        return '<tr><td>'+c[0]+'<span class="why">'+esc(c[1])+'</span></td><td>'+esc(e)+'</td><td>'+(r ? (e===o ? esc(o) : diff(e,o)) : '—')+'</td><td>'+(r ? (e===o ? '<span class="st good">✓</span>' : '<span class="st bad">✗</span>') : '·')+'</td></tr>';
      }).join('');
      h = '<h3>Verificar la corrección</h3><p>La re-prueba repite el caso original y suma casos límite.</p>'+
        '<p class="mono" style="color:var(--on-block-2);margin:12px 0 0">Ajuste: '+(S.fixed ? '<span class="st good">APLICADO</span>' : '<span class="st bad">SIN APLICAR</span>')+'</p>'+
        '<div class="rt-wrap"><table class="rt"><thead><tr><th scope="col">Fecha guardada</th><th scope="col">Esperado</th><th scope="col">Observado</th><th scope="col"><span class="sr">Veredicto</span></th></tr></thead><tbody>'+rows+'</tbody></table></div>'+
        '<div class="nav-l"><button class="btn solid" id="retest" type="button">Re-probar los 4 casos</button></div>'+
        '<p class="small" id="vMsg" role="status" style="margin-top:12px">'+(S.vres ? (S.verified ? 'Los cuatro casos coinciden: la corrección queda verificada.' : 'Hay diferencias. Aplica el ajuste en el paso 4 y vuelve a re-probar.') : 'Aún no se re-probó.')+'</p>';
    }
    pnl.innerHTML = h;
    if(animate && !reduce){ var bd = $('.big-d', pnl); if(bd){ bd.classList.add('swap'); } }
    drawSteps();
  }
  /* Ejecuciones del laboratorio (reproducir y re-probar). Cada una lleva un identificador; si el estado
     cambia, se cancela el temporizador pendiente y las devoluciones de llamada antiguas no hacen nada (PORT-QA-001). */
  var RUN = {id:0, t:0, kind:null};
  function cancelRun(){
    if(!RUN) return;
    RUN.id++; if(RUN.t){ clearTimeout(RUN.t); RUN.t = 0; }
    if(RUN.kind === 'retest'){ S.vres = null; S.verified = false; }
    RUN.kind = null;
  }
  function later(id, fn, ms){ RUN.t = setTimeout(function(){ RUN.t = 0; if(id === RUN.id) fn(); }, ms); }
  function go(n){ cancelRun(); S.step = Math.max(0, Math.min(STEPS.length-1, n)); drawPanel(false); }
  stepsEl.addEventListener('click', function(e){ var b = e.target.closest('button'); if(b) go(+b.dataset.i); });
  $('#prev').addEventListener('click', function(){ go(S.step-1); });
  $('#next').addEventListener('click', function(){ go(S.step+1); });
  function resetRun(){ cancelRun(); S.ran = false; S.verified = false; S.vres = null; }
  pnl.addEventListener('input', function(e){ if(e.target.id === 'labDate'){ S.date = e.target.value; resetRun(); var ok = validIso(S.date); var keep = e.target.selectionStart; drawPanel(true); var n = $('#labDate'); if(n){ n.focus(); } } });
  pnl.addEventListener('click', function(e){
    var t = e.target.closest('button'); if(!t) return;
    if(t.dataset.d){ S.date = t.dataset.d; resetRun(); drawPanel(true); var n = $('#labDate'); if(n) n.focus(); return; }
    if(t.id === 'goRun'){ go(1); return; }
    if(t.id === 'runBtn'){
      if(!validIso(S.date)) return;
      cancelRun();
      var id = RUN.id, items = $$('#runList li'); t.disabled = true; S.ran = false; S.verified = false; S.vres = null; RUN.kind = 'run';
      items.forEach(function(li){ li.classList.remove('ok'); $('.ck', li).textContent = '·'; });
      var i = 0;
      (function tick(){
        if(id !== RUN.id || !items.length || !items[0].isConnected) return;
        if(i < items.length){ items[i].classList.add('ok'); $('.ck', items[i]).textContent = '✓'; i++; later(id, tick, reduce ? 0 : 420); }
        else { RUN.kind = null; S.ran = true; drawPanel(false); recState.innerHTML = recText(); var nb = $('#runBtn'); if(nb) nb.focus(); }
      })();
      return;
    }
    if(t.id === 'fixSw'){ cancelRun(); S.fixed = !S.fixed; S.verified = false; S.vres = null; drawPanel(true); var f = $('#fixSw'); if(f) f.focus(); return; }
    if(t.id === 'retest'){
      if(RUN.kind === 'retest') return;
      cancelRun();
      var rid = RUN.id; RUN.kind = 'retest'; S.vres = [false,false,false,false]; var k = 0; t.disabled = true;
      (function tick(){
        if(rid !== RUN.id || !S.vres) return;
        if(k < 4){ S.vres[k] = true; k++; drawPanel(false); var r = $('#retest'); if(r) r.disabled = true; later(rid, tick, reduce ? 0 : 380); }
        else {
          RUN.kind = null;
          S.verified = CASES.every(function(c){ return fix(c[0]) === (S.fixed ? fix(c[0]) : bug(c[0])); });
          drawPanel(false); var r2 = $('#retest'); if(r2) r2.focus();
        }
      })();
    }
  });
  drawPanel(false);

  /* ---------- fichas de proyecto ---------- */
  var PROJ = {
    ayenhue:{title:'Ayenhue', kind:'Proyecto de título · en equipo',
      facts:[['Qué es','Sistema web para gestionar documentos, planificaciones y seguimiento institucional de un jardín infantil y sala cuna.'],['Para quién','Jardín Infantil y Sala Cuna Ayenhue, en Coltauco. Diez funcionarias: una directora, dos educadoras y siete técnicos.'],['Equipo','Rocío Orellana, Daniela Pinto y Mharcos Campos. INACAP Rancagua, 2026.'],['Estado','Examen de grado aprobado con nota 7,0 el 17 de diciembre de 2026. Aceptación institucional y medición de resultados: etapa siguiente.']],
      blocks:[['Alcance','Centraliza planificaciones, evidencias y registros, con permisos por rol y nivel educativo, historial de acciones, calendario, notificaciones y reportes. El despliegue institucional está previsto en Vercel y Supabase, con acceso mediante cuentas autorizadas; las pruebas documentadas son del entorno local.'],['Metodología','Levantamiento de requerimientos, procesos en BPMN, planificación con Scrum adaptado, evaluación económica, desarrollo por módulos, pruebas funcionales y documentación técnica.'],['Pruebas','22 historias de usuario y 69 criterios de aceptación, con casos positivos y negativos, cuentas y datos de prueba, sobre todo en entorno local. Cuatro defectos con corrección y re-prueba documentadas dentro de su alcance.'],['Mi aporte','Participé de forma transversal en el análisis, el diseño, el desarrollo y la verificación, y en la preparación y actualización de versiones, los ajustes funcionales, la resolución de incidencias y las verificaciones técnicas del despliegue, siempre dentro de un trabajo en equipo. No acredito una implementación institucional definitiva ni mantenimiento continuo en producción. El detalle por capítulo está en el caso de estudio.']]},
    artemet:{title:'Artemet', kind:'Innovación y emprendimiento · en equipo',
      facts:[['Qué es','Propuesta de sistema interno para registrar y seguir pedidos, con un pasaporte digital por pedido y código QR.'],['Para quién','Artemet Aceros Ltda., hojalatería a medida, con sucursales en Santa Cruz y San Vicente de Tagua Tagua.'],['Equipo','Rocío Orellana, Daniela Pinto, Sebastián Vega, Aníbal Mariqueo y Nicolás Barraza. Innovación y Emprendimiento III, INACAP Rancagua.'],['Estado','Prototipo de alta fidelidad v3.0 con datos demostrativos. Presentado el 15 de diciembre de 2026.']],
      blocks:[['Alcance','Gestión interna de pedidos y código QR, control de estados, plazos y responsables, avisos al cliente por los canales habituales y perfiles de Administrador y Operación por sucursal.'],['Validación','El prototipo se probó con un representante de la empresa y pasó de la versión 1 a la 3.0, incorporando control de plazos, responsables, niveles de acceso y comunicación oportuna.'],['Límites','La base de datos compartida, la autenticación real y la automatización de avisos son implementación futura. La evaluación económica son estimaciones académicas.'],['Mi aporte','Participé en la investigación y el diagnóstico, en el diseño del pasaporte digital y del flujo de estados, en el desarrollo del prototipo web, en la integración del código QR y en la validación, siempre dentro de un trabajo en equipo. El detalle está en el caso de estudio.']]}
  };
  var dlg = $('#reader'), opener = null;
  function fillSheet(id){
    var p = PROJ[id];
    $('#rTitle .fi').textContent = p.title; $('#rKind').textContent = 'Ficha · ' + p.kind;
    $('#rFacts').innerHTML = p.facts.map(function(f){ return '<div><dt>'+f[0]+'</dt><dd>'+esc(f[1])+'</dd></div>'; }).join('');
    $('#rBlocks').innerHTML = p.blocks.map(function(b){ var html = b[1].charAt(0) === '<'; return '<div class="blk"><span class="lab2 mono">'+b[0]+'</span>'+(html ? b[1] : '<p>'+esc(b[1])+'</p>')+'</div>'; }).join('');
    $('.sheet', dlg).scrollTop = 0;
  }
  function openSheet(btn, ev){
    opener = btn; fillSheet(btn.dataset.ficha);
    document.body.classList.add('lock'); dlg.showModal(); fitAll();
    if(!reduce && dlg.animate){
      var mobile = matchMedia('(max-width:819px)').matches, r = btn.getBoundingClientRect();
      var x = (ev && ev.detail) ? ev.clientX : r.left + r.width/2, y = (ev && ev.detail) ? ev.clientY : r.top + r.height/2;
      dlg.animate(mobile ? [{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0 0 0 0)'}] : [{clipPath:'circle(0px at '+x+'px '+y+'px)'},{clipPath:'circle(150vmax at '+x+'px '+y+'px)'}], {duration:600,easing:'cubic-bezier(.7,0,.2,1)'});
    }
    $('#rClose').focus();
  }
  function closeSheet(){
    function done(){ dlg.close(); document.body.classList.remove('lock'); if(opener) opener.focus(); }
    if(reduce || !dlg.animate){ done(); return; }
    var mobile = matchMedia('(max-width:819px)').matches;
    var a = dlg.animate(mobile ? [{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(100% 0 0 0)'}] : [{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(0 0 100% 0)'}], {duration:400,easing:'cubic-bezier(.7,0,.2,1)'});
    a.onfinish = done;
  }
  $$('[data-ficha]').forEach(function(b){ b.addEventListener('click', function(e){ openSheet(b, e); }); });
  $('#rClose').addEventListener('click', closeSheet);
  dlg.addEventListener('cancel', function(e){ e.preventDefault(); closeSheet(); });

  /* ---------- copiar correo ---------- */
  $('#copy').addEventListener('click', function(){
    var m = $('#mail'), msg = $('#copyMsg');
    function sel(){ var r = document.createRange(); r.selectNodeContents(m); var s = getSelection(); s.removeAllRanges(); s.addRange(r); msg.textContent = 'Seleccionado: cópialo con tu teclado.'; }
    try{ navigator.clipboard.writeText(m.textContent).then(function(){ msg.textContent = 'Correo copiado.'; setTimeout(function(){ msg.textContent = ''; }, 2400); }, sel); }catch(e){ sel(); }
  });

  /* ---------- visores de imágenes reales ---------- */
  /* Las imágenes son los originales recibidos. El visor solo encuadra regiones; no modifica los píxeles. */
  var VWS = [];
  var IMGS = {
    'ay-actual':{sets:[{label:'', src:'img/ay-bpmn-actual.webp', w:1299, h:871, ar:'16/10', arm:'4/3',
      alt:'Diagrama BPMN de la situación actual: una funcionaria busca información en su medio habitual, luego en otros medios, consulta a otra funcionaria y finalmente revisa y da seguimiento.',
      title:'BPMN · situación actual',
      src2:'Original. Tesis final, figura 3 (situación actual).',
      reg:[['Completo',[0,0,1,1],'El proceso actual completo, tal como se modeló antes del sistema.'],
        ['01 Fuente inicial',[0.08,0.04,0.42,0.40],'La funcionaria identifica la información requerida y la busca en el medio habitual: archivos locales, Google Drive o archivadores físicos.'],
        ['02 Otros soportes',[0.25,0.30,0.40,0.36],'Si no la encuentra, la busca en otros medios: WhatsApp, cuadernos y bitácoras u otros registros.'],
        ['03 Otra funcionaria',[0.28,0.55,0.46,0.42],'Si tampoco aparece, consulta a otra funcionaria. Si esa persona no tiene el antecedente, se informa que no está disponible.'],
        ['04 Reconstruir el estado',[0.58,0.04,0.42,0.50],'Con la información en mano se revisa el estado y se decide si requiere seguimiento.']]}]},
    'ay-proceso':{sets:[
      {id:'a', label:'Situación actual', src:'img/ay-bpmn-actual.webp', w:1299, h:871, ar:'16/10', arm:'4/3', alt:'Diagrama BPMN de la situación actual.', title:'BPMN · situación actual', src2:'Original. Tesis final, figura 3.',
       reg:[['Completo',[0,0,1,1],'Antes: la información está repartida entre varios soportes y depende del conocimiento de otras personas.'],
        ['Medio habitual',[0.08,0.04,0.42,0.40],'Archivos locales, Google Drive o archivadores físicos.'],
        ['Otros medios',[0.25,0.30,0.40,0.36],'WhatsApp, cuadernos y bitácoras, otros registros.'],
        ['Otra funcionaria',[0.28,0.55,0.46,0.42],'La consulta personal como último recurso.']]},
      {id:'p', label:'Situación propuesta', src:'img/ay-bpmn-propuesta.webp', w:1868, h:578, ar:'21/9', arm:'4/3', alt:'Diagrama BPMN de la situación propuesta: la usuaria ingresa al sistema, el sistema valida permisos por rol y nivel, muestra la información, registra seguimiento con historial y gestiona notificaciones.', title:'BPMN · situación propuesta', src2:'Original. Tesis final, figura 5 (situación propuesta).',
       reg:[['Completo',[0,0,1,1],'Después: un solo recorrido en el sistema, con permisos, historial y notificaciones.'],
        ['Ingreso y permisos',[0.03,0.05,0.22,0.50],'La usuaria ingresa y elige un módulo. El sistema valida los permisos de consulta según rol y nivel; si no hay acceso, informa la restricción.'],
        ['Consulta y revisión',[0.19,0.03,0.30,0.50],'Se consulta la información registrada y se muestran estado y antecedentes. La usuaria decide si requiere seguimiento o acción.'],
        ['Registro e historial',[0.35,0.15,0.35,0.60],'Si la modificación está autorizada, el sistema guarda el registro, lo deja en el historial, actualiza el estado y gestiona la notificación.'],
        ['Acción pendiente',[0.62,0.20,0.36,0.78],'Si queda una acción o compromiso pendiente, lo revisa la funcionaria responsable, que registra el avance o solicita el cambio de estado.']]}]},
    'ay-casos':{sets:[{label:'', src:'img/ay-casos-uso.webp', w:1192, h:953, ar:'4/3', arm:'4/3', alt:'Diagrama de casos de uso del Sistema Ayenhue con cuatro actores: educadora de párvulos, técnico en párvulos, administrador y directora.', title:'Casos de uso del sistema', src2:'Original. Tesis final, figura 10; las diapositivas 9 a 13 de la defensa recortan este diagrama.',
      reg:[['Todos',[0,0,1,1],'Cuatro roles con casos de uso distintos. Todos validan al usuario antes de operar.'],
        ['Educadora de párvulos',[0,0.12,0.52,0.42],'Gestiona la planificación pedagógica, con objetivos curriculares y evidencias de aula, y la documentación y las familias: entrevistas y actas de reunión.'],
        ['Técnico en párvulos',[0,0.56,0.52,0.30],'Registra apoyo pedagógico, gestiona acuerdos y compromisos y aporta archivos y evidencias de nivel.'],
        ['Administrador',[0.5,0.06,0.5,0.42],'Gestiona usuarios y accesos: registra nuevos trabajadores y configura permisos y roles.'],
        ['Directora',[0.5,0.52,0.5,0.38],'Supervisa la gestión general y los gastos: presupuesto y gastos, autorización de nuevas cuentas y consulta del historial de auditoría.']]}]},
    'ay-modelo':{sets:[{label:'', src:'img/ay-modelo-17.webp', w:1019, h:1409, ar:'5/4', arm:'4/5', mw:'760px', alt:'Modelo relacional representativo de 17 tablas del sistema, agrupadas por colores: núcleo pedagógico, familias y actas, administración y equipo.', title:'Modelo relacional representativo · 17 tablas', src2:'Original. Tesis final, figura 13. Representativo: no es el esquema completo de la base de datos.',
      reg:[['Completo',[0,0,1,1],'Representativo de 17 tablas. El corte técnico del 28-10-2026 registra 71 tablas públicas con RLS: este modelo no es el esquema completo.'],
        ['Equipo y niveles',[0,0.02,0.40,0.45],'Niveles educativos, tipos de responsabilidad, responsabilidades y miembros del equipo, y presupuestos anuales.'],
        ['Perfiles y planificaciones',[0.36,0.14,0.32,0.34],'Perfiles y planificaciones pedagógicas: es el núcleo del fragmento de arriba.'],
        ['Experiencias y evidencias',[0.36,0.40,0.32,0.56],'Experiencias pedagógicas, sus objetivos y las evidencias, vinculadas a la planificación.'],
        ['Familias y actas',[0.70,0.02,0.30,0.52],'Actas de reuniones y sus acuerdos, y entrevistas con familias.'],
        ['Administración',[0.70,0.50,0.30,0.48],'Documentos de la biblioteca, gastos de dirección y sus categorías.']]}]},
    'ay-ciclo':{sets:[{label:'', src:'img/ay-bpmn-ciclo.webp', w:1862, h:482, ar:'21/9', arm:'4/3', alt:'Diagrama BPMN del ciclo de planificaciones con tres carriles: educadora de párvulos, técnica en educación parvularia y directora.', title:'BPMN · ciclo de planificaciones', src2:'Original. Tesis final, figura 7 (ciclo de planificaciones). Es un diagrama de proceso, no un resultado de puesta en marcha.',
      reg:[['Completo',[0,0,1,1],'Tres carriles: educadora, técnica y directora.'],
        ['Borrador y aportes',[0.04,0.02,0.52,0.60],'La educadora elabora el borrador y lo comparte. La técnica revisa y comunica aportes. La educadora decide si los integra y presenta la planificación a Dirección.'],
        ['Revisión de Dirección',[0.50,0.50,0.30,0.48],'La directora revisa: si aprueba, la planificación sigue; si no, comunica observaciones para corregirla.'],
        ['Ejecución y cierre',[0.66,0.02,0.34,0.60],'Se desarrollan las experiencias, se apoya el registro de evidencias, se evalúa lo implementado y se cierra y archiva la planificación.']]}]},
    'ay-arq':{sets:[{label:'', src:'img/ay-arquitectura.webp', w:1456, h:939, ar:'3/2', arm:'4/3', alt:'Diagrama de la arquitectura TI propuesta: usuarias, aplicación Next.js en Vercel, servicios Supabase con autenticación, PostgreSQL y almacenamiento, controles transversales y continuidad prevista.', title:'Arquitectura TI propuesta', src2:'Original. Tesis final, figura 9. Despliegue institucional previsto; desarrollo y pruebas locales documentados.',
      reg:[['Completa',[0,0,1,1],'Es una arquitectura propuesta. El diagrama aclara que no se acredita operación cloud ni respaldo efectivo.'],
        ['Acceso',[0.01,0.10,0.20,0.58],'Diez usuarias directas: 1 directora, 2 educadoras y 7 técnicos. La administración técnica queda fuera de las diez.'],
        ['Aplicación',[0.21,0.15,0.33,0.52],'Next.js 16.2.12, React y TypeScript: presentación, lógica de aplicación y acceso a servicios, con autorización por sesión, rol, nivel y estado.'],
        ['Servicios',[0.58,0.15,0.40,0.52],'Autenticación, base PostgreSQL con políticas RLS y almacenamiento privado de archivos.'],
        ['Controles',[0.01,0.68,0.52,0.28],'Seguridad, verificación y operación prevista: autenticación y autorización, pruebas técnicas, permisos y trazabilidad.'],
        ['Continuidad',[0.54,0.68,0.46,0.30],'Respaldo diario de la base de datos y copia externa de archivos, previstos. La restauración es una meta, no un resultado.']]}]},
    'ay-seg':{sets:[{label:'', src:'img/ay-panel-administracion.webp', w:1202, h:597, ar:'21/9', arm:'16/9', kmax:1, alt:'Panel de Administración de Gestión Ayenhue en el entorno de demostración del 14 de diciembre de 2026: mensaje de privacidad, acciones de gestión de usuarios y accesos, y resumen técnico del sistema.', title:'Ayenhue · panel de Administración (demostración)', src2:'Recorte sin retoques de una pieza recuperada del proyecto. Entorno de demostración, 14-12-2026. No es una prueba exhaustiva de seguridad ni evidencia de operación institucional.',
      reg:[['Pantalla completa',[0,0,1,1],'Panel de Administración de la cuenta de demostración. Es el perfil técnico, distinto del de Dirección.'],
        ['Privacidad',[0.22,0.15,0.69,0.24],'El propio panel indica que, por privacidad, esa cuenta no accede al contenido pedagógico, familiar ni financiero.'],
        ['Gestión',[0.22,0.38,0.69,0.2],'Accesos directos para gestionar usuarios y accesos, ver la auditoría y revisar equipo y niveles.'],
        ['Vista técnica',[0.22,0.66,0.69,0.34],'Un resumen operativo con conteos técnicos que no exponen el contenido de los registros.']]}]},
    'ay-plan':{sets:[{label:'', src:'img/ay-planificacion-cerrada.webp', w:1242, h:623, ar:'16/9', arm:'4/3', kmax:1, alt:'Detalle de una planificación de demostración con estado Cerrada en Gestión Ayenhue: ciclo pedagógico de cinco etapas con la última marcada, aviso de ciclo cerrado y pestañas del expediente.', title:'Ayenhue · planificación cerrada (demostración)', src2:'Recorte sin retoques de una pieza recuperada del proyecto. Entorno de demostración, 14-12-2026. No acredita resultados institucionales.',
      reg:[['Pantalla completa',[0,0,1,1],'Detalle de una planificación de demostración, en la cuenta «Educadora Demo 01».'],
        ['La planificación',[0.3,0.19,0.52,0.18],'Una planificación de aula marcada como Cerrada, con título y fecha de demostración.'],
        ['Ciclo pedagógico',[0.3,0.37,0.52,0.2],'Cinco etapas: preparar, planificar, implementar, reflexionar y cerrar. La última es la que está activa.'],
        ['Ciclo cerrado',[0.3,0.56,0.52,0.17],'Al cerrarse, la planificación queda en modo de consulta y respaldo: no admite cambios de contenido, reprogramaciones ni nuevos aportes.'],
        ['Expediente',[0.3,0.72,0.52,0.28],'Pestañas del expediente: preparación, implementación, trabajo colaborativo, reflexión e historial.']]}]},
    'ay-ui':{sets:[{label:'', src:'img/ay-panel-educadora.webp', w:1744, h:510, ar:'21/9', arm:'16/9', kmax:1, alt:'Panel de inicio de una cuenta de demostración de Educadora en Gestión Ayenhue: menú por módulos, acciones rápidas e indicadores del nivel.', title:'Ayenhue · panel de Educadora (demostración)', src2:'Recorte sin retoques de una pieza recuperada del proyecto. Entorno de demostración, 14-12-2026, cuenta «Educadora Demo 01». Datos demostrativos.',
      reg:[['Pantalla completa',[0,0,1,1],'Pantalla de inicio de la cuenta de demostración de Educadora.'],
        ['Menú',[0,0.08,0.125,0.92],'El menú agrupa los módulos en Principal, Pedagógico e Institucional.'],
        ['Acciones rápidas',[0.22,0.52,0.68,0.29],'Cuatro accesos directos: nueva planificación, subir evidencia, nueva entrevista y registrar acuerdo.'],
        ['Indicadores',[0.22,0.83,0.68,0.17],'Tres indicadores del nivel: planificaciones con observaciones, aportes del nivel y evidencias registradas. Las cifras son de la cuenta de demostración.']]}]},
    'ay-mod':{sets:[{label:'', src:'img/ay-evaluaciones-calendario.webp', w:1744, h:437, ar:'2/1', arm:'16/9', kmax:1, alt:'Dos pantallas del entorno de demostración de Gestión Ayenhue: carpetas de evaluaciones de la Sala Cuna Heterogénea 2026 y calendario de diciembre de 2026 con filtros y detalle del día.', title:'Ayenhue · evaluaciones y calendario (demostración)', src2:'Recorte sin retoques de una pieza recuperada del proyecto. Entorno de demostración, 14-12-2026. No se atribuyen resultados a producción.',
      reg:[['Las dos pantallas',[0,0,1,1],'Evaluaciones y calendario, en la misma cuenta de demostración.'],
        ['Evaluaciones',[0,0,0.49,1],'Carpetas de evaluación diagnóstica, de proceso y de cierre de la Sala Cuna Heterogénea 2026, con pestañas de archivos, análisis y registros anteriores.'],
        ['Calendario',[0.51,0,0.49,1],'Calendario de diciembre de 2026, con filtros por nivel, tipo de evento y estado, y el detalle del día seleccionado.']]}]},
    'ar-ui':{sets:[{id:'p', label:'Panel de gestión', src:'img/ar-panel-gestion.webp', w:1112, h:747, ar:'16/10', arm:'4/3', kmax:1, alt:'Panel de gestión operativa del mockup v3.0 de Artemet con datos demostrativos: contadores de pedidos por estado, alcance del perfil Administrador y control de plazos.', title:'Artemet · panel de gestión (mockup v3.0)', src2:'Recorte sin retoques de una pieza recuperada del proyecto. Mockup v3.0, datos demostrativos y nombres ocultos. Permisos simulados, no autenticación productiva.',
       reg:[['Pantalla completa',[0,0,1,1],'Panel de gestión operativa con el perfil Administrador, en el prototipo con datos demostrativos.'],
        ['Menú',[0,0.07,0.17,0.93],'Inicio, pedidos, nuevo pedido, consultar QR e historial, con un selector de sucursal visible.'],
        ['Por estado',[0.195,0.26,0.8,0.17],'Contadores de pedidos totales, recibidos, en fabricación, terminados y entregados.'],
        ['Alcance del perfil',[0.195,0.45,0.8,0.27],'El perfil Administrador ve ambas sucursales, registra y edita pedidos, actualiza estados, avisa al cliente y archiva. El propio prototipo aclara que una implementación real requeriría autenticación individual.'],
        ['Control de plazos',[0.195,0.74,0.8,0.26],'Pedidos atrasados, próximos a vencer y en plazo, con datos demostrativos.']]},
      {id:'l', label:'Listado de pedidos', src:'img/ar-listado-pedidos.webp', w:974, h:719, ar:'16/10', arm:'4/3', kmax:1, alt:'Listado de pedidos del mockup v3.0 de Artemet con búsqueda, filtros por sucursal y estado, y filas con producto, sucursal, estado, entrega estimada, plazo y última actualización. Clientes enmascarados.', title:'Artemet · listado de pedidos (mockup v3.0)', src2:'Recorte sin retoques de una pieza recuperada del proyecto. Mockup v3.0, datos demostrativos, clientes y nombres enmascarados.',
       reg:[['Pantalla completa',[0,0,1,1],'Listado de pedidos con datos demostrativos.'],
        ['Búsqueda y filtros',[0.19,0.31,0.8,0.12],'Búsqueda por número de pedido, cliente, producto o medidas, con filtros por sucursal, estado y orden.'],
        ['Estados y plazos',[0.19,0.43,0.8,0.57],'Cada fila muestra producto, sucursal, estado, entrega estimada, plazo y última actualización. Los clientes están enmascarados.'],
        ['Acciones por pedido',[0.84,0.5,0.15,0.5],'Accesos a la ficha, al cambio de estado, al QR y al historial de cada pedido.']]}]},
    'ar-flujo2':{sets:[{label:'', src:'img/ar-flujo-propuesto.webp', w:1920, h:1080, ar:'16/9', arm:'4/3', kmax:1, alt:'Flujo propuesto de un pedido en Artemet: registro digital con ficha, sucursal e identificación QR; cuatro estados, recibido, en fabricación, terminado y entregado; y trazabilidad durante todo el ciclo.', title:'Artemet · proceso propuesto', src2:'Síntesis editorial del flujo propuesto. No es un BPMN original ni una ejecución en producción.',
      reg:[['Completo',[0,0,1,1],'Del registro del pedido a la entrega, como propuesta de digitalización.'],
        ['Registro digital',[0.04,0.26,0.92,0.12],'El punto de entrada: crear la ficha del pedido, asignar sucursal y generar la identificación QR.'],
        ['Cuatro estados',[0.04,0.42,0.92,0.28],'Recibido, en fabricación, terminado y entregado.'],
        ['Trazabilidad',[0.04,0.74,0.92,0.14],'Historial de cambios, control de plazos, consulta por QR y acceso por perfil, tal como lo plantea la propuesta.']]}]},
    'ar-roles':{sets:[{label:'', src:'img/ar-roles-v24.webp', w:1920, h:1962, ar:'21/9', arm:'4/3', alt:'Pantalla de inicio del perfil Operación de San Vicente en una versión anterior del mockup de Artemet (v2.4): alcance del perfil, control de plazos y pedidos de su sucursal, con los nombres de clientes de ejemplo ocultos.', title:'Artemet · roles y acceso por sucursal (mockup v2.4)', src2:'Mockup v2.4, anterior a la v3.0. Nombres de clientes de ejemplo ocultos. Datos demostrativos, no producción.',
      reg:[['Pantalla completa',[0,0,1,1],'El perfil de Operación de San Vicente: solo ve su sucursal.'],
        ['Alcance del perfil',[0.16,0.22,0.84,0.17],'Puede ver su sucursal, consultar ficha, QR e historial y actualizar estados y observaciones. Sin edición administrativa ni avisos comerciales.'],
        ['Control de plazos',[0.16,0.39,0.84,0.16],'Los plazos de esa sucursal: 2 atrasados, 1 próximo a vencer y 0 en plazo, con datos demostrativos.'],
        ['Pedidos de su sucursal',[0.16,0.74,0.84,0.25],'El listado muestra solo pedidos de San Vicente. El prototipo aclara que representa la lógica de permisos y que una implementación real requeriría autenticación individual.']]}]}
  };
  var idDlg = $('#imgDlg'), idOpener = null;
  function openOriginal(set, btn){
    idOpener = btn; $('#idTitle').textContent = set.title; var im = $('#idImg'); im.src = set.src; im.alt = set.alt;
    document.body.classList.add('lock'); idDlg.showModal(); $('.imgbox', idDlg).scrollTop = 0; $('.imgbox', idDlg).scrollLeft = 0; $('#idClose').focus();
  }
  function closeOriginal(){ idDlg.close(); document.body.classList.remove('lock'); if(idOpener) idOpener.focus(); }
  $('#idClose').addEventListener('click', closeOriginal);
  idDlg.addEventListener('cancel', function(e){ e.preventDefault(); closeOriginal(); });

  function buildVW(host){
    var cfg = IMGS[host.dataset.vw], si = 0, ri = 0;
    host.innerHTML = '<figure class="vw"><div class="vtools"></div><div class="vp" role="img"><img decoding="async" loading="lazy"></div><figcaption class="vnote" aria-live="polite"></figcaption><div class="vacts"><button class="btn" type="button" data-a="open">Abrir a tamaño real</button></div><p class="vsrc"></p><details class="vlist"><summary>Leer las zonas como texto</summary><div class="vlt"></div></details></figure>';
    var vlt = $('.vlt', host), tools = $('.vtools', host), vp = $('.vp', host), img = $('img', vp), note = $('.vnote', host), src = $('.vsrc', host), openBtn = $('[data-a="open"]', host);
    function drawTools(){
      var html = '';
      if(cfg.sets.length > 1){ html += '<div class="seg" role="group" aria-label="Versión del diagrama">'+cfg.sets.map(function(s,i){ return '<button type="button" data-s="'+i+'" aria-pressed="'+(i===si)+'">'+esc(s.label)+'</button>'; }).join('')+'</div>'; }
      html += '<div class="seg" role="group" aria-label="Región del diagrama">'+cfg.sets[si].reg.map(function(r,i){ return '<button type="button" data-r="'+i+'" aria-pressed="'+(i===ri)+'">'+esc(r[0])+'</button>'; }).join('')+'</div>';
      tools.innerHTML = html;
    }
    function place(){
      var s = cfg.sets[si], r = s.reg[ri][1], W = vp.clientWidth, H = vp.clientHeight; if(!W || !H) return;
      var k = Math.min(W/(r[2]*s.w), H/(r[3]*s.h)); k = Math.min(k, s.kmax || 1.4);
      var tx = W/2 - (r[0]+r[2]/2)*s.w*k, ty = H/2 - (r[1]+r[3]/2)*s.h*k;
      img.style.transform = 'translate('+tx+'px,'+ty+'px) scale('+k+')';
    }
    function paint(setChanged){
      var s = cfg.sets[si];
      if(setChanged){
        vp.style.setProperty('--ar', s.ar); vp.style.setProperty('--arm', s.arm || '4/3'); vp.style.setProperty('--mw', s.mw || '100%');
        var t = img.style.transition; img.style.transition = 'none';
        img.src = s.src; img.width = s.w; img.height = s.h; img.style.width = s.w+'px'; img.style.height = s.h+'px'; img.alt = '';
        vp.setAttribute('aria-label', s.alt);
        place(); void img.offsetWidth; img.style.transition = t;
      } else { place(); }
      note.innerHTML = '<b>'+esc(s.reg[ri][0])+'</b>'+esc(s.reg[ri][2]);
      if(setChanged){
        vlt.innerHTML = '<p>'+esc(s.alt)+'</p><ul>'+s.reg.slice(1).map(function(r){ return '<li><b>'+esc(r[0])+'.</b> '+esc(r[2])+'</li>'; }).join('')+'</ul>';
      }
      src.textContent = s.src2; openBtn.dataset.a = 'open';
    }
    drawTools(); paint(true);
    host.addEventListener('click', function(e){
      var b = e.target.closest('button'); if(!b) return;
      if(b.dataset.a === 'open'){ openOriginal(cfg.sets[si], b); return; }
      if(b.dataset.s !== undefined){ si = +b.dataset.s; ri = 0; drawTools(); paint(true); var nb = $('[data-s="'+si+'"]', host); if(nb) nb.focus(); return; }
      if(b.dataset.r !== undefined){ ri = +b.dataset.r; drawTools(); paint(false); var nr = $('[data-r="'+ri+'"]', host); if(nr) nr.focus(); }
    });
    VWS.push({place:place});
  }
  $$('.vwx').forEach(buildVW);
  addEventListener('resize', function(){ VWS.forEach(function(v){ v.place(); }); });

  /* ---------- navegación entre portada y casos ---------- */
  var views = $$('.view');
  var ROUTES = {inicio:['home',null], perspectivas:['home','perspectivas'], proyectos:['home','proyectos'], competencias:['home','competencias'], contacto:['home','contacto'], 'caso-ayenhue':['ayenhue',null], 'caso-artemet':['artemet',null], 'laboratorio-qa':['lab',null]};
  var TITLES = {home:'Rocío Orellana · QA, análisis funcional y frontend', ayenhue:'Ayenhue · Rocío Orellana', artemet:'Artemet · Rocío Orellana', lab:'Laboratorio de QA · Rocío Orellana'};
  var curView = null, firstRoute = true;
  function parseHash(){
    var hs = (location.hash || '').replace(/^#/, ''), m = hs.match(/^caso-ayenhue-([1-7])$/), m2 = hs.match(/^caso-artemet-([1-5])$/);
    if(m) return {v:'ayenhue', t:'ay-'+m[1], rail:'#caso-ayenhue'};
    if(m2) return {v:'artemet', t:'ar-'+m2[1], rail:'#caso-artemet'};
    if(hs === 'contenido'){ /* enlace «Saltar al contenido» abierto sin JavaScript o pegado: conserva la vista actual */
      var cur = curView || 'home';
      return {v:cur, t:null, rail:{home:'#inicio', ayenhue:'#caso-ayenhue', artemet:'#caso-artemet', lab:'#laboratorio-qa'}[cur], keep:true};
    }
    /* Solo rutas propias: «constructor», «__proto__», «toString», etc. no existen en ROUTES */
    var r = Object.prototype.hasOwnProperty.call(ROUTES, hs) ? ROUTES[hs] : null;
    if(!r) return {v:'home', t:null, rail:'#inicio', unknown:true};
    var rail = {home:'#inicio', ayenhue:'#caso-ayenhue', artemet:'#caso-artemet', lab:'#laboratorio-qa'}[r[0]];
    if(r[1] === 'perspectivas' || r[1] === 'competencias') rail = '#perspectivas'; if(r[1] === 'contacto') rail = '#contacto'; if(r[1] === 'proyectos') rail = null;
    return {v:r[0], t:r[1], rail:rail};
  }
  var links = $$('.rail a');
  function setRail(href){ links.forEach(function(a){ a.setAttribute('aria-current', href && a.getAttribute('href') === href ? 'true' : 'false'); }); }
  function applyRoute(rt, changed){
    if(curView === 'lab' && rt.v !== 'lab'){ cancelRun(); drawPanel(false); }
    views.forEach(function(el){ var d = el.dataset.view; el.hidden = rt.v === 'home' ? !(d === 'home' || d === 'home2') : d !== rt.v; });
    curView = rt.v; document.title = TITLES[rt.v]; setRail(rt.rail);
    fitAll(); VWS.forEach(function(v){ v.place(); });
    var t = rt.t && document.getElementById(rt.t);
    if(t){ t.scrollIntoView({behavior: changed ? 'instant' : 'smooth', block:'start'}); }
    else { window.scrollTo({top:0, behavior:'instant'}); }
    if(changed && !firstRoute){
      var hd = $('.view:not([hidden]) h1, .view:not([hidden]) h2'); if(hd){ hd.setAttribute('tabindex','-1'); hd.focus({preventScroll:true}); }
    }
  }
  function route(){
    var rt = parseHash();
    if(rt.unknown){ /* ruta desconocida: vuelve a una vista válida y deja la URL coherente (sin crear una entrada extra en el historial) */
      try{ history.replaceState(null, '', location.pathname + location.search + '#inicio'); }catch(e){ /* file:// u otros: se muestra el inicio igual */ }
    }
    var changed = curView !== rt.v;
    if(changed && !firstRoute && document.startViewTransition && !reduce){ document.startViewTransition(function(){ applyRoute(rt, true); }); }
    else { applyRoute(rt, changed); }
    firstRoute = false;
  }
  addEventListener('hashchange', route);
  route();
  /* «Saltar al contenido»: no cambia la ruta; lleva el foco al contenido principal de la vista actual */
  var skip = $('.skip'), mainEl = $('#contenido');
  if(skip && mainEl){
    skip.addEventListener('click', function(e){
      e.preventDefault();
      mainEl.setAttribute('tabindex', '-1');
      mainEl.focus({preventScroll:true});
      mainEl.scrollIntoView({behavior:'instant', block:'start'});
    });
  }
  /* Barras fijas (barra superior de los casos y barra inferior del móvil): reservan espacio para que el foco no quede tapado */
  var rail = $('.rail');
  function obscured(){
    var top = 0, bottom = 0;
    var bb = $('.view:not([hidden]) .backbar');
    if(bb) top = bb.getBoundingClientRect().height;
    if(rail && getComputedStyle(rail).bottom === '0px' && getComputedStyle(rail).top !== '0px') bottom = rail.getBoundingClientRect().height;
    var rs = document.documentElement.style;
    rs.setProperty('--obs-top', top + 'px'); rs.setProperty('--obs-bottom', bottom + 'px');
    return {top:top, bottom:bottom};
  }
  (window.requestIdleCallback || function(f){ setTimeout(f, 200); })(obscured); addEventListener('resize', obscured); addEventListener('hashchange', function(){ setTimeout(obscured, 0); });
  document.addEventListener('focusin', function(e){
    var o = obscured(), el = e.target; if(!el || !el.getBoundingClientRect || el === mainEl) return;
    var r = el.getBoundingClientRect(), sat = parseFloat(getComputedStyle(document.body, '::before').height) || 0;
    if(r.height === 0 && r.width === 0) return;
    var topLimit = o.top + sat + 8, bottomLimit = innerHeight - o.bottom - 8;
    if(r.top < topLimit) window.scrollBy({top: r.top - topLimit, behavior:'instant'});
    else if(r.bottom > bottomLimit) window.scrollBy({top: r.bottom - bottomLimit, behavior:'instant'});
  });
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting && curView === 'home'){ setRail(e.target.id === 'proyectos' ? null : '#'+e.target.id); } });
    },{rootMargin:'-35% 0px -60% 0px'});
    ['inicio','perspectivas','proyectos','contacto'].forEach(function(id){ var s = document.getElementById(id); if(s) io.observe(s); });
  }
  setProbe('fixed');
})();
