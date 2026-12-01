// === KIT DE DECORACION CULTURAL: CHINA (15 ELEMENTOS 16x16) ===
(function () {
  'use strict';
  const d = window.Juego.datos;
  const sp = d._crearSpriteDeco;
  const P = {
    o: '#0f172a', r: '#b91c1c', g: '#facc15', w: '#f8fafc',
    p: '#64748b', s: '#cbd5e1', v: '#15803d', f: '#f472b6',
    c: '#fbcfe8', m: '#78350f', j: '#10b981', a: '#0284c7'
  };

  d.DECORACION.china = {
    pabellon_tejado: sp(P, ['.oo..........oo.','..orrrrrrrrrro..','.oorrrrrrrrrroo.','..omggggggggmo..','..or..owwo..ro..','..or..owwo..ro..','..oo..oooo..oo..']),
    leon_guardian: sp(P, ['.....oooooo.....','....opsssspo....','...oppsggsppo...','....oppppppo....','....ooppppoo....','...oossssssoo...','...oooooooooo...']),
    arco_paifang: sp(P, ['.oooooooooooooo.','.orrrrgggggrrro.','..ooooorrooooo..','..or........ro..','..or........ro..','..oo........oo..']),
    // Vegetacion
    ciruelo_flor: sp(P, ['....oooooooo....','...offccccffo...','..offffffffcco..','...oooffffooo...','......ommo......','......ommo......','......oooo......']),
    bambu_jade: sp(P, ['...oo..oo..oo...','...oj..oj..oj...','..ovj..ovj.ovj..','...oj..oj..oj...','...oj..oj..oj...','...oo..oo..oo...']),
    sauce_lloron: sp(P, ['..oooooooooooo..','.ovjjjjjjjjjjvo.','.ovjjjmmmjjjjvo.','..oovoommoovoo..','......ommo......','......oooo......']),
    // Fauna ambiental
    grulla: sp(P, ['.....ooooo......','....owrrwwo.....','.....owwwwo.....','....owwwwwwo....','.....owwwoo.....','......om.m......']),
    carpa: sp(P, ['................','.....oooooo.....','....orrrwwwo....','...orrggggggo...','....oooooooo....']),
    // Objetos rituales y cotidianos
    farol: sp(P, ['.......oo.......','.....oggggo.....','....orrrrrro....','....orggggrro...','.....orrrro.....','......oggo......']),
    incensario_bronce: sp(P, ['.....oooooo.....','....osssssso....','....oppppppo....','...ooppppppoo...','....op....po....','....oo....oo....']),
    brasero: sp(P, ['......oooo......','.....oggggo.....','....oorrrroo....','....oppppppo....','.....oooooo.....']),
    antorcha: sp(P, ['.......oo.......','......oggo......','......orro......','.......or.......','.......oo.......']),
    mesa_te: sp(P, ['................','..oooooooooooo..','..ommmmjjmmmmo..','..omwwmmmmwwmo..','...om......mo...','...oo......oo...']),
    // Señalización y caminos
    estela_jade: sp(P, ['.....oooooo.....','....ojssssjo....','....ojsggjjo....','....ojssssjo....','....ooppppoo....']),
    puente_arco: sp(P, ['................','.oooooooooooooo.','.orrrssssssrrro.','.osssppppssssso.','.oooooooooooooo.'])
  };
})();
