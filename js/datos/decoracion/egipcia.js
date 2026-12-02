// === KIT DE DECORACION CULTURAL: EGIPCIA (15 ELEMENTOS 16x16) ===
(function () {
  'use strict';
  const d = window.Juego.datos;
  const sp = d._crearSpriteDeco;
  const P = {
    o: '#0f172a', d: '#b45309', a: '#eab308', l: '#fef08a',
    p: '#d6d3d1', s: '#78716c', b: '#1d4ed8', c: '#0284c7',
    v: '#15803d', f: '#4ade80', r: '#b91c1c', w: '#f8fafc'
  };

  d.DECORACION.egipcia = {
    obelisco: sp(P, ['.......oo.......','......olla......','......oaao......','.....opsspo.....','.....opsspo.....','.....opsspo.....','.....opsspo.....','....ooppppoo....','....oooooooo....']),
    pilona_templo: sp(P, ['..oooooooooooo..','..oppppppppppo..','..opaappppaapo..','..opsspoopsspo..','..opsspoopsspo..','..opsspoopsspo..','..oooooooooooo..']),
    columna_papiriforme: sp(P, ['....oooooooo....','...oovvvvvvoo...','....opaaaapo....','....oppppppo....','....oppppppo....','....oppppppo....','...ooppppppoo...','...oooooooooo...']),
    // Vegetacion
    palmera_nilo: sp(P, ['..oo..oooo..oo..','.ovffvvvvvvffvo.','..oovvfvvfvvoo..','......oddo......','......oddo......','......oooo......']),
    junco_papiro: sp(P, ['...oo..oo..oo...','...ov..ov..ov...','..off..off.off..','...ov..ov..ov...','...ov..ov..ov...','...oo..oo..oo...']),
    loto_nilo: sp(P, ['................','.....oooooo.....','....owccccwo....','...occcbbccco...','...ovvvvvvvvo...','.....oooooo.....']),
    // Fauna ambiental
    ibis_sagrado: sp(P, ['................','.....ooooo......','....owwwwwo.....','....owwwwwss....','.....owwwoo.....','......om.m......']),
    fauna: sp(P, ['................','.....ooooo......','....owwwwwo.....','....owwwwwss....','.....owwwoo.....','......oooo......']),
    // Objetos rituales y cotidianos
    brasero: sp(P, ['......oooo......','.....ollllo.....','....oorrllro....','....oaaaaaaao...','.....opsspo.....','......oooo......']),
    antorcha: sp(P, ['.......oo.......','......ollo......','......ooro......','.......oa.......','.......oo.......']),
    anfora_alabastro: sp(P, ['......oooo......','.....owwwwo.....','....owbbbbwo....','...owwwwwwwwo...','....owsssswo....','.....oooooo.....']),
    mesa_ofrendas: sp(P, ['................','..oooooooooooo..','..oppppppppppo..','..opaaaggppppo..','...op......po...','...oo......oo...']),
    escarabajo_talla: sp(P, ['................','.....oooooo.....','....ocbbbbco....','...ocbllllbco...','....ocbbbbco....','.....oooooo.....']),
    // Agua y caminos
    canal_riego: sp(P, ['................','.oooooooooooooo.','.occcssccccssao.','.occcccccccaaao.','.oooooooooooooo.']),
    losa_arenisca: sp(P, ['................','.oooooooooooooo.','.oppaaappaaappo.','.opddddppddddpo.','.oooooooooooooo.'])
  };
})();
