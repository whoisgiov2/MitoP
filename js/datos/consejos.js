// === CONSEJOS DE ESTRATEGAS, PISTAS LEJANAS Y MISIONES DE NPCS ===
(function () {
  'use strict';
  const datos = window.Juego.datos;

  datos.CONSEJOS_JEFES = {
    jefe_surtr: {
      pistaLejana:
        'Un viajero escuchó que el gigante del fuego del norte teme al frío extremo y a las aguas que templan el acero.',
      nivelesPorRasgo: {
        rasgo_surtr_muspell: {
          nivel1: 'Surtr blande el calor de Muspelheim; solo el frío de los picos o el oleaje pueden enfriar su coraza.',
          nivel2: 'Usa cartas de Hielo o Agua para quebrar su Coraza de Muspelheim.'
        },
        rasgo_surtr_espada: {
          nivel1: 'Su gran espada llameante necesita espacio para girar: las ráfagas y descargas rápidas cortan su ritmo.',
          nivel2: 'Usa cartas de Aire o Rayo para desarmar el Filo del Crepúsculo.'
        },
        rasgo_surtr_ceniza: {
          nivel1: 'La nube de ceniza que lo rodea retrocede frente a la claridad y la vida que brota tras el incendio.',
          nivel2: 'Usa cartas de Luz o Naturaleza para disipar el Manto de Ceniza.'
        }
      }
    },
    jefe_tezcatlipoca: {
      pistaLejana:
        'Dicen los mercaderes del sur que el señor del espejo humeante pierde ventaja cuando no puede ocultarse en la penumbra.',
      nivelesPorRasgo: {
        rasgo_tezca_espejo: {
          nivel1: 'El espejo de obsidiana refleja la noche, pero no soporta el resplandor directo del alba ni el fuego ceremonial.',
          nivel2: 'Usa cartas de Luz o Fuego para quebrar el Espejo de Obsidiana.'
        },
        rasgo_tezca_bruma: {
          nivel1: 'La bruma nocturna que envuelve sus pasos se dispersa ante los vientos altos y el agua corriente.',
          nivel2: 'Usa cartas de Aire o Agua para despejar la Bruma Nocturna.'
        },
        rasgo_tezca_destino: {
          nivel1: 'Su destino cambiante solo queda fijado frente al orden de los astros o el peso inmóvil de la tierra.',
          nivel2: 'Usa cartas de Cosmos o Tierra para contrarrestar la Trama del Destino.'
        }
      }
    },
    jefe_ao_guang: {
      pistaLejana:
        'En los puertos orientales cuentan que el Rey Dragón domina las olas, pero resiente los relámpagos y las raíces firmes.',
      nivelesPorRasgo: {
        rasgo_aoguang_marea: {
          nivel1: 'Las olas del Mar del Este conducen la electricidad y pierden fuerza al congelarse en la superficie.',
          nivel2: 'Usa cartas de Rayo o Hielo para romper el Oleaje del Mar del Este.'
        },
        rasgo_aoguang_palacio: {
          nivel1: 'Sus escamas cristalinas se quiebran ante la solidez de la roca o la vida vegetal que abre grietas.',
          nivel2: 'Usa cartas de Tierra o Naturaleza contra la Escama del Palacio Submarino.'
        },
        rasgo_aoguang_tormenta: {
          nivel1: 'El vórtice submarino se desestabiliza con el calor ígneo o la armonía superior de los astros.',
          nivel2: 'Usa cartas de Fuego o Cosmos para calmar el Vórtice Primordial.'
        }
      }
    }
  };

  datos.MISIONES_NPC = [
    {
      id: 'mision_estratega_exploracion',
      npcId: 'npc_estratega_ejemplo',
      titulo: 'Registro de tres elementos',
      descripcion: 'Consigue al menos 3 cartas y habla de nuevo con Brando para recibir un estímulo de expedición.',
      condicion: { tipo: 'cartasMin', cantidad: 3 },
      recompensa: { tipo: 'moneda', cantidad: 30 }
    },
    {
      id: 'mision_mercader_reliquia',
      npcId: 'npc_mercader_ejemplo',
      titulo: 'Primer paso ante los guardianes',
      descripcion: 'Derrota a cualquier jefe mítico para recibir una esencia rara de parte de Naira.',
      condicion: { tipo: 'cualquierJefe' },
      recompensa: { tipo: 'esencia', cantidad: 2 }
    }
  ];
})();
