# Номи дарс
Axios, Module Scope, Import ва Export

## Фаҳмондадиҳии сода ба тоҷикӣ
Ин дарс дар бораи Axios ва module-ҳо аст.

Axios library аст барои фиристодани HTTP request ба API. Бо Axios метавон `GET`, `POST`, `PUT`, `DELETE` ва request-ҳои дигар фиристод.

Axios ҳам дар browser ва ҳам дар Node.js кор мекунад. Он нисбат ба `fetch` қулайтар ҳисоб мешавад, чун JSON-ро автоматӣ коркард мекунад ва error handling дорад.

Module scope маъно дорад, ки ҳар file-и module scope-и худро дорад. Variable ва function-ҳои дохили module аз берун дастрас нестанд, агар онҳоро export накунем.

`import` ва `export` барои мубодилаи data байни module-ҳо истифода мешаванд.

## Тарҷумаи матнҳои англисӣ аз суратҳо

### Сурат 1
- `Overview` — Шарҳи умумӣ.
- `Axios` — Axios.
- `Module scope` — Scope-и module.
- `Import, export` — Import ва export.

### Сурат 2
- `What is Axios?` — Axios чист?
- Axios library аст барои фиристодани HTTP request-ҳо ба API.
- Request-ҳо мисли `GET`, `POST`, `PUT`, `DELETE` ва дигарҳо буда метавонанд.
- Axios ҳам дар browser ва ҳам дар Node.js кор мекунад.
- Axios ҳамчун alternative-и қулайтар ба `fetch` ҳисоб мешавад.
- `Why do we need Axios?` — Барои чӣ Axios лозим аст?
- Axios кор бо request-ҳоро осон мекунад.
- Он JSON-ро автоматӣ коркард мекунад.
- Error handling дорад.
- Feature-ҳои иловагӣ дорад, мисли request interceptors ва request cancellation.
- `How to connect Axios?` — Axios-ро чӣ хел пайваст мекунем?
- Барои истифодаи Axios library-ро пайваст кардан лозим аст.
- Бо CDN пайваст кардан мумкин аст.
- Ё бо npm install кардан мумкин аст.

### Сурат 3
- `How does Axios work?` — Axios чӣ хел кор мекунад?
- Axios promise бармегардонад, мисли `fetch`.
- Барои ҳамин онро бо `.then/.catch` ё `async/await` истифода бурдан мумкин аст.
- Method-и асосӣ `axios()` аст.
- Бештар method-ҳои request истифода мешаванд: `axios.get()`, `axios.post()` ва дигарҳо.
- `response.data` — Axios JSON-ро автоматӣ parse мекунад ва data дар property-и `data` дастрас мешавад.
- `Errors` — Агар server status-и 404 ё 500 баргардонад, Axios автоматӣ ба `catch` мегузарад.

### Сурат 4
- `What is a modular scope?` — Module scope чист?
- Module scope scope-е аст, ки ҳангоми истифодаи ES6 modules дар JavaScript сохта мешавад.
- Ҳар module, одатан ҳар file-и алоҳида, scope-и худро дорад.
- Variable ва function-ҳо танҳо дар дохили ҳамон module дастрасанд, агар explicit export нашаванд.
- Ин аз бархӯрди номҳо пешгирӣ мекунад ва ташкилкунии кодро беҳтар мекунад.
- `How to use modules?` — Module-ҳоро чӣ хел истифода мебарем?
- Барои фаъол кардани modular scope ба script attribute-и `type="module"` илова кардан лозим аст.
- Дар як file мумкин аст variable private бошад.
- Дар file-и дигар танҳо function-ҳои export-шударо import кардан мумкин аст.
- Калимаҳои `import` ва `export` барои мубодилаи data байни module-ҳо истифода мешаванд.
- Value-ҳои importшуда read-only мебошанд, лекин агар object бошанд, property-ҳои онҳо метавонанд тағйир дода шаванд.

## Шарҳи содаи суратҳо
Суратҳо нишон медиҳанд, ки Axios барои API request истифода мешавад. Бо Axios гирифтани data аз server осонтар мешавад, чун data дар `response.data` меояд.

Агар server error диҳад, Axios онро ба `catch` мегузаронад.

Дар module scope ҳар file мисли хоначаи алоҳида аст. Чизҳои дохили он аз берун дида намешаванд, то вақте ки онҳоро `export` накунем. Барои гирифтан аз file-и дигар `import` истифода мешавад.

## Саволҳои интервью аз ҳамин дарс

### Саволҳои осон
1. Axios чист?
2. Axios барои чӣ истифода мешавад?
3. Axios кадом request-ҳоро фиристода метавонад?
4. Module scope чист?
5. `import` ва `export` барои чӣ лозиманд?

### Саволҳои миёна
1. Axios аз `fetch` чӣ фарқ дорад?
2. `response.data` дар Axios чист?
3. Агар server 404 ё 500 баргардонад, Axios чӣ мекунад?
4. Барои фаъол кардани module дар script чӣ бояд илова шавад?
5. Барои чӣ module scope фоиданок аст?

### Саволҳои каме душвор
1. Чаро variable-и дохили module аз берун дастрас нест?
2. Чаро imported values read-only гуфта шудаанд?
3. Агар module function-ро export накунад, file-и дигар онро истифода бурда метавонад?

## Ҷавобҳои саволҳои интервью

### Ҷавобҳои осон
1. Library барои HTTP request ба API аст.
2. Барои фиристодани request ба server ва гирифтани response.
3. `GET`, `POST`, `PUT`, `DELETE` ва дигарҳо.
4. Scope-и алоҳидаи ҳар module аст.
5. Барои мубодилаи data байни module-ҳо.

### Ҷавобҳои миёна
1. Axios JSON-ро автоматӣ коркард мекунад ва error handling дорад.
2. Ҷое аст, ки data-и response дар он дастрас мешавад.
3. Ба `catch` мегузарад.
4. `type="module"`.
5. Аз бархӯрди номҳо пешгирӣ мекунад ва кодро беҳтар ташкил медиҳад.

### Ҷавобҳои каме душвор
1. Чун ҳар module scope-и худро дорад.
2. Чун value-и importшуда тағйир дода намешавад.
3. Не, то export нашавад, аз file-и дигар дастрас нест.

## Тест аз ҳамин дарс
1. Axios чист?
   - A) Library барои HTTP request
   - B) CSS framework
   - C) HTML tag

2. Axios data-и JSON-ро чӣ мекунад?
   - A) Автоматӣ parse мекунад
   - B) Ҳамеша нест мекунад
   - C) Ба CSS табдил медиҳад

3. Axios promise бармегардонад?
   - A) Ҳа
   - B) Не
   - C) Танҳо дар HTML

4. `response.data` барои чӣ аст?
   - A) Барои гирифтани data-и response
   - B) Барои нест кардани module
   - C) Барои иваз кардани class

5. Module scope чӣ медиҳад?
   - A) Scope-и алоҳида барои ҳар module
   - B) Танҳо style
   - C) Танҳо event

6. Барои module дар script чӣ менависанд?
   - A) `type="module"`
   - B) `type="style"`
   - C) `type="button"`

## Ҷавобҳои тест
1. A
2. A
3. A
4. A
5. A
6. A
