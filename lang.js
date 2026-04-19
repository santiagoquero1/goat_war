/* ══════════════════════════════════════════════════════
   GOAT WAR · SISTEMA DE IDIOMAS
   Archivo: lang.js
   Poner en la misma carpeta que goat_war.js
══════════════════════════════════════════════════════ */

const LANGS = {

  es: {
    /* ── SPLASH ── */
    splash_sub: 'Cargando el mundo…',

    /* ── WELCOME ── */
    welcome_label:      'Pon aquí tu nombre de batalla',
    welcome_placeholder:'ej. xXGoatSlayer',
    welcome_choose:     'Elige tu leyenda',
    welcome_disclaimer: '⚔️ La guerra por el dominio mundial comienza al elegir tu bando',
    welcome_credits:    'Creado por Santiago Quero',
    team_diez_alias:    'La Leyenda Argentina · El Campeón',
    team_siete_alias:   'La Leyenda Europea · El Rey',
    team_diez_cta:      '⚽ UNIRME AL 10',
    team_siete_cta:     '🔥 UNIRME AL 7',
    warriors:           'guerreros',
    countries:          'países',

    /* ── NAV ── */
    nav_logo:    '⚽ GOAT WAR',

    /* ── COUNTDOWN ── */
    cd_label: '⏳ La guerra termina en',
    cd_days:  'días',
    cd_hours: 'hrs',
    cd_mins:  'min',
    cd_secs:  'seg',
    cd_end:   '🏆 Mundial 2030',

    /* ── BARRA GLOBAL ── */
    dominio_mundial: 'DOMINIO MUNDIAL',
    clicks_label:    'clicks',

    /* ── SIDEBAR ── */
    mis_stats:        '📊 MIS STATS',
    ranking_mundial:  '🏆 RANKING MUNDIAL',
    misiones_diarias: '📅 MISIONES DIARIAS',
    mis_logros:       '🎖️ MIS LOGROS',
    en_vivo:          '⚡ EN VIVO',
    chat_en_vivo:     '💬 CHAT EN VIVO',

    /* ── STATS ── */
    clicks_totales:   'Clicks totales',
    clicks_seg:       'Clicks / seg',
    paises_dominados: 'Países dominados',
    mejor_racha:      'Mejor racha',

    /* ── LEADERBOARD ── */
    lb_global:    'Global',
    lb_actualizar:'↻ Actualizar',
    lb_cargando:  'Cargando…',

    /* ── MAPA ── */
    map_loading:   '⚽ Cargando mapa del mundo…',
    map_legend_c10:'Control El 10',
    map_legend_l10:'Lidera El 10',
    map_legend_dis:'Disputado',
    map_legend_l7: 'Lidera El 7',
    map_legend_c7: 'Control El 7',
    map_legend_hint:'🔍 Zoom para ver nombres',
    en_disputa:    'En disputa',
    control_diez:  '🔵 Control total El 10',
    lidera_diez:   '🔵 Liderando El 10',
    control_siete: '🔴 Control total El 7',
    lidera_siete:  '🔴 Liderando El 7',
    foco_btn:      '🎯 Establecer como FOCO',
    foco_bonus:    'x2 influencia',

    /* ── MODALES ── */
    conquest_title:  '¡CONTROL TOTAL!',
    conquest_body:   'Tu equipo tomó el control de',
    conquest_cta:    '¡A SEGUIR!',
    war_title:       '¡BAJO ATAQUE!',
    war_defend:      '🛡️ ¡DEFENDER!',
    war_ignore:      'Ignorar',
    logros_title:    'MIS LOGROS',
    logros_close:    'Cerrar',

    /* ── BOTÓN MOBILE ── */
    click_label: '¡CLICK!',

    /* ── TIENDA ── */
    tienda:             'TIENDA',
    tienda_eyebrow:     'Arsenal de Guerra',
    tienda_title:       'TIENDA GOAT',
    mis_monedas:        'Mis monedas',
    tab_ventajas:       '⚡ Ventajas',
    tab_monedas:        '🪙 Monedas',
    potencia_ataque:    'Potencia tu ataque',
    elige_pack:         'Elige tu pack',
    comprar:            'COMPRAR',
    activo:             '⚡ ACTIVO',
    disclaimer_tienda:  'Las ventajas son cosméticas y de gameplay · No pay-to-win extremo',
    pago_info:          'Pagos seguros con MercadoPago · WebPay · débito y crédito chileno',

    auto_name:  'Auto-clicks x3',
    auto_desc:  '3 clicks automáticos por segundo · 5 minutos',
    foco_name:  'Foco Extendido',
    foco_desc:  'x2 influencia por click · 30 minutos activo',
    shield_name:'Escudo Parcial',
    shield_desc:'Rivales hacen 50% daño · 30 min · visible en mapa',
    air_name:   'Airstrike Inmediato',
    air_desc:   '+100 clicks instantáneos + animación completa (+140 total)',

    /* ── AJUSTES ── */
    ajustes:          'Configuración',
    ajustes_eyebrow:  'GOAT WAR',
    apariencia:       'Apariencia',
    modo_oscuro:      'Modo oscuro',
    modo_claro:       'Modo claro',
    cambia_look:      'Cambia el look del juego',
    tu_perfil:        'Perfil',
    cambiar_bando:    'Cambiar de bando',
    cambiar_bando_sub:'Cuesta 🪙 100 monedas',
    audio:            'Audio',
    efectos_sonido:   'Efectos de sonido',
    efectos_sub:      'Clicks, logros, conquistas',
    idioma:           'Idioma',
    selecciona_idioma:'Selecciona tu idioma',

    /* ── TOASTS ── */
    toast_select_country: '⚠️ Selecciona un país primero',
    toast_tap_country:    '⚠️ Toca un país en el mapa primero',
    toast_welcome:        '⚽ ¡Bienvenido {name}! Toca un país para conquistarlo.',
    toast_dark:           '🌙 Modo oscuro activado',
    toast_light:          '☀️ Modo claro activado',
    toast_sound_on:       '🔊 Sonido activado',
    toast_sound_off:      '🔇 Sonido silenciado',

    /* ── MISIONES ── */
    mision_login:     'Iniciar sesión',
    mision_login_d:   'Entra al juego hoy.',
    mision_c50:       '50 clicks hoy',
    mision_c50_d:     'Haz 50 clicks en cualquier país.',
    mision_c200:      '200 clicks hoy',
    mision_c200_d:    'Llega a 200 clicks en el día.',
    mision_dom1:      'Dominar 1 país',
    mision_dom1_d:    'Lleva un país al 65%+ de influencia.',
    mision_racha:     'Racha de 30 clicks',
    mision_racha_d:   'Haz 30 clicks seguidos sin parar.',
    completado:       'Completado',
    en_progreso:      'En progreso',
    bloqueado:        'Bloqueado',
    reclamar:         'Reclamar',
    todas_completas:  '¡Todo completado! 🎉',
    todas_sub:        'Reclama tus {coins} monedas',

    /* ── BARRA NAV INFERIOR ── */
    gbn_misiones: 'Misiones',
    gbn_logros:   'Logros',
    gbn_stats:    'Stats',
    gbn_ranking:  'Ranking',
    gbn_tienda:   'Tienda',
  },

  en: {
    splash_sub: 'Loading the world…',
    welcome_label:      'Enter your battle name',
    welcome_placeholder:'e.g. xXGoatSlayer',
    welcome_choose:     'Choose your legend',
    welcome_disclaimer: '⚔️ The war for world domination begins when you pick your side',
    welcome_credits:    'Created by Santiago Quero',
    team_diez_alias:    'The Argentine Legend · The Champion',
    team_siete_alias:   'The European Legend · The King',
    team_diez_cta:      '⚽ JOIN THE 10',
    team_siete_cta:     '🔥 JOIN THE 7',
    warriors:           'warriors',
    countries:          'countries',
    nav_logo:           '⚽ GOAT WAR',
    cd_label: '⏳ War ends in',
    cd_days:  'days',
    cd_hours: 'hrs',
    cd_mins:  'min',
    cd_secs:  'sec',
    cd_end:   '🏆 World Cup 2030',
    dominio_mundial: 'WORLD DOMINATION',
    clicks_label:    'clicks',
    mis_stats:        '📊 MY STATS',
    ranking_mundial:  '🏆 WORLD RANKING',
    misiones_diarias: '📅 DAILY MISSIONS',
    mis_logros:       '🎖️ MY ACHIEVEMENTS',
    en_vivo:          '⚡ LIVE',
    chat_en_vivo:     '💬 LIVE CHAT',
    clicks_totales:   'Total clicks',
    clicks_seg:       'Clicks / sec',
    paises_dominados: 'Countries dominated',
    mejor_racha:      'Best streak',
    lb_global:    'Global',
    lb_actualizar:'↻ Refresh',
    lb_cargando:  'Loading…',
    map_loading:   '⚽ Loading world map…',
    map_legend_c10:'El 10 Control',
    map_legend_l10:'El 10 Leading',
    map_legend_dis:'Disputed',
    map_legend_l7: 'El 7 Leading',
    map_legend_c7: 'El 7 Control',
    map_legend_hint:'🔍 Zoom to see names',
    en_disputa:    'Disputed',
    control_diez:  '🔵 Full control El 10',
    lidera_diez:   '🔵 El 10 Leading',
    control_siete: '🔴 Full control El 7',
    lidera_siete:  '🔴 El 7 Leading',
    foco_btn:      '🎯 Set as FOCUS',
    foco_bonus:    'x2 influence',
    conquest_title: 'TOTAL CONTROL!',
    conquest_body:  'Your team took control of',
    conquest_cta:   'KEEP GOING!',
    war_title:      'UNDER ATTACK!',
    war_defend:     '🛡️ DEFEND!',
    war_ignore:     'Ignore',
    logros_title:   'MY ACHIEVEMENTS',
    logros_close:   'Close',
    click_label: 'CLICK!',
    tienda:             'SHOP',
    tienda_eyebrow:     'War Arsenal',
    tienda_title:       'GOAT SHOP',
    mis_monedas:        'My coins',
    tab_ventajas:       '⚡ Boosts',
    tab_monedas:        '🪙 Coins',
    potencia_ataque:    'Power up your attack',
    elige_pack:         'Choose your pack',
    comprar:            'BUY',
    activo:             '⚡ ACTIVE',
    disclaimer_tienda:  'Boosts are cosmetic and gameplay · Not extreme pay-to-win',
    pago_info:          'Secure payments with MercadoPago · WebPay · Chilean debit and credit',
    auto_name:  'Auto-clicks x3',
    auto_desc:  '3 automatic clicks per second · 5 minutes',
    foco_name:  'Extended Focus',
    foco_desc:  'x2 influence per click · 30 minutes active',
    shield_name:'Partial Shield',
    shield_desc:'Rivals do 50% damage · 30 min · visible on map',
    air_name:   'Instant Airstrike',
    air_desc:   '+100 instant clicks + full animation (+140 total)',
    ajustes:          'Settings',
    ajustes_eyebrow:  'GOAT WAR',
    apariencia:       'Appearance',
    modo_oscuro:      'Dark mode',
    modo_claro:       'Light mode',
    cambia_look:      'Change the game look',
    tu_perfil:        'Profile',
    cambiar_bando:    'Switch side',
    cambiar_bando_sub:'Costs 🪙 100 coins',
    audio:            'Audio',
    efectos_sonido:   'Sound effects',
    efectos_sub:      'Clicks, achievements, conquests',
    idioma:           'Language',
    selecciona_idioma:'Select your language',
    toast_select_country: '⚠️ Select a country first',
    toast_tap_country:    '⚠️ Tap a country on the map first',
    toast_welcome:        '⚽ Welcome {name}! Tap a country to conquer it.',
    toast_dark:           '🌙 Dark mode enabled',
    toast_light:          '☀️ Light mode enabled',
    toast_sound_on:       '🔊 Sound enabled',
    toast_sound_off:      '🔇 Sound muted',
    mision_login:     'Log in',
    mision_login_d:   'Enter the game today.',
    mision_c50:       '50 clicks today',
    mision_c50_d:     'Make 50 clicks on any country.',
    mision_c200:      '200 clicks today',
    mision_c200_d:    'Reach 200 clicks in a day.',
    mision_dom1:      'Dominate 1 country',
    mision_dom1_d:    'Take a country to 65%+ influence.',
    mision_racha:     '30-click streak',
    mision_racha_d:   'Make 30 consecutive clicks.',
    completado:       'Completed',
    en_progreso:      'In progress',
    bloqueado:        'Locked',
    reclamar:         'Claim',
    todas_completas:  'All done! 🎉',
    todas_sub:        'Claim your {coins} coins',
    gbn_misiones: 'Missions',
    gbn_logros:   'Achievements',
    gbn_stats:    'Stats',
    gbn_ranking:  'Ranking',
    gbn_tienda:   'Shop',
  },

  pt: {
    splash_sub: 'Carregando o mundo…',
    welcome_label:      'Coloque seu nome de batalha',
    welcome_placeholder:'ex. xXGoatSlayer',
    welcome_choose:     'Escolha sua lenda',
    welcome_disclaimer: '⚔️ A guerra pela dominação mundial começa ao escolher seu lado',
    welcome_credits:    'Criado por Santiago Quero',
    team_diez_alias:    'A Lenda Argentina · O Campeão',
    team_siete_alias:   'A Lenda Europeia · O Rei',
    team_diez_cta:      '⚽ ENTRAR NO 10',
    team_siete_cta:     '🔥 ENTRAR NO 7',
    warriors:           'guerreiros',
    countries:          'países',
    nav_logo:           '⚽ GOAT WAR',
    cd_label: '⏳ A guerra termina em',
    cd_days:  'dias',
    cd_hours: 'hrs',
    cd_mins:  'min',
    cd_secs:  'seg',
    cd_end:   '🏆 Copa do Mundo 2030',
    dominio_mundial: 'DOMÍNIO MUNDIAL',
    clicks_label:    'cliques',
    mis_stats:        '📊 MEUS STATS',
    ranking_mundial:  '🏆 RANKING MUNDIAL',
    misiones_diarias: '📅 MISSÕES DIÁRIAS',
    mis_logros:       '🎖️ MINHAS CONQUISTAS',
    en_vivo:          '⚡ AO VIVO',
    chat_en_vivo:     '💬 CHAT AO VIVO',
    clicks_totales:   'Cliques totais',
    clicks_seg:       'Cliques / seg',
    paises_dominados: 'Países dominados',
    mejor_racha:      'Melhor sequência',
    lb_global:    'Global',
    lb_actualizar:'↻ Atualizar',
    lb_cargando:  'Carregando…',
    map_loading:   '⚽ Carregando mapa mundial…',
    map_legend_c10:'Controle El 10',
    map_legend_l10:'El 10 Liderando',
    map_legend_dis:'Disputado',
    map_legend_l7: 'El 7 Liderando',
    map_legend_c7: 'Controle El 7',
    map_legend_hint:'🔍 Zoom para ver nomes',
    en_disputa:    'Em disputa',
    control_diez:  '🔵 Controle total El 10',
    lidera_diez:   '🔵 El 10 Liderando',
    control_siete: '🔴 Controle total El 7',
    lidera_siete:  '🔴 El 7 Liderando',
    foco_btn:      '🎯 Definir como FOCO',
    foco_bonus:    'x2 influência',
    conquest_title: 'CONTROLE TOTAL!',
    conquest_body:  'Seu time tomou o controle de',
    conquest_cta:   'CONTINUAR!',
    war_title:      'SOB ATAQUE!',
    war_defend:     '🛡️ DEFENDER!',
    war_ignore:     'Ignorar',
    logros_title:   'MINHAS CONQUISTAS',
    logros_close:   'Fechar',
    click_label: 'CLIQUE!',
    tienda:             'LOJA',
    tienda_eyebrow:     'Arsenal de Guerra',
    tienda_title:       'LOJA GOAT',
    mis_monedas:        'Minhas moedas',
    tab_ventajas:       '⚡ Vantagens',
    tab_monedas:        '🪙 Moedas',
    potencia_ataque:    'Potencialize seu ataque',
    elige_pack:         'Escolha seu pacote',
    comprar:            'COMPRAR',
    activo:             '⚡ ATIVO',
    disclaimer_tienda:  'As vantagens são cosméticas · Não é pay-to-win extremo',
    pago_info:          'Pagamentos seguros com MercadoPago · débito e crédito',
    auto_name:  'Auto-cliques x3',
    auto_desc:  '3 cliques automáticos por segundo · 5 minutos',
    foco_name:  'Foco Estendido',
    foco_desc:  'x2 influência por clique · 30 minutos ativo',
    shield_name:'Escudo Parcial',
    shield_desc:'Rivais fazem 50% de dano · 30 min · visível no mapa',
    air_name:   'Ataque Aéreo Imediato',
    air_desc:   '+100 cliques instantâneos + animação completa (+140 total)',
    ajustes:          'Configurações',
    ajustes_eyebrow:  'GOAT WAR',
    apariencia:       'Aparência',
    modo_oscuro:      'Modo escuro',
    modo_claro:       'Modo claro',
    cambia_look:      'Muda o visual do jogo',
    tu_perfil:        'Perfil',
    cambiar_bando:    'Trocar de lado',
    cambiar_bando_sub:'Custa 🪙 100 moedas',
    audio:            'Áudio',
    efectos_sonido:   'Efeitos de som',
    efectos_sub:      'Cliques, conquistas, vitórias',
    idioma:           'Idioma',
    selecciona_idioma:'Selecione seu idioma',
    toast_select_country: '⚠️ Selecione um país primeiro',
    toast_tap_country:    '⚠️ Toque em um país no mapa primeiro',
    toast_welcome:        '⚽ Bem-vindo {name}! Toque em um país para conquistá-lo.',
    toast_dark:           '🌙 Modo escuro ativado',
    toast_light:          '☀️ Modo claro ativado',
    toast_sound_on:       '🔊 Som ativado',
    toast_sound_off:      '🔇 Som silenciado',
    mision_login:     'Fazer login',
    mision_login_d:   'Entre no jogo hoje.',
    mision_c50:       '50 cliques hoje',
    mision_c50_d:     'Faça 50 cliques em qualquer país.',
    mision_c200:      '200 cliques hoje',
    mision_c200_d:    'Chegue a 200 cliques no dia.',
    mision_dom1:      'Dominar 1 país',
    mision_dom1_d:    'Leve um país a 65%+ de influência.',
    mision_racha:     'Sequência de 30 cliques',
    mision_racha_d:   'Faça 30 cliques consecutivos.',
    completado:       'Concluído',
    en_progreso:      'Em andamento',
    bloqueado:        'Bloqueado',
    reclamar:         'Resgatar',
    todas_completas:  'Tudo concluído! 🎉',
    todas_sub:        'Resgate suas {coins} moedas',
    gbn_misiones: 'Missões',
    gbn_logros:   'Conquistas',
    gbn_stats:    'Stats',
    gbn_ranking:  'Ranking',
    gbn_tienda:   'Loja',
  },

  fr: {
    splash_sub: 'Chargement du monde…',
    welcome_label:      'Entre ton nom de bataille',
    welcome_placeholder:'ex. xXGoatSlayer',
    welcome_choose:     'Choisis ta légende',
    welcome_disclaimer: '⚔️ La guerre pour la domination mondiale commence en choisissant ton camp',
    welcome_credits:    'Créé par Santiago Quero',
    team_diez_alias:    'La Légende Argentine · Le Champion',
    team_siete_alias:   'La Légende Européenne · Le Roi',
    team_diez_cta:      '⚽ REJOINDRE LE 10',
    team_siete_cta:     '🔥 REJOINDRE LE 7',
    warriors:           'guerriers',
    countries:          'pays',
    nav_logo:           '⚽ GOAT WAR',
    cd_label: '⏳ La guerre se termine dans',
    cd_days:  'jours',
    cd_hours: 'hrs',
    cd_mins:  'min',
    cd_secs:  'sec',
    cd_end:   '🏆 Coupe du Monde 2030',
    dominio_mundial: 'DOMINATION MONDIALE',
    clicks_label:    'clics',
    mis_stats:        '📊 MES STATS',
    ranking_mundial:  '🏆 CLASSEMENT MONDIAL',
    misiones_diarias: '📅 MISSIONS QUOTIDIENNES',
    mis_logros:       '🎖️ MES SUCCÈS',
    en_vivo:          '⚡ EN DIRECT',
    chat_en_vivo:     '💬 CHAT EN DIRECT',
    clicks_totales:   'Clics totaux',
    clicks_seg:       'Clics / sec',
    paises_dominados: 'Pays dominés',
    mejor_racha:      'Meilleure série',
    lb_global:    'Global',
    lb_actualizar:'↻ Actualiser',
    lb_cargando:  'Chargement…',
    map_loading:   '⚽ Chargement de la carte mondiale…',
    map_legend_c10:'Contrôle El 10',
    map_legend_l10:'El 10 en tête',
    map_legend_dis:'Contesté',
    map_legend_l7: 'El 7 en tête',
    map_legend_c7: 'Contrôle El 7',
    map_legend_hint:'🔍 Zoom pour voir les noms',
    en_disputa:    'Contesté',
    control_diez:  '🔵 Contrôle total El 10',
    lidera_diez:   '🔵 El 10 en tête',
    control_siete: '🔴 Contrôle total El 7',
    lidera_siete:  '🔴 El 7 en tête',
    foco_btn:      '🎯 Définir comme FOCUS',
    foco_bonus:    'x2 influence',
    conquest_title: 'CONTRÔLE TOTAL !',
    conquest_body:  'Ton équipe a pris le contrôle de',
    conquest_cta:   'CONTINUER !',
    war_title:      'SOUS ATTAQUE !',
    war_defend:     '🛡️ DÉFENDRE !',
    war_ignore:     'Ignorer',
    logros_title:   'MES SUCCÈS',
    logros_close:   'Fermer',
    click_label: 'CLIC !',
    tienda:             'BOUTIQUE',
    tienda_eyebrow:     'Arsenal de Guerre',
    tienda_title:       'BOUTIQUE GOAT',
    mis_monedas:        'Mes pièces',
    tab_ventajas:       '⚡ Avantages',
    tab_monedas:        '🪙 Pièces',
    potencia_ataque:    'Boostez votre attaque',
    elige_pack:         'Choisissez votre pack',
    comprar:            'ACHETER',
    activo:             '⚡ ACTIF',
    disclaimer_tienda:  'Les avantages sont cosmétiques · Pas de pay-to-win extrême',
    pago_info:          'Paiements sécurisés avec MercadoPago · débit et crédit',
    auto_name:  'Auto-clics x3',
    auto_desc:  '3 clics automatiques par seconde · 5 minutes',
    foco_name:  'Focus Étendu',
    foco_desc:  'x2 influence par clic · 30 minutes actif',
    shield_name:'Bouclier Partiel',
    shield_desc:'Les rivaux font 50% de dégâts · 30 min · visible sur la carte',
    air_name:   'Frappe Aérienne Immédiate',
    air_desc:   '+100 clics instantanés + animation complète (+140 total)',
    ajustes:          'Paramètres',
    ajustes_eyebrow:  'GOAT WAR',
    apariencia:       'Apparence',
    modo_oscuro:      'Mode sombre',
    modo_claro:       'Mode clair',
    cambia_look:      'Change le look du jeu',
    tu_perfil:        'Profil',
    cambiar_bando:    'Changer de camp',
    cambiar_bando_sub:'Coûte 🪙 100 pièces',
    audio:            'Audio',
    efectos_sonido:   'Effets sonores',
    efectos_sub:      'Clics, succès, conquêtes',
    idioma:           'Langue',
    selecciona_idioma:'Sélectionnez votre langue',
    toast_select_country: '⚠️ Sélectionne un pays d\'abord',
    toast_tap_country:    '⚠️ Touche un pays sur la carte d\'abord',
    toast_welcome:        '⚽ Bienvenue {name} ! Touche un pays pour le conquérir.',
    toast_dark:           '🌙 Mode sombre activé',
    toast_light:          '☀️ Mode clair activé',
    toast_sound_on:       '🔊 Son activé',
    toast_sound_off:      '🔇 Son coupé',
    mision_login:     'Se connecter',
    mision_login_d:   'Entre dans le jeu aujourd\'hui.',
    mision_c50:       '50 clics aujourd\'hui',
    mision_c50_d:     'Fais 50 clics sur n\'importe quel pays.',
    mision_c200:      '200 clics aujourd\'hui',
    mision_c200_d:    'Atteins 200 clics dans la journée.',
    mision_dom1:      'Dominer 1 pays',
    mision_dom1_d:    'Amène un pays à 65%+ d\'influence.',
    mision_racha:     'Série de 30 clics',
    mision_racha_d:   'Fais 30 clics consécutifs.',
    completado:       'Terminé',
    en_progreso:      'En cours',
    bloqueado:        'Verrouillé',
    reclamar:         'Réclamer',
    todas_completas:  'Tout terminé ! 🎉',
    todas_sub:        'Réclamez vos {coins} pièces',
    gbn_misiones: 'Missions',
    gbn_logros:   'Succès',
    gbn_stats:    'Stats',
    gbn_ranking:  'Classement',
    gbn_tienda:   'Boutique',
  },
};

