// === MATRIZ CULTURAL DE PLANTILLAS DE PUZZLE Y VERIFICADOR LEXICO (FASE 6) ===
(function () {
  'use strict';
  const Juego = window.Juego;
  const datos = Juego.datos;

  // Justificaciones sobrias basadas en oficios, arquitectura, geometría y materiales reales por cultura.
  // Se marcan explícitamente como compatible: false aquellas plantillas que no encajan de forma natural
  // (ej. mecanismos de espejos ópticos o balanzas comerciales donde resulta preferible priorizar arquitectura/tejido/hidráulica).
  const JUSTIFICACIONES_GENERALES = {
    cifrado_glifos: 'Sustitución sobre glifos geométricos decorativos (sin atribuir escritura real).',
    secuencia_elementos: 'Secuencia cíclica por atributos naturales y elementos del entorno.',
    espejos_luz: 'Trazado geométrico de reflejos entre espejos metálicos y aberturas.',
    balanza_ofrendas: 'Equivalencias de masa sobre pesos y objetos artesanales locales.',
    mapa_tesoro: 'Lectura cartográfica y referencias topográficas del propio mapa.',
    deduccion_testimonios: 'Cruce lógico de testimonios cotidianos de artesanos y vigías.',
    serie_patron: 'Progresión numérica o geométrica sobre motivos decorativos locales.',
    palancas_encadenadas: 'Mecanismo mecánico o de compuertas acopladas con estado visible.',
    elementos_cartas: 'Deducción combinatoria usando cartas propias sin consumirlas.',
    mosaico: 'Composición simétrica basada en motivos geométricos artesanales de la región.',
    laberinto_camaras: 'Recorrido espacial de salas interiores sin depender de azar.',
    cadena_favores: 'Intercambio ordenado de piezas artesanales entre vigías locales.',
    rondas_ciclo: 'Ajuste progresivo de mecanismos según fases diurnas y naturales.'
  };

  const INCOMPATIBLES_POR_CULTURA = {
    'Nórdica': {
      espejos_luz: 'En climas boreales cubiertos se priorizan fogatas, runas geométricas y rutas marítimas sobre haces ópticos.'
    },
    'Mexica': {
      palancas_encadenadas: 'Se prioriza hidráulica lacustre, patrones geométricos y astronomía de terrazas.'
    },
    'Griega': {
      laberinto_camaras: 'Evitamos confusión con relatos míticos específicos; se priorizan geometría, mosaico y óptica.'
    },
    'Japonesa': {
      balanza_ofrendas: 'En jardines y carpintería en madera encajan mejor secuencias, mosaico y luz de linternas.'
    },
    'Yoruba': {
      espejos_luz: 'Se prioriza metalurgia de latón, ritmo y patrones geométricos tejidos sobre espejos ópticos.'
    },
    'Egipcia': {
      cadena_favores: 'Se priorizan agrimensura, balanza de pesas, óptica solar y arquitectura hipóstila.'
    },
    'China': {
      balanza_ofrendas: 'Se priorizan brújula de orientación, sellos, secuencias y arquitectura de pabellones.'
    },
    'Hindú': {
      espejos_luz: 'Se priorizan estanques escalonados, geometría floral, deducción y cadenas artesanales.'
    },
    'Coreana': {
      balanza_ofrendas: 'Se priorizan celosías geométricas, cerámica celadón y recorridos de pabellón.'
    },
    'Celta': {
      espejos_luz: 'Se priorizan espirales grabadas, menhires, vados y secuencias naturales.'
    },
    'Inca': {
      espejos_luz: 'Se priorizan cuerdas anudadas, arquitectura sillar encajada, terrazas y motivos escalonados.'
    }
  };

  const MATRIZ_PLANTILLAS_CULTURA = {};
  const culturasTodas = Object.keys(datos.PIELES_CULTURALES || { Central: true });
  const idsPlantillas = Object.keys(JUSTIFICACIONES_GENERALES);

  for (const cult of culturasTodas) {
    MATRIZ_PLANTILLAS_CULTURA[cult] = {};
    const incomp = INCOMPATIBLES_POR_CULTURA[cult] || {};
    for (const pid of idsPlantillas) {
      if (incomp[pid]) {
        MATRIZ_PLANTILLAS_CULTURA[cult][pid] = {
          compatible: false,
          justificacion: incomp[pid]
        };
      } else {
        MATRIZ_PLANTILLAS_CULTURA[cult][pid] = {
          compatible: true,
          justificacion: JUSTIFICACIONES_GENERALES[pid]
        };
      }
    }
    // Sincronizar plantillasPermitidas de la piel cultural con la matriz cuando corresponde
    const piel = datos.PIELES_CULTURALES && datos.PIELES_CULTURALES[cult];
    if (piel) {
      piel.plantillasPermitidas = idsPlantillas.filter((pid) => MATRIZ_PLANTILLAS_CULTURA[cult][pid].compatible);
    }
  }

  function contieneTermino(textoNorm, termino) {
    if (!textoNorm || !termino) return false;
    const esc = String(termino).toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp('(^|[^a-záéíóúüñ])' + esc + '([^a-záéíóúüñ]|$)', 'i');
    return re.test(textoNorm);
  }

  function recolectarTextosPielYInstancia(cultura) {
    const textos = [];
    const piel = datos.obtenerPielCultural ? datos.obtenerPielCultural(cultura) : null;
    if (piel) {
      textos.push(piel.material, piel.recipiente, piel.soporte);
      for (const a of [piel.nombresObjetos, piel.guardianesLocales, piel.nombresSalas, piel.fasesCiclo, piel.motivosMosaico]) {
        if (Array.isArray(a)) textos.push(...a);
      }
    }
    return textos;
  }

  function recolectarTextosInstancia(inst) {
    const textos = [];
    if (!inst) return textos;
    if (inst.nombre) textos.push(inst.nombre);
    if (inst.descripcion) textos.push(inst.descripcion);
    if (Array.isArray(inst.pistas)) textos.push(...inst.pistas);
    if (Array.isArray(inst.fragmentos)) {
      for (const f of inst.fragmentos) {
        if (f && f.titulo) textos.push(f.titulo);
        if (f && f.texto) textos.push(f.texto);
      }
    }
    return textos;
  }

  function verificarCoherenciaCultural(instancia, culturaOverride) {
    const cultura = culturaOverride || (instancia && instancia.cultura) || 'Central';
    const matriz = MATRIZ_PLANTILLAS_CULTURA[cultura] || MATRIZ_PLANTILLAS_CULTURA.Central || {};
    const lexGlobal = datos.LEXICO_NEUTRAL_PUZLES || { prohibidosGlobales: [] };
    const lexCult = (datos.LEXICOS_PUZLES && datos.LEXICOS_PUZLES[cultura]) || { prohibidos: [] };

    const errores = [];
    if (instancia && instancia.plantillaId && matriz[instancia.plantillaId] && !matriz[instancia.plantillaId].compatible) {
      errores.push('Plantilla "' + instancia.plantillaId + '" marcada como incompatible con ' + cultura + '.');
    }

    const prohibidos = []
      .concat(lexGlobal.prohibidosGlobales || [])
      .concat(lexCult.prohibidos || []);

    const cadenas = instancia ? recolectarTextosInstancia(instancia) : recolectarTextosPielYInstancia(cultura);
    const unido = cadenas.join(' | ').toLowerCase();

    for (const term of prohibidos) {
      if (contieneTermino(unido, term)) {
        errores.push('Término prohibido o ajeno ("' + term + '") detectado en ' + cultura + '.');
      }
    }

    return {
      ok: errores.length === 0,
      cultura: cultura,
      errores: errores
    };
  }

  datos.MATRIZ_PLANTILLAS_CULTURA = MATRIZ_PLANTILLAS_CULTURA;
  Juego.puzles = Juego.puzles || {};
  Juego.puzles.verificarCoherenciaCultural = verificarCoherenciaCultural;
})();
