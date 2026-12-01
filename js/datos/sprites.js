// === SPRITES BASE, ENEMIGO Y JEFES ===
(function () {
  'use strict';
  window.Juego.datos.sprites = window.Juego.datos.sprites || {};
  Object.assign(window.Juego.datos.sprites, {
    default_cuerpo: {
      paleta: {
        o: '#1a202c',
        h: '#4a3728',
        p: '#f1c27d',
        e: '#111827',
        l: '#3b4d6b',
        z: '#2d1e14'
      },
      matriz: [
        '................',
        '.....oooooo.....',
        '....ohhhhhho....',
        '....ohppppho....',
        '....opeppepo....',
        '....oppppppo....',
        '.....oppppo.....',
        '....ooppppoo....',
        '...oppppppppo...',
        '...oppppppppo...',
        '...oppppppppo...',
        '....oooooooo....',
        '....oll..llo....',
        '....oll..llo....',
        '....ozz..zzo....',
        '................'
      ]
    },
    default_cabeza: {
      paleta: {
        o: '#1a202c',
        c: '#4a5568'
      },
      matriz: [
        '................',
        '.....oooooo.....',
        '....occcccco....',
        '....oc....co....',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................'
      ]
    },
    default_torso: {
      paleta: {
        o: '#1a202c',
        t: '#475569',
        c: '#94a3b8'
      },
      matriz: [
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '....oottttoo....',
        '....otttttto....',
        '....otctctto....',
        '....occcccco....',
        '....oottttoo....',
        '................',
        '................',
        '................',
        '................'
      ]
    },
    default_arma: {
      paleta: {
        o: '#1a202c',
        s: '#cbd5e1',
        m: '#92400e'
      },
      matriz: [
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '.............o..',
        '............oso.',
        '............oso.',
        '...........ooooo',
        '.............m..',
        '.............o..',
        '................',
        '................',
        '................',
        '................'
      ]
    },
    default_capa: {
      paleta: {
        o: '#1a202c',
        k: '#7c2d12'
      },
      matriz: [
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '...oooooooooo...',
        '..okkkkkkkkkko..',
        '..okkkkkkkkkko..',
        '..okkkkkkkkkko..',
        '..okkkkkkkkkko..',
        '...okkkkkkkko...',
        '....oooooooo....',
        '................',
        '................'
      ]
    },
    default_accesorio: {
      paleta: {
        o: '#1a202c',
        c: '#a16207',
        g: '#facc15'
      },
      matriz: [
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '......oooo......',
        '.....occcco.....',
        '......oggo......',
        '.......oo.......',
        '................',
        '................',
        '................',
        '................',
        '................'
      ]
    },
    jefe_surtr: {
      paleta: {
        o: '#140c0a',
        d: '#44403c',
        r: '#dc2626',
        f: '#f97316',
        y: '#fde047',
        m: '#78350f'
      },
      matriz: [
        '...oo..............oo...',
        '..oyyo....ffff....oyyo..',
        '..oyyyo..ffffff..oyyyo..',
        '.ooyddoo.ffyyff.ooddyoo.',
        '.ooddddoooooooooooddddo.',
        '..ooddddddddddddddddoo..',
        '...odddrrrrrrrrrrdddo...',
        '...oddrryyrrrryyrrddo...',
        '....oddrrrrrrrrrrddo....',
        '....oddddrrrrrrddddo....',
        '...oooddddddddddddooo...',
        '..oddffddddffddddffddo..',
        '.y.oddffddddffddddffddo.',
        'fyf.oddddyyffffyyddddo..',
        'fyf.odddrrrrrrrrrrdddo..',
        'fyf.ooddrrffyyffrrddoo..',
        '.ffo.oddddrrffrrddddo...',
        '.omo.oddddddddddddddo...',
        '..o...oddddoooooddddo...',
        '......odddo....odddo....',
        '......odddo....odddo....',
        '.....oddffo....offddo...',
        '.....oddddo....oddddo...',
        '....ooodddo....odddooo..'
      ]
    },
    jefe_tezcatlipoca: {
      paleta: {
        o: '#0f0a17',
        k: '#27272a',
        t: '#14b8a6',
        g: '#10b981',
        y: '#facc15',
        p: '#a16207',
        r: '#f43f5e',
        s: '#94a3b8',
        m: '#38bdf8'
      },
      matriz: [
        '.....tttt......tttt.....',
        '....tggggt....tggggt....',
        '...tggyyggt..tggyyggt...',
        '..otttggggoooooggggttto.',
        '..okkkgyyyyyyyyyygkkko..',
        '...okkkkkkkkkkkkkkkko...',
        '...okkkppyyyyyyppkkko...',
        '....okppoorrrrooppko....',
        '....okppyyrppyyrrpko....',
        '....okppppkkkkppppko....',
        '....oookkppppppkkooo....',
        '.k..okkttkkkkkkttkko....',
        'ksk.okkktyyttttykkko....',
        'ksk.okkktsmmmmstkkko....',
        'ksk.ookksmssssmskkko....',
        'ksk..okktsmmmmstkkko....',
        '.oo..okkkyyyyyykkkko....',
        '..o...okkkkoooookkko....',
        '......okppko..okppko....',
        '......okkkko..okkkko....',
        '.....okyykko..okkyyko...',
        '.....okttko....okttko...',
        '....oookkko....okkkkooo.',
        '....ooooooo....ooooooo..'
      ]
    },
    guardian_prueba: {
      paleta: {
        o: '#0f172a',
        s: '#94a3b8',
        c: '#cbd5e1',
        e: '#38bdf8',
        r: '#e11d48',
        z: '#334155'
      },
      matriz: [
        '................',
        '.....oooooo.....',
        '....osssssso....',
        '...ossccccsso...',
        '...osooooooos...',
        '...osoeeeeoos...',
        '....osssssso....',
        '..o.oossssoo....',
        '.osoossssssso...',
        '.osoosscrcsso...',
        '.ooooossssooo...',
        '..o..oooooo.....',
        '.....oss.sso....',
        '.....oss.sso....',
        '....ozzz.zzzo...',
        '................'
      ]
    }
  });
})();
