// === SPRITES 16x16 DE ITEMS Y SPRITE 24x24 DE JEFE (CULTURA CHINA) ===
(function () {
  'use strict';
  window.Juego.datos.sprites = window.Juego.datos.sprites || {};
  Object.assign(window.Juego.datos.sprites, {
    item_pangu: {
      paleta: { o: '#11131d', i: '#94a3b8', c: '#e2e8f0', g: '#eab308', u: '#78350f' },
      matriz: [
        '................',
        '.........oooo...',
        '........occcco..',
        '.......occciico.',
        '.......oiiiuguo.',
        '........ooiuo...',
        '.........oio....',
        '........ouo.....',
        '.......ouo......',
        '......ouo.......',
        '.....ouo........',
        '....ouo.........',
        '...ouo..........',
        '...oo...........',
        '................',
        '................'
      ]
    },
    item_nuwa: {
      paleta: { o: '#0f172a', t: '#14b8a6', g: '#eab308', r: '#dc2626', b: '#3b82f6', w: '#f8fafc' },
      matriz: [
        '................',
        '.....oooooo.....',
        '....otttttto....',
        '...ottggggtto...',
        '...ottgrbgttto..',
        '...ottgwwgtto...',
        '...ottggggtto...',
        '...otttttttto...',
        '...ottgttgtto...',
        '...ottbttgtto...',
        '...ottrttrtto...',
        '...otttttttto...',
        '....oooooooo....',
        '................',
        '................',
        '................'
      ]
    },
    item_hou_yi: {
      paleta: { o: '#140f0c', u: '#92400e', g: '#facc15', w: '#f8fafc', r: '#dc2626' },
      matriz: [
        '................',
        '......oooo......',
        '.....ouuuuo.....',
        '....ouo..ow.....',
        '...ouo...ow.....',
        '...ouo.r.ow.....',
        '..ouo.rggow.....',
        '..ouo..r.ow.....',
        '...ouo...ow.....',
        '...ouo...ow.....',
        '....ouo..ow.....',
        '.....ouuuuo.....',
        '......oooo......',
        '................',
        '................',
        '................'
      ]
    },
    item_change: {
      paleta: { o: '#0f172a', c: '#bae6fd', b: '#38bdf8', y: '#fef08a', w: '#ffffff' },
      matriz: [
        '................',
        '................',
        '....oooooooo....',
        '...occccccbbo...',
        '..occcyyyybcco..',
        '..occwyyyywcco..',
        '..occcccccccco..',
        '..ocbbccccbbco..',
        '..obbbccccbbbo..',
        '...obbbccbbbo...',
        '....oobbbboo....',
        '......oooo......',
        '................',
        '................',
        '................',
        '................'
      ]
    },
    item_nezha: {
      paleta: { o: '#140c0a', r: '#dc2626', f: '#f97316', y: '#fde047', g: '#eab308' },
      matriz: [
        '................',
        '................',
        '....oooooooo....',
        '...orrrrrrrro...',
        '..orrrgggggrro..',
        '..orrfyyyfrrro..',
        '..orrfyyyfrrro..',
        '..orrrgggggrro..',
        '...orrrrrrrro...',
        '..offorrrroffo..',
        '..oyf......fyo..',
        '...oo......oo...',
        '................',
        '................',
        '................',
        '................'
      ]
    },
    item_erlang_shen: {
      paleta: { o: '#0f172a', g: '#eab308', y: '#fef08a', c: '#38bdf8', i: '#cbd5e1' },
      matriz: [
        '................',
        '................',
        '................',
        '.....oooooo.....',
        '....oggggggo....',
        '...oggyccyggo...',
        '...oggiycyggo...',
        '...oggggggggo...',
        '....oiiiiiiio...',
        '.....ooooooo....',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................'
      ]
    },
    item_sun_wukong: {
      paleta: { o: '#140f0c', g: '#eab308', y: '#fef08a', r: '#dc2626', u: '#78350f' },
      matriz: [
        '................',
        '...........ooo..',
        '..........oyygo.',
        '.........ogggo..',
        '........orrrro..',
        '.......orrrro...',
        '......orrrro....',
        '.....orrrro.....',
        '....oggggo......',
        '...oyyggo.......',
        '..oyyyoo........',
        '..ooo...........',
        '................',
        '................',
        '................',
        '................'
      ]
    },
    item_ao_guang: {
      paleta: { o: '#09151a', t: '#0d9488', c: '#2dd4bf', g: '#facc15', w: '#f8fafc' },
      matriz: [
        '................',
        '..oo........oo..',
        '.oggo......oggo.',
        '..ogoooooooogo..',
        '...otcccccccto..',
        '..otccgggggccto.',
        '..otccgwwwgccto.',
        '...otcccccccto..',
        '...ottttttttto..',
        '...otcgggggcto..',
        '...ottttttttto..',
        '....oottttoo....',
        '.....oooooo.....',
        '................',
        '................',
        '................'
      ]
    },
    item_sello_kunlun: {
      paleta: { o: '#0f172a', t: '#10b981', g: '#eab308', w: '#f8fafc', d: '#064e3b' },
      matriz: [
        '................',
        '................',
        '....oooooooo....',
        '...otttttttto...',
        '..ottggggggtto..',
        '..ottgdwwdgtto..',
        '..ottgdwwdgtto..',
        '..ottggggggtto..',
        '..otttttttttto..',
        '...oddddddddo...',
        '....oooooooo....',
        '................',
        '................',
        '................',
        '................',
        '................'
      ]
    },
    jefe_ao_guang: {
      paleta: {
        o: '#08121a',
        t: '#0f766e',
        c: '#2dd4bf',
        b: '#0284c7',
        g: '#eab308',
        y: '#fef08a',
        w: '#f8fafc',
        r: '#dc2626'
      },
      matriz: [
        '...gg..............gg...',
        '..gyyg....oooo....gyyg..',
        '..oggog..otccco..goggo..',
        '...ogggootccccoootgggo..',
        '....oottcccccccccttoo...',
        '....otccyyyyyyyycccto...',
        '...otccyyrccccryycccto..',
        '...otcccggggggggccccto..',
        '....ottccwwwwwwccttto...',
        '....ooottttggttttooo....',
        '...obbbtccggggcctbbbo...',
        '..obbbbtccgyygcctbbbbo..',
        '.w.obbbtccggggcctbbbo...',
        'wbw.obbtccccccccctbbo...',
        'wbw.obbtgggggggggtbbo...',
        '.wo.ooottttttttttooo....',
        '....obbttttttttttbbo....',
        '....obbtggggggggtbbo....',
        '....obbbtttoootttbbo....',
        '.....obbbbo..obbbbo.....',
        '.....otttto..otttto.....',
        '....ogggggo..ogggggo....',
        '....ooooooo..ooooooo....',
        '........................'
      ]
    }
  });
})();
