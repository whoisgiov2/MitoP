// === KIT DE DECORACION CULTURAL: GRIEGA (16 ELEMENTOS 16x16) ===
(function () {
  'use strict';
  const d = window.Juego.datos;
  const sp = d._crearSpriteDeco;
  const P = {
    o: '#0f172a', w: '#f8fafc', s: '#cbd5e1', p: '#94a3b8',
    v: '#166534', l: '#4ade80', c: '#b45309', r: '#991b1b',
    g: '#eab308', a: '#0369a1', m: '#78350f', t: '#84cc16'
  };

  d.DECORACION.griega = {
    columna_dorica: sp(P, ['...oooooooooo...','...owwwwwwwwo...','....owswwswo....','....owswwswo....','....owswwswo....','....owswwswo....','....owswwswo....','...owsssssswo...','...oooooooooo...']),
    fronton_templo: sp(P, ['.......oo.......','.....oowwoo.....','...oowsssswoo...','..owwsssssswwo..','.oooooooooooooo.','.oww..oww..owwo.','.oss..oss..osso.','.oooooooooooooo.']),
    estatua_marmol: sp(P, ['.....oooooo.....','....owwwwwwo....','....owssswwo....','.....owsswo.....','....owwwwwwo....','....osssssso....','...ooppppppoo...','...oooooooooo...']),
    // Vegetacion
    olivo_mediterraneo: sp(P, ['....oooooooo....','...ovvvttvvvo...','..ovttvvvvttvo..','..ovvvvvvvvvvo..','...oovvvvvvoo...','......ommo......','......ommo......','......oooo......']),
    cipres_alto: sp(P, ['.......oo.......','......ovvo......','.....ovllvo.....','.....ovvvvo.....','....ovvllvvo....','....ovvvvvvo....','.....ovvvvo.....','......ommo......','......oooo......']),
    vid_trepadora: sp(P, ['................','....oovvvvoo....','...ovllvvllvo...','...ovvnnvvvvo...','....oovnnvoo....','......ommo......']),
    // Fauna ambiental
    lechuza_ateniense: sp(P, ['................','.....oooooo.....','....oswggwso....','....osssssso....','....ossppsso....','.....osssso.....','......ommo......']),
    fauna: sp(P, ['................','.....oooooo.....','....oswggwso....','....osssssso....','.....osssso.....','......oooo......']),
    // Objetos rituales y cotidianos
    anfora_terracota: sp(P, ['......oooo......','.....occcco.....','....ooccccoo....','...occggggcco...','...occrgggrco...','....occcccco....','.....ommmmo.....','......oooo......']),
    tripode_delfico: sp(P, ['.....oooooo.....','....oggggggo....','....orrrrrro....','....oooooooo....','.....op..po.....','....op....po....','....oo....oo....']),
    brasero: sp(P, ['......oooo......','.....oggggo.....','....oorrrroo....','....owwwwwwo....','.....osssso.....','......oooo......']),
    antorcha: sp(P, ['.......oo.......','......oggo......','......orro......','.......ow.......','.......ow.......','.......oo.......']),
    banco_marmol: sp(P, ['................','..oooooooooooo..','..owwwwwwwwwwo..','..osssssssssso..','...op......po...','...oo......oo...']),
    // Señalización, agua y caminos
    estela_guia: sp(P, ['.....oooooo.....','....owwwwwwo....','....owsaaswo....','....owswwswo....','....osssssso....','....oooooooo....']),
    fuente: sp(P, ['....oooooooo....','...oowsssswoo...','..owaaassaaaw...','..owaasssaaaw...','...oossssssoo...','....oooooooo....']),
    pavimento_agora: sp(P, ['................','.oooooooooooooo.','.owwwsswwwsswwo.','.ossswwssswwsso.','.oooooooooooooo.'])
  };
})();
