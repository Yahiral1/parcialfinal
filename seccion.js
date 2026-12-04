(function () {
  const params = new URLSearchParams(location.search);
  const title = params.get('titulo') || 'Servicios Entel';
  const route = (params.get('ruta') || '').toLowerCase();
  const clean = title.replace(/\s+/g, ' ').trim();
  const $ = id => document.getElementById(id);

  const catalogo = [
    {grupo:'Móvil', match:/movil|postpago|prepago|simple|paquete|recarga|roaming|blackberry|sms|credito|portabilidad|volte|chip|tope|mujer|emepp/i, img:'assets/movil.png', desc:'Comunicación móvil, planes y alternativas para mantenerte conectado. Consulta las opciones de prepago, postpago, paquetes y servicios adicionales disponibles en el portal.', links:[['Planes Postpago','index.php/movil/para-ti/postpago'],['Planes Prepago','index.php/movil/para-ti/prepago/prepago-planes'],['Paquetes Entel','index.php/movil/para-ti/prepago/prepago-paquetes'],['Recarga Nacional','index.php/movil/para-ti/prepago/prepago-recarga-nac'],['Recarga Internacional','index.php/movil/para-ti/prepago/prepago-recarga-int'],['Roaming Internacional','index.php/movil/para-ti/roaming'],['Promociones','index.php/promociones'],['Portabilidad numérica','index.php/portabilidad']]},
    {grupo:'Internet', match:/internet|fibra|adsl|wimax|dial|lte|modem|módem|navega/i, img:'assets/internet.png', desc:'Opciones de conectividad para el hogar y para navegar desde distintos dispositivos. Explora las alternativas de internet fijo, fibra óptica y conexiones móviles que aparecen en el catálogo de 2019.', links:[['Internet ADSL','index.php/internet/nuestros-servicios/internet-adsl'],['Internet por Fibra Óptica Hogar','index.php/internet/nuestros-servicios/internet-por-fibra-optica'],['Internet 4G Prepago','index.php/internet/nuestros-servicios/internet-4g/post-basico-2'],['Internet 4G Postpago','index.php/internet/nuestros-servicios/internet-4g/post-pago'],['4G LTE Módem','index.php/internet/nuestros-servicios/internet-lte/4g-lte-modem'],['4G LTE Familia','index.php/internet/nuestros-servicios/internet-lte/4g-lte-familia'],['Internet Dial Up','index.php/internet/nuestros-servicios/internet-lte-2/internet-dial-up'],['Internet Wimax','index.php/internet/nuestros-servicios/internet-lte-2/internet-wimax']]},
    {grupo:'Telefonía IP', match:/voz|vozip|telefon|larga distancia|nacional|internacional|tarjeta|linea|línea|punto entel|telecentro|backtone/i, img:'assets/vozip.png', desc:'Servicios de comunicación y telefonía que forman parte de la oferta histórica de Entel. Revisa las modalidades y las opciones relacionadas que se muestran en el menú del portal.', links:[['VOZip Prepago','index.php/telefonia-ip/voz-ip/vozip-pre'],['VOZip Postpago','index.php/telefonia-ip/voz-ip/vozip-post'],['VOZip por Fibra Óptica','index.php/telefonia-ip/voz-ip/vozip-por-fibra-optica'],['Cómo Configurar','index.php/telefonia-ip/voz-ip/como-configurar'],['Larga Distancia Nacional','index.php/otros-servicios/otros-servicios-ld/otros-servicios-ld-ldn'],['Larga Distancia Internacional','index.php/otros-servicios/otros-servicios-ld/otros-servicios-ld-ldi'],['Línea Entel','index.php/otros-servicios/otros-servicios-fija/otros-servicios-le'],['Punto Entel','index.php/otros-servicios/otros-servicios-tp/otros-servicios-tp-pe']]},
    {grupo:'Entel TV', match:/entel tv|televisi|instalaci|modalidades de recarga/i, img:'assets/entel-nuevo-logo-Bolivia-ok.png', desc:'Información sobre el servicio de televisión de Entel, sus modalidades y los detalles de instalación que estaban organizados en el portal de 2019.', links:[['¿Qué es Entel TV?','index.php/entel-tv-principal/que-es-entel-tv'],['Televisión por Fibra Óptica','index.php/entel-tv-principal/television-por-fibra-optica-de-entel'],['Información de la instalación','index.php/entel-tv-principal/informacion-de-la-instalacion'],['Modalidades de recarga','index.php/entel-tv-principal/modalidades-de-recarga']]},
    {grupo:'Institucional', match:/institucional|prensa|socios|contrataciones|proveedores|noticia|entel informa|derechos|obligaciones|términos|terminos|kioscos/i, img:'assets/entel-nuevo-logo-Bolivia-ok.png', desc:'Información corporativa, noticias, comunicados y contenidos institucionales de Entel Bolivia conservados en la captura del sitio.', links:[['Institucional','index.php/presentacion1'],['Socios Estratégicos','index.php/aqui-entel'],['Prensa','index.php/sala-de-prensa/noticias'],['Contrataciones y Proveedores','index.php/licitaciones/licitaciones/vigentes'],['Entel Informa','index.php/entel-informa'],['Derechos y Obligaciones','index.php/der-oblig'],['Términos y Condiciones','index.php/terminos-y-condiciones']]},
    {grupo:'Equipos y combos', match:/equipo|celular|multiplay|duo|combo|4play|empresa/i, img:'assets/ACTIVA_TU_NUEVO_CHIP.jpg', desc:'Consulta las categorías de equipos, celulares y paquetes combinados que aparecen en el portal de Entel.', links:[['Celulares y Equipos','index.php/equipos-celulares'],['Multiplay','index.php/combos-4play'],['Duo','index.php/duo'],['Entel TV','index.php/entel-tv-principal']]}
  ];
  let category = catalogo.find(c => c.match.test(clean + ' ' + route));
  if (!category && /internet/i.test(route)) category = catalogo[1];
  if (!category && /entel-tv/i.test(route)) category = catalogo[3];
  if (!category && /movil/i.test(route)) category = catalogo[0];
  if (!category) category = {grupo:'Servicios Entel',img:'assets/entel-nuevo-logo-Bolivia-ok.png',desc:'Esta sección reúne información del servicio seleccionado y accesos a otras áreas del portal Entel Bolivia de 2019.',links:[...catalogo[0].links.slice(0,3),...catalogo[1].links.slice(0,3),...catalogo[3].links]};

  $('titulo-seccion').textContent = clean;
  $('miga-actual').textContent = clean;
  document.title = clean + ' | Entel Bolivia';
  $('descripcion-seccion').textContent = category.desc;
  $('subtitulo-seccion').textContent = clean;
  $('texto-seccion').textContent = category.desc + ' Esta réplica permite recorrer las opciones relacionadas sin salir del sitio local.';
  $('imagen-seccion').src = category.img;
  $('imagen-seccion').alt = category.grupo;

  const allLinks = [...category.links];
  // Prioriza la propia categoría cuando coincide con el enlace seleccionado.
  const cards = $('opciones-grid');
  allLinks.forEach(([name, path]) => {
    const a = document.createElement('a');
    a.className = 'opcion-card';
    a.href = 'seccion.html?titulo=' + encodeURIComponent(name) + '&ruta=' + encodeURIComponent(path);
    a.innerHTML = '<span class="opcion-punto" aria-hidden="true"></span><span></span>';
    a.lastElementChild.textContent = name;
    cards.appendChild(a);
  });
  const search = $('buscar-opcion');
  search.addEventListener('input', () => {
    const q = search.value.toLocaleLowerCase('es');
    let shown = 0;
    cards.querySelectorAll('.opcion-card').forEach(card => {
      const visible = card.textContent.toLocaleLowerCase('es').includes(q);
      card.hidden = !visible;
      if (visible) shown++;
    });
    $('sin-resultados').hidden = shown !== 0;
  });
})();
