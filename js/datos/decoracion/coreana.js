// === KIT DE DECORACION CULTURAL: COREANA (15 ELEMENTOS 16x16) ===
(function () {
  'use strict';
  const d = window.Juego.datos;
  const sp = d._crearSpriteDeco;
  const P = {
    o: '#0f172a', m: '#78350f', r: '#b91c1c', v: '#15803d',
    c: '#0284c7', g: '#facc15', p: '#64748b', s: '#cbd5e1',
    w: '#f8fafc', f: '#4ade80', n: '#f1f5f9', e: '#334155'
  };

  d.DECORACION.coreana = {
    tejado_hanok: sp(P, ['.oo..........oo.','..oeeeeeeeeeeo..','.ooeeeeeeeeeeoo.','..orrvvmmvvrrro.','..omwmmmmmmwwmo.','..omwmmmmmmwwmo.','..oo..oooo..oo..']),
    pagoda_piedra: sp(P, ['.......oo.......','......osso......','.....opsspo.....','....ooppppoo....','...oppssspppo...','...ooppppppoo...','....oooooooo....']),
    puerta_iljumun: sp(P, ['.oooooooooooooo.','.orrrrgggggrrro.','..oorrrooorrro..','...om......mo...','...om......mo...','...oo......oo...']),
    // Vegetacion
    pino_coreano: sp(P, ['.....oooooo.....','....ovvvvvvo....','...ovvvffvvvo...','..ovvvvvvvvvvo..','....ooommooo....','......ommo......','......oooo......']),
    bambu_montana: sp(P, ['...oo..oo..oo...','...ov..ov..ov...','..off..off.off..','...ov..ov..ov...','...oo..oo..oo...']),
    ginkgo_otonal: sp(P, ['....oooooooo....','...oggggggggo...','..oggggccggggo..','...ooogggoooo...','......ommo......','......oooo......']),
    // Fauna ambiental
    urraca_posada: sp(P, ['................','.....ooooo......','....oeeeeeo.....','....owwwweo.....','....oeeccco.....','......om.m......']),
    fauna: sp(P, ['................','.....ooooo......','....oeeeeeo.....','....owwwweo.....','.....oeeeo......','......oooo......']),
    // Objetos cotidianos y rituales
    onggi_tinajas: sp(P, ['................','...oooo..oooo...','..ommmmoommmmo..','..omccmoomccmo..','..ommmmoommmmo..','...oooo..oooo...']),
    tambor_buk: sp(P, ['.....oooooo.....','....orrrrrro....','....owwggwwo....','....orrrrrro....','....ooommooo....']),
    farol: sp(P, ['......oooo......','.....orggro.....','....orwwwwro....','....ocggggco....','.....orrrro.....']),
    brasero: sp(P, ['......oooo......','.....oggggo.....','....oorrrroo....','....oppppppo....','.....oooooo.....']),
    antorcha: sp(P, ['.......oo.......','......oggo......','......orro......','.......om.......','.......oo.......']),
    // Señalización y caminos
    jangseung_poste: sp(P, ['.....oooooo.....','....omggggmo....','....omwwwwmo....','....ommmmmmo....','....ooppppoo....']),
    senda_empedrada: sp(P, ['................','.oooooooooooooo.','.opsssppppssspo.','.oppppssssppppo.','.oooooooooooooo.'])
  };
})();
