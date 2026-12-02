// === KIT DE DECORACION CULTURAL: MEXICA (16 ELEMENTOS 16x16) ===
(function () {
  'use strict';
  const d = window.Juego.datos;
  const sp = d._crearSpriteDeco;
  const P = {
    o: '#0f172a', p: '#a8a29e', s: '#e7e5e4', d: '#57534e',
    v: '#15803d', f: '#4ade80', g: '#eab308', r: '#b91c1c',
    t: '#0d9488', a: '#0284c7', m: '#78350f', c: '#d97706',
    n: '#1e1b4b', l: '#fb923c'
  };

  d.DECORACION.mexica = {
    basamento_escalonado: sp(P, ['.....oooooo.....','....opsssspo....','...oooppppooo...','..opsspppppspo..','..ooppppppppoo..','.opssppppppsspo.','.ooppppppppppoo.','.oooooooooooooo.']),
    templo_estela: sp(P, ['....oooooooo....','...opttttttpo...','...opggggggpo...','...oppssssppo...','...opttttttpo...','...oppssssppo...','..oopddddddpoo..','..oooooooooooo..']),
    chinampa_borde: sp(P, ['................','.oommmmmmmmmmoo.','.omvvvvvvvvvvmo.','.omvffvvvvffvmo.','.oommmmmmmmmmoo.','.oaaaaaaaaaaaao.','.oooooooooooooo.']),
    // Vegetacion
    maguey_agave: sp(P, ['.......oo.......','....oovffvoo....','...ovffvvffvo...','..ovvvfvvfvvvo..','..ovvvvvvvvvvo..','...ooovvvvooo...','.....oooooo.....']),
    nopal_tunas: sp(P, ['.....or..ro.....','....ovvoovvo....','...ovvvvovvvo...','....ovvvvvvo....','.....ovvvvo.....','......ovvo......','......oooo......']),
    ahuehuete: sp(P, ['...oooooooooo...','..ovffffffffvo..','..ovvvvvvvvvvo..','...oovvvvvvoo...','.....ommmmo.....','....oommmmoo....','....oooooooo....']),
    flor_cempasuchil: sp(P, ['................','.....oooooo.....','....oggggggo....','...oggllllggo...','....oggggggo....','.....oovvoo.....','......ovvo......','......oooo......']),
    // Fauna ambiental
    quetzal_posado: sp(P, ['................','.....ooooo......','....offfffo.....','....ofgrrfo.....','.....offfo......','.....otttto.....','......otttt.....','.......oo.......']),
    fauna: sp(P, ['................','.....ooooo......','....offfffo.....','....ofgrrfo.....','.....offfo......','.....otttto.....','......oooo......']),
    // Objetos rituales y cotidianos
    brasero: sp(P, ['......oooo......','.....olgglo.....','....oorllroo....','...oppppppppo...','....opddddpo....','.....oppppo.....','.....oooooo.....']),
    antorcha: sp(P, ['.......oo.......','......olgo......','......ollo......','.......om.......','.......om.......','.......oo.......']),
    vasija_barro: sp(P, ['................','.....oooooo.....','....occcccco....','...ocrrrrrrco...','...occcccccco...','....ommmmmmo....','.....oooooo.....']),
    metate_maiz: sp(P, ['................','..oooooooooooo..','..oppssssssppo..','..opggggggggpo..','..opddddddddpo..','...oo......oo...']),
    // Señalización y mobiliario
    mojón_obsidian: sp(P, ['......oooo......','.....onnnno.....','....onnttnno....','....onnnnnno....','....onnttnno....','...ooppppppoo...','...oooooooooo...']),
    tapete_mercado: sp(P, ['................','.oooooooooooooo.','.orrrrggggtttto.','.orgggttttgggto.','.ottttrrrrggggo.','.oooooooooooooo.']),
    // Agua y caminos
    canal_agua: sp(P, ['................','..oooooooooooo..','..oaaaaaaaaaao..','..oaasaaaasaao..','..oaaaaaaaaaao..','..oooooooooooo..']),
    calzada_piedra: sp(P, ['................','.oooooooooooooo.','.opsspppssspppo.','.oppppppppppppo.','.oooooooooooooo.'])
  };
})();
