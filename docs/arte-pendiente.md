# Arte pendiente — MitoCartas

Estado actual: **0 cartas pendientes de ilustración**.

Todas las 115 cartas integradas desde los tres archivos HTML ya cuentan con:
- Ilustración `48x64` (máximo 16 colores, contorno oscuro `o`, sombreado de 3 tonos desde arriba a la izquierda) en `js/datos/arte/<cultura>.js`.
- Sprite de ítem `16x16` en `js/datos/sprites_integracion.js`.
- Versión de detalle `48x64` (`frente`, `perfil`, `espalda`) y reglas de ocultamiento en `js/datos/vestuario_detalle.js` para los **153 ítems cosméticos** (`0` ítems pendientes).
- Se retiró cualquier necesidad de marcador de posición activo (se mantiene el respaldo etiquetado por nombre y cultura en `js/ui/carta_fondos.js` para futuras ampliaciones).

## Registro de cartas completadas (ordenadas por cultura y rareza)

| Cultura | Rareza | ID | Carta | Archivo de arte `48x64` | Sprite `16x16` |
|---|---|---|---|---|---|
| Celta | rara | `aengus` | Aengus | `js/datos/arte/celta.js` | `item_aengus` |
| Celta | rara | `balor` | Balor | `js/datos/arte/celta.js` | `item_balor` |
| Celta | rara | `brigid` | Brigid | `js/datos/arte/celta.js` | `item_brigid` |
| Celta | epica | `cernunnos` | Cernunnos | `js/datos/arte/celta.js` | `item_cernunnos` |
| Celta | epica | `lugh` | Lugh | `js/datos/arte/celta.js` | `item_lugh` |
| Celta | epica | `manannan_mac_lir` | Manannán mac Lir | `js/datos/arte/celta.js` | `item_manannan_mac_lir` |
| Celta | epica | `morrigan` | Morrígan | `js/datos/arte/celta.js` | `item_morrigan` |
| Celta | epica | `nuada` | Nuada | `js/datos/arte/celta.js` | `item_nuada` |
| Celta | epica | `scathach` | Scáthach | `js/datos/arte/celta.js` | `item_scathach` |
| Celta | epica | `the_dagda` | The Dagda | `js/datos/arte/celta.js` | `item_the_dagda` |
| China | rara | `guan_yu` | Guan Yu | `js/datos/arte/china.js` | `item_guan_yu` |
| China | rara | `guanyin` | Guanyin | `js/datos/arte/china.js` | `item_guanyin` |
| China | rara | `yanluo_wang` | Yanluo Wang | `js/datos/arte/china.js` | `item_yanluo_wang` |
| China | epica | `emperador_de_jade` | Emperador de Jade | `js/datos/arte/china.js` | `item_emperador_de_jade` |
| Coreana | rara | `mago` | Mago (Diosa Primordial) | `js/datos/arte/coreana.js` | `item_mago` |
| Coreana | epica | `dangun` | Dangun | `js/datos/arte/coreana.js` | `item_dangun` |
| Coreana | epica | `haemosu` | Haemosu | `js/datos/arte/coreana.js` | `item_haemosu` |
| Coreana | epica | `hwanin` | Hwanin | `js/datos/arte/coreana.js` | `item_hwanin` |
| Coreana | epica | `hwanung` | Hwanung | `js/datos/arte/coreana.js` | `item_hwanung` |
| Coreana | epica | `sansin` | Sansin | `js/datos/arte/coreana.js` | `item_sansin` |
| Egipcia | rara | `ammit` | Ammit | `js/datos/arte/egipcia.js` | `item_ammit` |
| Egipcia | rara | `bastet` | Bastet | `js/datos/arte/egipcia.js` | `item_bastet` |
| Egipcia | rara | `isis` | Isis | `js/datos/arte/egipcia.js` | `item_isis` |
| Egipcia | rara | `nephthys` | Nephthys | `js/datos/arte/egipcia.js` | `item_nephthys` |
| Egipcia | rara | `osiris` | Osiris | `js/datos/arte/egipcia.js` | `item_osiris` |
| Egipcia | rara | `ptah` | Ptah | `js/datos/arte/egipcia.js` | `item_ptah` |
| Egipcia | rara | `sobek` | Sobek | `js/datos/arte/egipcia.js` | `item_sobek` |
| Egipcia | rara | `thoth` | Thoth | `js/datos/arte/egipcia.js` | `item_thoth` |
| Egipcia | epica | `horus` | Horus | `js/datos/arte/egipcia.js` | `item_horus` |
| Egipcia | epica | `ra` | Ra | `js/datos/arte/egipcia.js` | `item_ra` |
| Egipcia | epica | `sekhmet` | Sekhmet | `js/datos/arte/egipcia.js` | `item_sekhmet` |
| Egipcia | epica | `set` | Set | `js/datos/arte/egipcia.js` | `item_set` |
| Griega | rara | `apolo` | Apolo | `js/datos/arte/griega.js` | `item_apolo` |
| Griega | rara | `ares` | Ares | `js/datos/arte/griega.js` | `item_ares` |
| Griega | rara | `artemisa` | Artemisa | `js/datos/arte/griega.js` | `item_artemisa` |
| Griega | rara | `demeter` | Deméter | `js/datos/arte/griega.js` | `item_demeter` |
| Griega | rara | `dioniso` | Dioniso | `js/datos/arte/griega.js` | `item_dioniso` |
| Griega | rara | `hecate` | Hécate | `js/datos/arte/griega.js` | `item_hecate` |
| Griega | rara | `hefesto` | Hefesto | `js/datos/arte/griega.js` | `item_hefesto` |
| Griega | rara | `hera` | Hera | `js/datos/arte/griega.js` | `item_hera` |
| Griega | rara | `hermes` | Hermes | `js/datos/arte/griega.js` | `item_hermes` |
| Griega | epica | `atenea` | Atenea | `js/datos/arte/griega.js` | `item_atenea` |
| Griega | epica | `cronos` | Cronos | `js/datos/arte/griega.js` | `item_cronos` |
| Griega | epica | `hades` | Hades | `js/datos/arte/griega.js` | `item_hades` |
| Griega | epica | `poseidon` | Poseidón | `js/datos/arte/griega.js` | `item_poseidon` |
| Griega | epica | `zeus` | Zeus | `js/datos/arte/griega.js` | `item_zeus` |
| Hindú | comun | `lakshmi` | Lakshmi | `js/datos/arte/hindu.js` | `item_lakshmi` |
| Hindú | comun | `saraswati` | Saraswati | `js/datos/arte/hindu.js` | `item_saraswati` |
| Hindú | rara | `agni` | Agni | `js/datos/arte/hindu.js` | `item_agni` |
| Hindú | epica | `brahma` | Brahma | `js/datos/arte/hindu.js` | `item_brahma` |
| Hindú | epica | `durga` | Durga | `js/datos/arte/hindu.js` | `item_durga` |
| Hindú | epica | `ganesha` | Ganesha | `js/datos/arte/hindu.js` | `item_ganesha` |
| Hindú | epica | `hanuman` | Hanuman | `js/datos/arte/hindu.js` | `item_hanuman` |
| Hindú | epica | `indra` | Indra | `js/datos/arte/hindu.js` | `item_indra` |
| Hindú | epica | `kali` | Kali | `js/datos/arte/hindu.js` | `item_kali` |
| Hindú | epica | `shiva` | Shiva | `js/datos/arte/hindu.js` | `item_shiva` |
| Hindú | epica | `vishnu` | Vishnú | `js/datos/arte/hindu.js` | `item_vishnu` |
| Hindú | epica | `yama` | Yama | `js/datos/arte/hindu.js` | `item_yama` |
| Inca | rara | `chaska` | Chaska | `js/datos/arte/inca.js` | `item_chaska` |
| Inca | rara | `kon` | Kon | `js/datos/arte/inca.js` | `item_kon` |
| Inca | rara | `mama_cocha` | Mama Cocha | `js/datos/arte/inca.js` | `item_mama_cocha` |
| Inca | rara | `mama_quilla` | Mama Quilla | `js/datos/arte/inca.js` | `item_mama_quilla` |
| Inca | rara | `urcuchillay` | Urcuchillay | `js/datos/arte/inca.js` | `item_urcuchillay` |
| Inca | epica | `illapa` | Illapa | `js/datos/arte/inca.js` | `item_illapa` |
| Inca | epica | `inti` | Inti | `js/datos/arte/inca.js` | `item_inti` |
| Inca | epica | `pachamama` | Pachamama | `js/datos/arte/inca.js` | `item_pachamama` |
| Inca | epica | `supay` | Supay | `js/datos/arte/inca.js` | `item_supay` |
| Inca | epica | `viracocha` | Viracocha | `js/datos/arte/inca.js` | `item_viracocha` |
| Japonesa | comun | `benzaiten` | Benzaiten | `js/datos/arte/japonesa.js` | `item_benzaiten` |
| Japonesa | rara | `bishamonten` | Bishamonten | `js/datos/arte/japonesa.js` | `item_bishamonten` |
| Japonesa | rara | `fujin` | Fūjin | `js/datos/arte/japonesa.js` | `item_fujin` |
| Japonesa | rara | `inari_okami` | Inari Ōkami | `js/datos/arte/japonesa.js` | `item_inari_okami` |
| Japonesa | rara | `izanami` | Izanami | `js/datos/arte/japonesa.js` | `item_izanami` |
| Japonesa | rara | `kagutsuchi` | Kagutsuchi | `js/datos/arte/japonesa.js` | `item_kagutsuchi` |
| Japonesa | rara | `raijin` | Raijin | `js/datos/arte/japonesa.js` | `item_raijin` |
| Japonesa | rara | `tsukuyomi` | Tsukuyomi | `js/datos/arte/japonesa.js` | `item_tsukuyomi` |
| Japonesa | epica | `amaterasu` | Amaterasu | `js/datos/arte/japonesa.js` | `item_amaterasu` |
| Japonesa | epica | `hachiman` | Hachiman | `js/datos/arte/japonesa.js` | `item_hachiman` |
| Japonesa | epica | `izanagi` | Izanagi | `js/datos/arte/japonesa.js` | `item_izanagi` |
| Japonesa | epica | `susanoo` | Susanoo | `js/datos/arte/japonesa.js` | `item_susanoo` |
| Mexica | comun | `centeotl` | Centéotl | `js/datos/arte/mexica.js` | `item_centeotl` |
| Mexica | comun | `mayahuel` | Mayahuel | `js/datos/arte/mexica.js` | `item_mayahuel` |
| Mexica | comun | `tlazolteotl` | Tlazolteotl | `js/datos/arte/mexica.js` | `item_tlazolteotl` |
| Mexica | comun | `xochipilli` | Xochipilli | `js/datos/arte/mexica.js` | `item_xochipilli` |
| Mexica | comun | `xochiquetzal` | Xochiquétzal | `js/datos/arte/mexica.js` | `item_xochiquetzal` |
| Mexica | rara | `chalchiuhtlicue` | Chalchiuhtlicue | `js/datos/arte/mexica.js` | `item_chalchiuhtlicue` |
| Mexica | rara | `cihuacoatl` | Cihuacóatl | `js/datos/arte/mexica.js` | `item_cihuacoatl` |
| Mexica | rara | `coatlicue` | Coatlicue | `js/datos/arte/mexica.js` | `item_coatlicue` |
| Mexica | rara | `mictlantecuhtli` | Mictlantecuhtli | `js/datos/arte/mexica.js` | `item_mictlantecuhtli` |
| Mexica | rara | `tepeyollotl` | Tepeyóllotl | `js/datos/arte/mexica.js` | `item_tepeyollotl` |
| Mexica | rara | `tlaloc` | Tláloc | `js/datos/arte/mexica.js` | `item_tlaloc` |
| Mexica | rara | `tonatiuh` | Tonatiuh | `js/datos/arte/mexica.js` | `item_tonatiuh` |
| Mexica | rara | `xipe_totec` | Xipe Tótec | `js/datos/arte/mexica.js` | `item_xipe_totec` |
| Mexica | epica | `ometeotl` | Ometéotl | `js/datos/arte/mexica.js` | `item_ometeotl` |
| Nórdica | comun | `forseti` | Forseti | `js/datos/arte/nordica.js` | `item_forseti` |
| Nórdica | comun | `frigg` | Frigg | `js/datos/arte/nordica.js` | `item_frigg` |
| Nórdica | comun | `hel` | Hel | `js/datos/arte/nordica.js` | `item_hel` |
| Nórdica | comun | `loki` | Loki | `js/datos/arte/nordica.js` | `item_loki` |
| Nórdica | comun | `ullr` | Ullr | `js/datos/arte/nordica.js` | `item_ullr` |
| Nórdica | comun | `vidarr` | Víðarr | `js/datos/arte/nordica.js` | `item_vidarr` |
| Nórdica | rara | `baldr` | Baldr | `js/datos/arte/nordica.js` | `item_baldr` |
| Nórdica | rara | `fenrir` | Fenrir | `js/datos/arte/nordica.js` | `item_fenrir` |
| Nórdica | rara | `freyja` | Freyja | `js/datos/arte/nordica.js` | `item_freyja` |
| Nórdica | rara | `tyr` | Tyr | `js/datos/arte/nordica.js` | `item_tyr` |
| Yoruba | comun | `orunmila` | Orunmila | `js/datos/arte/yoruba.js` | `item_orunmila` |
| Yoruba | rara | `agayu_sola` | Agayú Solá | `js/datos/arte/yoruba.js` | `item_agayu_sola` |
| Yoruba | rara | `babalu_aye` | Babalú Ayé | `js/datos/arte/yoruba.js` | `item_babalu_aye` |
| Yoruba | rara | `elegua` | Eleguá | `js/datos/arte/yoruba.js` | `item_elegua` |
| Yoruba | rara | `oshosi` | Oshosi | `js/datos/arte/yoruba.js` | `item_oshosi` |
| Yoruba | epica | `obatala` | Obatalá | `js/datos/arte/yoruba.js` | `item_obatala` |
| Yoruba | epica | `oggun` | Oggún | `js/datos/arte/yoruba.js` | `item_oggun` |
| Yoruba | epica | `olodumare` | Olodumare | `js/datos/arte/yoruba.js` | `item_olodumare` |
| Yoruba | epica | `oya` | Oyá | `js/datos/arte/yoruba.js` | `item_oya` |
| Yoruba | epica | `shango` | Shangó | `js/datos/arte/yoruba.js` | `item_shango` |
| Yoruba | epica | `yemaya` | Yemayá | `js/datos/arte/yoruba.js` | `item_yemaya` |
