// Characters and their drawn portraits. `real:false` marks invented characters.
const PEOPLE = {
  // Zionist movement / Yishuv
  bengurion: { n: 'דוד בן-גוריון', r: 'מנהיג פועלים, לימים ראש הממשלה הראשון', real: true, bio: 'נולד בפלונסק שבפולין. הנהיג את ההסתדרות מ-1921 ואת הסוכנות היהודית מ-1935, וקרא את הכרזת העצמאות ב-14 במאי 1948.', a: { skin: '#e3b48f', hair: 'wild', hc: '#e9e4d8', wear: 'open', wc: '#8c7b5a' } },
  weizmann: { n: 'חיים ויצמן', r: 'כימאי ודיפלומט', real: true, bio: 'הדיפלומט הראשי של התנועה הציונית בלונדון. עזר להשיג את הצהרת בלפור והיה לנשיא הראשון של מדינת ישראל.', a: { skin: '#dcaa86', hair: 'bald', hc: '#4a3a30', face: 'goatee', fc: '#5a4638', wear: 'suit', wc: '#2f3a4a' } },
  jabotinsky: { n: 'זאב ז׳בוטינסקי', r: 'מייסד הציונות הרוויזיוניסטית', real: true, bio: 'סופר ונואם שדרש מדינה יהודית משתי גדות הירדן ו״קיר ברזל״ של כוח. האצ״ל ראה בו את מנהיגו. מת ב-1940.', a: { skin: '#dfae8a', hair: 'side', hc: '#2b2320', glasses: 1, wear: 'suit', wc: '#3b3230' } },
  golomb: { n: 'אליהו גולומב', r: 'ממפקדי ההגנה', real: true, bio: 'ממייסדי ההגנה והדמות המובילה בה עד מותו ב-1945.', a: { skin: '#d9a47c', hair: 'side', hc: '#3a2a20', wear: 'open', wc: '#7d7a4e' } },
  katznelson: { n: 'ברל כצנלסון', r: 'הוגה הדעות של תנועת העבודה', real: true, bio: 'עורך העיתון ״דבר״ והקול המוסרי של תנועת העבודה.', a: { skin: '#e0b08a', hair: 'curly', hc: '#4b3426', face: 'moustache', fc: '#4b3426', wear: 'open', wc: '#9a6a48' } },
  arlosoroff: { n: 'חיים ארלוזורוב', r: 'ראש המחלקה המדינית של הסוכנות', real: true, bio: 'ניהל מגעים עם גרמניה הנאצית כדי להוציא יהודים וחלק מרכושם. נרצח בחוף תל אביב ביוני 1933. הפרשה לא פוענחה מעולם.', a: { skin: '#e2b391', hair: 'side', hc: '#33261f', glasses: 1, wear: 'suit', wc: '#54616b' } },
  magnes: { n: 'יהודה לייב מאגנס', r: 'נשיא האוניברסיטה העברית', real: true, bio: 'רב אמריקאי שתמך במדינה אחת, משותפת ליהודים ולערבים בשוויון. ייסד את מפלגת ״איחוד״ ב-1942.', a: { skin: '#e5b896', hair: 'receding', hc: '#b9b1a4', glasses: 1, wear: 'suit', wc: '#4a4a55' } },
  szold: { n: 'הנרייטה סאלד', r: 'ראש עליית הנוער', real: true, bio: 'מייסדת ״הדסה״. בשנות השבעים לחייה ניהלה את עליית הנוער, שהביאה אלפי ילדים מאירופה הנאצית.', a: { skin: '#ecc4a4', hair: 'bun', hc: '#d8d3c8', wear: 'dress', wc: '#5c4a63' } },
  shertok: { n: 'משה שרתוק', r: '״שר החוץ״ של הסוכנות', real: true, bio: 'לימים משה שרת. ניהל את הדיפלומטיה של הסוכנות מ-1933, והיה לשר החוץ הראשון של ישראל ולראש הממשלה השני.', a: { skin: '#d8a47e', hair: 'side', hc: '#2d2420', face: 'moustache', fc: '#2d2420', wear: 'suit', wc: '#46525c' } },
  begin: { n: 'מנחם בגין', r: 'מפקד האצ״ל', real: true, bio: 'הנהיג מ-1944, במחתרת, את המרד של האצ״ל בבריטים. ראש ממשלת ישראל מ-1977.', a: { skin: '#dba985', hair: 'receding', hc: '#2c2422', glasses: 1, face: 'moustache', fc: '#2c2422', wear: 'suit', wc: '#33343c' } },
  golda: { n: 'גולדה מאירסון', r: 'ממנהיגות ההסתדרות והסוכנות', real: true, bio: 'לימים גולדה מאיר. גייסה מיליוני דולרים באמריקה בתחילת 1948 וחתמה על מגילת העצמאות. ראש הממשלה מ-1969.', a: { skin: '#e2b08a', hair: 'bun', hc: '#4a3a34', wear: 'dress', wc: '#39525a' } },
  yadin: { n: 'יגאל ידין', r: 'ראש אגף המבצעים בהגנה', real: true, bio: 'ניהל את המבצעים ב-1948 בגיל 31, ואחר כך נעשה ארכאולוג מפורסם.', a: { skin: '#d69e74', hair: 'receding', hc: '#33251c', face: 'moustache', fc: '#33251c', wear: 'open', wc: '#8a8450' } },
  rivka: { n: 'רבקה', r: 'חלוצה מעמק יזרעאל', real: false, bio: 'חברת קיבוץ בדויה, שמייצגת את העולים הצעירים של שנות ה-20.', a: { skin: '#cf9266', hair: 'scarf', hc: '#d98a2b', wear: 'open', wc: '#e6dcc2' } },
  // Palestinian Arab and Arab leadership
  musakazim: { n: 'מוסא כאזם אל-חוסייני', r: 'נשיא הוועד הפועל הערבי', real: true, bio: 'לשעבר מושל עות׳מאני וראש עיריית ירושלים. הנהיג את התנועה הלאומית עד מותו ב-1934, חודשים אחרי ששוטרים היכו אותו בהפגנה.', a: { skin: '#cf9c74', hair: 'tarbush', face: 'beard', fc: '#ddd7ca', wear: 'suit', wc: '#33302f' } },
  amin: { n: 'חאג׳ אמין אל-חוסייני', r: 'המופתי של ירושלים', real: true, bio: 'המנהיג הפלסטיני הדומיננטי משנות ה-20. נמלט ב-1937, ובילה חלק גדול ממלחמת העולם השנייה בברלין כתועמלן של גרמניה הנאצית.', a: { skin: '#deae88', hair: 'imama', face: 'goatee', fc: '#a5633a', wear: 'robe', wc: '#2f2f33' } },
  raghib: { n: 'ראע׳ב נשאשיבי', r: 'ראש עיריית ירושלים, 1920 עד 1934', real: true, bio: 'ראש המשפחה שהתחרתה בחוסיינים. תמך בשיתוף פעולה עם הבריטים ועם עבדאללה.', a: { skin: '#d4a27a', hair: 'tarbush', face: 'moustache', fc: '#3a2c24', wear: 'suit', wc: '#6a5a48' } },
  awni: { n: 'עוני עבד אל-האדי', r: 'עורך דין, מייסד אל-אסתקלאל', real: true, bio: 'פעל לצד פייסל בפריז ובדמשק, וב-1932 ייסד בארץ את מפלגת אל-אסתקלאל (העצמאות) הפאן-ערבית.', a: { skin: '#cd9870', hair: 'side', hc: '#26201d', face: 'moustache', fc: '#26201d', wear: 'suit', wc: '#3d4a44' } },
  tarab: { n: 'טרב עבד אל-האדי', r: 'ממארגנות קונגרס הנשים הערביות', real: true, bio: 'פעילה מג׳נין שעזרה לארגן את הקונגרס הראשון של הנשים הערביות בפלסטין, בירושלים ב-1929.', a: { skin: '#d8a883', hair: 'bob', hc: '#2a201d', wear: 'dress', wc: '#7a3b3b' } },
  alami: { n: 'מוסא אל-עלמי', r: 'משפטן בממשלה ומתווך', real: true, bio: 'משפטן בוגר קיימברידג׳ שנפגש עם בן-גוריון ב-1934 וייצג את הפלסטינים בהכנות להקמת הליגה הערבית. לימים ייסד בית ספר חקלאי ביריחו.', a: { skin: '#d6a47e', hair: 'side', hc: '#2e2521', wear: 'suit', wc: '#5a6472' } },
  qassam: { n: 'עז א-דין אל-קסאם', r: 'מטיף בחיפה', real: true, bio: 'מטיף יליד סוריה שארגן תאים חמושים חשאיים בקרב עניי חיפה. נהרג בידי המשטרה הבריטית בנובמבר 1935.', a: { skin: '#c98f64', hair: 'imama', face: 'beard', fc: '#4b3a2e', wear: 'robe', wc: '#6b5b45' } },
  antonius: { n: 'ג׳ורג׳ אנטוניוס', r: 'היסטוריון ופקיד', real: true, bio: 'מחבר הספר ״התעוררות הערבים״ (1938), שהציג את העמדה הערבית לקוראי אנגלית.', a: { skin: '#daa983', hair: 'side', hc: '#372a24', wear: 'suit', wc: '#584a5a' } },
  khalidi: { n: 'חוסיין אל-ח׳אלידי', r: 'ראש עיריית ירושלים, 1934 עד 1937', real: true, bio: 'רופא וראש עיר, הוגלה לאיי סיישל ב-1937. נשאר בירושלים לאורך הקרבות של 1948.', a: { skin: '#d5a17a', hair: 'tarbush', glasses: 1, face: 'moustache', fc: '#4a3b32', wear: 'suit', wc: '#3f4c58' } },
  sakakini: { n: 'ח׳ליל א-סכאכיני', r: 'מורה וכותב יומן', real: true, bio: 'איש חינוך ירושלמי שיומניו מתעדים את כל תקופת המנדט. עזב את ביתו בקטמון בסוף אפריל 1948.', a: { skin: '#d2a07a', hair: 'receding', hc: '#8d857b', face: 'moustache', fc: '#6e655c', wear: 'suit', wc: '#74634d' } },
  abdqadir: { n: 'עבד אל-קאדר אל-חוסייני', r: 'מפקד חזית ירושלים', real: true, bio: 'בנו של מוסא כאזם. המפקד הפלסטיני הנערץ ביותר במלחמה, נהרג בקסטל ב-8 באפריל 1948.', a: { skin: '#c58c62', hair: 'keffiyeh', cloth: '#efe8d8', face: 'moustache', fc: '#2a201b', wear: 'uniform', wc: '#77704a' } },
  abdullah: { n: 'עבדאללה מעבר הירדן', r: 'אמיר, ומלך מ-1946', real: true, bio: 'השליט ההאשמי של עבר הירדן. ניהל שיחות חשאיות עם הסוכנות, שלח את הלגיון הערבי ב-1948 וסיפח את הגדה המערבית ב-1950.', a: { skin: '#cf9b72', hair: 'keffiyeh', cloth: '#ffffff', face: 'goatee', fc: '#2b221e', wear: 'robe', wc: '#5d4630' } },
  notable: { n: 'הנכבד', r: 'אתה, במחנה הערבי', real: false, bio: 'בן בדוי למשפחה ירושלמית, עם מושב בכל ועד לאומי של התקופה.', a: { skin: '#d09b72', hair: 'tarbush', face: 'moustache', fc: '#4a382c', wear: 'suit', wc: '#4c5a44' } },
  abusalim: { n: 'אבו סאלם', r: 'אריס', real: false, bio: 'כפרי בדוי שמייצג את הפלאחים, הרוב הכפרי של ערביי הארץ.', a: { skin: '#b97d52', hair: 'keffiyeh', cloth: '#e8dcc0', face: 'beard', fc: '#6d6258', wear: 'robe', wc: '#8a6a42' } },
  // British
  allenby: { n: 'גנרל אדמונד אלנבי', r: 'מפקד חיל המשלוח המצרי', real: true, bio: 'כבש את ירושלים מידי העות׳מאנים בדצמבר 1917, וסיים ארבע מאות שנות שלטון עות׳מאני בעיר.', a: { skin: '#e3b295', hair: 'cap', face: 'moustache', fc: '#a89a88', wear: 'uniform', wc: '#a08a5a' } },
  storrs: { n: 'רונלד סטורס', r: 'מושל ירושלים', real: true, bio: 'בלשן ואסתטיקן שמשל בירושלים מ-1917 עד 1926, והורה לצפות את בנייניה באבן.', a: { skin: '#e8bd9f', hair: 'side', hc: '#6a4c33', face: 'moustache', fc: '#6a4c33', wear: 'suit', wc: '#d8ccb0' } },
  samuel: { n: 'סר הרברט סמואל', r: 'הנציב העליון הראשון, 1920 עד 1925', real: true, bio: 'פוליטיקאי ליברלי, יהודי ותומך בציונות, שניסה למשול באופן מאוזן.', a: { skin: '#e2b494', hair: 'side', hc: '#3b322e', face: 'moustache', fc: '#3b322e', wear: 'uniform', wc: '#e9e2d0' } },
  churchill: { n: 'וינסטון צ׳רצ׳יל', r: 'שר המושבות, 1921 עד 1922', real: true, bio: 'ניסח את הספר הלבן של 1922 והפריד את עבר הירדן מתחום הבית הלאומי.', a: { skin: '#edbfa3', hair: 'receding', hc: '#b0855a', wear: 'suit', wc: '#26282e' } },
  plumer: { n: 'הלורד פלומר', r: 'הנציב העליון, 1925 עד 1928', real: true, bio: 'פילדמרשל מהחזית המערבית. שנותיו היו שקטות, והוא קיצץ בחיל המצב כדי לחסוך כסף.', a: { skin: '#e9b99c', hair: 'cap', face: 'moustache', fc: '#eee8dc', wear: 'uniform', wc: '#8f7c50' } },
  passfield: { n: 'הלורד פאספילד', r: 'שר המושבות, 1929 עד 1931', real: true, bio: 'הסופר הסוציאליסטי סידני וב. הספר הלבן שלו מ-1930 הציע הגבלות חמורות על העלייה ועל מכירת הקרקעות.', a: { skin: '#e6b99b', hair: 'receding', hc: '#c9c2b6', glasses: 1, face: 'goatee', fc: '#c9c2b6', wear: 'suit', wc: '#4c4640' } },
  wauchope: { n: 'סר ארתור ווקופ', r: 'הנציב העליון, 1931 עד 1938', real: true, bio: 'כיהן בשנות הגאות והעלייה הגדולה של שנות ה-30, ואחר כך בפרוץ המרד הערבי.', a: { skin: '#e4b192', hair: 'side', hc: '#a99f92', face: 'moustache', fc: '#a99f92', wear: 'uniform', wc: '#dcd3bb' } },
  wingate: { n: 'קפטן אורד וינגייט', r: 'קצין מודיעין', real: true, bio: 'קצין ציוני שהתנ״ך היה תמיד בידו. פיקד ב-1938 על פלוגות הלילה המיוחדות, יחידות מעורבות של בריטים ויהודים.', a: { skin: '#dda47f', hair: 'pith', face: 'beard', fc: '#5a4433', wear: 'uniform', wc: '#a3915f' } },
  macdonald: { n: 'מלקולם מקדונלד', r: 'שר המושבות, 1938 עד 1940', real: true, bio: 'מחבר הספר הלבן של 1939, שהגביל את העלייה היהודית בזמן שאירופה התקרבה למלחמה.', a: { skin: '#e9bfa2', hair: 'side', hc: '#4c382a', glasses: 1, wear: 'suit', wc: '#3e4654' } },
  macmichael: { n: 'סר הרולד מקמייקל', r: 'הנציב העליון, 1938 עד 1944', real: true, bio: 'אכף את הספר הלבן לאורך המלחמה. ניצל ממארב של לח״י באוגוסט 1944.', a: { skin: '#e3b596', hair: 'receding', hc: '#7f7468', wear: 'uniform', wc: '#e4dcc8' } },
  montgomery: { n: 'ברנרד מונטגומרי', r: 'מפקד דיוויזיה, לימים פילדמרשל', real: true, bio: 'פיקד על דיוויזיה נגד המרד הערבי בשנים 1938 ו-1939. כראש הצבא ב-1946 לחץ לפעול ביתר תקיפות נגד המחתרות היהודיות.', a: { skin: '#dfaa88', hair: 'beret', face: 'moustache', fc: '#9b8a74', wear: 'uniform', wc: '#8b7a4c' } },
  bevin: { n: 'ארנסט בווין', r: 'שר החוץ, 1945 עד 1951', real: true, bio: 'לשעבר מנהיג איגוד מקצועי. סירב לעלייה גדולה, וב-1947 העביר את השאלה לאומות המאוחדות.', a: { skin: '#e8b597', hair: 'side', hc: '#3a302b', glasses: 1, wear: 'suit', wc: '#2f2c30' } },
  cunningham: { n: 'סר אלן קנינגהם', r: 'הנציב העליון האחרון, 1945 עד 1948', real: true, bio: 'עזב את חיפה על סיפון האונייה ״יוריאלוס״ כשהמנדט הסתיים בחצות, 14 במאי 1948.', a: { skin: '#e2b090', hair: 'cap', wear: 'uniform', wc: '#97865a' } },
  doyle: { n: 'סמל דויל', r: 'משטרת המנדט', real: false, bio: 'שוטר בדוי. רבים מאנשי הכוח האמיתי שירתו באירלנד לפני שהגיעו לארץ.', a: { skin: '#eab598', hair: 'pith', face: 'moustache', fc: '#a8552c', wear: 'uniform', wc: '#7c7a58' } },
  secretary: { n: 'המזכיר הראשי', r: 'אתה, במחנה הבריטי', real: false, bio: 'המשרה הייתה אמיתית ועברה בין אנשים רבים. כאן מחזיק בה פקיד בדוי אחד לאורך כל שלושים השנה.', a: { skin: '#e8bb9d', hair: 'side', hc: '#8a7355', face: 'moustache', fc: '#8a7355', wear: 'suit', wc: '#d9cba6' } },
  pym: { n: 'מר פים', r: 'פקיד משרד האוצר', real: false, bio: 'פקיד בדוי. הכלל שהוא חוזר עליו היה אמיתי: מושבות נדרשו לממן את עצמן.', a: { skin: '#ecc3a8', hair: 'bowler', glasses: 1, wear: 'suit', wc: '#3a3d42' } },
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