/* ── Función principal: obtener texto traducido ── */
function t(key, vars) {
  const lang = localStorage.getItem('gw_lang') || 'es';
  const dict = LANGS[lang] || LANGS['es'];
  let str = dict[key] || LANGS['es'][key] || key;
  if (vars) {
    Object.entries(vars).forEach(([k, v]) => {
      str = str.replace('{' + k + '}', v);
    });
  }
  return str;
}

/* ── Aplicar idioma al DOM estático ── */
function applyLang() {
  const setT = (id, key) => { const el = document.getElementById(id); if (el) el.textContent = t(key); };
  const setA = (id, attr, key) => { const el = document.getElementById(id); if (el) el.setAttribute(attr, t(key)); };

  /* Splash */
  setT('splash-sub-text', 'splash_sub');

  /* Countdown */
  document.querySelectorAll('.countdown-bar__label').forEach(el => el.textContent = t('cd_label'));
  document.querySelectorAll('.countdown-unit__lbl').forEach((el, i) => {
    el.textContent = [t('cd_days'), t('cd_hours'), t('cd_mins'), t('cd_secs')][i] || el.textContent;
  });
  document.querySelectorAll('.countdown-bar__end').forEach(el => el.textContent = t('cd_end'));

  /* Barra global */
  document.querySelectorAll('.global-bar__title').forEach(el => el.textContent = t('dominio_mundial'));

  /* Sidebar títulos */
  document.querySelectorAll('.sidebar-panel__title').forEach(el => {
    const map = {
      '📊 MIS STATS':        'mis_stats',
      '🏆 RANKING MUNDIAL':  'ranking_mundial',
      '📅 MISIONES DIARIAS': 'misiones_diarias',
      '🎖️ MIS LOGROS':      'mis_logros',
      '⚡ EN VIVO':          'en_vivo',
      '💬 CHAT EN VIVO':     'chat_en_vivo',
    };
    const key = Object.keys(map).find(k => el.textContent.trim().startsWith(k.slice(0,5)));
    if (key) el.textContent = t(map[key]);
  });

  /* Stats */
  document.querySelectorAll('.stats-list__label').forEach((el, i) => {
    const keys = ['clicks_totales','clicks_seg','paises_dominados','mejor_racha'];
    if (keys[i]) el.textContent = t(keys[i]);
  });

  /* Leaderboard */
  document.querySelectorAll('.leaderboard-tab').forEach((el, i) => {
    if (i === 0) el.textContent = t('lb_global');
  });
  const refreshBtn = document.getElementById('btn-refresh-leaderboard');
  if (refreshBtn) refreshBtn.textContent = t('lb_actualizar');

  /* Mapa */
  const mapMsg = document.getElementById('map-loading-msg');
  if (mapMsg) mapMsg.textContent = t('map_loading');

  /* Botón mobile */
  const mobileLabel = document.querySelector('.mobile-click-btn__label');
  if (mobileLabel) mobileLabel.textContent = t('click_label');

  /* Modales */
  document.querySelectorAll('.modal__title').forEach(el => {
    if (el.textContent.includes('CONTROL') || el.textContent.includes('CONTROL'))
      el.textContent = t('conquest_title');
    if (el.textContent.includes('ATAQUE') || el.textContent.includes('ATTACK') || el.textContent.includes('ATTAQUE'))
      el.textContent = t('war_title');
    if (el.textContent.includes('LOGRO') || el.textContent.includes('ACHIEV') || el.textContent.includes('SUCC'))
      el.textContent = t('logros_title');
  });

  /* Botones modal */
  const conquestClose = document.getElementById('conquest-close-btn');
  if (conquestClose) conquestClose.textContent = t('conquest_cta');
  const warDefend = document.getElementById('war-defend-btn');
  if (warDefend) warDefend.textContent = t('war_defend');
  const warIgnore = document.getElementById('war-ignore-btn');
  if (warIgnore) warIgnore.textContent = t('war_ignore');
  const logrosClose = document.getElementById('logros-close-btn');
  if (logrosClose) logrosClose.textContent = t('logros_close');

  /* Barra inferior */
  document.querySelectorAll('#game-bottom-nav .gbn-item__label').forEach(el => {
    const id = el.closest('.gbn-item')?.id;
    const map = {
      'gbn-misiones': 'gbn_misiones',
      'gbn-logros':   'gbn_logros',
      'gbn-stats':    'gbn_stats',
      'gbn-ranking':  'gbn_ranking',
      'gbn-tienda':   'gbn_tienda',
    };
    if (map[id]) el.textContent = t(map[id]);
  });

  /* Welcome */
  const wLabel = document.querySelector('.welcome__label');
  if (wLabel) wLabel.textContent = t('welcome_label');
  const wInput = document.getElementById('input-username');
  if (wInput) wInput.placeholder = t('welcome_placeholder');
  const wChoose = document.querySelector('.welcome__choose');
  if (wChoose) wChoose.textContent = t('welcome_choose');
  const wDisclaimer = document.querySelector('.welcome__disclaimer');
  if (wDisclaimer) wDisclaimer.textContent = t('welcome_disclaimer');
  const wCredits = document.querySelector('.welcome__credits');
  if (wCredits) wCredits.textContent = t('welcome_credits');

  document.querySelectorAll('.team-card--diez .team-card__alias').forEach(el => el.textContent = t('team_diez_alias'));
  document.querySelectorAll('.team-card--siete .team-card__alias').forEach(el => el.textContent = t('team_siete_alias'));
  document.querySelectorAll('.team-card--diez .team-card__cta').forEach(el => el.textContent = t('team_diez_cta'));
  document.querySelectorAll('.team-card--siete .team-card__cta').forEach(el => el.textContent = t('team_siete_cta'));

  /* Leyenda mapa */
  const legendItems = document.querySelectorAll('.map-legend__item');
  const legendKeys = ['map_legend_c10','map_legend_l10','map_legend_dis','map_legend_l7','map_legend_c7'];
  legendItems.forEach((el, i) => {
    if (!el.classList.contains('map-legend__item--hint') && legendKeys[i]) {
      const dot = el.querySelector('.map-legend__dot');
      el.textContent = '';
      if (dot) el.appendChild(dot);
      el.append(t(legendKeys[i]));
    } else if (el.classList.contains('map-legend__item--hint')) {
      el.textContent = t('map_legend_hint');
    }
  });
}

/* ── Idioma disponible al arrancar ── */
window.t         = t;
window.applyLang = applyLang;
window.LANGS     = LANGS;