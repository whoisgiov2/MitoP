// === KIT DE DECORACION CULTURAL: NORDICA (16 ELEMENTOS 16x16) ===
(function () {
  'use strict';
  const d = window.Juego.datos;
  const sp = d._crearSpriteDeco;
  const P = {
    o: '#0f172a', m: '#78350f', c: '#b45309', l: '#d97706',
    p: '#64748b', s: '#cbd5e1', v: '#14532d', f: '#22c55e',
    a: '#0284c7', h: '#bae6fd', r: '#dc2626', g: '#facc15',
    n: '#f8fafc', e: '#334155'
  };

  d.DECORACION.nordica = {
    // Arquitectura y monumentos
    casa_salon: sp(P, ['......oooo......','....oorrrroo....','...orrrrrrrro...','..ooommmmmmmoo..','..omccmcccmcco..','..omcggggggcmo..','..omccmoomccmo..','..omccmoomccmo..','..oooooooooooo..']),
    pilar_runico: sp(P, ['................','.....oooooo.....','....opsssspo....','....opaaappo....','....opaaappo....','....opsaaspo....','....oppaappo....','....opsssspo....','....oppppppo....','...ooppppppoo...','...oooooooooo...']),
    puente_madera: sp(P, ['................','..o..........o..','..omo......omo..','..occcccccccco..','..omcmmccmmcco..','..occcccccccco..','..omcmmccmmcco..','..oooooooooooo..']),
    // Vegetacion
    pino_nevado: sp(P, ['.......oo.......','......onno......','.....ovvvvo.....','....onvvvvno....','...ovvvvvvvvo...','..onvvvvvvvvno..','..ovvvvvvvvvvo..','....oovvvvoo....','......ommo......','......ommo......','......oooo......']),
    abedul_boreal: sp(P, ['.....oooooo.....','....offffffo....','...offfnnfffo...','...offfffffvo...','....oovvvvoo....','......onno......','......onmo......','......onno......','......oooo......']),
    helecho_musgo: sp(P, ['................','................','......ovvo......','....ovffffvo....','...ovvvffvvvo...','...oovvvvvvoo...','.....oooooo.....']),
    // Fauna ambiental
    cuervo_posado: sp(P, ['................','................','......oooo......','.....oeeeeo.....','....oeegggeo....','....oeeeeeeo....','.....oeeeeo.....','......ommo......','....oommmmoo....']),
    fauna: sp(P, ['................','................','......oooo......','.....oeeeeo.....','....oeegggo.....','....oeeeeeeo....','.....oeeeeo.....','......oooo......']),
    // Objetos rituales y cotidianos
    escudo_colgado: sp(P, ['................','.....oooooo.....','....orrrgggo....','...orrgggggro...','...orrssgggro...','...orrgggggro...','....orrrgggo....','.....oooooo.....']),
    barril_hidromiel: sp(P, ['................','.....oooooo.....','....occcccco....','....oppppppo....','....occcccco....','....oppppppo....','....ommmmmmo....','.....oooooo.....']),
    cuerno_ritual: sp(P, ['................','................','.........ooo....','.......oonnno...','......onnnro....','.....onnnro.....','....ogggo.......','.....ooo........']),
    brasero: sp(P, ['................','.......oo.......','......oggo......','.....orrggo.....','....ooorrooo....','....oppppppo....','.....oppppo.....','......oooo......']),
    antorcha: sp(P, ['.......oo.......','......oggo......','......orrro.....','......oooo......','.......om.......','.......om.......','.......om.......','.......oo.......']),
    // Señalización y mobiliario
    poste_madera: sp(P, ['......oooo......','.....omccmo.....','....occcccco....','....ooommooo....','.......omo......','.......omo......','.......omo......','.......ooo......']),
    mesa_banquete: sp(P, ['................','..oooooooooooo..','..occcccccccco..','..ommmgmmgmcco..','...om......mo...','...om......mo...','...oo......oo...']),
    // Cursos de agua y caminos
    roca_fiordo: sp(P, ['................','......ooooo.....','....opsssspo....','...oppppppppo...','...oppeeeeppo...','....oooooooo....']),
    losa_piedra: sp(P, ['................','..oooooooooooo..','..opsspssspspo..','..oppppppppppo..','..opsspppssspo..','..oooooooooooo..'])
  };
})();
