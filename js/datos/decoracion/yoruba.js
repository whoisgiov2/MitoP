// === KIT DE DECORACION CULTURAL: YORUBA (15 ELEMENTOS 16x16) ===
(function () {
  'use strict';
  const d = window.Juego.datos;
  const sp = d._crearSpriteDeco;
  const P = {
    o: '#0f172a', m: '#7c2d12', c: '#b45309', l: '#d97706',
    t: '#9a3412', g: '#facc15', w: '#f8fafc', p: '#78716c',
    v: '#15803d', f: '#22c55e', a: '#0284c7', b: '#1e3a8a',
    r: '#b91c1c'
  };

  d.DECORACION.yoruba = {
    pilar_tallado: sp(P, ['.....oooooo.....','....omclccmo....','....omcggcmo....','....omclccmo....','....omcggcmo....','....ommmmmmo....','...ooppppppoo...','...oooooooooo...']),
    recinto_adobe: sp(P, ['...oooooooooo...','..occcccccccco..','.ooollllllllooo.','.ommggggggggmmo.','.ommcmmooomcmmo.','.ommcmmooomcmmo.','.oooooooooooooo.']),
    palma_aceitera: sp(P, ['..oo..oooo..oo..','.ovffvvvvvvffvo.','..oovvfvvfvvoo..','......ommo......','......ommo......','......ommo......','......oooo......']),
    baobab_sabana: sp(P, ['...oooooooooo...','..offffffffvvo..','..ovvvvvvvvvvo..','...ooommmmooo...','.....ommmmo.....','....oommmmoo....','....oooooooo....']),
    iroko_sagrado: sp(P, ['..oooooooooooo..','.ovffffffffffvo.','.ovvvvvvvvvvvvo.','..oooommmmoooo..','.....omccmo.....','....oommmmoo....','....oooooooo....']),
    fauna: sp(P, ['................','.....ooooo......','....obbbwwo.....','....obggggo.....','.....obbbo......','......om.m......']),
    tambor_dundun: sp(P, ['.....oooooo.....','....owggggwo....','....omccccmo....','....ooccccoo....','....omccccmo....','....owggggwo....','.....oooooo.....']),
    cesta_mercado: sp(P, ['................','....oooooooo....','...ollggggllo...','...occcrrccco...','....occcccco....','.....oooooo.....']),
    telar_adire: sp(P, ['....oooooooo....','....ombbbbmo....','....ombwwbmo....','....ombbbbmo....','....ommmmmmo....','....oo....oo....']),
    vasija_terracota: sp(P, ['......oooo......','.....otttto.....','....otggggto....','...otttttttto...','....ommmmmmo....','.....oooooo.....']),
    brasero: sp(P, ['......oooo......','.....oggggo.....','....oorrrroo....','....otttttto....','.....oooooo.....']),
    antorcha: sp(P, ['.......oo.......','......oggo......','......orrro.....','.......om.......','.......oo.......']),
    marcador_cruce: sp(P, ['......oooo......','.....owwwwo.....','....owbbbwwo....','....owwwwwwo....','.....ooppoo.....']),
    fuente_osogbo: sp(P, ['....oooooooo....','...oaaaaaaaaao..','..oaasaaaaasaao.','...oovvvvvvvoo..','....oooooooo....']),
    senda_laterita: sp(P, ['................','.oooooooooooooo.','.ottttcccctttto.','.occccttttcccco.','.oooooooooooooo.'])
  };
})();
