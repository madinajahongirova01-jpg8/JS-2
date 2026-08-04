# Номи дарс
Web Storage, localStorage ва sessionStorage

## Фаҳмондадиҳии сода ба тоҷикӣ
Web Storage механизмест дар браузер, ки ба web app иҷозат медиҳад data-ро дар тарафи client нигоҳ дорад.

Web Storage ду қисми асосӣ дорад:
- `localStorage`
- `sessionStorage`

`localStorage` data-ро нигоҳ медорад ва баъди бастани браузер ҳам нест намешавад.

`sessionStorage` data-ро танҳо дар вақти session нигоҳ медорад. Вақте tab ё window баста мешавад, data нест мешавад.

Ҳар ду storage data-ро бо шакли key-value нигоҳ медоранд. Key ва value одатан string мешаванд.

## Тарҷумаи матнҳои англисӣ аз суратҳо

### Сурат 1
- `Table of Contents` — Мундариҷа.
- `Web Storage` — Web Storage.
- `localStorage` — localStorage.
- `sessionStorage` — sessionStorage.

### Сурат 2
- `Web Storage` — Web Storage.
- Web Storage механизм дар браузер аст, ки ба web app иҷозат медиҳад data-ро дар тарафи client нигоҳ дорад.
- Он ду interface-и асосӣ дорад: `localStorage` ва `sessionStorage`.
- Web Storage одатан барои нигоҳ доштани ҳолати app, settings-и user, caching data ва дигар маълумоти фоиданок истифода мешавад.
- Ин data метавонад барои web app дар session-ҳои гуногуни user фоиданок бошад.

### Сурат 3
- `LocalStorage` — LocalStorage.
- LocalStorage ҷойи нигоҳдорӣ дар браузери user аст, ки website метавонад data-и гуногунро нигоҳ дорад.
- Он мисли ҷевон аст: чизҳоятро мегузорӣ ва онҳо ҳатто баъди хомӯш кардани computer ё бастани browser нест намешаванд.
- Дар `localStorage` data бо key-value нигоҳ дошта мешавад.
- Key ва value ҳамеша string нигоҳ дошта мешаванд.
- Агар number ё boolean нигоҳ дорӣ, он ба string табдил мешавад.
- Одатан лимит тақрибан 5–10 MB барои як domain аст.
- Агар object ё array нигоҳ доштан лозим бошад, пеш аз save онро ба string табдил медиҳанд ва баъди гирифтан обратно бармегардонанд.
- Методҳои асосии `localStorage`:
  - `setItem(key, value)` — value-ро бо key нигоҳ медорад.
  - `getItem(key)` — value-и key-ро мегирад.
  - `removeItem(key)` — item-и key-ро нест мекунад.
  - `clear()` — ҳамаи data-ро тоза мекунад.
  - `key(index)` — key-ро аз position-и муайян бармегардонад.

### Сурат 4
- `SessionStorage` — SessionStorage.
- SessionStorage механизми Web Storage аст, ки ба web app иҷозат медиҳад data-ро дар тарафи client нигоҳ дорад, лекин бо вақти маҳдуд.
- Data дар `sessionStorage` танҳо дар session-и ҷории browser дастрас аст.
- Вақте tab ё window баста мешавад, data нест мешавад.
- Data дар шакли key-value нигоҳ дошта мешавад.
- Key ва value ҳамчун string нигоҳ дошта мешаванд.
- Лимиташ одатан тақрибан 5–10 MB барои як domain аст, монанди `localStorage`.
- Data-и `sessionStorage` танҳо барои саҳифаҳое дастрас аст, ки дар ҳамон tab кушода шудаанд.
- Методҳои асосии `sessionStorage`:
  - `setItem(key, value)` — value-ро бо key нигоҳ медорад.
  - `getItem(key)` — value-и key-ро мегирад.
  - `removeItem(key)` — item-и key-ро нест мекунад.
  - `clear()` — ҳамаи data-ро тоза мекунад.
  - `key(index)` — key-ро аз position-и муайян бармегардонад.

