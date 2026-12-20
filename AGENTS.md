# Nightcap · инструкции для Codex

Общайся с владельцем по-русски. Это статический сайт домашнего бара на GitHub Pages. Установка зависимостей и сборка для запуска не нужны. Сохраняй работу через открытие index.html и относительные пути под /coctails-party/.

## Когда просят добавить коктейль «как обычно»

1. По умолчанию пополни только каталог. Сохрани четыре позиции и порядок в `tonight`, если владелец не меняет меню вечера. Проверь существующие названия и ID. Старые ID используются в прямых ссылках.
2. Если дан домашний рецепт, сохрани пропорции, диапазоны, гарниры и оговорки. В этом баре вместо обычного triple sec используют Cointreau (константа `orange`). Для классического рецепта без дозировок сверь первоисточник, например IBA или производителя. Сообщи владельцу о самостоятельно выбранных дозировках и бокале.
3. Добавь запись в `drinks` в [recipes.js](recipes.js). Образец для метода build и гарнира — `aperol-spritz`, для диапазона — `pink-lady`. Формат и единицы описаны в [README.md](README.md). Пиши краткое описание вкуса, метод, бокал и пошаговое приготовление на английском, русском и европейском португальском. У названий коктейлей и брендов единое написание.
4. Создай отдельную иллюстрацию по инструкции ниже. Каталог, миниатюры, страницы и пропорции формируются автоматически.
5. В index.html увеличь числовое значение `?v=` только для изменённых JS/CSS. Проверь результат. Следуй запросу владельца по публикации. При публикации из main проверь живую ссылку после деплоя.

## Как повторить стиль иллюстраций

Эталон — [mai-tai.webp](mai-tai.webp). Пример для коктейля на ножке — [aperol-spritz.webp](aperol-spritz.webp). Бери эталон из репозитория, он не зависит от истории чата.

1. Прочитай навык imagegen, если доступен. Через view_image открой абсолютный путь к mai-tai.webp. Если среда не принимает WebP, сначала конвертируй копию эталона в PNG без изменения композиции.
2. Используй встроенный генератор изображений с референсом. Подставь конкретные детали рецепта в английский промпт ниже. Опиши силуэт бокала, прозрачность, цвет, наличие льда, пены и гарнира. Для подачи без льда явно укажи “served up, no visible ice”. Для каждого напитка отдельный результат.

```text
Create one square companion illustration in the reference's fine ink and
luminous watercolor vintage cocktail menu style on pure white. Use the
reference for style only. Replace the drink completely with [NAME] in
[GLASS SHAPE], [COLOR, CLARITY, ICE, BUBBLES OR FOAM], [GARNISH].
Delicate black nib contours, fine hatching, saturated translucent watercolor
washes, crisp white highlights and subtle printed stipple grain. Centered
straight-on view, full glass including its base and garnish, occupying
about 89% of the square height with white margins on every side. A small
horizontal blue-grey hatched shadow directly under the glass like the
reference. Only the described garnish. No text, logo, border, background
scene, extra objects, collage or second drink.
```

Пример вызова в среде Codex с functions.exec. Переменные referencePath и prompt обозначают абсолютный путь к эталону и заполненный текст выше. Если интерфейс инструмента изменился, используй его актуальные имена параметров.

```js
// @exec: {"yield_time_ms": 120000}
const result = await tools.image_gen__imagegen({
  referenced_image_paths: [referencePath],
  prompt,
  transparent_background: false
})
generatedImage(result)
```

3. Возьми фактический путь из результата генерации. Из корня репозитория выполни в PowerShell команду ниже, заменив путь и ID. Она использует npm только для подготовки картинки. Проверь, что целевой файл свободен, если не запрошена замена.

```powershell
npx.cmd --yes --package=sharp-cli@5 sharp -i "C:\path\generated.png" -o "drink-id.webp" -f webp -q 90 resize 600 600 --fit contain --background white
```

4. Открой итоговый файл, сравни с эталоном. Проверь бокал, гарнир, поля, белый фон и отсутствие текста. Сохрани WebP в корне, укажи `art: "drink-id.webp"`. Общий спрайт с CSS-обрезкой уже приводил к наложению рисунков на текст при печати. Для каждой позиции нужен самостоятельный файл. Исходные PNG и временные файлы оставляй вне проекта.

## Проверка

- Запусти `node scripts/check.mjs` и `git diff --check`. Проверь также новые файлы через `git status --short`.
- Основной сценарий — телефон. Проверь каталог и новую карточку при ширине 320 и 390 px, на EN/RU/PT. Убедись, что картинка загружается, части совпадают с исходными, длинные строки помещаются, а язык сохраняется после перезагрузки.
- Если менялась главная, печать или общие стили, достаточно проверить английский PDF. Один лист A4, чёрно-белый принтер, четыре карточки, QR на главную. Визуально проверь отрисованный PDF на перекрытия. Один лишь подсчёт страниц уже пропускал ошибку.
