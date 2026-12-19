import rachmaninoff from '../assets/rachmaninoff.webp'
import shostakovich from '../assets/shostakovich.webp'
import prokofiev from '../assets/prokofiev.webp'
import tchaikovsky from '../assets/tchaikovsky.webp'
import mahler from '../assets/mahler.webp'
import ravel from '../assets/ravel.webp'
import bach from '../assets/bach.webp'
import beethoven from '../assets/beethoven.webp'
import debussy from '../assets/debussy.webp'
import brahms from '../assets/brahms.webp'
import chopin from '../assets/chopin.webp'
import mozart from '../assets/mozart.webp'

// Recording links stream directly from Apple. No audio is redistributed.
export const media = {
  rachmaninoff: {
    portrait: rachmaninoff,
    portraitSource: "https://imslp.org/wiki/Category:Rachmaninoff,_Sergei",
    workSource: "https://imslp.org/wiki/Piano_Concerto_No.2,_Op.18_(Rachmaninoff,_Sergei)",
    musicDemo: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/78/9c/ea/789ceaa1-d4cd-c8db-f1f0-c73e96e5413c/mzaf_18397607723171514587.plus.aac.p.m4a",
    trackUrl: "https://music.apple.com/us/album/piano-concerto-no-2-in-c-minor-op-18-i-moderato/1440723250?i=1440723560",
    performer: "Krystian Zimerman, Boston Symphony Orchestra & Seiji Ozawa",
  },
  shostakovich: {
    portrait: shostakovich,
    portraitSource: "https://imslp.org/wiki/Category:Shostakovich,_Dmitry",
    workSource: "https://imslp.org/wiki/Suite_for_Variety_Orchestra_No.1,_Op.50b_(Shostakovich,_Dmitry)",
    musicDemo: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6e/e7/9d/6ee79db8-f8cc-ff00-6626-749d979e1a62/mzaf_12022211671382408681.plus.aac.p.m4a",
    trackUrl: "https://music.apple.com/us/album/waltz-no-2-from-suite-for-variety-orchestra-no-1/1860337554?i=1860337556",
    performer: "James Last",
  },
  prokofiev: {
    portrait: prokofiev,
    portraitSource: "https://imslp.org/wiki/Category:Prokofiev,_Sergey",
    workSource: "https://imslp.org/wiki/Romeo_and_Juliet,_Op.64_(Prokofiev,_Sergey)",
    musicDemo: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/cf/79/da/cf79da14-49d5-ff43-2325-fd1fa4b73585/mzaf_3856589700460351502.plus.aac.p.m4a",
    trackUrl: "https://music.apple.com/us/album/romeo-and-juliet-op-64-act-i-no-13-dance-of-the-knights/726048138?i=726048198",
    performer: "London Symphony Orchestra & André Previn",
  },
  tchaikovsky: {
    portrait: tchaikovsky,
    portraitSource: "https://imslp.org/wiki/Category:Tchaikovsky,_Pyotr",
    workSource: "https://imslp.org/wiki/Symphony_No.6,_Op.74_(Tchaikovsky,_Pyotr)",
    musicDemo: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4d/0c/a0/4d0ca0d9-b660-7e42-274a-1ff4bfafe90a/mzaf_7959769937467197335.plus.aac.p.m4a",
    trackUrl: "https://music.apple.com/us/album/symphony-no-6-in-b-minor-op-74-th-30-iv-finale-adagio/1452579811?i=1452579826",
    performer: "New York Philharmonic & Leonard Bernstein",
  },
  mahler: {
    portrait: mahler,
    portraitSource: "https://imslp.org/wiki/Category:Mahler,_Gustav",
    workSource: "https://imslp.org/wiki/Symphony_No.5_(Mahler,_Gustav)",
    musicDemo: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f3/d2/1a/f3d21a55-abb7-125e-7f53-a394254d2f86/mzaf_9607323793871920385.plus.aac.p.m4a",
    trackUrl: "https://music.apple.com/us/album/symphony-no-5-in-c-sharp-minor-iv-adagietto-sehr-langsam/1452184807?i=1452185339",
    performer: "Berlin Philharmonic Orchestra & Claudio Abbado",
  },
  ravel: {
    portrait: ravel,
    portraitSource: "https://imslp.org/wiki/Category:Ravel,_Maurice",
    workSource: "https://imslp.org/wiki/Boléro,_M.81_(Ravel,_Maurice)",
    musicDemo: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f0/9c/27/f09c27eb-c312-95ef-8b4c-99750c4f8ad2/mzaf_8326322037496775480.plus.aac.p.m4a",
    trackUrl: "https://music.apple.com/us/album/bol%C3%A9ro/1440789518?i=1440789783",
    performer: "Boston Symphony Orchestra & Seiji Ozawa",
  },
  bach: {
    portrait: bach,
    portraitSource: "https://imslp.org/wiki/Category:Bach,_Johann_Sebastian",
    workSource: "https://imslp.org/wiki/Cello_Suite_No.1_in_G_major,_BWV_1007_(Bach,_Johann_Sebastian)",
    musicDemo: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/14/fa/80/14fa8096-1000-d96b-b2e8-57dc75312b94/mzaf_3227490558007429731.plus.aac.p.m4a",
    trackUrl: "https://music.apple.com/us/album/cello-suite-no-1-in-g-major-bwv-1007-i-pr%C3%A9lude/1398580507?i=1398581234",
    performer: "Yo-Yo Ma",
  },
  beethoven: {
    portrait: beethoven,
    portraitSource: "https://imslp.org/wiki/Category:Beethoven,_Ludwig_van",
    workSource: "https://imslp.org/wiki/Symphony_No.5,_Op.67_(Beethoven,_Ludwig_van)",
    musicDemo: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/db/19/f5/db19f52a-08d9-1ef4-74bd-c49ccd58ad50/mzaf_11373277724482988321.plus.aac.p.m4a",
    trackUrl: "https://music.apple.com/us/album/symphony-no-5-in-c-minor-op-67-i-allegro-con-brio/1644892939?i=1644892943",
    performer: "Vienna Philharmonic & Carlos Kleiber",
  },
  debussy: {
    portrait: debussy,
    portraitSource: "https://imslp.org/wiki/Category:Debussy,_Claude",
    workSource: "https://imslp.org/wiki/Suite_bergamasque,_CD_82_(Debussy,_Claude)",
    musicDemo: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/a3/ff/df/a3ffdfaa-67ac-ef95-cd63-d3d94b0e9e0c/mzaf_10894915014551453335.plus.aac.p.m4a",
    trackUrl: "https://music.apple.com/us/album/debussy-clair-de-lune-de-suite-bergamasque/583531657?i=583531923",
    performer: "Jordi Masó",
  },
  brahms: {
    portrait: brahms,
    portraitSource: "https://imslp.org/wiki/Category:Brahms,_Johannes",
    workSource: "https://imslp.org/wiki/21_Hungarian_Dances,_WoO_1_(Brahms,_Johannes)",
    musicDemo: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview112/v4/ae/b9/0c/aeb90c55-e9eb-56d2-895f-a9d79bde7362/mzaf_7662336985153146294.plus.aac.p.m4a",
    trackUrl: "https://music.apple.com/us/album/hungarian-dance-no-5/380233677?i=380233798",
    performer: "Leonard Bernstein & New York Philharmonic",
  },
  chopin: {
    portrait: chopin,
    portraitSource: "https://imslp.org/wiki/Category:Chopin,_Frédéric",
    workSource: "https://imslp.org/wiki/Nocturnes,_Op.9_(Chopin,_Frédéric)",
    musicDemo: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/14/c3/0b/14c30ba4-f94e-08d8-d691-f7f045a06064/mzaf_4258878573682678465.plus.aac.p.m4a",
    trackUrl: "https://music.apple.com/us/album/nocturnes-op-9-no-2-in-e-flat-major/594180316?i=594180660",
    performer: "Arthur Rubinstein",
  },
  mozart: {
    portrait: mozart,
    portraitSource: "https://imslp.org/wiki/Category:Mozart,_Wolfgang_Amadeus",
    workSource: "https://imslp.org/wiki/Eine_kleine_Nachtmusik,_K.525_(Mozart,_Wolfgang_Amadeus)",
    musicDemo: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/65/4d/3c/654d3c4c-115e-86cb-048b-6f5eeac8f141/mzaf_11264967146628198045.plus.aac.p.m4a",
    trackUrl: "https://music.apple.com/us/album/eine-kleine-nachtmusik-serenade-in-g-major-k-525-i-allegro/352691403?i=352691410",
    performer: "Bruno Walter & Columbia Symphony Orchestra",
  },
} as const
