# Номи дарс
Async/Await, Try/Catch, API, REST API ва Fetch

## Фаҳмондадиҳии сода ба тоҷикӣ
Ин дарс дар бораи гирифтани маълумот аз server аст.

`async/await` барои осон навиштани коди асинхронӣ истифода мешавад. `async` function-ро асинхронӣ мекунад ва он Promise бармегардонад. `await` дар дохили async function кор мекунад ва интизор мешавад, ки Promise тамом шавад.

`try/catch` барои гирифтани error аст. Код аввал дар `try` иҷро мешавад. Агар хатогӣ шавад, код ба `catch` мегузарад.

API қоида ва роҳест, ки ду программа бо ҳам data мубодила мекунанд.

REST API як намуди маъмултарини API барои web service мебошад.

`fetch` function аст, ки ба server request мефиристад ва response мегирад.

## Тарҷумаи матнҳои англисӣ аз суратҳо

### Сурат 1
- `Overview` — Шарҳи умумӣ.
- `Async/Await` — Async/Await.
- `Try/Catch` — Try/Catch.
- `API` — API.
- `REST API` — REST API.
- `Fetch Requests` — Request-ҳои Fetch.

### Сурат 2
- `Async/Await Syntax` — Синтаксиси Async/Await.
- `The async keyword transforms a regular JavaScript function into an asynchronous function, causing it to return a Promise.` — Калимаи `async` function-и одии JavaScript-ро ба function-и асинхронӣ табдил медиҳад ва он Promise бармегардонад.
- `The await keyword is used inside an async function to pause its execution and wait for a Promise to resolve before continuing.` — Калимаи `await` дар дохили async function истифода мешавад, то иҷрои function каме истад ва Promise муваффақ шавад, баъд давом кунад.
- `The syntax of async function is:` — Синтаксиси async function чунин аст.

### Сурат 3
- `Try/Catch` — Try/Catch.
- `The try...catch construct attempts to execute the statements in the try block, and if an error occurs, executes the catch block.` — `try...catch` аввал кодро дар `try` иҷро мекунад. Агар error шавад, `catch` иҷро мешавад.
- `try...catch works like this` — `try...catch` ҳамин хел кор мекунад.
- Аввал коди дохили `try` иҷро мешавад.
- Агар error набошад, `catch` гузаронида мешавад.
- Агар error шавад, `try` қатъ мешавад ва иҷро ба `catch` мегузарад.
- `err` маълумоти error-ро нигоҳ медорад.

### Сурат 4
- `Application Programming Interface` — Интерфейси барномасозии барномаҳо.
- API маҷмӯи қоидаҳо ва протоколҳо аст, ки ба software-ҳои гуногун иҷозат медиҳад бо ҳам кор кунанд.
- Бо сухани сода, API мисли дастур аст, ки ба программаҳо иҷозат медиҳад data мубодила кунанд ва аз имкониятҳои якдигар истифода баранд.
- Мисол: системаи weather service data-и ҳаррӯзаи обу ҳаворо нигоҳ медорад.

### Сурат 5
- `Why do we need APIs?` — Барои чӣ API лозим аст?
- Агар ту weather site созӣ, лозим нест худат data-и обу ҳаворо ҷамъ кунӣ.
- Ту метавонӣ онро аз weather service бо API гирӣ.
- API иҷозат медиҳад, ки function ё data-и тайёрро истифода барӣ ва ҳама чизро аз сифр насозӣ.

### Сурат 6
- `REST API` — REST API.
- API-ҳо гуногун мешаванд. Аз ҳама машҳур REST аст.
- `REST API (Representational State Transfer Application Programming Interface)` — REST API маҷмӯи қоидаҳо ва принципҳо барои сохтани web service мебошад, ки бо ҳам data мубодила мекунанд.
- REST API ба REST architecture style асос ёфтааст.
- Он муайян мекунад, ки client ва server чӣ хел бо ҳам муошират кунанд.
- Дар сурат client, server ва database нишон дода шудаанд.
- Request-ҳо мисли `GET`, `POST`, `DELETE`, `PUT` нишон дода шудаанд.

