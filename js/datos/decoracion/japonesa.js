// === KIT DE DECORACION CULTURAL: JAPONESA (16 ELEMENTOS 16x16) ===
(function () {
  'use strict';
  const d = window.Juego.datos;
  const sp = d._crearSpriteDeco;
  const P = {
    o: '#0f172a', r: '#dc2626', f: '#f472b6', c: '#fbcfe8',
    w: '#f8fafc', p: '#64748b', s: '#cbd5e1', v: '#15803d',
    l: '#4ade80', m: '#78350f', g: '#fde047', a: '#0284c7'
  };

  d.DECORACION.japonesa = {
    arco_torii: sp(P, ['.oooooooooooooo.','.orrrrrrrrrrrro.','..ooooorrooooo..','..orrrrrrrrrro..','...or......ro...','...or......ro...','...or......ro...','...oo......oo...']),
    farol: sp(P, ['......oooo......','.....opsspo.....','....opggggpo....','....opggggpo....','.....opsspo.....','......oppo......','.....oppppo.....','.....oooooo.....']),
    puente_rojo: sp(P, ['................','..oooooooooooo..','.orrrrrrrrrrrro.','.ommmmmmmmmmmmo.','.or..or..or..ro.','.oo..oo..oo..oo.']),
    // Vegetacion
    cerezo_sakura: sp(P, ['....oooooooo....','...offccccffo...','..offffffffcco..','..offccccccffo..','...oooffffooo...','......ommo......','......ommo......','......oooo......']),
    bambu_verde: sp(P, ['....oo....oo....','....ov....ov....','...olvv..olvv...','....ov....ov....','...olvv..olvv...','....ov....ov....','....ov....ov....','....oo....oo....']),
    loto_estanque: sp(P, ['................','.....oooooo.....','....occcccco....','...ovvvffvvvo...','....ovvvvvvo....','.....oooooo.....']),
    // Fauna ambiental
    grulla: sp(P, ['......oooo......','.....owrrwo.....','.....owwwwo.....','....owwwwwwo....','.....owwwoo.....','......om.mo.....','......oo.oo.....']),
    carpa: sp(P, ['................','.....oooooo.....','....orrrwwwo....','...orrwwwrrro...','....ooorrooo....','......oooo......']),
    // Objetos rituales y cotidianos
    campana_templo: sp(P, ['......oooo......','.....ommmmo.....','....oppppppo....','...oppssspppo...','...oppppppppo...','....ooppppoo....','......oggo......']),
    tatami_te: sp(P, ['................','..oooooooooooo..','.ollmllllmllllo.','.olllmglmmllllo.','.oooooooooooooo.']),
    estante_rollos: sp(P, ['.....oooooo.....','....ommmmmmo....','....omwmmwmo....','....ommmmmmo....','....omwmmwmo....','....oooooooo....']),
    braseros_madera: sp(P, ['......oooo......','.....oggggo.....','....oorrrroo....','....ommmmmmo....','.....oooooo.....']),
    // Señalización, agua y caminos
    tablilla_madera: sp(P, ['.....oooooo.....','....omccccmo....','....omwwwwmo....','....ommmmmmo....','.......om.......','.......oo.......']),
    jardin_zen: sp(P, ['................','.oooooooooooooo.','.osswsssswsswso.','.ossswssswsssso.','.ossspppssspppo.','.oooooooooooooo.']),
    fuente: sp(P, ['......oooo......','.....ommmmo.....','....omaaaamo....','...oppaaaappo...','...oppppppppo...','....oooooooo....'])
  };
})();
