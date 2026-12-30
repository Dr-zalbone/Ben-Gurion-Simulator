// Characters and their drawn portraits. `real:false` marks invented characters.
const PEOPLE = {
  // Zionist movement / Yishuv
  bengurion: { n: 'David Ben-Gurion', r: 'Labour leader, later first Prime Minister', real: true, bio: 'Born in Płońsk, Poland. Led the Histadrut from 1921 and the Jewish Agency from 1935, and read out the Declaration of Independence on 14 May 1948.', a: { skin: '#e3b48f', hair: 'wild', hc: '#e9e4d8', wear: 'open', wc: '#8c7b5a' } },
  weizmann: { n: 'Chaim Weizmann', r: 'Chemist and diplomat', real: true, bio: 'The Zionist movement\'s chief diplomat in London. Helped win the Balfour Declaration and became the first President of Israel.', a: { skin: '#dcaa86', hair: 'bald', hc: '#4a3a30', face: 'goatee', fc: '#5a4638', wear: 'suit', wc: '#2f3a4a' } },
  jabotinsky: { n: "Ze'ev Jabotinsky", r: 'Founder of Revisionist Zionism', real: true, bio: 'Writer and orator who demanded a Jewish state on both banks of the Jordan and an "iron wall" of force. The Irgun looked to him as its leader. Died in 1940.', a: { skin: '#dfae8a', hair: 'side', hc: '#2b2320', glasses: 1, wear: 'suit', wc: '#3b3230' } },
  golomb: { n: 'Eliyahu Golomb', r: 'Haganah commander', real: true, bio: 'One of the founders of the Haganah and its leading figure until his death in 1945.', a: { skin: '#d9a47c', hair: 'side', hc: '#3a2a20', wear: 'open', wc: '#7d7a4e' } },
  katznelson: { n: 'Berl Katznelson', r: 'Thinker of the labour movement', real: true, bio: 'Editor of the newspaper Davar and the moral voice of the labour movement.', a: { skin: '#e0b08a', hair: 'curly', hc: '#4b3426', face: 'moustache', fc: '#4b3426', wear: 'open', wc: '#9a6a48' } },
  arlosoroff: { n: 'Chaim Arlosoroff', r: 'Head of the Agency\'s political department', real: true, bio: 'Negotiated with Nazi Germany to get Jews and part of their property out. Murdered on the Tel Aviv beach in June 1933. The case was never solved.', a: { skin: '#e2b391', hair: 'side', hc: '#33261f', glasses: 1, wear: 'suit', wc: '#54616b' } },
  magnes: { n: 'Judah Magnes', r: 'President of the Hebrew University', real: true, bio: 'American rabbi who argued for one state shared equally by Jews and Arabs. Founded the Ihud party in 1942.', a: { skin: '#e5b896', hair: 'receding', hc: '#b9b1a4', glasses: 1, wear: 'suit', wc: '#4a4a55' } },
  szold: { n: 'Henrietta Szold', r: 'Head of Youth Aliyah', real: true, bio: 'Founder of Hadassah. In her seventies she ran Youth Aliyah, which brought thousands of children out of Nazi Europe.', a: { skin: '#ecc4a4', hair: 'bun', hc: '#d8d3c8', wear: 'dress', wc: '#5c4a63' } },
  shertok: { n: 'Moshe Shertok', r: 'The Agency\'s foreign minister', real: true, bio: 'Later Moshe Sharett. Ran the Agency\'s diplomacy from 1933 and became Israel\'s first Foreign Minister and second Prime Minister.', a: { skin: '#d8a47e', hair: 'side', hc: '#2d2420', face: 'moustache', fc: '#2d2420', wear: 'suit', wc: '#46525c' } },
  begin: { n: 'Menachem Begin', r: 'Commander of the Irgun', real: true, bio: 'Led the Irgun\'s revolt against Britain from 1944, from hiding. Prime Minister of Israel from 1977.', a: { skin: '#dba985', hair: 'receding', hc: '#2c2422', glasses: 1, face: 'moustache', fc: '#2c2422', wear: 'suit', wc: '#33343c' } },
  golda: { n: 'Golda Meyerson', r: 'Histadrut and Agency leader', real: true, bio: 'Later Golda Meir. Raised millions of dollars in America in early 1948 and signed the Declaration. Prime Minister from 1969.', a: { skin: '#e2b08a', hair: 'bun', hc: '#4a3a34', wear: 'dress', wc: '#39525a' } },
  yadin: { n: 'Yigael Yadin', r: 'Haganah head of operations', real: true, bio: 'Directed operations in 1948 aged 31, then became a famous archaeologist.', a: { skin: '#d69e74', hair: 'receding', hc: '#33251c', face: 'moustache', fc: '#33251c', wear: 'open', wc: '#8a8450' } },
  rivka: { n: 'Rivka', r: 'Pioneer, Jezreel Valley', real: false, bio: 'An invented kibbutz member who stands for the young immigrants of the 1920s.', a: { skin: '#cf9266', hair: 'scarf', hc: '#d98a2b', wear: 'open', wc: '#e6dcc2' } },
  // Palestinian Arab and Arab leadership
  musakazim: { n: 'Musa Kazim al-Husayni', r: 'President of the Arab Executive', real: true, bio: 'Former Ottoman governor and mayor of Jerusalem. Led the national movement until his death in 1934, months after police beat him at a demonstration.', a: { skin: '#cf9c74', hair: 'tarbush', face: 'beard', fc: '#ddd7ca', wear: 'suit', wc: '#33302f' } },
  amin: { n: 'Haj Amin al-Husseini', r: 'Grand Mufti of Jerusalem', real: true, bio: 'The dominant Palestinian leader from the 1920s. Fled in 1937 and spent much of the Second World War in Berlin making propaganda for Nazi Germany.', a: { skin: '#deae88', hair: 'imama', face: 'goatee', fc: '#a5633a', wear: 'robe', wc: '#2f2f33' } },
  raghib: { n: 'Raghib al-Nashashibi', r: 'Mayor of Jerusalem, 1920–34', real: true, bio: 'Head of the family that rivalled the Husaynis. Favoured working with the British and with Abdullah.', a: { skin: '#d4a27a', hair: 'tarbush', face: 'moustache', fc: '#3a2c24', wear: 'suit', wc: '#6a5a48' } },
  awni: { n: 'Awni Abd al-Hadi', r: 'Lawyer, founder of Istiqlal', real: true, bio: 'Worked with Faisal in Paris and Damascus, then founded the pan-Arab Istiqlal (Independence) party in Palestine in 1932.', a: { skin: '#cd9870', hair: 'side', hc: '#26201d', face: 'moustache', fc: '#26201d', wear: 'suit', wc: '#3d4a44' } },
  tarab: { n: "Tarab Abd al-Hadi", r: 'Organiser, Arab Women\'s Congress', real: true, bio: 'Activist from Jenin who helped to organise the first Palestine Arab Women\'s Congress in Jerusalem in 1929.', a: { skin: '#d8a883', hair: 'bob', hc: '#2a201d', wear: 'dress', wc: '#7a3b3b' } },
  alami: { n: 'Musa Alami', r: 'Government lawyer and go-between', real: true, bio: 'Cambridge-trained lawyer who met Ben-Gurion in 1934 and represented the Palestinians when the Arab League was planned. Later founded a farm school at Jericho.', a: { skin: '#d6a47e', hair: 'side', hc: '#2e2521', wear: 'suit', wc: '#5a6472' } },
  qassam: { n: "Izz al-Din al-Qassam", r: 'Preacher in Haifa', real: true, bio: 'Syrian-born preacher who organised secret armed cells among Haifa\'s poor. Killed by British police in November 1935.', a: { skin: '#c98f64', hair: 'imama', face: 'beard', fc: '#4b3a2e', wear: 'robe', wc: '#6b5b45' } },
  antonius: { n: 'George Antonius', r: 'Historian and official', real: true, bio: 'Author of The Arab Awakening (1938), which put the Arab case before English-speaking readers.', a: { skin: '#daa983', hair: 'side', hc: '#372a24', wear: 'suit', wc: '#584a5a' } },
  khalidi: { n: 'Husayn al-Khalidi', r: 'Mayor of Jerusalem, 1934–37', real: true, bio: 'Doctor and mayor, exiled to the Seychelles in 1937. Stayed in Jerusalem through the fighting of 1948.', a: { skin: '#d5a17a', hair: 'tarbush', glasses: 1, face: 'moustache', fc: '#4a3b32', wear: 'suit', wc: '#3f4c58' } },
  sakakini: { n: 'Khalil al-Sakakini', r: 'Teacher and diarist', real: true, bio: 'Jerusalem educator whose diaries record the whole Mandate. He left his home in Qatamon at the end of April 1948.', a: { skin: '#d2a07a', hair: 'receding', hc: '#8d857b', face: 'moustache', fc: '#6e655c', wear: 'suit', wc: '#74634d' } },
  abdqadir: { n: 'Abd al-Qadir al-Husayni', r: 'Commander, Jerusalem front', real: true, bio: 'Son of Musa Kazim. The most admired Palestinian commander of the war, killed at al-Qastal on 8 April 1948.', a: { skin: '#c58c62', hair: 'keffiyeh', cloth: '#efe8d8', face: 'moustache', fc: '#2a201b', wear: 'uniform', wc: '#77704a' } },
  abdullah: { n: 'Abdullah of Transjordan', r: 'Emir, King from 1946', real: true, bio: 'Hashemite ruler of Transjordan. Held secret talks with the Agency, sent the Arab Legion in 1948 and annexed the West Bank in 1950.', a: { skin: '#cf9b72', hair: 'keffiyeh', cloth: '#ffffff', face: 'goatee', fc: '#2b221e', wear: 'robe', wc: '#5d4630' } },
  notable: { n: 'The Notable', r: 'You, in the Arab camp', real: false, bio: 'An invented member of a Jerusalem family with a seat on every national committee of the period.', a: { skin: '#d09b72', hair: 'tarbush', face: 'moustache', fc: '#4a382c', wear: 'suit', wc: '#4c5a44' } },
  abusalim: { n: 'Abu Salim', r: 'Tenant farmer', real: false, bio: 'An invented villager who stands for the fellahin, the rural majority of Arab Palestine.', a: { skin: '#b97d52', hair: 'keffiyeh', cloth: '#e8dcc0', face: 'beard', fc: '#6d6258', wear: 'robe', wc: '#8a6a42' } },
  // British
  allenby: { n: 'General Edmund Allenby', r: 'Commander of the Egyptian Expeditionary Force', real: true, bio: 'Took Jerusalem from the Ottomans in December 1917, ending four centuries of their rule there.', a: { skin: '#e3b295', hair: 'cap', face: 'moustache', fc: '#a89a88', wear: 'uniform', wc: '#a08a5a' } },
  storrs: { n: 'Ronald Storrs', r: 'Governor of Jerusalem', real: true, bio: 'Linguist and aesthete who governed Jerusalem from 1917 to 1926 and ordered that its buildings be faced in stone.', a: { skin: '#e8bd9f', hair: 'side', hc: '#6a4c33', face: 'moustache', fc: '#6a4c33', wear: 'suit', wc: '#d8ccb0' } },
  samuel: { n: 'Sir Herbert Samuel', r: 'First High Commissioner, 1920–25', real: true, bio: 'Liberal politician, a Jew and a supporter of Zionism, who tried to govern even-handedly.', a: { skin: '#e2b494', hair: 'side', hc: '#3b322e', face: 'moustache', fc: '#3b322e', wear: 'uniform', wc: '#e9e2d0' } },
  churchill: { n: 'Winston Churchill', r: 'Colonial Secretary, 1921–22', real: true, bio: 'Drew up the 1922 White Paper and separated Transjordan from the Jewish national home.', a: { skin: '#edbfa3', hair: 'receding', hc: '#b0855a', wear: 'suit', wc: '#26282e' } },
  plumer: { n: 'Lord Plumer', r: 'High Commissioner, 1925–28', real: true, bio: 'Field marshal of the Western Front. His years were calm, and he cut the garrison to save money.', a: { skin: '#e9b99c', hair: 'cap', face: 'moustache', fc: '#eee8dc', wear: 'uniform', wc: '#8f7c50' } },
  passfield: { n: 'Lord Passfield', r: 'Colonial Secretary, 1929–31', real: true, bio: 'The socialist writer Sidney Webb. His 1930 White Paper proposed tight limits on immigration and land sales.', a: { skin: '#e6b99b', hair: 'receding', hc: '#c9c2b6', glasses: 1, face: 'goatee', fc: '#c9c2b6', wear: 'suit', wc: '#4c4640' } },
  wauchope: { n: 'Sir Arthur Wauchope', r: 'High Commissioner, 1931–38', real: true, bio: 'Oversaw the boom and the record immigration of the 1930s, then the outbreak of the Arab Revolt.', a: { skin: '#e4b192', hair: 'side', hc: '#a99f92', face: 'moustache', fc: '#a99f92', wear: 'uniform', wc: '#dcd3bb' } },
  wingate: { n: 'Captain Orde Wingate', r: 'Intelligence officer', real: true, bio: 'Bible-reading Zionist officer who led the Special Night Squads, mixed British and Jewish units, in 1938.', a: { skin: '#dda47f', hair: 'pith', face: 'beard', fc: '#5a4433', wear: 'uniform', wc: '#a3915f' } },
  macdonald: { n: 'Malcolm MacDonald', r: 'Colonial Secretary, 1938–40', real: true, bio: 'Author of the 1939 White Paper, which capped Jewish immigration as Europe moved towards war.', a: { skin: '#e9bfa2', hair: 'side', hc: '#4c382a', glasses: 1, wear: 'suit', wc: '#3e4654' } },
  macmichael: { n: 'Sir Harold MacMichael', r: 'High Commissioner, 1938–44', real: true, bio: 'Enforced the White Paper through the war. Survived a Lehi ambush in August 1944.', a: { skin: '#e3b596', hair: 'receding', hc: '#7f7468', wear: 'uniform', wc: '#e4dcc8' } },
  montgomery: { n: 'Bernard Montgomery', r: 'Divisional commander, later Field Marshal', real: true, bio: 'Commanded a division against the Arab Revolt in 1938–39. As head of the army in 1946 he pressed for tougher action against the Jewish underground.', a: { skin: '#dfaa88', hair: 'beret', face: 'moustache', fc: '#9b8a74', wear: 'uniform', wc: '#8b7a4c' } },
  bevin: { n: 'Ernest Bevin', r: 'Foreign Secretary, 1945–51', real: true, bio: 'Former trade union leader who refused large-scale immigration and in 1947 handed the question to the United Nations.', a: { skin: '#e8b597', hair: 'side', hc: '#3a302b', glasses: 1, wear: 'suit', wc: '#2f2c30' } },
  cunningham: { n: 'Sir Alan Cunningham', r: 'Last High Commissioner, 1945–48', real: true, bio: 'Left Haifa aboard HMS Euryalus as the Mandate ended at midnight on 14 May 1948.', a: { skin: '#e2b090', hair: 'cap', wear: 'uniform', wc: '#97865a' } },
  doyle: { n: 'Sergeant Doyle', r: 'Palestine Police', real: false, bio: 'An invented policeman. Many of the real force had served in Ireland before Palestine.', a: { skin: '#eab598', hair: 'pith', face: 'moustache', fc: '#a8552c', wear: 'uniform', wc: '#7c7a58' } },
  secretary: { n: 'The Chief Secretary', r: 'You, in the British camp', real: false, bio: 'The post was real and passed through many hands. This one invented official holds it for all thirty years.', a: { skin: '#e8bb9d', hair: 'side', hc: '#8a7355', face: 'moustache', fc: '#8a7355', wear: 'suit', wc: '#d9cba6' } },
  pym: { n: 'Mr Pym', r: 'Treasury official', real: false, bio: 'An invented civil servant. The rule he repeats was real: colonies were expected to pay for themselves.', a: { skin: '#ecc3a8', hair: 'bowler', glasses: 1, wear: 'suit', wc: '#3a3d42' } },
};

