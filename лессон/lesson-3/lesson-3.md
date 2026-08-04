# Номи дарс
Synchronous, Asynchronous, Promise ва Event Loop

## Фаҳмондадиҳии сода ба тоҷикӣ
Ин дарс мефаҳмонад, ки JavaScript кодро чӣ хел иҷро мекунад.

Synchronous — код қадам ба қадам иҷро мешавад. Ҳар як сатр интизор мешавад, ки сатри пешина тамом шавад.

Asynchronous — баъзе корҳо дар background иҷро мешаванд. Код метавонад кори дигарро давом диҳад ва интизори тамом шудани кори дароз нашавад.

Promise — роҳест барои кор бо амали asynchronous. Promise мегӯяд: кор ҳоло интизор аст, ё муваффақ шуд, ё хатогӣ шуд.

Event Loop — механизм аст, ки кори synchronous ва asynchronous-ро идора мекунад, то саҳифа баста нашавад.

## Тарҷумаи матнҳои англисӣ аз суратҳо

### Сурат 1
- `Table of contents` — Мундариҷа.
- `Synchronous` — Синхронӣ.
- `Asynchronous` — Асинхронӣ.
- `Set(timeout, interval)` — `setTimeout` ва `setInterval`.
- `Promise, then/catch` — Promise ва `then/catch`.
- `EventLoop` — Event Loop.

### Сурат 2
- `Synchronous code` — Коди синхронӣ.
- `Synchronous means the code runs in a particular sequence of instructions given in the program.` — Синхронӣ маъно дорад, ки код бо тартиби муайяни дастурҳо иҷро мешавад.
- `Each instruction waits for the previous instruction to complete its execution.` — Ҳар дастур интизор мешавад, ки дастури пешина пурра иҷро шавад.
- `Most code are synchronous` — Аксари кодҳо синхронӣ мебошанд.
- `Synchronous code is executed line by line` — Коди синхронӣ сатр ба сатр иҷро мешавад.
- `Each line of code waits for previous line to finish` — Ҳар сатр интизор мешавад, ки сатри пешина тамом шавад.

### Сурат 3
- `Asynchronous code` — Коди асинхронӣ.
- `Asynchronous programming provides opportunities for a program to continue running other code while waiting for a long-running task to complete.` — Барномасозии асинхронӣ имкон медиҳад, ки программа ҳангоми интизори кори дароз, коди дигарро иҷро кунад.
- `The timeconsuming task is executed in the background while the rest of the code continues to execute.` — Кори вақти зиёдгиранда дар background иҷро мешавад, қисми дигари код бошад давом мекунад.
- `Asynchronous code is executed after a task that runs` — Коди асинхронӣ баъди иҷрои task кор мекунад.
- `Its non-blocking` — Ин код блок намекунад.
- `Callback function alone do NOT make code asynchronous` — Танҳо callback function кодро асинхронӣ намекунад.
- `Execution does not wait for an asynchronous task to finish its work` — Иҷрои код интизор намешавад, ки task-и асинхронӣ тамом шавад.

### Сурат 4
- `Asynch vs Synch` — Асинхронӣ муқобили синхронӣ.
- Дар қисми синхронӣ request ва response бо навбат мераванд.
- Дар қисми асинхронӣ request-ҳо метавонанд ҳамзамон оғоз шаванд ва response-ҳо баъдтар биёянд.

### Сурат 5
- `Create async codes` — Сохтани коди асинхронӣ.
- `Asynchronous code in JavaScript can be written using:` — Коди асинхронӣ дар JavaScript бо ин роҳҳо навишта мешавад:
  - `Callbacks` — callback-ҳо.
  - `Promise` — promise.
  - `async/await` — async/await.

### Сурат 6
- `Async callbacks` — Callback-ҳои асинхронӣ.
- Callback-и асинхронӣ function аст, ки ба function-и дигар дода мешавад.
- Он function кори background-ро оғоз мекунад.
- Вақте кори background тамом мешавад, callback function иҷро мешавад.
- Callback барои хабар додан ва додани data истифода мешавад.

### Сурат 7
- `Promise` — Promise.
- `In JavaScript, a promise is a good way to handle asynchronous operations.` — Дар JavaScript promise роҳи хуб барои идора кардани амалиёти асинхронӣ аст.
- `It is used to find out if the asynchronous operation is successfully completed or not.` — Он барои фаҳмидани он истифода мешавад, ки кори асинхронӣ муваффақ шуд ё не.
- `A promise may have one of three states:` — Promise метавонад яке аз 3 ҳолат дошта бошад:
  - `Pending` — интизорӣ.
  - `Fulfilled (resolve)` — муваффақ шуд.
  - `Rejected` — рад шуд ё хатогӣ шуд.
- `The Promise() constructor takes a function as an argument.` — Constructor-и `Promise()` function мегирад.
- Function ду function қабул мекунад: `resolve()` ва `reject()`.
- Агар promise муваффақ шавад, `resolve()` иҷро мешавад.
- Агар хатогӣ шавад, `reject()` иҷро мешавад.

### Сурат 8
- `What is Eventloop?` — Event Loop чист?

