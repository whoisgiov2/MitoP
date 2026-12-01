// === KIT DE DECORACION CULTURAL: INCA (15 ELEMENTOS 16x16) ===
(function () {
  'use strict';
  const d = window.Juego.datos;
  const sp = d._crearSpriteDeco;
  const P = {
    o: '#0f172a', p: '#78716c', s: '#d6d3d1', d: '#44403c',
    g: '#eab308', r: '#b91c1c', v: '#15803d', f: '#4ade80',
    m: '#78350f', c: '#d97706', a: '#0284c7', w: '#f8fafc'
  };

  d.DECORACION.inca = {
    muro_poligonal: sp(P, ['.oooooooooooooo.','.opsssppppssspo.','.osssppddpppsso.','.oppppssssppppo.','.opddppppppddpo.','.oooooooooooooo.']),
    intihuatana_reloj: sp(P, ['......oooo......','.....osggso.....','....oppppppo....','...oppssspppo...','...ooppppppoo...','....oooooooo....']),
    andenes_cultivo: sp(P, ['.oooooooooooooo.','.ovffffffffffvo.','.opddddddddddpo.','.ovvvvvvvvvvvvo.','.opddddddddddpo.','.oooooooooooooo.']),
    // Vegetacion
    ichu_andino: sp(P, ['................','....oo.oo.oo....','...ogg.gg.ggo...','...occ.cc.cco...','....oooooooo....']),
    quenua_andina: sp(P, ['....oooooooo....','...ovvvffvvvo...','..ovvvvvvvvvvo..','....ooommooo....','......ocmo......','......oooo......']),
    flor_kantuta: sp(P, ['.....oooooo.....','....orrrrrro....','....orrgggrro...','.....oovvoo.....','......ovvo......','......oooo......']),
    // Fauna ambiental
    llama_andina: sp(P, ['......oooo......','......owwwo.....','......oww.......','....oowwwwoo....','....owwwwwwo....','.....ow..wo.....']),
    fauna: sp(P, ['......oooo......','......owwwo.....','....oowwwwoo....','.....ow..wo.....']),
    // Objetos rituales y cotidianos
    brasero: sp(P, ['......oooo......','.....oggggo.....','....oorrrroo....','....oppppppo....','.....oooooo.....']),
    antorcha: sp(P, ['.......oo.......','......oggo......','......orro......','.......om.......','.......oo.......']),
    quipu_colgante: sp(P, ['..oooooooooooo..','..ommmmmmmmmmo..','...or.og.oa.o...','...or.og.oa.o...','...o..og..a.o...']),
    cantaro_aribalo: sp(P, ['......oooo......','.....occcco.....','....occrggco....','...occcccccco...','....ommmmmmo....','......oooo......']),
    mesa_ofrenda: sp(P, ['................','..oooooooooooo..','..oppppppppppo..','..opggggccccpo..','...op......po...','...oo......oo...']),
    // Agua y caminos
    acueducto_piedra: sp(P, ['.oooooooooooooo.','.opssaaaaassppo.','.opaaaaaaaaaapo.','.opddddddddddpo.','.oooooooooooooo.']),
    camino_qhapaq: sp(P, ['................','.oooooooooooooo.','.ossspppssspppo.','.oppppppppppppo.','.oooooooooooooo.'])
  };
})();