let _pid = 0;
function portrait(id) {
  const a = PEOPLE[id].a, u = 'p' + (++_pid), ink = '#2a211d', hc = a.hc || ink, fc = a.fc || ink;
  const head = 'M66 92Q66 56 100 56Q134 56 134 92L132 118Q127 150 100 155Q73 150 68 118Z';
  let back = '', top = '', face = '';
  const woman = a.wear === 'dress' || a.hair === 'scarf';

  const body = `<path d="M14 232Q18 184 72 170L100 178L128 170Q182 184 186 232Z" fill="${a.wc}"/>`;
  const wear = {
    suit: `<path d="M82 170L100 212L118 170L100 180Z" fill="#f2ead9"/><path d="M96 181h8l3 34-7 8-7-8z" fill="${ink}"/><path d="M80 168L64 188L98 232L100 212Z M120 168L136 188L102 232L100 212Z" fill="#000" opacity=".22"/>`,
    open: `<path d="M84 166L100 200L116 166Z" fill="${a.skin}"/><path d="M82 166L66 182L92 202L100 200Z M118 166L134 182L108 202L100 200Z" fill="#fff" opacity=".25"/>`,
    uniform: `<path d="M84 168L100 188L116 168Z" fill="#efe3c4"/><path d="M97 184h6l2 30-5 6-5-6z" fill="${ink}" opacity=".7"/><rect x="132" y="196" width="26" height="9" fill="#b3432b"/><rect x="141" y="196" width="8" height="9" fill="#e8b23a"/><rect x="40" y="186" width="24" height="6" fill="#e0b24a" transform="rotate(-18 52 189)"/><rect x="136" y="186" width="24" height="6" fill="#e0b24a" transform="rotate(18 148 189)"/>`,
    robe: `<path d="M84 166L100 232L116 166Z" fill="#efe6d2"/><path d="M78 168L94 232M122 168L106 232" stroke="#d9a13b" stroke-width="3" fill="none"/>`,
    dress: `<path d="M76 168Q100 200 124 168L118 164H82Z" fill="#f2ead9"/><circle cx="100" cy="190" r="4" fill="#d9a13b"/>`,
  }[a.wear];

  switch (a.hair) {
    case 'wild':
      back = `<path d="M70 64Q38 62 44 84Q32 92 46 104Q42 118 66 116Z M130 64Q162 62 156 84Q168 92 154 104Q158 118 134 116Z" fill="${hc}"/>`; break;
    case 'bald':
      back = `<path d="M70 80Q58 88 62 112L70 114Z M130 80Q142 88 138 112L130 114Z" fill="${hc}"/>`; break;
    case 'receding':
      top = `<path d="M63 104Q58 64 86 54Q100 48 116 54Q142 64 137 104L131 88Q128 70 112 66Q100 60 88 66Q72 70 69 88Z" fill="${hc}"/>`; break;
    case 'side':
      top = `<path d="M63 102Q56 48 98 45Q146 46 137 102L131 84Q122 80 114 70Q92 80 74 76Q70 84 69 90Z" fill="${hc}"/>`; break;
    case 'curly':
      top = `<g fill="${hc}"><circle cx="70" cy="74" r="13"/><circle cx="82" cy="58" r="14"/><circle cx="100" cy="52" r="15"/><circle cx="119" cy="58" r="14"/><circle cx="131" cy="74" r="13"/><rect x="62" y="74" width="8" height="26" rx="4"/><rect x="130" y="74" width="8" height="26" rx="4"/></g>`; break;
    case 'bun':
      back = `<circle cx="100" cy="42" r="17" fill="${hc}"/><path d="M60 110Q54 52 100 48Q146 52 140 110Z" fill="${hc}"/>`;
      top = `<path d="M65 98Q62 56 100 52Q138 56 135 98Q128 70 100 64Q72 70 65 98Z" fill="${hc}"/>`; break;
    case 'bob':
      back = `<path d="M54 136Q48 48 100 46Q152 48 146 136L130 140V90H70V140Z" fill="${hc}"/>`;
      top = `<path d="M63 104Q60 52 100 50Q140 52 137 104Q132 78 108 68Q84 82 70 84Z" fill="${hc}"/>`; break;
    case 'scarf':
      back = `<path d="M128 120L158 146L140 156L122 134Z" fill="${hc}"/>`;
      top = `<path d="M62 92Q58 44 100 42Q142 44 138 92Q120 70 100 70Q80 70 62 92Z" fill="${hc}"/><path d="M68 70Q100 52 132 70" stroke="#fff" stroke-opacity=".45" stroke-width="3" fill="none"/>`; break;
    case 'tarbush':
      top = `<path d="M69 80L76 32Q100 26 124 32L131 80Q100 68 69 80Z" fill="#a8301f"/><path d="M100 30Q132 34 128 66" stroke="${ink}" stroke-width="3" fill="none"/><path d="M125 62h6v16h-6z" fill="${ink}"/>`; break;
    case 'imama':
      top = `<path d="M78 58L80 34Q100 28 120 34L122 58Z" fill="#a8301f"/><path d="M62 86Q56 58 80 50Q100 44 120 50Q144 58 138 86Q100 66 62 86Z" fill="#f6f0e2"/><path d="M66 74Q96 50 130 56M72 80Q104 58 137 72" stroke="#c9bfa8" stroke-width="2.5" fill="none"/>`; break;
    case 'keffiyeh':
      back = `<path d="M56 92Q52 36 100 34Q148 36 144 92L164 192L128 204L100 168L72 204L36 192Z" fill="${a.cloth}"/><path d="M58 100L48 190M142 100L152 190" stroke="#000" stroke-opacity=".14" stroke-width="4"/>`;
      top = `<path d="M60 100Q56 38 100 36Q144 38 140 100Q134 76 100 70Q66 76 60 100Z" fill="${a.cloth}"/><path d="M61 76Q100 48 139 76M62 68Q100 40 138 68" stroke="${ink}" stroke-width="5" fill="none"/>`; break;
    case 'cap':
      top = `<path d="M54 62Q58 36 100 34Q142 36 146 62L134 74H66Z" fill="${a.wc}"/><path d="M66 70h68v12H66z" fill="#a8301f"/><path d="M66 81Q100 74 134 81Q130 95 100 93Q70 95 66 81Z" fill="${ink}"/><circle cx="100" cy="64" r="6" fill="#e0b24a"/>`; break;
    case 'pith':
      top = `<path d="M66 78Q64 36 100 32Q136 36 134 78Z" fill="#e6d7ae"/><path d="M66 70h68v8H66z" fill="#a98f55"/><path d="M48 90Q58 74 100 74Q142 74 152 90Q100 78 48 90Z" fill="#d6c591"/>`; break;
    case 'beret':
      top = `<path d="M62 82Q50 46 100 42Q160 42 150 74Q142 78 136 74Q100 66 62 82Z" fill="#23262b"/><circle cx="80" cy="64" r="6" fill="#e0b24a"/>`; break;
    case 'bowler':
      top = `<path d="M68 76Q66 32 100 32Q134 32 132 76Z" fill="#25252a"/><path d="M52 76Q100 88 148 76Q146 86 100 86Q54 86 52 76Z" fill="#25252a"/><path d="M68 68h64v7H68z" fill="#4a4a52"/>`; break;
  }
  const lip = `<path d="M90 138Q100 ${woman ? 143 : 141} 110 138" stroke="${woman ? '#9c4436' : '#6e3b2c'}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  if (a.face === 'beard') face = `<path d="M67 112Q72 128 84 128Q100 122 116 128Q128 128 133 112Q134 172 100 176Q66 172 67 112Z" fill="${fc}"/><path d="M91 138Q100 142 109 138" stroke="#6e3b2c" stroke-width="3" fill="none"/>`;
  else if (a.face === 'goatee') face = `<path d="M82 131Q100 122 118 131L115 156Q100 174 85 156Z" fill="${fc}"/><path d="M91 138Q100 142 109 138" stroke="#6e3b2c" stroke-width="3" fill="none"/>`;
  else if (a.face === 'moustache') face = `${lip}<path d="M80 134Q88 124 100 127Q112 124 120 134Q108 136 100 132Q92 136 80 134Z" fill="${fc}"/>`;
  else face = lip;
  const glasses = a.glasses ? `<g fill="#fff" fill-opacity=".22" stroke="${ink}" stroke-width="2.5"><circle cx="85" cy="104" r="10"/><circle cx="115" cy="104" r="10"/><path d="M95 103q5-4 10 0M75 102l-8-3M125 102l8-3" fill="none"/></g>` : '';

  return `<svg viewBox="0 0 200 232" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><defs><clipPath id="${u}"><rect x="100" width="100" height="232"/></clipPath></defs>
  ${back}<path d="M84 140h32v34l-16 14-16-14z" fill="${a.skin}"/><path d="M84 150Q100 166 116 148V174L100 188L84 174Z" fill="#000" opacity=".2"/>
  ${body}${wear}
  <ellipse cx="66" cy="106" rx="6" ry="10" fill="${a.skin}"/><ellipse cx="134" cy="106" rx="6" ry="10" fill="${a.skin}"/>
  <path d="${head}" fill="${a.skin}"/>
  <g clip-path="url(#${u})"><path d="${head}" fill="#6b2f1c" opacity=".26"/><path d="M100 178L128 170Q182 184 186 232H100Z" fill="#000" opacity=".16"/></g>
  <path d="M100 100L93 122Q98 127 104 124" fill="none" stroke="#6b2f1c" stroke-opacity=".55" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M76 ${woman ? 94 : 95}Q85 ${woman ? 89 : 91} 93 95M107 95Q115 ${woman ? 89 : 91} 124 ${woman ? 94 : 95}" stroke="${ink}" stroke-width="${woman ? 2.4 : 4}" fill="none" stroke-linecap="round"/>
  <ellipse cx="85" cy="104" rx="3.4" ry="3.8" fill="${ink}"/><ellipse cx="115" cy="104" rx="3.4" ry="3.8" fill="${ink}"/>
  ${face}${top}${glasses}</svg>`;
}

if (typeof module !== 'undefined') module.exports = { PEOPLE, portrait };
