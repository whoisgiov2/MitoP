// === KIT DE DECORACION CULTURAL: HINDU (15 ELEMENTOS 16x16) ===
(function () {
  'use strict';
  const d = window.Juego.datos;
  const sp = d._crearSpriteDeco;
  const P = {
    o: '#0f172a', a: '#f59e0b', g: '#fde047', r: '#b91c1c',
    p: '#a8a29e', s: '#e7e5e4', v: '#15803d', f: '#22c55e',
    c: '#0284c7', l: '#f472b6', w: '#f8fafc', m: '#78350f'
  };

  d.DECORACION.hindu = {
    gopuram_torre: sp(P, ['......oooo......','.....oggggo.....','....oaaaaaaao...','...opppppppppo..','..oaaapssspaaao.','..opsspppppsspo.','..oopddddddppoo.','..oooooooooooo..']),
    pilar_ashoka: sp(P, ['......oooo......','.....oggggo.....','.....opsspo.....','.....opsspo.....','.....opsspo.....','.....opsspo.....','....ooppppoo....','....oooooooo....']),
    ghat_escalinata: sp(P, ['................','.oooooooooooooo.','.osssssssssssso.','.oppppppppppppo.','.occcccccccccco.','.oooooooooooooo.']),
    // Vegetacion
    baniano_sagrado: sp(P, ['..oooooooooooo..','.offfffffffffvo.','.ovvvvvvvvvvvvo.','..ooomommmomoo..','....om.mm.mo....','....oo.oo.oo....']),
    loto_rosa: sp(P, ['................','.....oooooo.....','....ollllllo....','...olllgglllo...','...ovvvvvvvvo...','.....oooooo.....']),
    palma_coco: sp(P, ['..oo..oooo..oo..','.offvvvvvvvvffo.','..oovvvvvvvvoo..','......ommo......','......ommo......','......oooo......']),
    // Fauna ambiental
    pavo_real: sp(P, ['....oooooooo....','...ocggccggco...','...occffgccco...','....ooccccoo....','.....occcco.....','......om.m......']),
    fauna: sp(P, ['....oooooooo....','...occffcccco...','....ooccccoo....','.....occcco.....','......oooo......']),
    // Objetos rituales y cotidianos
    lampara_diya: sp(P, ['................','.......oo.......','......oggo......','.....oorroo.....','....oaaaaaaao...','.....oooooo.....']),
    brasero: sp(P, ['......oooo......','.....oggggo.....','....oorrrroo....','....oaaaaaaao...','.....oooooo.....']),
    antorcha: sp(P, ['.......oo.......','......oggo......','......ooro......','.......oa.......','.......oo.......']),
    campana_templo: sp(P, ['.......oo.......','......oggo......','.....oaaaao.....','....oaaaaaaao...','....oaaaaaaa....','......oooo......']),
    alfombra_bazar: sp(P, ['................','.oooooooooooooo.','.orrrggggllllro.','.orglggggggglro.','.oooooooooooooo.']),
    // Señalización y caminos
    estela_chakra: sp(P, ['.....oooooo.....','....oppppppo....','....opccccpo....','....oppppppo....','....ooppppoo....']),
    calzada_arenisca: sp(P, ['................','.oooooooooooooo.','.oaaaappppaaaao.','.oppppaaaappppo.','.oooooooooooooo.'])
  };
})();
