// === KIT DE DECORACION CULTURAL: CELTA (15 ELEMENTOS 16x16) ===
(function () {
  'use strict';
  const d = window.Juego.datos;
  const sp = d._crearSpriteDeco;
  const P = {
    o: '#0f172a', p: '#64748b', s: '#cbd5e1', v: '#14532d',
    f: '#22c55e', m: '#78350f', c: '#b45309', g: '#eab308',
    a: '#0284c7', t: '#10b981', w: '#f8fafc'
  };

  d.DECORACION.celta = {
    menhir_musgoso: sp(P, ['......oooo......','.....opsspo.....','....opsttsso....','....oppppppo....','....opvttvpo....','....oppppppo....','...ooppppppoo...','...oooooooooo...']),
    dolmen_piedra: sp(P, ['..oooooooooooo..','.opsssssssssspo.','.oppppppppppppo.','..oppp....pppo..','..oppp....pppo..','..oooo....oooo..']),
    cruz_alta: sp(P, ['......oooo......','.....opggpo.....','...ooppssppoo...','...opsttttppo...','.....opsspo.....','.....oppppo.....','....ooppppoo....']),
    // Vegetacion
    roble_milenario: sp(P, ['..oooooooooooo..','.offffffffffvvo.','.ovvvvvvvvvvvvo.','..oooommmmoooo..','.....ommmmo.....','....oommmmoo....','....oooooooo....']),
    tejo_sagrado: sp(P, ['.....oooooo.....','....ovvvvvvo....','...ovvvffvvvo...','...ovvvvvvvvo...','....ooommooo....','......ommo......','......oooo......']),
    helecho_esmeralda: sp(P, ['................','.....oooooo.....','....otffffto....','...ovttttttvo...','....oooooooo....']),
    // Fauna ambiental
    ciervo_blanco: sp(P, ['....o......o....','....oo....oo....','.....owwwwoo....','....owwwwwwo....','.....owwwoo.....','.....ow..wo.....']),
    fauna: sp(P, ['................','.....oooooo.....','....owwwwwwo....','.....owwwoo.....','.....ow..wo.....']),
    // Objetos cotidianos y rituales
    caldero_bronce: sp(P, ['................','....oooooooo....','...opccccccpo...','...opccccccpo...','....oppppppo....','....oo....oo....']),
    arpa_madera: sp(P, ['.....oooooo.....','....ocggggco....','....ocggggco....','....ocggggco....','....ommmmmmo....','.....oooooo.....']),
    brasero: sp(P, ['......oooo......','.....oggggo.....','....oorccroo....','....oppppppo....','.....oooooo.....']),
    antorcha: sp(P, ['.......oo.......','......oggo......','......orro......','.......om.......','.......oo.......']),
    mesa_herbolaria: sp(P, ['................','..oooooooooooo..','..ommmmvvfmmmo..','..ommmmcccmmmo..','...om......mo...','...oo......oo...']),
    // Agua y caminos
    manantial_piedra: sp(P, ['....oooooooo....','...oaaaaaaaaao..','..opaaaaaaaaapo.','...oopppppppoo..','....oooooooo....']),
    camino_losas: sp(P, ['................','.oooooooooooooo.','.opsssvvvpssspo.','.oppppvvvpppppo.','.oooooooooooooo.'])
  };
})();