## Шарҳи содаи суратҳо
Суратҳо фарқи `localStorage` ва `sessionStorage`-ро нишон медиҳанд.

`localStorage` барои data-е хуб аст, ки баъди бастани браузер ҳам лозим мешавад. Масалан, settings ё data-и хурди app.

`sessionStorage` барои data-е хуб аст, ки танҳо дар як session лозим аст. Вақте tab баста шуд, data ҳам нест мешавад.

Ҳар ду бо key ва value кор мекунанд. Агар object ё array нигоҳ доштан лозим шавад, онро аввал ба string табдил медиҳанд ва баъд ҳангоми гирифтани data обратно бармегардонанд.

## Саволҳои интервью аз ҳамин дарс

### Саволҳои осон
1. Web Storage чист?
2. Web Storage кадом ду interface дорад?
3. `localStorage` чист?
4. `sessionStorage` чист?
5. Data дар storage бо чӣ шакл нигоҳ дошта мешавад?

### Саволҳои миёна
1. Фарқи асосии `localStorage` ва `sessionStorage` чист?
2. `setItem()` чӣ кор мекунад?
3. `getItem()` чӣ кор мекунад?
4. `removeItem()` чӣ кор мекунад?
5. `clear()` чӣ кор мекунад?

### Саволҳои каме душвор
1. Барои чӣ number ё boolean дар storage ба string табдил мешавад?
2. Агар object ё array нигоҳ доштан лозим шавад, чӣ бояд кард?
3. Барои чӣ data-и `sessionStorage` баъди бастани tab нест мешавад?

## Ҷавобҳои саволҳои интервью

### Ҷавобҳои осон
1. Механизми браузер аст барои нигоҳ доштани data дар тарафи client.
2. `localStorage` ва `sessionStorage`.
3. Ҷойи нигоҳдории data дар browser аст, ки баъди бастани browser ҳам мемонад.
4. Ҷойи нигоҳдории data аст, ки танҳо дар session-и ҷорӣ мемонад.
5. Бо шакли key-value.

### Ҷавобҳои миёна
1. `localStorage` баъди бастани browser мемонад, `sessionStorage` баъди бастани tab/window нест мешавад.
2. Value-ро бо key нигоҳ медорад.
3. Value-и key-ро мегирад.
4. Item-и key-ро нест мекунад.
5. Ҳамаи data-и storage-ро тоза мекунад.

### Ҷавобҳои каме душвор
1. Чун key ва value дар storage ҳамчун string нигоҳ дошта мешаванд.
2. Пеш аз save ба string табдил додан ва баъди гирифтан обратно баргардондан лозим аст.
3. Чун `sessionStorage` танҳо барои session-и ҷории browser пешбинӣ шудааст.

## Тест аз ҳамин дарс
1. Web Storage data-ро дар куҷо нигоҳ медорад?
   - A) Дар тарафи client
   - B) Танҳо дар CSS
   - C) Танҳо дар HTML

2. `localStorage` баъди бастани browser чӣ мешавад?
   - A) Data мемонад
   - B) Data ҳатман нест мешавад
   - C) Data ба CSS меравад

3. `sessionStorage` кай data-ро нест мекунад?
   - A) Вақте tab ё window баста мешавад
   - B) Вақте button сохта мешавад
   - C) Вақте class илова мешавад

4. Storage data-ро бо чӣ шакл нигоҳ медорад?
   - A) Key-value
   - B) Танҳо array
   - C) Танҳо number

5. `removeItem()` чӣ мекунад?
   - A) Item-и key-ро нест мекунад
   - B) Item-и нав месозад
   - C) Ҳамаи HTML-ро иваз мекунад

6. `clear()` чӣ мекунад?
   - A) Ҳамаи data-ро тоза мекунад
   - B) Фақат як class-ро нест мекунад
   - C) Fetch request мефиристад

## Ҷавобҳои тест
1. A
2. A
3. A
4. A
5. A
6. A