### Сурат 7
- `What is the fetch method?` — Метод ё function-и fetch чист?
- `fetch` function аст, ки ба server HTTP request мефиристад, мисол `GET`, `POST`, `PUT`, `DELETE`, ва response мегирад.
- Он `XMLHttpRequest`-и кӯҳнаро иваз кард ва қулайтару замонавитар аст.
- Хусусиятҳои асосӣ:
  - Бо Promise кор мекунад, кодро содатар ва хонданашро осонтар мекунад.
  - Бо `async/await` execution-и асинхрониро дастгирӣ мекунад.
  - Data-ро дар format-ҳои қулай, мисли JSON, бармегардонад.
  - Request-ро custom кардан мумкин аст: headers, method, request body.
- `fetch` URL мегирад ва optionally object-и settings мегирад.
- Баъди request, object-и `Response` бармегардад, ки response-и server-ро нигоҳ медорад.

### Сурат 8
- `GET, POST, ... Request` — Request-ҳои GET, POST ва дигарҳо.
- `await fetch` — интизор мешавад, ки request тамом шавад.
- `await response.json()` — интизор мешавад, ки response ба JSON табдил шавад.
- `try/catch` — error-ҳоро мегирад, то код “crash” нашавад.

## Шарҳи содаи суратҳо
Суратҳо нишон медиҳанд, ки барои request фиристодан ба server мо `fetch` истифода карда метавонем. Барои он ки коди asynchronous осон хонда шавад, `async/await` истифода мешавад.

Агар request хуб кор кунад, мо response мегирем ва онро ба JSON табдил медиҳем. Агар error шавад, `catch` онро мегирад.

API мисли пул байни app ва server аст. REST API як қоидаи маъмул аст, ки client бо server тавассути method-ҳо мисли GET, POST, PUT, DELETE кор мекунад.

## Саволҳои интервью аз ҳамин дарс

### Саволҳои осон
1. `async` чӣ кор мекунад?
2. `await` дар куҷо истифода мешавад?
3. `try/catch` барои чӣ лозим аст?
4. API чист?
5. `fetch` барои чӣ истифода мешавад?

### Саволҳои миёна
1. Чаро `async` function Promise бармегардонад?
2. Агар дар `try` error шавад, чӣ мешавад?
3. Барои чӣ weather site метавонад API истифода барад?
4. REST API чист?
5. `response.json()` чӣ кор мекунад?

### Саволҳои каме душвор
1. Чаро `fetch` аз `XMLHttpRequest` қулайтар ҳисоб мешавад?
2. Дар REST API client, server ва database чӣ нақш доранд?
3. Барои чӣ `try/catch` ҳангоми `fetch` муҳим аст?

## Ҷавобҳои саволҳои интервью

### Ҷавобҳои осон
1. Function-и одиро asynchronous мекунад.
2. Дар дохили async function истифода мешавад.
3. Барои гирифтани error лозим аст.
4. API қоидаест, ки программаҳо бо ҳам data мубодила мекунанд.
5. Барои фиристодани HTTP request ба server ва гирифтани response.

### Ҷавобҳои миёна
1. Чун async function барои кори asynchronous сохта шудааст.
2. Иҷрои `try` қатъ мешавад ва код ба `catch` мегузарад.
3. Чун site метавонад data-и обу ҳаворо аз weather service гирад.
4. REST API маҷмӯи қоидаҳо барои web service ва мубодилаи data аст.
5. Response-ро ба JSON табдил медиҳад.

### Ҷавобҳои каме душвор
1. Чун бо Promise, async/await, JSON ва request settings кор мекунад.
2. Client request мефиристад, server ҷавоб медиҳад, database data нигоҳ медорад.
3. Чун request метавонад error диҳад ва `catch` намегузорад, ки код crash шавад.

## Тест аз ҳамин дарс
1. `async` function чӣ бармегардонад?
   - A) Promise
   - B) Танҳо HTML
   - C) CSS class

2. `await` барои чӣ аст?
   - A) Интизор шудани Promise
   - B) Нест кардани element
   - C) Иваз кардани class

3. `catch` кай иҷро мешавад?
   - A) Вақте error мешавад
   - B) Вақте ҳама чиз хуб аст
   - C) Вақте HTML кушода мешавад

4. API чӣ кор мекунад?
   - A) Ба программаҳо имкон медиҳад data мубодила кунанд
   - B) Танҳо style медиҳад
   - C) Танҳо button месозад

5. `fetch` чӣ мефиристад?
   - A) HTTP request
   - B) CSS file
   - C) DOM tree

6. REST API бо чӣ кор мекунад?
   - A) Client ва server
   - B) Танҳо browser color
   - C) Танҳо image

## Ҷавобҳои тест
1. A
2. A
3. A
4. A
5. A
6. A