### Сурат 9
- `Eventloop` — Event Loop.
- `Event Loop is a mechanism in JavaScript that is responsible for managing the execution of asynchronous code and providing non-blocking operation of events.` — Event Loop механизм дар JavaScript аст, ки иҷрои коди асинхронӣ ва кори non-blocking-и event-ҳоро идора мекунад.
- `It allows JavaScript to perform multiple tasks simultaneously, even if one of them takes longer, without blocking the rest of the code.` — Event Loop иҷозат медиҳад, ки JavaScript якчанд task-ро идора кунад, ҳатто агар якеаш вақти зиёд гирад, бе он ки дигар кодҳоро блок кунад.
- `The event loop monitors code execution and schedules it so that both synchronous and asynchronous tasks execute simultaneously without blocking the main thread of execution.` — Event Loop иҷрои кодро назорат мекунад ва task-ҳоро ба тартиб мегузорад, то synchronous ва asynchronous бе бастани main thread кор кунанд.

### Сурат 10
- `Example` — Мисол.
- `Imagine you're making breakfast` — Тасаввур кун, ки ту субҳона тайёр мекунӣ.
- Ҳангоми қаҳва тайёр шудани coffee machine — ин task-и асинхронӣ аст.
- Ту метавонӣ тухм бирён кунӣ — ин task-и синхронӣ аст.
- Ту метавонӣ toast тайёр кунӣ — ин ҳам task-и синхронӣ аст.
- Вақте қаҳва тайёр шуд, Event Loop ба ту хабар медиҳад, бе он ки корҳои дигаратро қатъ кунад.

## Шарҳи содаи суратҳо
Синхронӣ мисли навбат аст: аввал як кор тамом мешавад, баъд кори дигар сар мешавад.

Асинхронӣ мисли қаҳва тайёр кардан аст: қаҳва дар дастгоҳ тайёр мешавад, ту бошад тухм ё toast тайёр мекунӣ. Яъне код интизор намешавад.

Promise барои фаҳмидани натиҷаи кори асинхронӣ лозим аст: ҳоло интизор аст, муваффақ шуд ё хатогӣ шуд.

Event Loop корҳоро байни Call Stack, Web APIs ва Callback Queue идора мекунад, то main thread баста нашавад.

## Саволҳои интервью аз ҳамин дарс

### Саволҳои осон
1. Synchronous code чист?
2. Asynchronous code чист?
3. Promise барои чӣ лозим аст?
4. Promise чанд ҳолат дорад?
5. Event Loop чист?

### Саволҳои миёна
1. Чаро asynchronous code non-blocking аст?
2. Callback-и асинхронӣ кай иҷро мешавад?
3. `resolve()` кай истифода мешавад?
4. `reject()` кай истифода мешавад?
5. Фарқи synchronous ва asynchronous дар чист?

### Саволҳои каме душвор
1. Чаро танҳо callback code-ро asynchronous намекунад?
2. Event Loop чӣ хел ба JavaScript ёрӣ медиҳад, ки task-и дароз дигар кодро набандад?
3. Дар мисоли қаҳва кадом task asynchronous аст?

## Ҷавобҳои саволҳои интервью

### Ҷавобҳои осон
1. Кодест, ки сатр ба сатр ва бо навбат иҷро мешавад.
2. Кодест, ки метавонад баъзе корҳоро дар background иҷро кунад.
3. Барои идора кардани амалиёти асинхронӣ лозим аст.
4. 3 ҳолат дорад: pending, fulfilled, rejected.
5. Механизм аст, ки коди асинхронӣ ва event-ҳоро идора мекунад.

### Ҷавобҳои миёна
1. Чун иҷрои код интизор намешавад, ки task-и асинхронӣ тамом шавад.
2. Вақте кори background тамом мешавад.
3. Вақте operation муваффақ мешавад.
4. Вақте error ё хатогӣ мешавад.
5. Synchronous бо навбат иҷро мешавад, asynchronous бошад background-ро истифода бурда метавонад.

### Ҷавобҳои каме душвор
1. Чун callback танҳо function аст; асинхронӣ вақте мешавад, ки он бо task-и background истифода шавад.
2. Event Loop task-ҳоро назорат мекунад ва онҳоро бе бастани main thread иҷро мекунад.
3. Тайёр шудани қаҳва дар coffee machine.

## Тест аз ҳамин дарс
1. Synchronous code чӣ хел иҷро мешавад?
   - A) Сатр ба сатр
   - B) Ҳамеша дар background
   - C) Фақат баъди error

2. Asynchronous code чӣ хусусият дорад?
   - A) Non-blocking аст
   - B) Ҳама сатрҳоро мебандад
   - C) Танҳо бо CSS кор мекунад

3. Promise чанд ҳолат дорад?
   - A) 1
   - B) 2
   - C) 3

4. `resolve()` кай иҷро мешавад?
   - A) Вақте promise муваффақ мешавад
   - B) Вақте browser баста мешавад
   - C) Вақте class нест мешавад

5. Event Loop барои чӣ аст?
   - A) Барои идора кардани asynchronous code ва event-ҳо
   - B) Барои сохтани HTML tag
   - C) Барои тағйир додани CSS

6. Дар мисоли субҳона coffee machine чӣ гуна task аст?
   - A) Asynchronous
   - B) CSS
   - C) DOM

## Ҷавобҳои тест
1. A
2. A
3. C
4. A
5. A
6. A
