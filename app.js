"use strict";
const $=id=>document.getElementById(id);
const tr={eyebrow:["PERSONAL OPEN-SOURCE CATALOG","ЛИЧНЫЙ КАТАЛОГ OPEN SOURCE"],hero:["Ideas into\nuseful things","От идей\nк полезным приложениям"],intro:["Apps, plugins, curated resources and contributions. Explore the collection, find your platform and get started.","Приложения, плагины, коллекции и другие проекты. Найдите нужное, выберите платформу и начните пользоваться."],explore:["Explore projects ↓","Смотреть проекты ↓"],profile:["GitHub profile ↗","Профиль GitHub ↗"],projects:["projects","проектов"],categories:["categories","категорий"],public:["Public projects only","Только публичные проекты"],back:["All projects","Все проекты"],share:["Copy link","Копировать ссылку"],all:["All","Все"],search:["Find a project","Найти проект"],no:["No matching projects.","Ничего не найдено."],open:["Open project ↗","Открыть проект ↗"],source:["Source & documentation ↗","Исходники и документация ↗"],install:["Installation","Установка"],unsupported:["Not supported on this platform according to the project information.","Эта платформа не поддерживается согласно описанию проекта."],release:["Published downloads","Опубликованные сборки"],loading:["Checking published releases…","Проверяем опубликованные релизы…"],fallback:["See release notes for compatible builds and installation requirements.","Смотрите описание релиза, совместимые сборки и требования."],noasset:["No matching published binary was found for this platform.","Подходящая опубликованная сборка для этой платформы не найдена."],manager:["Install and update with Updainium","Установка и обновление через Updainium"],managerText:["Add the public repository to Updainium, select a compatible asset and confirm installation. If the deep link is unavailable, paste the repository URL into Add app.","Добавьте публичный репозиторий в Updainium, выберите совместимую сборку и подтвердите установку. Если ссылка не открылась, вставьте адрес в Add app."],flow:["GitHub Plugin Manager","GitHub Plugin Manager"],flowText:["In Flow Launcher, run the command below and select a compatible release. Review its identity before installing.","В Flow Launcher выполните команду ниже, выберите совместимый релиз и проверьте его перед установкой."],store:["Built-in Plugin Store","Встроенный каталог плагинов"],storeText:["Open Flow Launcher Settings → Plugin Store and search by plugin name. If this exact fork is not listed, use GitHub Plugin Manager or the release ZIP.","Откройте Settings → Plugin Store и найдите плагин по имени. Если именно этого форка нет в каталоге, используйте GitHub Plugin Manager или ZIP релиза."],manual:["Manual installation","Ручная установка"],manualFlow:["Download the compatible plugin ZIP from Releases. In Flow Launcher run pm install followed by the ZIP path; restart if prompted.","Скачайте совместимый ZIP плагина из Releases. В Flow Launcher выполните pm install с путём к ZIP и перезапустите лаунчер при запросе."],mobile:["Quick installation","Быстрая установка"],mobileText:["Use the dedicated installer page for verified manager links, platform requirements, one-click setup and manual fallback.","На странице быстрой установки доступны проверенные ссылки, требования, установка в один клик и ручной вариант."],extension:["Chromium extensions","Расширения Chromium"],extensionText:["Follow the project README for installation. For an unpacked build, open chrome://extensions, enable Developer mode and choose Load unpacked only after reviewing the source.","Следуйте инструкции README. Для распакованной сборки откройте chrome://extensions, включите режим разработчика и выберите загрузку распакованного расширения после проверки исходников."],screens:["Screenshots","Скриншоты"],copy:["Copy","Копировать"],copied:["Copied","Скопировано"],error:["Could not copy. Select the text manually.","Не удалось скопировать. Выделите текст вручную."],details:["Project details","О проекте"],preview:["Preview / pre-release","Предварительная версия"],downloads:["GitHub Releases ↗","GitHub Releases ↗"]};
Object.assign(tr,{follow:["Follow me on GitHub","Подпишись на GitHub"],star:["Star on GitHub","Star on GitHub"],starShort:["Star","Star"],contact:["Contact ↗","Связаться ↗"],feedback:["Feedback ↗","Обратная связь ↗"],unavailable:["Catalog unavailable. Open the public GitHub profile.","Каталог недоступен. Откройте публичный профиль GitHub."],themeSystem:["System theme","Системная тема"],themeDark:["Dark theme","Тёмная тема"],themeLight:["Light theme","Светлая тема"]});
Object.assign(tr,{explore:["Explore projects","Смотреть проекты"],loadingCatalog:["Loading projects…","Загружаем проекты…"],home:["Home","Главная"],language:["Change language (English / Russian)","Сменить язык (русский / английский)"],clearSearch:["Clear search","Очистить поиск"],nextSection:["Next section","Следующий раздел"],prevSection:["Previous section","Предыдущий раздел"],browse:["Explore collection","Открыть коллекцию"],online:["Explore online catalog","Открыть онлайн-каталог"],read:["Read on GitHub","Читать на GitHub"],community:["Visit the community","Перейти в сообщество"],viewRepo:["View on GitHub","Открыть на GitHub"],visit:["Open website","Открыть сайт"],prevPage:["Previous page","Предыдущая страница"],nextPage:["Next page","Следующая страница"],close:["Close project","Закрыть проект"]});
const icons={"github":"<path fill=\"currentColor\" stroke=\"none\" d=\"M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.53v-2.06c-3.09.67-3.74-1.31-3.74-1.31-.51-1.28-1.24-1.62-1.24-1.62-1.01-.7.08-.69.08-.69 1.12.08 1.71 1.14 1.71 1.14.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.47-.28-5.06-1.24-5.06-5.5 0-1.21.43-2.2 1.14-2.98-.12-.28-.5-1.41.11-2.94 0 0 .93-.3 3.05 1.14A10.65 10.65 0 0 1 12 6.24c.95 0 1.9.13 2.79.38 2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.66.11 2.94.71.78 1.14 1.77 1.14 2.98 0 4.27-2.59 5.22-5.07 5.49.4.35.76 1.03.76 2.08V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z\"/>","globe":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3c3 3 4.3 6 4.3 9s-1.3 6-4.3 9c-3-3-4.3-6-4.3-9S9 6 12 3Z\"/>","moon":"<path d=\"M20.5 15.1A8.7 8.7 0 0 1 8.9 3.5a8.8 8.8 0 1 0 11.6 11.6Z\"/>","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2\"/>","system":"<rect x=\"3\" y=\"4\" width=\"18\" height=\"13\" rx=\"3\"/><path d=\"M8 21h8m-4-4v4\"/><path d=\"M12 7a3 3 0 1 0 0 6Z\" fill=\"currentColor\" stroke=\"none\"/>","search":"<circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"m15.4 15.4 4.1 4.1\"/>","down":"<path d=\"M12 4v15m-6-6 6 6 6-6\"/>","up":"<path d=\"M12 20V5m-6 6 6-6 6 6\"/>","left":"<path d=\"m14 6-6 6 6 6\"/>","right":"<path d=\"m10 6 6 6-6 6\"/>","external":"<path d=\"M8 16 19 5m-7 0h7v7\"/><path d=\"M19 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4\"/>","star":"<path d=\"m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z\"/>","link":"<path d=\"M10 13.9 14 10m-5.5 6.4-1.1 1.1a4 4 0 0 1-5.7-5.7l4.3-4.3a4 4 0 0 1 5.7 0m3.8 0 1.1-1.1a4 4 0 1 1 5.7 5.7L18 16.4a4 4 0 0 1-5.7 0\"/>","copy":"<rect x=\"8\" y=\"8\" width=\"12\" height=\"12\" rx=\"2.5\"/><path d=\"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2\"/>","close":"<path d=\"m6 6 12 12M18 6 6 18\"/>","dev":"<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"m7 9 3 3-3 3m6 0h4\"/>","apps":"<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"2\"/>","collections":"<rect x=\"3\" y=\"5\" width=\"5\" height=\"15\" rx=\"1.5\"/><rect x=\"10\" y=\"3\" width=\"5\" height=\"17\" rx=\"1.5\"/><path d=\"m17 6 3.5-1 3.5 14-3.5 1Z\" transform=\"translate(-1 0)\"/>","articles":"<path d=\"M6 3h8l5 5v13H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z\"/><path d=\"M14 3v6h5M8 13h7m-7 4h7\"/>","flow":"<path d=\"m13 2-8 12h6l-1 8 9-12h-6l1-8Z\"/>","forks":"<circle cx=\"6\" cy=\"5\" r=\"2\"/><circle cx=\"18\" cy=\"5\" r=\"2\"/><circle cx=\"12\" cy=\"19\" r=\"2\"/><path d=\"M6 7v3a5 5 0 0 0 5 5h1m6-8v3a5 5 0 0 1-5 5h-1v2\"/>","home":"<path d=\"m3 10 9-7 9 7v10H3Z\"/><path d=\"M9 20v-6h6v6\"/>","grid":"<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"3\"/><path d=\"M3 12h18M12 3v18\"/>","download":"<path d=\"M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4\"/>"};
const glassGlyphs={"contact":"<path class=\"volume\" d=\"M5 6h22a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H13l-7 5v-5H5a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3Z\"/><path class=\"glint\" d=\"M7 9h18\"/><path class=\"ink\" d=\"M9 14h14M9 19h9\"/>","telegram":"<path class=\"volume\" d=\"M3 13.1 28.5 3.2 23 28 14.8 21.3 10.1 25.8 10.9 18.5Z\"/><path class=\"ink\" d=\"m10.9 18.5 13.4-10.9-9.5 13.7\"/>","home":"<path class=\"volume\" d=\"M4.6 12 16 3.8 27.4 12v13.8a3.1 3.1 0 0 1-3.1 3.1H7.7a3.1 3.1 0 0 1-3.1-3.1Z\"/><path class=\"rim\" d=\"M3 13 16 3l13 10\"/><path class=\"ink\" d=\"M12.5 28V18a1.5 1.5 0 0 1 1.5-1.5h4a1.5 1.5 0 0 1 1.5 1.5v10\"/><path class=\"glint\" d=\"m8 12 8-6 7 5\"/>","dev":"<rect class=\"volume\" x=\"3\" y=\"5.5\" width=\"26\" height=\"22\" rx=\"6\"/><path class=\"glint\" d=\"M7 8h18\"/><path class=\"ink\" d=\"m9 12 5 4-5 4m8 0h6\"/><path class=\"rim\" d=\"M5 10.5h22\"/>","apps":"<rect class=\"volume\" x=\"3.5\" y=\"3.5\" width=\"11\" height=\"11\" rx=\"3.5\"/><rect class=\"volume\" x=\"17.5\" y=\"3.5\" width=\"11\" height=\"11\" rx=\"3.5\"/><rect class=\"volume\" x=\"3.5\" y=\"17.5\" width=\"11\" height=\"11\" rx=\"3.5\"/><rect class=\"volume\" x=\"17.5\" y=\"17.5\" width=\"11\" height=\"11\" rx=\"3.5\"/><path class=\"glint\" d=\"M6.5 6.5h5m9 0h5m-19 14h5m9 0h5\"/>","collections":"<rect class=\"volume\" x=\"4\" y=\"5\" width=\"6.8\" height=\"23\" rx=\"2.2\"/><rect class=\"volume\" x=\"12.2\" y=\"3.5\" width=\"6.8\" height=\"24.5\" rx=\"2.2\"/><rect class=\"volume\" x=\"21\" y=\"6\" width=\"6.8\" height=\"21.5\" rx=\"2.2\" transform=\"rotate(-13 24.4 16.8)\"/><path class=\"glint\" d=\"M6 9h3m5-2h3m5 3 3-.8M6 23h3m5 0h3\"/>","articles":"<path class=\"volume\" d=\"M8 3.5h11.3L27 11v14a3.5 3.5 0 0 1-3.5 3.5H8A3.5 3.5 0 0 1 4.5 25V7A3.5 3.5 0 0 1 8 3.5Z\"/><path class=\"rim\" d=\"M19 4v5a2 2 0 0 0 2 2h5\"/><path class=\"ink\" d=\"M9 15h13M9 20h13m-13 4h8\"/><path class=\"glint\" d=\"M8 6h8\"/>","flow":"<path class=\"volume\" d=\"M19.2 2.5 5.2 18.4h10.2l-2.6 11.1L27 13.6H16.8Z\"/><path class=\"glint\" d=\"M18 5 8.5 16h8.8\"/><path class=\"rim\" d=\"m15 26 9-10\"/>","forks":"<path class=\"pipe\" d=\"M7 9v5.5c0 3.2 2.3 5.5 5.5 5.5H16m9-11v5.5c0 3.2-2.3 5.5-5.5 5.5H16v4\"/><circle class=\"volume\" cx=\"7\" cy=\"6.5\" r=\"4\"/><circle class=\"volume\" cx=\"25\" cy=\"6.5\" r=\"4\"/><circle class=\"volume\" cx=\"16\" cy=\"26\" r=\"4\"/><path class=\"glint\" d=\"M5.5 5h2.5m15.5 0h2.5M14.5 24.5H17\"/>","globe":"<circle class=\"volume\" cx=\"16\" cy=\"16\" r=\"13\"/><ellipse class=\"ink\" cx=\"16\" cy=\"16\" rx=\"5.9\" ry=\"12.3\"/><path class=\"ink\" d=\"M4 16h24M6.4 9.5c6.2 3.3 13 3.3 19.2 0M6.4 22.5c6.2-3.3 13-3.3 19.2 0\"/><path class=\"glint\" d=\"M7 8c2.4-2.3 5.4-3.5 8.5-3.5\"/>","system":"<rect class=\"volume\" x=\"3\" y=\"4.5\" width=\"26\" height=\"19\" rx=\"5\"/><path class=\"ink\" d=\"M5 19.5h22\"/><path class=\"pipe\" d=\"M16 24v4m-6 0h12\"/><path class=\"glint\" d=\"M7 7h17\"/><circle class=\"ink\" cx=\"16\" cy=\"13\" r=\"4\"/><path class=\"volume\" d=\"M16 9a4 4 0 0 1 0 8Z\"/>","moon":"<path class=\"volume\" d=\"M26.9 21.3A13 13 0 0 1 10.7 5.1a12.6 12.6 0 1 0 16.2 16.2Z\"/><path class=\"glint\" d=\"M7.4 10.5c-3.2 6.4-.7 13 5 16\"/><path class=\"rim\" d=\"m23 4 1.1 2.9L27 8l-2.9 1.1L23 12l-1.1-2.9L19 8l2.9-1.1Z\"/>","sun":"<circle class=\"volume\" cx=\"16\" cy=\"16\" r=\"7.5\"/><path class=\"pipe\" d=\"M16 2v3m0 22v3M2 16h3m22 0h3M6 6l2 2m16 16 2 2M6 26l2-2M24 8l2-2\"/><path class=\"glint\" d=\"M12 12a5.6 5.6 0 0 1 4-1.7\"/>","github":"<path class=\"volume\" d=\"M16 3a13 13 0 0 0-4.1 25.3c.7.1.9-.3.9-.6v-2.4c-3.8.8-4.6-1.6-4.6-1.6-.6-1.5-1.5-1.9-1.5-1.9-1.2-.8.1-.8.1-.8 1.3.1 2 1.3 2 1.3 1.2 2 3.1 1.4 3.9 1.1.1-.8.5-1.4.8-1.7-3-.3-6.1-1.5-6.1-6.5 0-1.4.5-2.6 1.4-3.5-.2-.3-.6-1.7.1-3.5 0 0 1.1-.4 3.6 1.4a12 12 0 0 1 6.6 0c2.5-1.8 3.6-1.4 3.6-1.4.7 1.8.3 3.2.1 3.5.9.9 1.4 2.1 1.4 3.5 0 5-3.1 6.2-6.1 6.5.5.4.9 1.3.9 2.5v3.5c0 .4.2.7.9.6A13 13 0 0 0 16 3Z\"/><path class=\"glint\" d=\"M6.3 13.1A10.4 10.4 0 0 1 16 5.4\"/>","up":"<path class=\"volume\" d=\"M14 26V12l-5.4 5.5-3-3L16 4l10.4 10.5-3 3L18 12v14Z\"/>","down":"<path class=\"volume\" d=\"M14 6v14l-5.4-5.5-3 3L16 28l10.4-10.5-3-3L18 20V6Z\"/>","left":"<path class=\"volume\" d=\"M20 5 9 16l11 11 3.2-3.2-7.8-7.8 7.8-7.8Z\"/>","right":"<path class=\"volume\" d=\"m12 5 11 11-11 11-3.2-3.2 7.8-7.8-7.8-7.8Z\"/>","star":"<path class=\"volume\" d=\"m16 3 4 8.2 9 .9-6.6 6.4 1.7 9-8.1-4.2-8.1 4.2 1.7-9L3 12.1l9-.9Z\"/><path class=\"glint\" d=\"m16 6-2.9 6.8-6.4.8\"/>","search":"<circle class=\"volume\" cx=\"13.5\" cy=\"13.5\" r=\"9.5\"/><circle class=\"lens\" cx=\"13.5\" cy=\"13.5\" r=\"6.1\"/><path class=\"pipe\" d=\"m20.6 20.6 7 7\"/><path class=\"glint\" d=\"M8.2 10.5a6.1 6.1 0 0 1 5.3-3\"/>","link":"<path class=\"pipe\" d=\"m13 19 6-6m-2.8-3.1 3-3a5.2 5.2 0 0 1 7.4 7.4l-4.6 4.6a5.2 5.2 0 0 1-7.4 0M15.8 22l-3 3a5.2 5.2 0 0 1-7.4-7.4l4.6-4.6a5.2 5.2 0 0 1 7.4 0\"/>","copy":"<rect class=\"volume\" x=\"3.5\" y=\"3.5\" width=\"18\" height=\"18\" rx=\"4\"/><rect class=\"volume\" x=\"10.5\" y=\"10.5\" width=\"18\" height=\"18\" rx=\"4\"/><path class=\"glint\" d=\"M14 13.5h10\"/>","external":"<path class=\"volume\" d=\"M8 5h7v4H8v15h15v-7h4v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4Z\"/><path class=\"pipe\" d=\"M15 17 27 5m-9 0h9v9\"/>","close":"<path class=\"pipe\" d=\"m8 8 16 16M24 8 8 24\"/>","download":"<path class=\"volume\" d=\"M14 3h4v13l5-5 3 3-10 10L6 14l3-3 5 5Z\"/><path class=\"pipe\" d=\"M5 24v4h22v-4\"/>"};
Object.assign(glassGlyphs,{"home":"<path class=\"volume\" d=\"M4 13 14.2 4.7a2.8 2.8 0 0 1 3.6 0L28 13v13a2.5 2.5 0 0 1-2.5 2.5H6.5A2.5 2.5 0 0 1 4 26Z\"/><path class=\"ink\" d=\"M3 13.8 16 3l13 10.8M12 28v-9h8v9\"/><path class=\"glint\" d=\"M7.5 15v9.2\"/>","dev":"<rect class=\"volume\" x=\"3\" y=\"5\" width=\"26\" height=\"22\" rx=\"6\"/><path class=\"ink\" d=\"m9 12 4.5 4L9 20m8 0h6\"/><path class=\"glint\" d=\"M7.5 8h17\"/>","apps":"<rect class=\"volume\" x=\"3.5\" y=\"3.5\" width=\"11\" height=\"11\" rx=\"3.8\"/><rect class=\"volume\" x=\"17.5\" y=\"3.5\" width=\"11\" height=\"11\" rx=\"3.8\"/><rect class=\"volume\" x=\"3.5\" y=\"17.5\" width=\"11\" height=\"11\" rx=\"3.8\"/><rect class=\"volume\" x=\"17.5\" y=\"17.5\" width=\"11\" height=\"11\" rx=\"3.8\"/><path class=\"glint\" d=\"M7 6.5h4m10 0h4M7 20.5h4m10 0h4\"/>","collections":"<path class=\"volume\" d=\"M3.5 7A2.5 2.5 0 0 1 6 4.5h6.5v23H6A2.5 2.5 0 0 1 3.5 25Z\"/><rect class=\"volume\" x=\"15\" y=\"4.5\" width=\"7\" height=\"23\" rx=\"2.2\" transform=\"rotate(-8 18.5 16)\"/><rect class=\"volume\" x=\"24\" y=\"7\" width=\"5.5\" height=\"20\" rx=\"2\" transform=\"rotate(-15 26.75 17)\"/><path class=\"ink\" d=\"M7 9h3M7 23h3m8-14 3-.4m-1 14 3-.4\"/>","articles":"<path class=\"volume\" d=\"M7.5 3.5h11.7L27 11v14a3.5 3.5 0 0 1-3.5 3.5h-16A3.5 3.5 0 0 1 4 25V7a3.5 3.5 0 0 1 3.5-3.5Z\"/><path class=\"ink\" d=\"M19 4v5a2 2 0 0 0 2 2h5M9 15h13M9 20h13m-13 4h8\"/><path class=\"glint\" d=\"M8 6.5h7\"/>","flow":"<path class=\"volume\" d=\"M18.5 3 6 18h10l-2.5 11L27 14H17Z\"/><path class=\"glint\" d=\"m17.5 6-8 9.5h8\"/>","forks":"<path class=\"pipe\" d=\"M7 9v5.5a5 5 0 0 0 5 5h4m9-10.5v5.5a5 5 0 0 1-5 5h-4v4\"/><circle class=\"volume\" cx=\"7\" cy=\"6.5\" r=\"4\"/><circle class=\"volume\" cx=\"25\" cy=\"6.5\" r=\"4\"/><circle class=\"volume\" cx=\"16\" cy=\"26\" r=\"4\"/>","sun":"<circle class=\"volume\" cx=\"16\" cy=\"16\" r=\"6.7\"/><path class=\"ink\" d=\"M16 3v3m0 20v3M3 16h3m20 0h3M6.8 6.8l2.1 2.1m14.2 14.2 2.1 2.1M6.8 25.2l2.1-2.1M23.1 8.9l2.1-2.1\"/><path class=\"glint\" d=\"M12.5 12.5a4.8 4.8 0 0 1 3.5-1.6\"/>","moon":"<path class=\"volume\" d=\"M27.2 20.6A12.6 12.6 0 0 1 11.4 4.8a12.3 12.3 0 1 0 15.8 15.8Z\"/><path class=\"glint\" d=\"M7.7 12.2a10.1 10.1 0 0 0 4.7 13\"/>","up":"<path class=\"ink\" d=\"M16 26V6M8 14l8-8 8 8\"/>","down":"<path class=\"ink\" d=\"M16 6v20M8 18l8 8 8-8\"/>","right":"<path class=\"ink\" d=\"m12 7 9 9-9 9\"/>","left":"<path class=\"ink\" d=\"m20 7-9 9 9 9\"/>","search":"<circle class=\"volume\" cx=\"13.8\" cy=\"13.8\" r=\"8.6\"/><circle class=\"lens\" cx=\"13.8\" cy=\"13.8\" r=\"6.1\"/><path class=\"ink\" d=\"m20.3 20.3 7 7\"/>"});
Object.assign(glassGlyphs,{"home":"<path class=\"volume\" d=\"M16 3C17.9 10.1 21.9 14.1 29 16c-7.1 1.9-11.1 5.9-13 13C14.1 21.9 10.1 17.9 3 16 10.1 14.1 14.1 10.1 16 3Z\"/><path class=\"glint\" d=\"M16 6c-1.6 5-4.9 8.3-10 10\"/><circle cx=\"16\" cy=\"16\" r=\"2\" fill=\"currentColor\" opacity=\".8\"/>","apps":"<rect class=\"volume\" x=\"3\" y=\"5\" width=\"19.5\" height=\"16\" rx=\"4.3\"/><path class=\"ink\" d=\"M6.5 9h12.5M8 25h10m-5-4v4\"/><rect class=\"volume\" x=\"21\" y=\"13\" width=\"8\" height=\"15\" rx=\"2.8\"/><path class=\"glint\" d=\"M23.5 16h3m-2.5 9.5h2\"/>","articles":"<path class=\"volume\" d=\"M16 7C12 3.8 7.7 3.7 3.5 5.6v20c4.2-1.7 8.5-1.6 12.5 1.7 4-3.3 8.3-3.4 12.5-1.7v-20C24.3 3.7 20 3.8 16 7Z\"/><path class=\"ink\" d=\"M16 7v20M7 10.5c2-.3 4 .1 5.5 1m-5.5 4c2-.3 4 .1 5.5 1m7-5c1.5-.9 3.5-1.3 5.5-1m-5.5 5c1.5-.9 3.5-1.3 5.5-1\"/><path class=\"glint\" d=\"M5.5 7.5c3-.9 5.4-.7 8 1\"/>","flow":"<rect class=\"volume\" x=\"2.5\" y=\"7\" width=\"27\" height=\"18\" rx=\"6\"/><path class=\"ink\" d=\"M5 11h22\"/><circle class=\"ink\" cx=\"12\" cy=\"16.5\" r=\"3.3\"/><path class=\"ink\" d=\"m14.4 19 2.5 2.5m4-4.5h5m-2.5-2.5v5\"/><path class=\"glint\" d=\"M6 9h12\"/>","forks":"<path class=\"volume\" d=\"M16 3.5a11 11 0 0 1 11 11c0 3-1.1 5.6-3 7.5l1 5.5-5.5-2.5c-1.1.4-2.3.6-3.5.6a11 11 0 1 1 0-22.1Z\"/><path class=\"ink\" d=\"m16 8.8 1.8 3.8 4.2.5-3 2.9.7 4.1-3.7-2-3.7 2 .7-4.1-3-2.9 4.2-.5Z\"/><path class=\"glint\" d=\"M7.5 11A9 9 0 0 1 16 5.5\"/>","globe":"<circle class=\"volume\" cx=\"16\" cy=\"16\" r=\"12.2\"/><ellipse class=\"ink\" cx=\"16\" cy=\"16\" rx=\"5.9\" ry=\"12\"/><path class=\"ink\" d=\"M4 16h24M6.8 9.6c6 3.3 12.4 3.3 18.4 0M6.8 22.4c6-3.3 12.4-3.3 18.4 0\"/><path class=\"glint\" d=\"M7.8 8.5A11 11 0 0 1 16 5\"/>"});
Object.assign(glassGlyphs,{"dev":"<rect class=\"volume\" x=\"3.3\" y=\"5\" width=\"25.4\" height=\"22\" rx=\"6\"/><path class=\"rim\" d=\"M4.6 10.1h22.8\"/><path class=\"ink\" d=\"m9 14 4 3.5L9 21m8 0h5.5\"/><path class=\"glint\" d=\"M7.5 7.8h11\"/><circle cx=\"23.7\" cy=\"7.7\" r=\".8\" fill=\"currentColor\" opacity=\".8\"/>","apps":"<path class=\"volume\" d=\"M5 4.5h15a4 4 0 0 1 4 4v13H1V8.5a4 4 0 0 1 4-4Z\"/><path class=\"ink\" d=\"M2 21.5h17M12.5 22v4m-5 0h10\"/><path class=\"glint\" d=\"M5 7h11\"/><rect class=\"volume\" x=\"20\" y=\"11.5\" width=\"10\" height=\"17.5\" rx=\"3.5\"/><path class=\"ink\" d=\"M23 15h4m-4 10.5h4\"/><path class=\"glint\" d=\"M22.7 14v4\"/>","collections":"<path class=\"volume\" d=\"M4.5 5h7v22h-7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z\"/><rect class=\"volume\" x=\"13\" y=\"3.5\" width=\"7\" height=\"24\" rx=\"2.4\"/><rect class=\"volume\" x=\"23.4\" y=\"6.4\" width=\"6\" height=\"21\" rx=\"2.1\" transform=\"rotate(-13 26.4 17)\"/><path class=\"ink\" d=\"M5.2 10h3.5M5.2 23h3.5M15 8.5h3m-3 15h3\"/><path class=\"glint\" d=\"M4.5 7h4m7-1h2.5m6.3 4 2.4-.5\"/>","articles":"<path class=\"volume\" d=\"M3 6.7c4.8-2.6 9.4-2 13 1.4 3.6-3.4 8.2-4 13-1.4v19.7c-5.3-2.1-9.6-1.4-13 2-3.4-3.4-7.7-4.1-13-2Z\"/><path class=\"ink\" d=\"M16 8.1v20.3M7 11.6c2.4-.4 4.2.1 6 1.3m-6 4c2.4-.4 4.2.1 6 1.3m6-5.3c1.8-1.2 3.6-1.7 6-1.3m-6 6.6c1.8-1.2 3.6-1.7 6-1.3\"/><path class=\"glint\" d=\"M5 8.1c3-1.1 6-.6 8.5 1\"/>","flow":"<rect class=\"volume\" x=\"2.5\" y=\"8\" width=\"27\" height=\"16\" rx=\"7\"/><path class=\"glint\" d=\"M7 10.5h14\"/><circle class=\"ink\" cx=\"10.5\" cy=\"15.3\" r=\"3.5\"/><path class=\"ink\" d=\"m13 18 2.6 2.5\"/><path class=\"volume\" d=\"M22.5 10.5h2.7v3.7H29v2.7h-3.8v3.6h-2.7v-3.6h-3.7v-2.7h3.7Z\"/>","forks":"<path class=\"volume\" d=\"M16 3.5c2.7 0 4 2.6 6 3.3 2.1.7 5-.2 6.6 2s0 4.8 0 7.2 1.6 5 0 7.2-4.5 1.3-6.6 2c-2 .7-3.3 3.3-6 3.3s-4-2.6-6-3.3c-2.1-.7-5 .2-6.6-2s0-4.8 0-7.2-1.6-5 0-7.2 4.5-1.3 6.6-2c2-.7 3.3-3.3 6-3.3Z\"/><path class=\"ink\" d=\"m16 9 2.1 4.2 4.7.7-3.4 3.3.8 4.7-4.2-2.2-4.2 2.2.8-4.7-3.4-3.3 4.7-.7Z\"/><path class=\"glint\" d=\"M7.7 10.1A10.1 10.1 0 0 1 16 6.2\"/>"});
glassGlyphs.flow='<rect class="volume" x="1.8" y="5.5" width="28.4" height="21" rx="7"/><path class="glint" d="M7 8.5h15"/><circle class="ink" cx="10.5" cy="15.2" r="4.3"/><path class="ink" d="m13.6 18.3 3.4 3.4"/><path class="ink" d="M23.3 11.5v9m-4.5-4.5h9"/>';
glassGlyphs.efficiency='<path class="volume" d="M16 3.5a12.5 12.5 0 1 0 12.5 12.5H16Z"/><path class="volume" d="M19 3.5v9.5h9.5A12 12 0 0 0 19 3.5Z"/><path class="ink" d="m8 17.5 5 5 9-9"/><path class="glint" d="M6.5 12a10 10 0 0 1 7-6.5"/>';
glassGlyphs.featured='<path class="volume" d="M5 10 16 4l11 6v13l-11 6-11-6Z"/><path class="rim" d="M5 10l11 6 11-6M16 16v13"/><path class="volume" d="M24 2c1 4 3 6 7 7-4 1-6 3-7 7-1-4-3-6-7-7 4-1 6-3 7-7Z"/><path class="glint" d="m8 10 8-4"/>';
Object.assign(glassGlyphs,{"windows":"<path class=\"volume\" d=\"M3 5.5 14 4v11H3Zm13-1.8L29 2v13H16ZM3 17h11v11L3 26.5Zm13 0h13v13l-13-1.7Z\"/><path class=\"glint\" d=\"m5 7 7-1m6-.5 9-1\"/>","macos":"<path class=\"volume\" d=\"M16 9c-4.1-3.1-11.2-.3-11.2 7.3 0 6.3 4.7 12.5 8.3 12.5 1.4 0 2.2-1.2 4.2-1.2s3 1.2 4.5 1.2c3 0 6-4.8 7.1-8-4.7-2.1-5.5-7.5-1.9-10.4-3-3.4-7.1-3.6-11-1.4Z\"/><path class=\"volume\" d=\"M16.5 7.1c.1-3.9 3.2-6 7.1-6.1-.1 3.6-2.6 6.2-7.1 6.1Z\"/><path class=\"glint\" d=\"M8 16c0-3.4 1.8-5.4 4.5-5.5\"/>","linux":"<path class=\"volume\" d=\"M10 12c-1-8 2-10.5 6-10.5S23 5 22 12c0 3 6 6 6 12 0 4-5.7 5.5-12 5.5S4 28 4 24c0-6 6-9 6-12Z\"/><ellipse class=\"ink\" cx=\"16\" cy=\"21\" rx=\"6\" ry=\"7\"/><path class=\"volume\" d=\"m12 13 4-2 4 2-4 3Z\"/><circle cx=\"13.7\" cy=\"8.5\" r=\"1.3\" fill=\"currentColor\"/><circle cx=\"18.3\" cy=\"8.5\" r=\"1.3\" fill=\"currentColor\"/><path class=\"volume\" d=\"m9 24-5 2 1 4h9l1-3m8-3 5 2-1 4h-9l-1-3\"/>","android":"<path class=\"volume\" d=\"M4 13a12 12 0 0 1 24 0v9a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3Z\"/><path class=\"pipe\" d=\"m9 6-3-4m17 4 3-4M10 25v4m12-4v4\"/><circle cx=\"11\" cy=\"12\" r=\"1.5\" fill=\"currentColor\"/><circle cx=\"21\" cy=\"12\" r=\"1.5\" fill=\"currentColor\"/><path class=\"glint\" d=\"M7 17h18\"/>","ios":"<rect class=\"volume\" x=\"7\" y=\"2\" width=\"18\" height=\"28\" rx=\"5\"/><path class=\"ink\" d=\"M13 5.5h6M13 26.5h6\"/><path class=\"volume\" d=\"M16 10c1 3.5 3.5 5.5 7 6.5-3.5 1-6 3.5-7 7-1-3.5-3.5-6-7-7 3.5-1 6-3 7-6.5Z\"/>","chrome":"<circle class=\"volume\" cx=\"16\" cy=\"16\" r=\"13\"/><circle class=\"volume\" cx=\"16\" cy=\"16\" r=\"6\"/><path class=\"pipe\" d=\"M16 10h11M10.8 19 5.3 9.5m15.9 9.6-5.5 9.6\"/><path class=\"glint\" d=\"M7 9a11 11 0 0 1 10-4\"/>","web":"<circle class=\"volume\" cx=\"16\" cy=\"16\" r=\"12.5\"/><ellipse class=\"ink\" cx=\"16\" cy=\"16\" rx=\"6\" ry=\"12.3\"/><path class=\"ink\" d=\"M3.5 16h25M6.5 9.5h19m-19 13h19\"/><path class=\"glint\" d=\"M8 8a11 11 0 0 1 8-3\"/>"});
glassGlyphs.ios='<rect class="volume" x="6" y="1.5" width="20" height="29" rx="5"/><path class="ink" d="M13 5h6M13 27h6"/><path fill="currentColor" opacity=".92" d="M16 12c-2.7-2-6-.2-6 3.2 0 3.2 2.2 6.8 4 6.8.8 0 1.3-.6 2.3-.6s1.5.6 2.3.6c1.6 0 3.4-2.6 3.8-4.1-2.7-1.1-3.1-3.9-1-5.3-1.5-1.6-3.6-1.9-5.4-.6Zm.4-1.1c.1-2 1.5-3.3 3.5-3.4-.1 1.9-1.4 3.3-3.5 3.4Z"/><path class="glint" d="M9 8v3"/>';
glassGlyphs.awesome='<path class="pipe" d="M2 12h3m22 0h3M13 13c1.2-1.6 4.8-1.6 6 0"/><path class="volume" d="M4 10h10v5c0 3-2.1 5-5 5s-5-2-5-5Zm14 0h10v5c0 3-2.1 5-5 5s-5-2-5-5Z"/><path class="glint" d="m6 12 4 5m10-5 4 5"/><path class="ink" d="m25 2 1.2 3.1L29 6l-2.8 1.2L25 10l-1.2-2.8L21 6l2.8-.9Z"/>';
glassGlyphs.install='<rect class="volume" x="3.5" y="3.5" width="25" height="25" rx="6"/><path class="ink" d="M16 7v12m-5-5 5 5 5-5M9 22v2h14v-2"/><path class="glint" d="M7.5 7h4"/>';
let iconSerial=0;
function icon(name){const el=document.createElementNS("http://www.w3.org/2000/svg","svg");const key="glass-icon-"+(++iconSerial);for(const [k,v] of Object.entries({viewBox:"0 0 32 32",class:"glass-glyph","aria-hidden":"true",focusable:"false"}))el.setAttribute(k,v);el.dataset.glyph=name;el.innerHTML='<defs><linearGradient id="'+key+'-fill" x1="0" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#f0f2f6" stop-opacity=".34"/><stop offset=".45" stop-color="#a4a9b5" stop-opacity=".13"/><stop offset="1" stop-color="#5a606e" stop-opacity=".19"/></linearGradient><linearGradient id="'+key+'-edge" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f8f9ff" stop-opacity=".91"/><stop offset=".53" stop-color="#b5bbc8" stop-opacity=".66"/><stop offset="1" stop-color="#737b8b" stop-opacity=".72"/></linearGradient></defs>'+ (glassGlyphs[name]||glassGlyphs.external);for(const part of el.querySelectorAll(".volume")){part.setAttribute("fill","url(#"+key+"-fill)");part.setAttribute("stroke","url(#"+key+"-edge)");part.setAttribute("stroke-width","1.1")}for(const part of el.querySelectorAll(".pipe")){part.setAttribute("fill","none");part.setAttribute("stroke","url(#"+key+"-edge)");part.setAttribute("stroke-width","2.1");part.setAttribute("stroke-linecap","round");part.setAttribute("stroke-linejoin","round")}if(["featured","dev","efficiency","apps","collections","articles","flow","forks"].includes(name)){const fill=el.querySelector("#"+key+"-fill");const stops=fill.querySelectorAll("stop");stops[0].setAttribute("stop-opacity",".48");stops[1].setAttribute("stop-opacity",".13");stops[2].setAttribute("stop-opacity",".26");el.classList.add("category-glyph")}if(name==="github"){const mark=el.querySelector(".volume");mark.setAttribute("fill","currentColor");mark.setAttribute("fill-opacity",".92");mark.setAttribute("stroke","none");el.querySelector(".glint")?.remove()}return el}
const groups={"Android Dev":"Android Dev","Efficiency":"Эффективность","Voice":"Голос","Media":"Медиа","iOS Sideloading":"Сайдлоудинг iOS","Efficiency Tools":"Инструменты эффективности","Community & Preservation":"Сообщество и сохранение","Curated Collections":"Коллекции","Apps & Widgets":"Приложения и виджеты","Developer Tools":"Инструменты разработчика","Flow Launcher Plugins":"Плагины Flow Launcher","Gists & Articles":"Статьи и Gists","Forks & Recommendations":"Форки и рекомендации","Desktop Applications":"Десктопные приложения","Mobile Applications":"Мобильные приложения","Browser Extensions":"Расширения браузера","Web Applications & Games":"Веб-приложения и игры","My Modified Forks":"Мои форки","Recommended Projects":"Рекомендации"};
function get(k,d){try{return localStorage.getItem(k)||d}catch{return d}}function save(k,v){try{localStorage.setItem(k,v)}catch{}}
let lang=get("lgg-lang",/^ru\b/i.test(navigator.language)?"ru":"en"),theme=get("lgg-theme-choice","dark"),catalog=[],category="all",current=null,platform=null,previous=null,token=0;const releases=new Map();
const t=k=>tr[k]?.[lang==="ru"?1:0]||k, label=s=>["Forks & Recommendations","Forks & My Recommendations"].includes(s)?(lang==="ru"?"Мои рекомендации":"My Recommendations"):lang==="ru"?(groups[s]||s):s, desc=p=>lang==="ru"?p.descriptionRu||p.description:p.description;
function node(tag,cls,txt){const el=document.createElement(tag);if(cls)el.className=cls;if(txt!==undefined)el.textContent=txt;return el}
function anchor(txt,url,cls="secondary",glyph){const a=node("a",cls);a.href=url;const clean=txt.replace(/\s*↗\s*$/,"");if(clean){a.append(node("span","",clean));if(glyph||txt.endsWith("↗"))a.append(icon(glyph||"external"))}return a}
function iconButton(name,label,fn,cls="icon-btn"){const b=button("",fn,cls);b.append(icon(name));b.title=label;b.setAttribute("aria-label",label);return b}
function button(txt,fn,cls=""){const b=node("button",cls,txt);b.type="button";b.onclick=fn;return b}
function logo(p){const el=node("span","logo");el.setAttribute("aria-hidden","true");const fallback=node("b","",p.name.split(/\s+/).slice(0,2).map(s=>s[0]).join("").toUpperCase());el.append(fallback);if(!p.icon&&p.repo==="lgg/Flow.Launcher.Plugin.Snippets"){const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 64 64");svg.setAttribute("class","snippet-logo");svg.innerHTML='<rect x="7" y="7" width="50" height="50" rx="13" fill="#404650"/><rect x="18" y="16" width="28" height="34" rx="5" fill="#e9ebee"/><path d="M25 25h14M25 32h14M25 39h9" stroke="#525961" stroke-width="3" stroke-linecap="round"/><rect x="25" y="12" width="14" height="8" rx="4" fill="#9ea8b5"/>';el.replaceChildren(svg)}else if(p.icon){const im=node("img");im.alt="";im.loading="lazy";im.decoding="async";if(p.slug==="start-tab-chromium")im.classList.add("logo-start-tab");im.src=p.icon;im.onload=()=>fallback.hidden=true;im.onerror=()=>{im.remove();fallback.hidden=false};el.append(im)}return el}
function starLink(p,compact=false){const url=p.repo?repoUrl(p):p.url;const external=!p.repo&&!p.url.startsWith("https://gist.github.com/")&&p.slug!=="tunnel-deck";const caption=external?t("visit"):t("star");const a=anchor("",url,compact?"tile-star glass":"secondary star-link");a.append(icon(external?"external":"star"));if(!compact)a.append(node("span","",caption));a.title=caption+" — "+p.name;a.setAttribute("aria-label",a.title);return a}
const decks=[
{id:"dev-tools",groups:["Developer Tools"],title:["Featured Apps","Избранные приложения"],description:["A hand-picked collection of tools for building and getting things done.","Избранные инструменты для разработки и продуктивной работы."],icon:"featured",featured:true},
{id:"apps-widgets",groups:["Apps & Widgets"],title:["Apps & Widgets","Приложения и виджеты"],description:["Useful things for your desktop, browser and phone.","Полезные приложения для компьютера, браузера и телефона."],icon:"apps"},
{id:"community-collections",groups:["Community & Preservation","Curated Collections"],title:["Community & Curated Collections","Сообщества и коллекции"],description:["Discover communities and hand-picked open-source resources.","Сообщества и отобранные вручную open-source ресурсы."],icon:"collections"},
// Gists & Articles deck hidden; its original SVG glyph remains available.
{id:"flow-plugins",groups:["Flow Launcher Plugins"],title:["Flow Launcher Plugins","Плагины Flow Launcher"],description:["Make your Windows workflow faster, one command at a time.","Ускорьте работу в Windows с помощью быстрых команд."],icon:"flow"},
{id:"forks-recommendations",groups:["Forks & My Recommendations","Forks & Recommendations"],title:["My Recommendations","Мои рекомендации"],description:["Projects I maintain, improve or recommend.","Проекты, которые я развиваю, улучшаю или рекомендую."],icon:"forks"},
{id:"contact",groups:[],title:["Contact","Связаться"],description:["Let’s build something together.","Давайте создадим что-нибудь вместе."],icon:"contact",contact:true}
];
const deckTitle=d=>d.title[lang==="ru"?1:0];
const deckDescription=d=>d.description[lang==="ru"?1:0];
const pageState=new Map();let slideIndex=0,slideObserver=null,searchOpen=false;
function setTheme(){if(theme!=="dark"&&theme!=="light"){theme="dark"}document.documentElement.dataset.theme=theme;const next=theme==="dark"?"light":"dark";const name=next==="light"?(lang==="ru"?"Включить светлую тему":"Switch to light theme"):(lang==="ru"?"Включить тёмную тему":"Switch to dark theme");$("theme").replaceChildren(icon(next==="light"?"sun":"moon"));$("theme").title=name;$("theme").setAttribute("aria-label",name)}
$("theme").onclick=()=>{theme=theme==="dark"?"light":"dark";save("lgg-theme-choice",theme);setTheme()};setTheme();
Object.assign(tr,{catalogTitle:["Project collection","Коллекция проектов"],home:["Overview","Обзор"]});
function flag(code){const el=document.createElementNS("http://www.w3.org/2000/svg","svg");const id="flag-"+(++iconSerial);for(const [k,v] of Object.entries({viewBox:"0 0 36 28",class:"language-flag","aria-hidden":"true",focusable:"false"}))el.setAttribute(k,v);const content=code==="ru"?'<rect width="36" height="28" fill="#edf0f4"/><path d="M0 9.3h36v9.4H0Z" fill="#345db4"/><path d="M0 18.7h36V28H0Z" fill="#c94b55"/>':'<rect width="36" height="28" fill="#edf0f4"/><rect y="0.000" width="36" height="2.154" fill="#c64c58"/><rect y="4.308" width="36" height="2.154" fill="#c64c58"/><rect y="8.615" width="36" height="2.154" fill="#c64c58"/><rect y="12.923" width="36" height="2.154" fill="#c64c58"/><rect y="17.231" width="36" height="2.154" fill="#c64c58"/><rect y="21.538" width="36" height="2.154" fill="#c64c58"/><rect y="25.846" width="36" height="2.154" fill="#c64c58"/><rect width="15.3" height="15.1" fill="#3e527f"/><circle cx="1.70" cy="1.10" r=".43" fill="#f3f3f4"/><circle cx="4.05" cy="1.10" r=".43" fill="#f3f3f4"/><circle cx="6.40" cy="1.10" r=".43" fill="#f3f3f4"/><circle cx="8.75" cy="1.10" r=".43" fill="#f3f3f4"/><circle cx="11.10" cy="1.10" r=".43" fill="#f3f3f4"/><circle cx="13.45" cy="1.10" r=".43" fill="#f3f3f4"/><circle cx="2.85" cy="2.62" r=".43" fill="#f3f3f4"/><circle cx="5.20" cy="2.62" r=".43" fill="#f3f3f4"/><circle cx="7.55" cy="2.62" r=".43" fill="#f3f3f4"/><circle cx="9.90" cy="2.62" r=".43" fill="#f3f3f4"/><circle cx="12.25" cy="2.62" r=".43" fill="#f3f3f4"/><circle cx="1.70" cy="4.14" r=".43" fill="#f3f3f4"/><circle cx="4.05" cy="4.14" r=".43" fill="#f3f3f4"/><circle cx="6.40" cy="4.14" r=".43" fill="#f3f3f4"/><circle cx="8.75" cy="4.14" r=".43" fill="#f3f3f4"/><circle cx="11.10" cy="4.14" r=".43" fill="#f3f3f4"/><circle cx="13.45" cy="4.14" r=".43" fill="#f3f3f4"/><circle cx="2.85" cy="5.66" r=".43" fill="#f3f3f4"/><circle cx="5.20" cy="5.66" r=".43" fill="#f3f3f4"/><circle cx="7.55" cy="5.66" r=".43" fill="#f3f3f4"/><circle cx="9.90" cy="5.66" r=".43" fill="#f3f3f4"/><circle cx="12.25" cy="5.66" r=".43" fill="#f3f3f4"/><circle cx="1.70" cy="7.18" r=".43" fill="#f3f3f4"/><circle cx="4.05" cy="7.18" r=".43" fill="#f3f3f4"/><circle cx="6.40" cy="7.18" r=".43" fill="#f3f3f4"/><circle cx="8.75" cy="7.18" r=".43" fill="#f3f3f4"/><circle cx="11.10" cy="7.18" r=".43" fill="#f3f3f4"/><circle cx="13.45" cy="7.18" r=".43" fill="#f3f3f4"/><circle cx="2.85" cy="8.70" r=".43" fill="#f3f3f4"/><circle cx="5.20" cy="8.70" r=".43" fill="#f3f3f4"/><circle cx="7.55" cy="8.70" r=".43" fill="#f3f3f4"/><circle cx="9.90" cy="8.70" r=".43" fill="#f3f3f4"/><circle cx="12.25" cy="8.70" r=".43" fill="#f3f3f4"/><circle cx="1.70" cy="10.22" r=".43" fill="#f3f3f4"/><circle cx="4.05" cy="10.22" r=".43" fill="#f3f3f4"/><circle cx="6.40" cy="10.22" r=".43" fill="#f3f3f4"/><circle cx="8.75" cy="10.22" r=".43" fill="#f3f3f4"/><circle cx="11.10" cy="10.22" r=".43" fill="#f3f3f4"/><circle cx="13.45" cy="10.22" r=".43" fill="#f3f3f4"/><circle cx="2.85" cy="11.74" r=".43" fill="#f3f3f4"/><circle cx="5.20" cy="11.74" r=".43" fill="#f3f3f4"/><circle cx="7.55" cy="11.74" r=".43" fill="#f3f3f4"/><circle cx="9.90" cy="11.74" r=".43" fill="#f3f3f4"/><circle cx="12.25" cy="11.74" r=".43" fill="#f3f3f4"/><circle cx="1.70" cy="13.26" r=".43" fill="#f3f3f4"/><circle cx="4.05" cy="13.26" r=".43" fill="#f3f3f4"/><circle cx="6.40" cy="13.26" r=".43" fill="#f3f3f4"/><circle cx="8.75" cy="13.26" r=".43" fill="#f3f3f4"/><circle cx="11.10" cy="13.26" r=".43" fill="#f3f3f4"/><circle cx="13.45" cy="13.26" r=".43" fill="#f3f3f4"/>';el.innerHTML='<defs><clipPath id="'+id+'"><rect x="1" y="3" width="34" height="22" rx="5"/></clipPath><linearGradient id="'+id+'-shine" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".25"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".13"/></linearGradient></defs><g clip-path="url(#'+id+')">'+content+'<rect width="36" height="28" fill="url(#'+id+'-shine)"/></g><rect x="1.5" y="3.5" width="33" height="21" rx="4.5" stroke="#fff" stroke-opacity=".34" fill="none"/>';return el}
function closeLanguage(focus=false){$("language-menu").hidden=true;$("lang").setAttribute("aria-expanded","false");if(focus)$("lang").focus({preventScroll:true})}
function selectLanguage(value){if(value!==lang){lang=value;save("lgg-lang",lang);localize();if(catalog.length){const prior=slideIndex;render();goTo(prior,false);if(current)detail(current,platform)}}closeLanguage(true)}
function renderLanguageMenu(){$("lang").replaceChildren(icon("globe"));const menu=$("language-menu");menu.replaceChildren();for(const [value,title] of [["en","English"],["ru","Русский"]]){const b=button("",()=>selectLanguage(value),"language-option");b.lang=value;b.setAttribute("aria-pressed",String(value===lang));const tick=document.createElementNS("http://www.w3.org/2000/svg","svg");tick.setAttribute("viewBox","0 0 24 24");tick.setAttribute("aria-hidden","true");tick.setAttribute("class","language-check");if(value===lang)tick.innerHTML='<path d="m5 12 4 4 10-10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';b.append(tick,flag(value),node("span","",title));menu.append(b)}}
$("lang").onclick=()=>{const open=$("language-menu").hidden;$("language-menu").hidden=!open;$("lang").setAttribute("aria-expanded",String(open));if(open)$("language-menu").querySelector('[aria-pressed="true"]')?.focus({preventScroll:true})};
document.addEventListener("pointerdown",e=>{if(!e.target.closest(".language-control"))closeLanguage()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("language-menu").hidden){e.preventDefault();closeLanguage(true)}});
function localize(){document.documentElement.lang=lang;document.querySelectorAll("[data-t]").forEach(el=>el.textContent=t(el.dataset.t));renderLanguageMenu();document.querySelector(".header-github").replaceChildren(icon("github"));for(const [id,g] of [["prev-slide","up"],["next-slide","down"],["back","left"],["clear-search","close"]])$(id).replaceChildren(icon(g));document.querySelector(".search > svg")?.replaceWith(icon("search"));document.querySelector("#explore > svg")?.replaceWith(icon("down"));document.querySelector(".follow > svg")?.replaceWith(icon("github"));$("lang").title=t("language");$("lang").setAttribute("aria-label",t("language"));$("query").placeholder=t("search");$("query").setAttribute("aria-label",t("search"));$("clear-search").setAttribute("aria-label",t("clearSearch"));$("clear-search").title=t("clearSearch");$("back").setAttribute("aria-label",t("close"));$("back").title=t("close");$("home-button").setAttribute("aria-label",t("home"));$("prev-slide").setAttribute("aria-label",t("prevSection"));$("next-slide").setAttribute("aria-label",t("nextSection"));setTheme()}
localize();
function notify(s){const toast=$("toast");($("detail").open?$("detail"):document.body).append(toast);toast.textContent=s;clearTimeout(notify.timer);notify.timer=setTimeout(()=>$("toast").textContent="",2400)}
async function copy(s){try{await navigator.clipboard.writeText(s);notify(t("copied"))}catch{notify(t("error"))}}
// Clipboard feedback belongs to the individual desktop Flow button, not the global toast.
const flowCopyTasks=new Set();
function cancelFlowCopies(){
 for(const task of [...flowCopyTasks])task.cancel();
 const alert=$("flow-copy-error");alert.hidden=true;alert.textContent="";delete alert.dataset.owner;
}
function flowCopyReason(error){
 const ru=lang==="ru";
 if(!window.isSecureContext)return ru?"Для доступа к буферу обмена нужен защищённый HTTPS-контекст.":"Clipboard access requires a secure HTTPS context.";
 if(error?.name==="NotAllowedError"||error?.name==="SecurityError")return ru?"Браузер запретил доступ к буферу обмена. Разрешите копирование и попробуйте снова.":"The browser denied clipboard access. Allow clipboard access and try again.";
 if(!navigator.clipboard?.writeText)return ru?"Буфер обмена недоступен в этом браузере.":"Clipboard access is unavailable in this browser.";
 if(error?.name==="TimeoutError")return ru?"Браузер не подтвердил копирование. Проверьте буфер обмена и повторите попытку.":"The browser did not confirm copying. Check your clipboard and try again.";
 return ru?"Не удалось записать данные в буфер обмена. Попробуйте ещё раз.":"Could not write to the clipboard. Please try again.";
}
let flowCopySerial=0;
function flowCopyButton(value,label,cls){
 const b=button("",null,cls+" flow-copy-control"),id=String(++flowCopySerial);
 const art=node("span","flow-copy-art");art.setAttribute("aria-hidden","true");
 const original=icon("copy");original.classList.add("flow-copy-original");
 if(recommendationDesktopDetail())recommendationIconGlow(original);
 const state=document.createElementNS("http://www.w3.org/2000/svg","svg");
 state.setAttribute("viewBox","0 0 32 32");state.setAttribute("class","flow-copy-state");
 state.innerHTML='<circle class="flow-copy-track" cx="16" cy="16" r="10.5"/><circle class="flow-copy-spinner" cx="16" cy="16" r="10.5" pathLength="100"/><path class="flow-copy-check" pathLength="100" d="M8.5 16.3l5.1 5.2 10.1-11"/><path class="flow-copy-cross" pathLength="100" d="m10 10 12 12m0-12L10 22"/>';
 art.append(original,state);b.append(art);
 const status=node("span","flow-copy-sr");status.setAttribute("role","status");b.append(status);
 b.dataset.state="idle";b.title=label;b.setAttribute("aria-label",label);
 let active=null;
 b.onclick=()=>{
  if(active||!glassDesktopDetail())return;
  const ru=lang==="ru",reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,started=performance.now();
  const alert=$("flow-copy-error");
  if(alert.dataset.owner===id){alert.hidden=true;alert.textContent="";delete alert.dataset.owner}
  const task={timer:0,deadline:0,cancelled:false,settled:false,cancel(){
   this.cancelled=true;clearTimeout(this.timer);clearTimeout(this.deadline);flowCopyTasks.delete(this);
   if(active===this){active=null;b.dataset.state="idle";b.removeAttribute("aria-busy");b.removeAttribute("aria-disabled");status.textContent=""}
  }};
  active=task;flowCopyTasks.add(task);b.dataset.state="loading";b.setAttribute("aria-busy","true");b.setAttribute("aria-disabled","true");
  status.textContent=ru?"Копирование…":"Copying…";
  const finish=(ok,error)=>{
   if(task.cancelled||task.settled)return;
   task.settled=true;clearTimeout(task.deadline);
   task.timer=setTimeout(()=>{
    if(task.cancelled||!b.isConnected||!$("detail").open||!glassDesktopDetail()){task.cancel();return}
    b.dataset.state=ok?"success":"error";b.removeAttribute("aria-busy");
    status.textContent=ok?(ru?"Скопировано":"Copied"):(ru?"Ошибка копирования":"Copy failed");
    if(!ok){alert.dataset.owner=id;alert.textContent=flowCopyReason(error);alert.hidden=false}
    task.timer=setTimeout(()=>{
     b.dataset.state="idle";b.removeAttribute("aria-disabled");active=null;flowCopyTasks.delete(task);
    },ok?1550:2200);
   },Math.max(0,(reduced?0:340)-(performance.now()-started)));
  };
  task.deadline=setTimeout(()=>finish(false,{name:"TimeoutError"}),8000);
  // Invoke the API directly within the original click to retain transient activation.
  try{
   if(!navigator.clipboard?.writeText)throw new Error("Clipboard unavailable");
   Promise.resolve(navigator.clipboard.writeText(value())).then(()=>finish(true),error=>finish(false,error));
  }catch(error){finish(false,error)}
 };
 return b;
}
function recommendationIconGlow(svg){
 if(!svg||svg.querySelector(".recommendation-icon-glow")||svg.querySelector(".flow-star-lit"))return;
 const glow=document.createElementNS("http://www.w3.org/2000/svg","g");
 glow.setAttribute("class","recommendation-icon-glow");glow.setAttribute("aria-hidden","true");
 for(const shape of [...svg.children]){
  if(!["path","rect","circle","ellipse","polygon","polyline","line"].includes(shape.localName))continue;
  const lit=shape.cloneNode(false),volume=shape.classList.contains("volume");
  const filled=volume||(!shape.hasAttribute("stroke")&&shape.getAttribute("fill")&&shape.getAttribute("fill")!=="none");
  lit.removeAttribute("class");lit.removeAttribute("fill-opacity");lit.removeAttribute("stroke-opacity");lit.removeAttribute("opacity");
  lit.setAttribute("fill",filled?"currentColor":"none");
  lit.setAttribute("fill-opacity",filled&&svg.dataset.glyph==="web"?".24":"1");
  lit.setAttribute("stroke",shape.getAttribute("stroke")==="none"?"none":"currentColor");
  lit.setAttribute("stroke-width",volume?"1.2":"1.9");
  lit.setAttribute("stroke-linecap","round");lit.setAttribute("stroke-linejoin","round");glow.append(lit);
 }
 svg.append(glow);
}
function flowStarLink(p){
 const a=starLink(p);a.classList.add("flow-star-action");
 const svg=a.querySelector("svg"),path=svg?.querySelector(".volume");
 if(svg&&path&&svg.dataset.glyph==="star"){
  const lit=path.cloneNode(false);lit.removeAttribute("class");lit.removeAttribute("fill");lit.removeAttribute("stroke");lit.classList.add("flow-star-lit");svg.append(lit);
 }
 if(recommendationDesktopDetail())recommendationIconGlow(svg);
 return flowGlassAction(a);
}
function flowGlassAction(a){
 a.classList.add("flow-glass-action");
 const shine=node("span","flow-star-shine"),sweep=node("span","flow-star-sweep");
 shine.setAttribute("aria-hidden","true");sweep.setAttribute("aria-hidden","true");a.prepend(shine,sweep);
 let frame=0,point=null,bounds=null;
 function reset(){if(frame)cancelAnimationFrame(frame);frame=0;point=null;bounds=null;a.classList.remove("flow-star-hover")}
 a.addEventListener("pointermove",e=>{
  if(e.pointerType==="touch"||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  point={x:e.clientX,y:e.clientY};if(frame)return;
  frame=requestAnimationFrame(()=>{
   frame=0;if(!point||!a.isConnected)return;
   const r=bounds||(bounds=a.getBoundingClientRect());
   shine.style.transform="translate3d("+Math.round(point.x-r.left-90)+"px,"+Math.round(point.y-r.top-48)+"px,0)";
   a.classList.add("flow-star-hover");
  });
 },{passive:true});
 a.addEventListener("pointerleave",reset);a.addEventListener("pointercancel",reset);
 return a;
}
function copyline(s){
 const el=node("div","copyline"),code=node("code","",s);
 if(glassDesktopDetail()){
  el.classList.add("flow-copy-row");
  const field=node("div","flow-command-field");field.append(code);
  el.append(flowCopyButton(()=>s,t("copy"),"icon-btn glass"),field);
 }else el.append(code,iconButton("copy",t("copy"),()=>copy(s),"icon-btn glass"));
 return el;
}
// Detail dialogs are opt-in during the staged redesign. Use deck IDs, project slugs,
// or "deck-id:project-slug" to enable one specific card without affecting cross-listings.
const projectDetails={decks:new Set(["flow-plugins","forks-recommendations"]),projects:new Set(),cards:new Set()};
function projectDetailEnabled(p,deckId=""){return projectDetails.projects.has(p.slug)||projectDetails.decks.has(deckId)||projectDetails.cards.has(deckId+":"+p.slug)}
function projectDestination(p){
 if(p.repo)return repoUrl(p);
 const primary=p.url;
 if(/^https:\/\/(?:github\.com|gist\.github\.com)\//i.test(primary||""))return primary;
 return (p.links||[]).find(l=>/^https:\/\/github\.com\/[^/]+\/[^/]+/i.test(l.url||""))?.url||primary;
}
function projectEntry(p,deckId,cls,focus){
 if(!projectDetailEnabled(p,deckId))return anchor("",projectDestination(p),cls);
 const b=button("",()=>openProject(p,focus||b,deckId),cls);return b;
}
function openProject(p,from,deckId=""){previous=from;hideSearch();const params=new URLSearchParams({project:p.slug});if(deckId)params.set("deck",deckId);if(deckId==="forks-recommendations"){const group=recommendationCategory(p,pageState.get(deckId)?.filter);if(group)params.set("category",group)}history.pushState({project:true},"","#"+params);route()}
const platformGlyphs={Windows:"windows",macOS:"macos",Linux:"linux",Android:"android",iOS:"ios",Web:"web","Chrome extension":"chrome"};
function platformIcon(name){const el=icon(platformGlyphs[name]||"web");el.classList.add("platform-glyph");return el}
const featuredPlannedPlatforms=new Set(["desk-impulse","opensill","tunnel-deck"]);
function platformList(p,featured=false){const planned=featured&&featuredPlannedPlatforms.has(p.slug)?["macOS","Linux"]:[];const names=p.type==="extension"?["Chrome extension"]:[...new Set([...(p.os||[]),...planned])];if(p.group==="Flow Launcher Plugins")names.length=0;if(p.slug==="liquid-glass-music-player"&&!names.length)names.push("Web");const list=node("span","tile-platforms platform-icons");list.setAttribute("role","group");list.setAttribute("aria-label",names.join(", "));for(const name of names){const part=node("span","platform-mark");const future=planned.includes(name)&&!p.os?.includes(name);part.title=name+(future?(lang==="ru"?" — планируется":" — planned"):"");part.setAttribute("role","img");part.setAttribute("aria-label",part.title);if(future)part.classList.add("platform-planned");part.append(platformIcon(name));list.append(part)}return list}
function shortDesc(p){return lang==="ru"?p.shortDescriptionRu||desc(p):p.shortDescription||desc(p)}
function projectCard(p,featured=false,hidePlatforms=false,deckId=""){const card=node("article","tile glass");card.dataset.project=p.slug;const b=projectEntry(p,deckId,"tile-open");b.setAttribute("aria-label",p.name+" — "+desc(p));const visual=node("div","tile-visual");visual.append(logo(p));const text=node("div","tile-text");text.append(node("strong","",p.name),node("p","",shortDesc(p)));const platforms=platformList(p,featured);if(!hidePlatforms&&platforms.childElementCount){visual.append(platforms);card.classList.add("has-platforms")}b.append(visual,text);card.append(b,starLink(p,true));return card}
const slideIds=()=>["home",...decks.map(d=>d.id)];
const desktopDeck=()=>matchMedia("(min-width: 701px) and (min-height: 651px)").matches;
let animationTarget=null,scrollFrame=0,wheelSum=0,lastWheel=0,lastWheelMagnitude=0,wheelDirection=0,wheelConsumed=false;
function stopScroll(){if(scrollFrame)cancelAnimationFrame(scrollFrame);scrollFrame=0;animationTarget=null}
function goTo(index,smooth=true){const ids=slideIds(),i=Math.max(0,Math.min(index,ids.length-1)),target=$(ids[i]);if(!target)return;hideSearch();stopScroll();updateSlide(i);const animate=smooth&&!matchMedia("(prefers-reduced-motion: reduce)").matches;if(!desktopDeck()||!animate){target.scrollIntoView({block:"start",behavior:animate?"smooth":"instant"});return}const from=scrollY,to=from+target.getBoundingClientRect().top,distance=to-from;if(Math.abs(distance)<1)return;const duration=Math.min(860,Math.max(480,Math.abs(distance)/innerHeight*620));const start=performance.now();animationTarget=i;function tick(now){const p=Math.max(0,Math.min(1,(now-start)/duration)),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;window.scrollTo({top:from+distance*e,behavior:"instant"});if(p<1)scrollFrame=requestAnimationFrame(tick);else{window.scrollTo({top:to,behavior:"instant"});scrollFrame=0;animationTarget=null;updateSlide(i)}}scrollFrame=requestAnimationFrame(tick)}
function updateSlide(i){slideIndex=i;$("slide-position").textContent=String(i+1).padStart(2,"0")+" / "+String(slideIds().length).padStart(2,"0");$("prev-slide").disabled=i===0;$("next-slide").disabled=i===slideIds().length-1;document.querySelectorAll("#slide-rail button").forEach((b,n)=>b.setAttribute("aria-current",String(n===i)))}
$("home-button").onclick=()=>goTo(slideIds().indexOf("home"));$("explore").onclick=()=>goTo(slideIds().indexOf(decks[0].id));$("prev-slide").onclick=()=>goTo(slideIndex-1);$("next-slide").onclick=()=>goTo(slideIndex+1);
function setupRail(){const rail=$("slide-rail");rail.replaceChildren();for(const [i,id] of slideIds().entries()){const d=decks.find(d=>d.id===id);const name=d?deckTitle(d):t("home");const b=iconButton(d?d.icon:"home",name,()=>goTo(i),"rail-btn");b.dataset.label=name;rail.append(b)}updateSlide(slideIndex);slideObserver?.disconnect();slideObserver=new IntersectionObserver(entries=>{if(animationTarget!==null)return;for(const entry of entries){if(entry.isIntersecting&&entry.intersectionRatio>=.55){const index=slideIds().indexOf(entry.target.id);if(index>=0)updateSlide(index)}}},{threshold:[.55,.8]});for(const id of slideIds())if($(id))slideObserver.observe($(id))}
// A wheel burst is one gesture. A fresh acceleration or direction reversal
// may retarget an ongoing transition; decaying trackpad inertia cannot skip slides.
window.addEventListener("wheel",e=>{if(!desktopDeck()||$("detail").open||e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.target.closest?.(".search-results,.screens,dialog,.language-menu"))return;if(!e.deltaY||!e.cancelable)return;const dy=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1),dir=Math.sign(dy),mag=Math.abs(dy),now=performance.now(),gap=now-lastWheel;
 const fresh=gap>140||dir!==wheelDirection||(gap>65&&mag>=22&&mag>lastWheelMagnitude*1.65);
 if(fresh){wheelSum=0;wheelConsumed=false}
 lastWheel=now;lastWheelMagnitude=mag;wheelDirection=dir;e.preventDefault();
 if(wheelConsumed)return;wheelSum+=mag;if(wheelSum<18)return;
 wheelConsumed=true;const next=Math.max(0,Math.min(slideIndex+dir,slideIds().length-1));if(next!==slideIndex)goTo(next)
},{passive:false});
window.addEventListener("resize",()=>{if(animationTarget!==null){const next=animationTarget;stopScroll();goTo(next,false)}});
function hideSearch(){searchOpen=false;$("search-results").hidden=true;$("query").setAttribute("aria-expanded","false")}
function renderSearch(){const q=$("query").value.trim().toLowerCase();$("clear-search").hidden=!q;if(!q){hideSearch();return}const result=$("search-results");result.replaceChildren();const found=catalog.filter(p=>[p.name,p.description,p.descriptionRu,p.group,p.sub].join(" ").toLowerCase().includes(q));if(!found.length)result.append(node("p","empty",t("no")));for(const p of found){const b=projectEntry(p,"search","search-hit",$("query"));const info=node("span","search-hit-text");info.append(node("strong","",p.name),node("small","",label(p.group)));b.append(logo(p),info,icon("right"));result.append(b)}result.hidden=false;searchOpen=true;$("query").setAttribute("aria-expanded","true")}
$("query").oninput=renderSearch;$("query").onfocus=()=>{if($("query").value.trim())renderSearch()};$("query").addEventListener("keydown",e=>{if(e.key==="Escape"){hideSearch();e.stopPropagation()}if(e.key==="Enter"&&searchOpen){const first=$("search-results").querySelector("button");if(first){e.preventDefault();first.click()}}});$("clear-search").onclick=()=>{$("query").value="";renderSearch();$("query").focus()};document.addEventListener("pointerdown",e=>{if(searchOpen&&!e.target.closest(".search-wrap"))hideSearch()});
// The original developer glyph remains available for future layouts.
const featuredGroups=[
 {title:["Dev Tools","Инструменты разработчика"],slugs:["homerun","tunnel-deck"]},
 {title:["Efficiency Tools","Инструменты эффективности"],slugs:["days-of-your-life","desk-impulse","start-tab-chromium","leaf","desktopzones","opensill","youtube-transcript-mobile","music-desktop-widget","v2rayn-widget","updainium"]}
];
// Explicitly owner-approved featured link; not part of the verified public catalog.
// No private repository metadata, media, or release requests are made.
function tunnelDeckPreview(){const p={slug:"tunnel-deck",name:"Tunnel Deck",url:"https://github.com/lgg/mcp-tunnel-deck",os:["Windows"],type:"desktop"};const card=node("article","tile glass featured-private");card.dataset.project=p.slug;const a=node("a","tile-open");a.href=p.url;a.setAttribute("aria-label",p.name);const visual=node("div","tile-visual");p.icon="tunnel-deck.svg";visual.append(logo(p));const body=node("div","tile-text");body.append(node("strong","",p.name),node("p","",lang==="ru"?"Управление MCP-серверами и туннелями.":"Manage MCP servers and tunnels."));visual.append(platformList(p,true));card.classList.add("has-platforms");a.append(visual,body);card.append(a,starLink(p,true));return card}
function renderFeatured(section,content){const body=node("div","featured-groups");for(const [i,g] of featuredGroups.entries()){const group=node("section","featured-group");const heading=node("h3","featured-label",g.title[lang==="ru"?1:0]);heading.prepend(icon(i===0?"dev":"efficiency"));heading.id="featured-group-"+i;group.setAttribute("aria-labelledby",heading.id);const grid=node("div","featured-grid");const priority=["days-of-your-life","desk-impulse","updainium","start-tab-chromium","leaf","youtube-transcript-mobile","music-desktop-widget","v2rayn-widget"];const slugs=i===1?[...g.slugs].sort((a,b)=>(priority.includes(a)?priority.indexOf(a):priority.length)-(priority.includes(b)?priority.indexOf(b):priority.length)):g.slugs;for(const slug of slugs){const p=catalog.find(p=>p.slug===slug);if(p)grid.append(projectCard(p,true,false,"dev-tools"));else if(slug==="tunnel-deck")grid.append(tunnelDeckPreview())}if(grid.childElementCount){group.append(heading,grid);body.append(group)}}section.classList.add("featured-slide");content.append(body);section.append(content)}
const awesomeOrder=["awesome-vpn","awesome-keepass","awesome-genealogy","awesome-airplay","awesome-ios-sideloading"],flowOrder=["flow-launcher","flow-launcher-plugin-githubpluginmanager","flow-launcher-plugin-liquidglasspro","flow-launcher-plugin-updainium","flow-launcher-plugin-runner-reborn","flow-launcher-plugin-windowmanager","flow-launcher-plugin-windowfocus","flow-launcher-plugin-snippets","flow-launcher-plugin-clipboardplus","anyvideo-downloader-flow-plugin","flow-launcher-plugin-youtubetranscript","flow-launcher-plugin-liquidglass"];
function renderCommunityDesktop(section,content,entries){
 const body=node("div","community-groups");
 const groups=[{title:"Awesome Lists",ru:"Awesome-коллекции",slugs:awesomeOrder,awesome:true},{title:"Other",ru:"Другое",slugs:["android-power-user-toolkit","roli-revival","vim-cheat-sheet","thunderobot-ml703-driver","keepass-file-format-explained"]}];
 for(const [i,g] of groups.entries()){
  const group=node("section","community-group");const title=node("h3","featured-label",lang==="ru"?g.ru:g.title);title.prepend(icon(g.awesome?"awesome":"collections"));title.id="community-group-"+i;group.setAttribute("aria-labelledby",title.id);
  const grid=node("div",g.awesome?"community-grid awesome-grid":"community-grid resource-grid");
  for(const slug of g.slugs){const p=entries.find(p=>p.slug===slug);if(!p)continue;const card=projectCard(p,false,false,"community-collections");if(g.awesome){const name=p.name.replace(/^Awesome\s+/,"");card.querySelector(".tile-text strong").textContent=name;card.classList.add("awesome-tile");card.querySelector(".tile-open").classList.add("collection-open")}grid.append(card)}
  group.append(title,grid);body.append(group)
 }
 content.append(body);section.append(content)
}
const appsFilters=["Desktop Applications","Mobile Applications","Web Applications & Games","Browser Extensions","Developer Tools","Games"];
const appsFilterLabels={"Desktop Applications":["Desktop","Компьютер"],"Mobile Applications":["Mobile","Мобильные"],"Web Applications & Games":["Web","Веб"],"Browser Extensions":["Browser Extensions","Расширения браузера"],"Developer Tools":["Developer Tools","Инструменты разработчика"],"Games":["Games","Игры"]};
const gameSlugs=new Set(["shashki-game","accelerometer-mobile-race-game"]);
function appsWidgetEntries(filter="all"){
 const featured=new Set(featuredGroups.flatMap(g=>g.slugs));
 const apps=catalog.filter(p=>p.group==="Apps & Widgets");
 const featuredEntries=i=>featuredGroups[i].slugs.map(slug=>catalog.find(p=>p.slug===slug)||(slug==="tunnel-deck"?{slug}:null)).filter(Boolean);
 if(filter==="all")return apps.filter(p=>!featured.has(p.slug));
 if(filter==="Developer Tools"){
  const extra=["updainium","desk-impulse","opensill"].map(slug=>apps.find(p=>p.slug===slug)).filter(Boolean);
  return [...new Map([...featuredEntries(0),...apps.filter(p=>p.sub==="Developer Tools"),...extra].map(p=>[p.slug,p])).values()];
 }
 if(filter==="Games")return apps.filter(p=>gameSlugs.has(p.slug));
 // Cross-list apps by tab without duplicating catalog records.
 const mobileExtras=new Set(["leaf","days-of-your-life","toolbox"]);
 const selected=apps.filter(p=>(p.sub===filter||(filter==="Mobile Applications"&&mobileExtras.has(p.slug))||(filter==="Web Applications & Games"&&p.slug==="leaf"))&&!gameSlugs.has(p.slug));
 const order=filter==="Desktop Applications"?["desk-impulse","updainium","desktopzones","opensill","music-desktop-widget","v2rayn-widget","leaf"]:filter==="Mobile Applications"?["youtube-transcript-mobile","days-of-your-life","toolbox","leaf"]:filter==="Web Applications & Games"?["days-of-your-life"]:[];
 const rank=p=>order.includes(p.slug)?order.indexOf(p.slug):order.length;
 return selected.sort((a,b)=>filter==="Web Applications & Games"&&(a.slug==="leaf"||b.slug==="leaf")?Number(a.slug==="leaf")-Number(b.slug==="leaf"):rank(a)-rank(b))
}
function appsWidgetCard(p){return p.slug==="tunnel-deck"?tunnelDeckPreview():projectCard(p,featuredGroups.some(g=>g.slugs.includes(p.slug)),false,"apps-widgets")}
const recommendationOrder={
"VPN":["happ","incy","onexray","v2rayn","wasl-bot","wings-v","shadowrocket","rknhardering"],
"Windows":["updainium","desk-impulse","homerun","tabear","pastebar","spacedesk","rustdesk","sylphyhornex","sylphyhornplus","pecofence","flow-launcher","wox","flameshot","vuoom","localsend","browseros-neo","pdf4qt","syncthing","rainmeter","msstoredownloader"],
"macOS":["updainium","desktopzones","flameshot","vuoom","browseros-neo","rustdesk","pastebar","tabear","wox","syncthing","synctrain","localsend","spacedesk","homerun"],
"Voice":["handy","openwhispr","meetily","buzz","vibe"],
"Media":["airsend","centuryplay","cider","music-desktop-widget","ytmdesktop","pear-desktop","webtorrent-desktop","vlc"],
"iOS Sideloading":["livecontainer","altserver","sidestore","altkeeper","youtube-transcript-mobile","uyouenhanced","maxtube","maxmusic"],
"Android":["obtainium","chronotif","fermata-auto","aaad","magicdesk","mirror-android","extend-android","moonlight","key-mapper","syncthing-fork","snapcrop","activity-launcher"],
"Android Dev":["termux","termux-launcher","scrcpy","ashell-you","shizuku","install-with-options","canta"]};
function recommendationEntries(filter){return (recommendationOrder[filter]||[]).map(slug=>catalog.find(p=>p.slug===slug)).filter(Boolean)}
function renderContact(d){
 const ru=lang==="ru";
 const section=node("section","slide contact-slide");
 section.id=d.id;section.setAttribute("aria-labelledby","contact-title");
 const content=node("div","contact-content");
 const mark=node("div","contact-mark");mark.append(icon("contact"));
 const heading=node("h2","contact-title",ru?"Давайте создадим что-нибудь полезное":"Let’s build something useful");heading.id="contact-title";
 const feedback=node("p","contact-copy",ru?"Есть предложения по существующему проекту? Откройте issue в его репозитории.":"Have suggestions for an existing project? Open an issue in its repository.");
 const work=node("p","contact-copy",ru?"Заказная разработка, open-source проекты или другие вопросы — свяжитесь со мной в Telegram.":"For custom development, open-source projects or any other questions, reach out on Telegram.");
 const actions=node("div","hero-actions contact-actions");
 const tg=anchor("","https://t.me/f_contact_bot","primary");const telegramMark=document.createElementNS("http://www.w3.org/2000/svg","svg");telegramMark.setAttribute("viewBox","0 0 24 24");telegramMark.setAttribute("class","telegram-brand-mark");telegramMark.setAttribute("aria-hidden","true");telegramMark.setAttribute("focusable","false");telegramMark.innerHTML='<path fill="currentColor" d="M22.22 2.45 1.56 10.42c-1.41.57-1.4 1.36-.26 1.71l5.3 1.65 2.04 6.26c.25.68.13.95.84.95.55 0 .8-.25 1.1-.55l2.54-2.47 5.29 3.91c.98.54 1.69.26 1.94-.91L23.86 4.4c.37-1.43-.55-2.08-1.64-1.95ZM7.43 13.4l12.47-7.87c.62-.37 1.18-.17.71.25L10.32 15.1l-.4 4.28-2.49-5.98Z" fill-rule="evenodd"/>';tg.append(icon("telegram"),telegramMark,node("span","",ru?"Связаться в Telegram":"Contact me on Telegram"));
 const gh=anchor("","https://github.com/lgg","secondary follow");gh.append(icon("github"),node("span","",t("follow")));
 actions.append(tg,gh);content.append(mark,heading,feedback,work,actions);section.append(content);return section
}
function render(){const nav=$("categories"),root=$("sections");nav.replaceChildren();root.replaceChildren();for(const [i,d] of decks.entries()){const entries=d.id==="apps-widgets"?appsWidgetEntries():catalog.filter(p=>d.groups.includes(p.group));if(d.id==="flow-plugins"){const launcher=catalog.find(p=>p.slug==="flow-launcher");if(launcher)entries.push(launcher);entries.sort((a,b)=>flowOrder.indexOf(a.slug)-flowOrder.indexOf(b.slug))}const navButton=button("",()=>goTo(slideIds().indexOf(d.id)),"category-btn");const categoryIcon=node("span","category-icon");categoryIcon.append(icon(d.icon));navButton.append(categoryIcon,node("span","category-label",deckTitle(d)),icon("right"));nav.append(navButton);if(d.contact){root.append(renderContact(d));continue}const section=node("section","slide catalog-slide");section.id=d.id;section.setAttribute("aria-labelledby",d.id+"-title");const content=node("div","slide-content");section.dataset.deck=d.icon;const head=node("header","section-head");const title=node("h2","",deckTitle(d));title.id=d.id+"-title";head.append(node("div","section-icon"),title);head.firstChild.append(icon(d.icon));content.append(head);if(d.featured){renderFeatured(section,content);root.append(section);continue}if(d.id==="community-collections"&&!matchMedia("(max-width: 700px)").matches){renderCommunityDesktop(section,content,entries);root.append(section);continue}const body=node("div","slide-projects");const grid=node("div","tiles");const pager=node("div","pager");const isRecommendations=d.id==="forks-recommendations";const isApps=d.id==="apps-widgets";const subgroups=d.id==="flow-plugins"?[]:isRecommendations?Object.keys(recommendationOrder):isApps?appsFilters:[...new Set(entries.map(p=>p.sub).filter(Boolean))];let state=pageState.get(d.id)||{filter:isRecommendations?"VPN":isApps?appsFilters[0]:"all",page:0};if(isApps&&!subgroups.includes(state.filter)){state.filter=appsFilters[0];state.page=0}if(isRecommendations&&!subgroups.includes(state.filter)){state.filter="VPN";state.page=0}if(d.id==="flow-plugins"&&state.filter!=="all"){state.filter="all";state.page=0}pageState.set(d.id,state);const tabs=node("div","subgroups");if(subgroups.length){for(const sub of (isRecommendations||isApps?subgroups:["all",...subgroups])){const tab=button(sub==="all"?t("all"):isApps?appsFilterLabels[sub][lang==="ru"?1:0]:label(sub),()=>{state.filter=sub;state.page=0;draw()},"subgroup-btn");tab.dataset.filter=sub;tabs.append(tab)}body.append(tabs)}body.append(grid,pager);content.append(body);section.append(content);root.append(section);
function draw(){const selected=isApps?appsWidgetEntries(state.filter):isRecommendations?recommendationEntries(state.filter):entries.filter(p=>state.filter==="all"||p.sub===state.filter);const perPage=matchMedia("(max-width: 700px)").matches?3:isRecommendations?Math.max(1,selected.length):d.id==="flow-plugins"&&innerWidth<=1050?9:Math.max(1,selected.length);const pages=Math.max(1,Math.ceil(selected.length/perPage));state.page=Math.max(0,Math.min(state.page,pages-1));grid.replaceChildren();grid.dataset.count=String(Math.min(perPage,selected.length-state.page*perPage));grid.dataset.capacity=String(entries.length);grid.dataset.filter=state.filter;for(const p of selected.slice(state.page*perPage,(state.page+1)*perPage))grid.append(isApps?appsWidgetCard(p):projectCard(p,isRecommendations&&featuredGroups.some(g=>g.slugs.includes(p.slug)),d.id==="flow-plugins",d.id));if(isRecommendations&&!selected.length){const empty=node("div","recommendations-empty");empty.append(icon("collections"),node("p","",lang==="ru"?"В этой категории пока нет рекомендаций.":"No recommendations in this category yet."));grid.append(empty)}for(const b of tabs.children)b.setAttribute("aria-pressed",String(b.dataset.filter===state.filter));pager.replaceChildren();pager.hidden=pages<=1;if(pages>1){const prev=iconButton("left",t("prevPage"),()=>{state.page--;draw();pager.querySelector("button:not(:disabled)")?.focus({preventScroll:true})},"icon-btn glass");const next=iconButton("right",t("nextPage"),()=>{state.page++;draw();(pager.querySelector("button:last-child:not(:disabled)")||pager.querySelector("button:not(:disabled)"))?.focus({preventScroll:true})},"icon-btn glass");prev.disabled=state.page===0;next.disabled=state.page>=pages-1;pager.append(prev,node("span","page-counter",String(state.page+1)+" / "+String(pages)),next)}}
draw()}setupRail();renderSearch()}
const layoutMode=()=>innerWidth<=700?0:innerWidth<=1050?1:2;let lastLayoutMode=layoutMode();function onLayoutChange(){const mode=layoutMode();if(mode===lastLayoutMode)return;lastLayoutMode=mode;if(catalog.length){const prior=slideIndex;render();goTo(prior,false)}}window.addEventListener("resize",onLayoutChange,{passive:true});for(const query of ["(max-width: 700px)","(max-width: 1050px)"])matchMedia(query).addEventListener("change",onLayoutChange);
document.addEventListener("keydown",e=>{if($("detail").open||e.altKey||e.ctrlKey||e.metaKey||e.target.closest("input,textarea,button,a,[contenteditable]"))return;if(e.key==="PageDown"||e.key==="PageUp"){e.preventDefault();goTo(slideIndex+(e.key==="PageDown"?1:-1))}});
function detect(){const ua=navigator.userAgent||"";if(/Android/i.test(ua))return"Android";if(/iPad|iPhone|iPod/i.test(ua)||/Mac/i.test(navigator.platform)&&navigator.maxTouchPoints>1)return"iOS";if(/Windows/i.test(ua))return"Windows";if(/Mac/i.test(ua))return"macOS";if(/Linux/i.test(ua))return"Linux";return"Web"}
function panel(title,description){const el=node("section","panel");el.append(node("h2","",title));if(description)el.append(node("p","",description));return el}
const repoUrl=p=>"https://github.com/"+p.repo;
function assetMatches(name,os){if(/sha256|checksum|\.sig$|\.blockmap$|\.json$|\.txt$|\.msi\.zip$|\.asc$/i.test(name))return false;switch(os){case"Windows":return /\.(exe|msi|msix)$/i.test(name)||/(?:win(?:dows)?[-_.]|portable.*(?:x64|x86)|(?:x64|x86).*portable).*\.zip$/i.test(name);case"macOS":return /\.(dmg|pkg)$/i.test(name)||/(macos|darwin|osx|mac[-_.]).*\.zip$/i.test(name);case"Linux":return /\.(appimage|deb|rpm)$/i.test(name)||/linux.*\.(zip|tar\.gz)$/i.test(name);case"Android":return /\.apk$/i.test(name);case"iOS":return /\.ipa$/i.test(name);default:return false}}
async function releaseData(repo){if(!releases.has(repo))releases.set(repo,fetch("https://api.github.com/repos/"+repo+"/releases?per_page=20",{credentials:"omit",headers:{Accept:"application/vnd.github+json"}}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(r=>{if(!Array.isArray(r))throw Error();return r}).catch(()=>null));return releases.get(repo)}
async function populateDownloads(p,os,el,request){const data=await releaseData(p.repo);if(request!==token||!el.isConnected)return;el.replaceChildren(node("h2","",t("release")));if(!data){el.append(node("p","",t("fallback")),anchor(t("downloads"),repoUrl(p)+"/releases"));return}const valid=r=>!r.draft&&Array.isArray(r.assets)&&r.assets.some(a=>assetMatches(a.name,os));const hit=data.find(r=>!r.prerelease&&valid(r))||data.find(valid);if(!hit){el.append(node("p","",t("noasset")),anchor(t("downloads"),repoUrl(p)+"/releases"));return}el.append(node("p","",hit.tag_name+(hit.prerelease?" · "+t("preview"):"")));for(const a of hit.assets.filter(a=>assetMatches(a.name,os))){if(typeof a.browser_download_url==="string"&&a.browser_download_url.toLowerCase().startsWith((repoUrl(p)+"/releases/download/").toLowerCase()))el.append(anchor(a.name,a.browser_download_url,"primary"))}el.append(anchor(t("downloads"),repoUrl(p)+"/releases"))}
const collectionCalls={
"awesome-keepass":["Find the right KeePass app, plugin or integration for your password workflow.","Найдите приложение KeePass, плагин или интеграцию для удобного управления паролями."],
"awesome-airplay":["Discover ways to play, receive and stream media with AirPlay.","Откройте новые способы воспроизводить и передавать медиа через AirPlay."],
"awesome-ios-sideloading":["Explore tools and resources for installing apps outside the App Store.","Найдите инструменты и материалы для установки приложений вне App Store."],
"awesome-vpn":["Discover VPN clients, servers and tools that fit your own setup.","Найдите VPN-клиенты, серверы и инструменты под свой сценарий."],
"awesome-genealogy":["Find useful tools for researching, organizing and preserving your family history.","Найдите инструменты для изучения, систематизации и сохранения семейной истории."],
"android-power-user-toolkit":["Explore an organized online catalog of advanced Android tools and resources.","Изучите онлайн-каталог продвинутых Android-инструментов и ресурсов."],
"roli-revival":["Connect with the community preserving and improving the ROLI ecosystem.","Присоединяйтесь к сообществу, которое сохраняет и развивает экосистему ROLI."]
};
function resourceAction(p){if(p.slug==="wasl-bot")return {url:p.url,label:lang==="ru"?"Открыть Telegram-бот":"Open Telegram bot"};if(p.group.includes("Forks")&&p.repo)return {url:repoUrl(p),label:t("viewRepo")};if(!p.url.includes("github.com")&&!p.url.includes("gist.github.com"))return {url:p.url,label:t("visit")};const web=p.links.find(l=>l.url.includes("github.io"));if(p.slug==="android-power-user-toolkit"&&web)return {url:web.url,label:t("online")};if(p.slug==="roli-revival"){const community=p.links.find(l=>l.label==="Community");if(community)return {url:community.url,label:t("community")}}if(p.group==="Curated Collections")return {url:p.url,label:t("browse")};if(web)return {url:web.url,label:t("visit")};if(p.group==="Gists & Articles")return {url:p.url,label:t("read")};return {url:p.url,label:t("viewRepo")}}
// Stable asset names use GitHub's latest/download alias. Versioned names are resolved
// from the latest stable release, with a verified release snapshot as an offline fallback.
const flowZipAssets={
 "flow-launcher-plugin-githubpluginmanager":"Flow.Launcher.Plugin.GitHubPluginManager.zip",
 "flow-launcher-plugin-updainium":"Flow.Launcher.Plugin.Updainium.zip",
 "flow-launcher-plugin-runner-reborn":"Flow.Launcher.Plugin.Runner.Reborn.zip",
 "anyvideo-downloader-flow-plugin":"AnyVideo-Downloader-Flow-Plugin.zip",
 "flow-launcher-plugin-liquidglasspro":"Flow.Launcher.Plugin.LiquidGlassPro.zip",
 "flow-launcher-plugin-liquidglass":"Flow.Launcher.Plugin.LiquidGlass.zip",
 "flow-launcher-plugin-youtubetranscript":"Flow.Launcher.Plugin.YouTubeTranscript.zip",
 "flow-launcher-plugin-windowfocus":"Flow.Launcher.Plugin.WindowFocus.zip",
 "flow-launcher-plugin-snippets":"Snippets.zip"
};
const flowVersionedZips={
 "flow-launcher-plugin-windowmanager":{prefix:"Window.Manager-",tag:"v2.1.1",name:"Window.Manager-2.1.1.zip"},
 "flow-launcher-plugin-clipboardplus":{prefix:"Clipboard+-",tag:"v3.1.5",name:"Clipboard+-3.1.5.zip"}
};
function flowDownloadAction(label,url,glyph){
 const a=anchor(label,url,"secondary",glyph),mark=a.querySelector("svg");
 if(mark)a.prepend(mark);
 return flowGlassAction(a);
}
function renderFlowInstall(p,root,request){
 const ru=lang==="ru",base=repoUrl(p),ownManager=p.slug==="flow-launcher-plugin-githubpluginmanager";
 const first=panel(ru?"Установка через Flow Launcher Plugin Manager":"Installation with Flow Launcher Plugin Manager",ru?"Выполните команду в Flow Launcher.":"Run this command in Flow Launcher.");
 const command=node("div","flow-install-command");
 first.append(command);
 const second=panel(ru?"Установка через GitHub Plugin Manager":"Installation with GitHub Plugin Manager",ownManager?(ru?"Если менеджер уже установлен, выполните команду для самообновления. Для первой установки используйте команду выше или установите ZIP вручную.":"If the manager is already installed, run the self-update command. For first-time installation, use the command above or install the ZIP manually."):(ru?"Выполните команду в установленном GitHub Plugin Manager.":"Run the command using your installed GitHub Plugin Manager."));
 second.append(copyline(ownManager?"ghpm self":"ghpm install "+p.repo));
 const third=panel(t("manual"),ru?"Скачайте ZIP плагина и установите его через pm install с путём к файлу.":"Download the plugin ZIP and install it with pm install followed by the local file path.");
 const actions=node("div","flow-manual-actions"),zip=flowDownloadAction(ru?"Скачать ZIP":"Download ZIP","#","download");
 actions.append(flowDownloadAction("GitHub Releases",base+"/releases","github"),zip);third.append(actions);
 for(const box of [first,second,third])box.classList.add("flow-install-panel");
 root.append(first,second,third);
 const setZip=(url,offline=false)=>{
  if(request!==token||!command.isConnected)return;
  command.replaceChildren(copyline("pm install "+url));zip.href=url;
  zip.removeAttribute("aria-disabled");zip.removeAttribute("tabindex");
  third.querySelector(".flow-zip-status")?.remove();
  if(offline)third.append(node("p","flow-zip-status",ru?"Последний проверенный ZIP; актуальность релиза не удалось проверить.":"Last verified ZIP; could not check for a newer release."));
 };
 const stableName=flowZipAssets[p.slug],versioned=flowVersionedZips[p.slug];
 if(stableName){setZip(base+"/releases/latest/download/"+encodeURIComponent(stableName));return}
 if(versioned){
  zip.setAttribute("aria-disabled","true");zip.tabIndex=-1;zip.removeAttribute("href");
  command.append(node("p","",ru?"Проверяем последний релиз…":"Checking latest release…"));
  releaseData(p.repo).then(data=>{
   if(request!==token||!command.isConnected)return;
   const hit=data?.find(r=>!r.draft&&!r.prerelease);
   const asset=hit?.assets?.find(a=>a.name.startsWith(versioned.prefix)&&a.name.toLowerCase().endsWith(".zip")&&a.browser_download_url?.toLowerCase().startsWith((base+"/releases/download/").toLowerCase()));
   if(asset){setZip(asset.browser_download_url);return}
   setZip(base+"/releases/download/"+versioned.tag+"/"+encodeURIComponent(versioned.name),true);
  });return
 }
 command.append(node("p","",ru?"Откройте релизы для выбора ZIP.":"Open releases to select a ZIP."));zip.remove();
}
// Convex rounded-rectangle lens: inward sampling along the bevel, neutral center.
function flowLensVector(x,y,w,h,r,bevel){
 const ax=x-w/2,ay=y-h/2,qx=Math.abs(ax)-(w/2-r),qy=Math.abs(ay)-(h/2-r);
 const ox=Math.max(qx,0),oy=Math.max(qy,0),length=Math.hypot(ox,oy);
 const distance=r-length-Math.min(Math.max(qx,qy),0);
 if(distance<0||distance>=bevel)return [0,0];
 let nx=0,ny=0;
 if(length>0){nx=ox/length*Math.sign(ax);ny=oy/length*Math.sign(ay)}
 else if(qx>=qy)nx=Math.sign(ax);else ny=Math.sign(ay);
 const t=distance/bevel,amount=16*Math.sin(Math.PI*t)*Math.pow(1-t,.55);
 return [-nx*amount,-ny*amount];
}
const flowLensSupported=/(?:Chrome|Chromium|Edg)\//.test(navigator.userAgent)&&!/(?:Firefox|FxiOS|CriOS|EdgiOS)\//.test(navigator.userAgent)&&CSS.supports("backdrop-filter",'url("#flow-lens-probe")');
const flowLensNs="http://www.w3.org/2000/svg";
const flowLensCache=new Map(),flowLensCacheLimit=12;
let flowLensObserver=null,flowLensFrame=0,flowLensTimer=0,flowLensPanels=[],flowLensReadyAt=0,flowLensSerial=0;
const flowLensReduced=matchMedia("(prefers-reduced-transparency: reduce)");
function clearFlowLenses(){
 if(flowLensObserver)flowLensObserver.disconnect();flowLensObserver=null;
 if(flowLensFrame)cancelAnimationFrame(flowLensFrame);flowLensFrame=0;
 if(flowLensTimer)clearTimeout(flowLensTimer);flowLensTimer=0;
 for(const p of flowLensPanels){p.style.removeProperty("--flow-lens");p.classList.remove("flow-refractive","flow-optics-pending");delete p.dataset.lensSize}
 flowLensPanels=[];flowLensReadyAt=0;
 // Keep the bounded cache across dialog openings. Active filters are never evicted.
}
function flowLensPixels(data,pw,ph,w,h,r,bevel){
 const pixels=new Uint32Array(data.buffer,data.byteOffset,pw*ph);
 const little=new Uint8Array(new Uint32Array([1]).buffer)[0]===1;
 const pack=(dx,dy)=>{
  const red=Math.round(255*(.5+dx/40)),green=Math.round(255*(.5+dy/40));
  return little?(0xff000000|(128<<16)|(green<<8)|red):((red<<24)|(green<<16)|(128<<8)|255);
 };
 const margin=Math.max(r,bevel),edge=Math.min(pw,Math.ceil(margin*pw/w));
 const sample=(ix,y)=>{const [dx,dy]=flowLensVector((ix+.5)*w/pw,y,w,h,r,bevel);return pack(dx,dy)};
 const middle=new Uint32Array(pw);middle.fill(pack(0,0));
 for(let ix=0;ix<edge;ix++)middle[ix]=sample(ix,h/2);
 for(let ix=Math.max(edge,pw-edge);ix<pw;ix++)middle[ix]=sample(ix,h/2);
 for(let iy=0;iy<ph;iy++){
  const y=(iy+.5)*h/ph,offset=iy*pw;
  if(y>=margin&&y<=h-margin){pixels.set(middle,offset);continue}
  const [dx,dy]=flowLensVector(w/2,y,w,h,r,bevel);
  pixels.fill(pack(dx,dy),offset,offset+pw);
  for(let ix=0;ix<edge;ix++)pixels[offset+ix]=sample(ix,y);
  for(let ix=Math.max(edge,pw-edge);ix<pw;ix++)pixels[offset+ix]=sample(ix,y);
 }
}
function flowLensFilter(key,w,h,r,bevel){
 const hit=flowLensCache.get(key);
 if(hit){flowLensCache.delete(key);flowLensCache.set(key,hit);return hit}
 const canvas=document.createElement("canvas");
 canvas.width=Math.max(2,Math.ceil(w/2));canvas.height=Math.max(2,Math.ceil(h/2));
 const ctx=canvas.getContext("2d");if(!ctx)return null;
 const data=ctx.createImageData(canvas.width,canvas.height);
 flowLensPixels(data.data,canvas.width,canvas.height,w,h,r,bevel);
 ctx.putImageData(data,0,0);const url=canvas.toDataURL("image/png");
 const id="flow-panel-lens-"+(++flowLensSerial),filter=document.createElementNS(flowLensNs,"filter");
 for(const [k,v] of Object.entries({id,filterUnits:"userSpaceOnUse",primitiveUnits:"userSpaceOnUse",x:0,y:0,width:w,height:h,"color-interpolation-filters":"sRGB"}))filter.setAttribute(k,v);
 const map=document.createElementNS(flowLensNs,"feImage");for(const [k,v] of Object.entries({href:url,x:0,y:0,width:w,height:h,preserveAspectRatio:"none",result:"bevel"}))map.setAttribute(k,v);
 const bend=document.createElementNS(flowLensNs,"feDisplacementMap");for(const [k,v] of Object.entries({in:"SourceGraphic",in2:"bevel",scale:40,xChannelSelector:"R",yChannelSelector:"G"}))bend.setAttribute(k,v);
 filter.append(map,bend);$("flow-optics-defs").append(filter);
 const entry={id,filter};flowLensCache.set(key,entry);return entry;
}
function trimFlowLenses(){
 const active=new Set(flowLensPanels.map(p=>p.dataset.lensSize));
 for(const [key,entry] of flowLensCache){
  if(flowLensCache.size<=flowLensCacheLimit)break;
  if(!active.has(key)){entry.filter.remove();flowLensCache.delete(key)}
 }
}
function updateFlowLenses(){
 flowLensFrame=0;
 if(!glassDesktopDetail()||!$("detail").open||flowLensReduced.matches)return;
 // Read all geometry before writing filters to avoid layout thrashing.
 const sizes=flowLensPanels.map(p=>({p,w:Math.round(p.clientWidth),h:Math.round(p.clientHeight),r:Math.max(1,parseFloat(getComputedStyle(p).borderTopLeftRadius)||22)}));
 for(const {p,w,h,r} of sizes){
  if(w<2||h<2)continue;
  const radius=Math.min(r,w/2,h/2),bevel=Math.min(30,w/3,h/3),key=[w,h,radius,bevel].join(":");
  if(p.dataset.lensSize===key&&p.classList.contains("flow-refractive"))continue;
  const entry=flowLensFilter(key,w,h,radius,bevel);if(!entry){p.classList.remove("flow-optics-pending");continue}
  p.style.setProperty("--flow-lens",'url("#'+entry.id+'")');p.classList.add("flow-refractive");p.classList.remove("flow-optics-pending");p.dataset.lensSize=key;
 }
 trimFlowLenses();
}
function scheduleFlowLenses(delay=0){
 if(flowLensTimer)clearTimeout(flowLensTimer);
 if(flowLensFrame)cancelAnimationFrame(flowLensFrame);flowLensFrame=0;
 const wait=Math.max(delay,flowLensReadyAt-performance.now(),0);
 flowLensTimer=setTimeout(()=>{flowLensTimer=0;flowLensFrame=requestAnimationFrame(updateFlowLenses)},wait);
}
function initFlowLenses(){
 clearFlowLenses();if(!flowLensSupported||!glassDesktopDetail()||flowLensReduced.matches||typeof ResizeObserver==="undefined")return;
 flowLensPanels=[...$("detail-body").querySelectorAll(".flow-install-panel")];if(!flowLensPanels.length)return;
 // Never build/attach a heavy displacement filter during the entrance transition.
 flowLensReadyAt=performance.now()+(matchMedia("(prefers-reduced-motion: reduce)").matches?0:190);
 for(const p of flowLensPanels)p.classList.add("flow-optics-pending");
 flowLensObserver=new ResizeObserver(entries=>{
  let changed=false;
  for(const {target:p} of entries){
   const key=p.dataset.lensSize;
   if(!key){changed=true;continue}
   const [w,h]=key.split(":").map(Number);
   if(w!==p.clientWidth||h!==p.clientHeight){
    p.classList.remove("flow-refractive");p.classList.add("flow-optics-pending");p.style.removeProperty("--flow-lens");delete p.dataset.lensSize;changed=true;
   }
  }
  if(changed)scheduleFlowLenses(performance.now()<flowLensReadyAt?0:70);
 });
 for(const p of flowLensPanels)flowLensObserver.observe(p);scheduleFlowLenses();
}
flowLensReduced.addEventListener("change",()=>{if($("detail").open&&glassDesktopDetail())initFlowLenses()});
function flowLauncherWebsite(p){
 const link=p.links.find(l=>l.label==="Website");if(!link)return null;
 const a=flowDownloadAction(lang==="ru"?"Веб-сайт":"Website",link.url,"web");
 a.classList.add("flow-website-action");
 return a;
}
function flowUpdainiumAction(label,url,glyph){
 const a=flowDownloadAction(label,url,glyph==="install"?"external":"download");
 a.classList.add("flow-updainium-action",glyph==="install"?"flow-updainium-install":"flow-updainium-get");
 const project=catalog.find(p=>p.slug==="updainium"),mark=a.querySelector("svg");
 if(mark){
  const badge=node("span","flow-updainium-mark");
  badge.setAttribute("aria-hidden","true");
  const symbol=document.createElementNS("http://www.w3.org/2000/svg","svg");
  symbol.setAttribute("viewBox","0 0 24 24");symbol.setAttribute("fill","none");symbol.setAttribute("stroke","currentColor");symbol.setAttribute("stroke-width","1.9");symbol.setAttribute("stroke-linecap","round");symbol.setAttribute("stroke-linejoin","round");symbol.setAttribute("class","flow-updainium-symbol");
  symbol.innerHTML=glyph==="install"?'<rect x="3" y="4" width="18" height="13" rx="2.5"/><path d="M8 21h8m-4-4v4m-4-11 3 3 5-6"/>':'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>';
  mark.replaceWith(badge);
  if(project?.icon){
   const image=node("img");image.alt="";image.decoding="async";image.src=project.icon;
   image.onload=()=>badge.classList.add("has-image");
   image.onerror=()=>image.remove();
   badge.append(image);
  }
  badge.append(symbol);
  if(recommendationDesktopDetail())recommendationIconGlow(symbol);
 }
 return a;
}
function renderFlowLauncherInstall(p,root){
 const ru=lang==="ru",base=repoUrl(p);
 const system=panel(ru?"Установка в систему":"Install on the system");
 const systemActions=node("div","flow-manual-actions");
 systemActions.append(flowDownloadAction("GitHub Releases",base+"/releases","github"),flowDownloadAction(ru?"Скачать setup.exe":"Load setup.exe",base+"/releases/latest/download/Flow-Launcher-Setup.exe","download"));
 system.append(systemActions);
 const manager=panel(t("manager"),t("managerText")),managerActions=node("div","flow-manual-actions");
 managerActions.append(flowUpdainiumAction(ru?"Установить через Updainium":"Install via Updainium","updainium://action/add?url="+encodeURIComponent(base),"install"),flowUpdainiumAction(ru?"Получить Updainium":"Get Updainium","https://github.com/lgg/Updainium","download"));
 manager.append(copyline(base),managerActions);
 for(const section of [system,manager])section.classList.add("flow-install-panel","flow-launcher-install");
 root.append(system,manager);
}
function glassDeck(id){return id==="flow-plugins"||id==="forks-recommendations"}
function glassDesktopDetail(){return glassDeck($("detail").dataset.deck)&&matchMedia("(min-width: 701px)").matches}
function recommendationDesktopDetail(){return $("detail").dataset.deck==="forks-recommendations"&&glassDesktopDetail()}
const recommendationDesktopOS=new Set(["Windows","macOS","Linux"]);
const recommendationOfficialDistribution=new Set(["vlc","cider","spacedesk","shadowrocket","wasl-bot","happ","altserver"]);
const recommendationFocusedGroups=new Set(["Android Dev","Android","iOS Sideloading"]);
function recommendationCategory(p,preferred){
 const matches=Object.keys(recommendationOrder).filter(group=>recommendationOrder[group].includes(p.slug));
 return matches.includes(preferred)?preferred:matches[0]||"";
}
function recommendationPlatform(p){
 const os=p.os||[],system=detect(),group=$("detail").dataset.recommendationCategory;
 const preferred=group==="Android"||group==="Android Dev"?"Android":group==="iOS Sideloading"?"iOS":group;
 if(p.slug==="altserver"&&group==="iOS Sideloading")return recommendationDesktopOS.has(system)&&os.includes(system)?system:"Windows";
 return os.includes(preferred)?preferred:os.includes(system)?system:os[0]||"";
}
function recommendationWebsite(p){
 return (p.links||[]).find(l=>l.label==="Website"||l.label==="Quick Install")||(!p.repo?{url:p.url,label:"Website"}:null);
}
function recommendationOfficial(p,os){return recommendationOfficialDistribution.has(p.slug)||!p.repo||os==="Web"}
function recommendationHeader(p,actions){
 const site=recommendationWebsite(p);
 if(p.repo&&site&&!recommendationOfficial(p,platform)&&site.label!=="Quick Install"){
  actions.append(recommendationLink(lang==="ru"?"Веб-сайт":"Website",site.url,"web"));
 }
}
function recommendationPanel(title,description){
 const box=panel(title,description);box.classList.add("flow-install-panel");return box;
}
function recommendationActions(box,items){
 const row=node("div","flow-manual-actions");for(const item of items)row.append(item);box.append(row);return row;
}
function recommendationLink(label,url,glyph="external"){
 const a=flowDownloadAction(label,url,glyph);
 if(glyph==="web")a.classList.add("flow-website-action");
 if(glyph==="download")a.classList.add("recommendation-download");
 if(glyph==="install")a.classList.add("recommendation-install");
 recommendationIconGlow(a.querySelector("svg"));
 return a;
}
function recommendationAsset(p,a,os){
 return typeof a.name==="string"&&typeof a.browser_download_url==="string"&&a.browser_download_url.toLowerCase().startsWith((repoUrl(p)+"/releases/download/").toLowerCase())&&assetMatches(a.name,os);
}
function recommendationAssetLabel(a,os,ru){
 const name=a.name,format=(name.match(/\.(tar\.gz|appimage|apk|ipa|exe|msi|msix|dmg|pkg|deb|rpm|zip)$/i)?.[1]||"file").toUpperCase();
 const arch=/universal|all[-_.]?arch|fat/i.test(name)?"Universal":/arm64|aarch64|arm64-v8a/i.test(name)?"ARM64":/armeabi-v7a|armv7|armhf/i.test(name)?"ARMv7":/x86[-_]?64|x64|amd64/i.test(name)?"x64":/\bx86\b|i[3-6]86|win32/i.test(name)?"x86":"";
 const variant=/portable/i.test(name)?(ru?"Портативная":"Portable"):/setup|installer/i.test(name)?(ru?"Установщик":"Installer"):"";
 return (ru?"Скачать ":"Download ")+format+([arch,variant].filter(Boolean).length?" · "+[arch,variant].filter(Boolean).join(" · "):"");
}
function recommendationDownloadLinks(p,assets,os,ru){
 const labels=assets.map(a=>recommendationAssetLabel(a,os,ru)),seen=new Map();
 return assets.map((a,i)=>{
  const label=labels[i],duplicates=labels.filter(l=>l===label).length;
  const n=(seen.get(label)||0)+1;seen.set(label,n);
  const suffix=duplicates>1?" · "+(ru?"Вариант ":"Variant ")+n:"";
  const link=recommendationLink(label+suffix,a.browser_download_url,"download");link.title=a.name;link.setAttribute("aria-label",label+suffix+" — "+a.name);return link;
 });
}
function recommendationManager(p,base,os,ru){
 if(!base)return null;
 if(os==="Android"&&p.slug!=="obtainium"){
  const box=recommendationPanel("Obtainium",ru?"Добавьте приложение в установленный Obtainium или скопируйте адрес источника.":"Add this app to your installed Obtainium or copy its source URL.");
  box.append(copyline(base));
  recommendationActions(box,[recommendationLink(ru?"Установить через Obtainium":"Install in Obtainium","obtainium://add?url="+encodeURIComponent(base),"install"),recommendationLink(ru?"Получить Obtainium":"Get Obtainium","https://obtainium.imranr.dev/","download")]);return box;
 }
 if(recommendationDesktopOS.has(os)&&p.slug!=="updainium"&&p.slug!=="altkeeper"){
  const box=recommendationPanel(t("manager"),t("managerText"));box.append(copyline(base));
  recommendationActions(box,[flowUpdainiumAction(ru?"Установить через Updainium":"Install via Updainium","updainium://action/add?url="+encodeURIComponent(base),"install"),flowUpdainiumAction(ru?"Получить Updainium":"Get Updainium","https://github.com/lgg/Updainium","download")]);return box;
 }
 if(os==="iOS"){
  const box=recommendationPanel(ru?"Сайдлоудинг":"Sideloading",ru?"IPA нужно подписать совместимым инструментом. Откройте руководство или установите через уже настроенный менеджер.":"Sign the IPA with a compatible tool. Open the guide or use an already configured manager.");
  const row=recommendationActions(box,[recommendationLink(ru?"Получить AltStore":"Get AltStore","https://altstore.io/","web"),...(p.slug==="sidestore"?[]:[recommendationLink(ru?"Получить SideStore":"Get SideStore","https://sidestore.io/","web")])]);
  row.classList.add("recommendation-sideload-guides");return box;
 }
 return null;
}
function renderRecommendation(p,root,request){
 const ru=lang==="ru",os=platform,site=recommendationWebsite(p),base=p.repo?repoUrl(p):null,group=$("detail").dataset.recommendationCategory;
 const focused=recommendationFocusedGroups.has(group),mobileFocus=focused&&(os==="Android"||os==="iOS");
 // Host tools such as scrcpy and AltServer still need a genuine desktop platform choice.
 const platforms=focused?(p.os||[]).filter(name=>name!=="Android"&&name!=="iOS"):(p.os||[]);
 if(platforms.length&&(!mobileFocus||platforms.length>1)&&(!focused||platforms.length>1)){
  const nav=node("div","recommendation-platforms");nav.setAttribute("role","group");nav.setAttribute("aria-label",ru?"Платформы":"Platforms");
  for(const name of platforms){
   const b=button("",()=>{if(platform===name)return;detail(p,name);$("detail-body").scrollTop=0;root.querySelector('[data-platform="'+name+'"]')?.focus({preventScroll:true})},"secondary recommendation-platform");
   b.dataset.platform=name;b.setAttribute("aria-pressed",String(name===os));const mark=platformIcon(name);recommendationIconGlow(mark);b.append(mark,node("span","",name));nav.append(b);
  }
  root.append(nav);
 }
 const official=recommendationOfficial(p,os),quick=p.slug==="youtube-transcript-mobile"&&(os==="Android"||os==="iOS");
 const main=recommendationPanel(ru?"Установка в систему":"Install on the system");
 const links=[];
 if(official&&site)links.push(recommendationLink(p.slug==="shadowrocket"?"App Store":p.slug==="wasl-bot"?"Telegram":ru?"Веб-сайт":"Website",site.url,p.slug==="wasl-bot"?"external":"web"));
 if(quick)links.push(recommendationLink(ru?"Руководство по установке":"Installation guide",site.url+"#"+(os==="iOS"?"ios":"android"),"web"));
 let latest=null;
 if(base&&!official){
  latest=recommendationLink(ru?"Последний релиз на GitHub":"Latest on GitHub",base+"/releases/latest","github");
  links.push(latest);
 }
 if(!links.length&&p.url)links.push(recommendationLink(ru?"Открыть сайт":"Open website",p.url,"web"));
 const row=recommendationActions(main,links);root.append(main);
 if(p.notes?.[os])main.append(node("p","recommendation-note",p.notes[os][ru?1:0]));
 const manager=(!official||quick)?recommendationManager(p,base,os,ru):null;
 if(manager)root.append(manager);
 if(base&&official&&os&&recommendationDesktopOS.has(os)){
  releaseData(p.repo).then(data=>{
   if(request!==token||!main.isConnected)return;
   const hit=data?.find(r=>!r.draft&&!r.prerelease&&r.assets?.some(a=>recommendationAsset(p,a,os)));
   if(hit&&typeof hit.html_url==="string"&&hit.html_url.toLowerCase().startsWith((base+"/releases/tag/").toLowerCase()))row.append(recommendationLink(ru?"Последний релиз на GitHub":"Latest on GitHub",hit.html_url,"github"));
  });
 }
 if(base&&!official&&os){
  releaseData(p.repo).then(data=>{
   if(request!==token||!main.isConnected)return;
   const stable=data?.filter(r=>!r.draft&&!r.prerelease)||[];
   const hit=stable.find(r=>Array.isArray(r.assets)&&r.assets.some(a=>recommendationAsset(p,a,os)));
   if(!hit){
    if(data){latest.href=base+"/releases";latest.querySelector("span").textContent=ru?"Релизы на GitHub":"GitHub Releases"}
    if(data&&stable.length&&!quick)main.append(node("p","recommendation-note",ru?"Выберите подходящий файл или способ установки на GitHub.":"Choose a compatible file or installation method on GitHub."));
    return;
   }
   const assets=hit.assets.filter(a=>recommendationAsset(p,a,os));
   // Keep the latest action useful for projects publishing platform-specific releases.
   if(hit!==stable[0]&&typeof hit.html_url==="string"&&hit.html_url.toLowerCase().startsWith((base+"/releases/tag/").toLowerCase()))latest.href=hit.html_url;
   row.append(...recommendationDownloadLinks(p,assets,os,ru));
   if(os==="iOS"&&manager&&assets.length===1){
    const encoded=encodeURIComponent(assets[0].browser_download_url);
    recommendationActions(manager,[recommendationLink(ru?"Установить через AltStore":"Install via AltStore","altstore://install?url="+encoded,"install"),...(p.slug==="sidestore"?[]:[recommendationLink(ru?"Установить через SideStore":"Install via SideStore","sidestore://install?url="+encoded,"install")])]);
   }
  });
 }
 const extra=(p.links||[]).filter(l=>l.url!==p.url&&l.url!==site?.url);
 if(extra.length){
  const box=focused?main:recommendationPanel(ru?"Дополнительные ссылки":"Additional links");
  recommendationActions(box,extra.map(l=>recommendationLink(l.label,l.url,l.url.includes("github.com")?"github":"external")));if(!focused)root.append(box);
 }
 if(!focused&&p.screenshots?.length){
  const box=panel(t("screens"));box.classList.add("recommendation-screens");
  const sc=node("div","screens");for(const url of p.screenshots){const a=anchor("",url,""),img=node("img");img.alt=p.name+" screenshot";img.loading="lazy";img.decoding="async";img.src=url;img.onerror=()=>{a.remove();if(!sc.children.length)box.remove()};a.append(img);sc.append(a)}box.append(sc);root.append(box);
 }
}
function detail(p,chosen){clearFlowLenses();cancelFlowCopies();current=p;const request=++token;platform=chosen||(recommendationDesktopDetail()?recommendationPlatform(p):glassDesktopDetail()?"Windows":detect());const root=$("detail-body");root.replaceChildren();const recommendations=recommendationDesktopDetail(),launcherDetail=glassDesktopDetail()&&!recommendations&&p.slug==="flow-launcher";root.classList.toggle("flow-launcher-detail",launcherDetail);const isApp=["desktop","flow","mobile","extension"].includes(p.type);const resource=isApp?null:resourceAction(p);root.classList.toggle("resource-detail",!isApp&&!recommendations);root.classList.toggle("recommendation-detail",recommendations);const h=node("section","detail-hero");h.append(logo(p),node("h1","",p.name),node("p","detail-description",collectionCalls[p.slug]?.[lang==="ru"?1:0]||desc(p)));h.querySelector("h1").id="detail-title";const actions=node("div","detail-actions");const view=resource?anchor(resource.label,resource.url,"primary",resource.url.includes("github.com")?"github":"external"):anchor(t("viewRepo"),p.group.includes("Forks")&&p.repo?repoUrl(p):p.url,p.group.includes("Forks")?"primary":"secondary","github");view.classList.add("detail-view-repo");actions.append(view);if(glassDeck($("detail").dataset.deck)){const label=lang==="ru"?"Копировать ссылку на проект":"Copy project link";actions.append(glassDesktopDetail()?flowCopyButton(()=>location.href,label,"icon-btn glass share-link flow-copy-link"):iconButton("copy",label,()=>copy(location.href),"icon-btn glass share-link flow-copy-link"))}actions.append(glassDesktopDetail()?flowStarLink(p):starLink(p),iconButton("link",t("share"),()=>copy(location.href),"icon-btn glass share-link detail-share-link"));if(launcherDetail){const website=flowLauncherWebsite(p);if(website)actions.append(website)}if(recommendations)recommendationHeader(p,actions);h.append(actions);root.append(h);if(recommendations){renderRecommendation(p,root,request);initFlowLenses();return}if(launcherDetail){renderFlowLauncherInstall(p,root);initFlowLenses();return}if(glassDesktopDetail()&&p.type==="flow"){renderFlowInstall(p,root,request);initFlowLenses();return}if(isApp){const nav=node("div","platforms");nav.setAttribute("aria-label","Platform");for(const os of ["Windows","macOS","Linux","Android","iOS","Web"]){const b=button("",()=>{const scroll=$("detail").scrollTop;detail(p,os);$("detail").scrollTop=scroll;root.querySelector('.platforms [aria-pressed="true"]')?.focus({preventScroll:true})});b.append(platformIcon(os));b.title=os;b.setAttribute("aria-label",os);b.setAttribute("aria-pressed",String(platform===os));if(!p.os.includes(os)){b.classList.add("not-supported");b.title=os+" — "+t("unsupported");b.setAttribute("aria-label",b.title)}nav.append(b)}root.append(nav);if(!p.os.includes(platform)){root.append(panel(platform,t("unsupported")))}else if(p.type==="flow"){const box=panel(t("flow"),t("flowText"));if(p.repo==="lgg/Flow.Launcher.Plugin.GitHubPluginManager")box.append(copyline("pm install https://github.com/lgg/Flow.Launcher.Plugin.GitHubPluginManager/releases/latest/download/Flow.Launcher.Plugin.GitHubPluginManager.zip"));else box.append(copyline("ghpm install "+p.repo),anchor("Get GitHub Plugin Manager ↗","https://github.com/lgg/Flow.Launcher.Plugin.GitHubPluginManager"));root.append(box,panel(t("store"),t("storeText")));const manual=panel(t("manual"),t("manualFlow"));manual.append(anchor(t("downloads"),repoUrl(p)+"/releases"));root.append(manual)}else if(p.type==="mobile"){if(p.repo==="lgg/youtube-transcript-mobile"){const box=panel(t("mobile"),t("mobileText"));box.append(anchor(platform==="Android"?"Obtainium / APK ↗":"AltStore / SideStore / Feather ↗","https://lgg.github.io/youtube-transcript-mobile/#"+(platform==="Android"?"android":"ios"),"primary"));root.append(box)}else{const box=panel("Obtainium",lang==="ru"?"Добавьте адрес репозитория в Obtainium и выберите совместимый APK.":"Add the repository URL in Obtainium and choose a compatible APK.");box.append(copyline(repoUrl(p)),anchor("Get Obtainium ↗","https://obtainium.imranr.dev/"));root.append(box);const downloads=panel(t("release"),t("loading"));root.append(downloads);populateDownloads(p,platform,downloads,request)}}else if(p.type==="extension"){const box=panel(t("extension"),t("extensionText"));root.append(box)}else if(platform==="Web"||platform==="iOS"||platform==="Android"){const l=p.links.find(l=>l.url.includes("github.io"));if(l){const box=panel(t("install"));box.append(anchor(l.label+" ↗",l.url,"primary"));root.append(box)}}else{if(["Windows","macOS","Linux"].includes(platform)&&p.repo!=="lgg/Updainium"&&p.repo!=="BartolomeoRusso9/altkeeper"){const box=panel(t("manager"),t("managerText"));box.append(anchor("Open Updainium ↗","updainium://action/add?url="+encodeURIComponent(repoUrl(p)),"primary"),copyline(repoUrl(p)),anchor("Get Updainium ↗","https://github.com/lgg/Updainium"));root.append(box)}const box=panel(t("release"),t("loading"));root.append(box);populateDownloads(p,platform,box,request)}}if(p.notes?.[platform]&&p.os.includes(platform)){const box=panel(t("manual"),p.notes[platform][lang==="ru"?1:0]);root.append(box)}if(p.screenshots.length){const box=panel(t("screens"));const sc=node("div","screens");for(const url of p.screenshots){const a=anchor("",url,"");const img=node("img");img.alt=p.name+" screenshot";img.loading="lazy";img.src=url;img.onerror=()=>{a.remove();if(!sc.children.length)box.remove()};a.append(img);sc.append(a)}box.append(sc);root.append(box)}const extraLinks=p.links.filter(l=>l.url!==p.url&&l.url!==resource?.url);if(extraLinks.length){const links=panel(lang==="ru"?"Ссылки":"Project links");for(const l of extraLinks)links.append(anchor(p.slug==="wasl-bot"&&l.label==="Telegram channel"&&lang==="ru"?"Telegram-канал":l.label,l.url,"secondary",l.url.includes("github.com")?"github":"external"));root.append(links)}}
function route(){if(location.hash==="#gists-articles"&&$("community-collections")){history.replaceState(null,"",location.pathname+location.search+"#community-collections");goTo(slideIds().indexOf("community-collections"),false)}if(location.hash==="#efficiency-tools"&&$("apps-widgets")){history.replaceState(null,"",location.pathname+location.search+"#apps-widgets");goTo(slideIds().indexOf("apps-widgets"),false)}const params=new URLSearchParams(location.hash.slice(1));const slug=params.get("project"),deckId=params.get("deck")||"";const p=catalog.find(x=>x.slug===slug);const dialog=$("detail");
if(p&&!projectDetailEnabled(p,deckId)){location.replace(projectDestination(p));return}

if(p){const group=deckId==="forks-recommendations"?recommendationCategory(p,params.get("category")||pageState.get(deckId)?.filter):"";const deckChanged=dialog.dataset.deck!==deckId||dialog.dataset.recommendationCategory!==group;dialog.dataset.deck=deckId;dialog.dataset.recommendationCategory=group;if(!dialog.open){if(glassDesktopDetail()&&slideIds()[slideIndex]!==deckId)goTo(slideIds().indexOf(deckId),false);detail(p);fitFlowDialog();dialog.showModal();dialog.scrollTop=0;$("detail-body").scrollTop=0;$("back").focus({preventScroll:true})}else if(current!==p||deckChanged){clearFlowLight();detail(p);fitFlowDialog();dialog.scrollTop=0;$("detail-body").scrollTop=0}}else if(dialog.open){clearFlowLight();clearFlowLenses();cancelFlowCopies();dialog.close();delete dialog.dataset.deck;delete dialog.dataset.recommendationCategory;dialog.style.removeProperty("--flow-dialog-width");current=null;token++;previous?.focus({preventScroll:true})}}
function close(){if(history.state?.project)history.back();else{history.replaceState(null,"",location.pathname+location.search);route()}}$("back").onclick=close;$("detail").addEventListener("click",e=>{if(!glassDesktopDetail()||e.target!==$("detail"))return;const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()});$("detail").addEventListener("cancel",e=>{e.preventDefault();close()});addEventListener("hashchange",route);addEventListener("popstate",route);
const flowDesktopMedia=matchMedia("(min-width: 701px)");
flowDesktopMedia.addEventListener("change",()=>{const dialog=$("detail");if(dialog.open&&glassDeck(dialog.dataset.deck)&&current){detail(current);fitFlowDialog();dialog.scrollTop=0;$("detail-body").scrollTop=0}});
// Keep the expensive backdrop static. Only the small, pre-rasterizable highlight moves.
const flowDialog=$("detail"),flowLight=$("flow-glass-light");
let flowLightFrame=0,flowLightPoint=null,flowLightBounds=null;
const flowReduceMotion=matchMedia("(prefers-reduced-motion: reduce)");
function clearFlowLight(){
 if(flowLightFrame)cancelAnimationFrame(flowLightFrame);
 flowLightFrame=0;flowLightPoint=null;flowLightBounds=null;
 flowLight.classList.remove("visible");
}
function fitFlowDialog(){
 if(!glassDesktopDetail()){flowDialog.style.removeProperty("--flow-dialog-width");clearFlowLight();return}
 const grid=document.getElementById(flowDialog.dataset.deck)?.querySelector(".tiles");
 if(grid){
  const r=grid.getBoundingClientRect(),center=innerWidth/2;
  const span=2*Math.max(center-r.left,r.right-center)+32;
  flowDialog.style.setProperty("--flow-dialog-width",Math.min(innerWidth-48,Math.max(innerWidth*.74,span))+"px");
 }
 flowLightBounds=null;
}
function drawFlowLight(){
 flowLightFrame=0;
 if(!flowLightPoint||!flowDialog.open||!glassDesktopDetail()||flowReduceMotion.matches){clearFlowLight();return}
 const r=flowLightBounds||(flowLightBounds=flowDialog.getBoundingClientRect());
 const x=flowLightPoint.x-r.left,y=flowLightPoint.y-r.top;
 if(x<0||x>r.width||y<0||y>r.height){clearFlowLight();return}
 flowLight.style.transform="translate3d("+Math.round(x-290)+"px,"+Math.round(y-220)+"px,0)";
 flowLight.classList.add("visible");
}
flowDialog.addEventListener("pointermove",e=>{
 if(!glassDesktopDetail()||!flowDialog.open||e.pointerType==="touch"||flowReduceMotion.matches)return;
 flowLightPoint={x:e.clientX,y:e.clientY};
 if(!flowLightFrame)flowLightFrame=requestAnimationFrame(drawFlowLight);
},{passive:true});
flowDialog.addEventListener("pointerleave",clearFlowLight);
flowDialog.addEventListener("pointercancel",clearFlowLight);
flowDialog.addEventListener("close",clearFlowLight);
flowDialog.addEventListener("animationend",()=>{flowLightBounds=null});
window.addEventListener("blur",clearFlowLight);
window.addEventListener("resize",()=>{if(flowDialog.open)fitFlowDialog();clearFlowLight()},{passive:true});
flowReduceMotion.addEventListener("change",clearFlowLight);

fetch("catalog.json?v=0.2.80").then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{catalog=data.projects.filter(p=>!p.hidden);render();document.dispatchEvent(new Event("catalog-ready"));route()}).catch(()=>{$("sections").textContent=t("unavailable");$("sections").append(anchor("GitHub ↗","https://github.com/lgg"))});

/* Ideas into useful things: SVG optical surfaces + a small 2D particle engine.
   All coordinates are in the same 320x180 viewBox; transitions run only on the visible hero. */
function initIdeaCycle(){
 const art=$("idea-art"),canvas=$("idea-particles");if(!art||!canvas)return;
 const wrap=art.parentElement,sourceScenes=[...art.querySelectorAll(".idea-scene")];if(sourceScenes.length!==6)return;
 const sceneOrder=[0,2,1,3,4,5],scenes=sceneOrder.map(index=>sourceScenes[index]);
 let ctx;try{ctx=canvas.getContext("2d",{alpha:true})}catch{}if(!ctx)return;
 const reduced=matchMedia("(prefers-reduced-motion: reduce)"),desktop=matchMedia("(min-width:701px)");
 const hold=2700,transition=1250,chapter=hold+transition,cycle=chapter*scenes.length,N=920;
 const smooth=x=>x*x*(3-2*x),clamp=x=>Math.max(0,Math.min(1,x)),lerp=(a,b,t)=>a+(b-a)*t;
 let seed=9421;function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 let originalParticleSeed=seed;
 const sourceTargets=sourceScenes.map((scene,index)=>{
  if(index===5)originalParticleSeed=seed;
  const paths=[...scene.querySelectorAll("[data-points]")].filter(p=>typeof p.getTotalLength==="function");
  const segments=paths.map(p=>({p,length:p.getTotalLength()})).filter(x=>x.length>0),total=segments.reduce((n,x)=>n+x.length,0);
  const pts=[];if(!total)return Array.from({length:N},()=>[160,90]);
  for(let i=0;i<N;i++){let d=(i+.45)/N*total;let seg=segments[0];for(const s of segments){seg=s;if(d<=s.length)break;d-=s.length}const pt=seg.p.getPointAtLength(Math.min(d,seg.length));pts.push([pt.x+(random()-.5)*1.8,pt.y+(random()-.5)*1.8])}
  // Stable polar ordering gives neighboring points coherent trajectories instead of random noise.
  pts.sort((a,b)=>Math.atan2(a[1]-90,a[0]-160)-Math.atan2(b[1]-90,b[0]-160)||Math.hypot(a[0]-160,a[1]-90)-Math.hypot(b[0]-160,b[1]-90));return pts;
 });
 const targets=sceneOrder.map(index=>sourceTargets[index]);
 seed=originalParticleSeed;
 const particles=Array.from({length:N},()=>({phase:random()*Math.PI*2,spread:random(),size:.55+random()*1.25,lag:random()*.15,tone:Math.floor(random()*4)}));
 const lines=[...art.querySelectorAll(".terminal-code [data-code]")],cursor=art.querySelector(".terminal-cursor");
 const launcher=art.querySelector('[data-scene="4"]');
 const flowParts=Object.fromEntries([...launcher.querySelectorAll("[data-flow]")].map(el=>[el.dataset.flow,el]));
 function paintLauncher(time,parts=flowParts){
  const show=(key,value)=>parts[key].setAttribute("opacity",String(clamp(value)));
  const ease=(start,duration)=>smooth(clamp((time-start)/duration));
  const open=.8+.2*ease(0,180),results=ease(560,330),selection=ease(1260,200),launch=ease(1820,300);
  show("window",open*(1-launch));parts.window.setAttribute("transform","translate(0 "+(5*(1-open))+")");
  const command="make magic",typed=command.slice(0,Math.floor(clamp((time-100)/620)*command.length));parts.query.textContent=typed;
  show("cursor",time<1650&&Math.floor(time/250)%2===0?1:0);parts.cursor.setAttribute("x1",String(67+typed.length*7.82));parts.cursor.setAttribute("x2",String(67+typed.length*7.82));
  parts.shell.setAttribute("height",String(43+68*results));parts.glass.setAttribute("height",String(41+68*results));parts.shadow.setAttribute("height",String(43+68*results));
  show("results",results);show("first",ease(650,210));show("second",ease(900,220));show("selection",selection);
  show("enter",ease(1450,160)*(1-launch));show("enterPress",time>=1740&&time<1920?1:0);
  show("success",launch);parts.success.setAttribute("transform","translate(160 94) scale("+(0.94+.06*launch)+") translate(-160 -94)");
  show("check",ease(2040,320));parts.check.setAttribute("stroke-dashoffset",String(30*(1-ease(2040,320))));
 }
 function paintDetailMotion(scene,time){
  const local=clamp(time/hold)*hold,ease=(start,duration)=>smooth(clamp((local-start)/duration));
  const kind=scene.dataset.scene;
  if(kind==="0"){
   const p=Object.fromEntries([...scene.querySelectorAll("[data-bulb]")].map(el=>[el.dataset.bulb,el]));
   const travel=ease(120,650),ignite=ease(770,500),fade=ease(2180,520),energy=ignite*(1-.83*fade),flash=ignite*Math.exp(-Math.pow((local-1050)/190,2));
   const sparkOpacity=ease(40,150)*(1-ease(760,230)),x=151+9*travel+Math.sin(travel*Math.PI*3)*6,y=125-54*travel;
   for(const key of ["spark","sparkHalo"]){p[key].setAttribute("cx",String(x));p[key].setAttribute("cy",String(y));p[key].setAttribute("opacity",String(sparkOpacity*(key==="sparkHalo"?.85:1)))}
   p.glow.setAttribute("opacity",String(.68*energy+.23*flash));p.glow.setAttribute("r",String(31+17*energy+5*flash));
   p.star.setAttribute("opacity",String(.96*energy));p.star.setAttribute("transform","translate(160 71) scale("+(0.85+.15*energy+.07*flash)+") translate(-160 -71)");
   p.filament.setAttribute("stroke-dashoffset",String(80*(1-travel)));p.filament.setAttribute("opacity",String(.65*energy+.25*sparkOpacity));
   p.rays.setAttribute("opacity",String(.80*energy+.18*flash));p.sweep.setAttribute("opacity",String(Math.sin(Math.PI*ease(1050,1000))*.85));p.sweep.setAttribute("stroke-dashoffset",String(-80*ease(1050,1000)));
  }else if(kind==="3"){
   const p=Object.fromEntries([...scene.querySelectorAll("[data-mobile]")].map(el=>[el.dataset.mobile,el]));
   const desktop=ease(40,200),progress=ease(120,980),complete=ease(1100,230),transfer=ease(1100,470),phone=ease(1570,270),fade=ease(2350,350);
   p.desktopLive.setAttribute("opacity",String(desktop));p.progress.setAttribute("width",String(50*progress));p.progressGlow.setAttribute("cx",String(142+50*progress));p.progressGlow.setAttribute("opacity",String(.7*desktop*(1-complete)));
   p.loadingBar.setAttribute("opacity","1");
   p.spinner.setAttribute("opacity",String(1-complete));p.spinner.setAttribute("transform","rotate("+(Math.min(local,1100)*.62)+" 148.5 94)");
   p.desktopDone.setAttribute("opacity",String(complete));p.doneCheck.setAttribute("stroke-dashoffset",String(16*(1-complete)));p.doneGlow.setAttribute("opacity",String(.48*complete+.45*Math.sin(Math.PI*complete)));
   [26,19,24,15,23,17].forEach((width,i)=>{const amount=ease(100+i*300,270),line=p["line"+i];line.setAttribute("x2",String(91+width*amount));line.setAttribute("opacity",amount>0?"1":"0")});
   const path=p.transfer,length=path.getTotalLength(),point=path.getPointAtLength(length*transfer),packetOpacity=ease(1100,90)*(1-ease(1570,130));
   path.setAttribute("opacity",String(.27*packetOpacity));path.setAttribute("stroke-dashoffset",String(-transfer*40));
   for(const key of ["packet","packetHalo"]){p[key].setAttribute("cx",String(point.x));p[key].setAttribute("cy",String(point.y));p[key].setAttribute("opacity",String(packetOpacity))}
   const firstSwipe=ease(220,440),secondSwipe=ease(950,440),position=firstSwipe+secondSwipe,pageTwo=firstSwipe-secondSwipe;
   p.appPages.setAttribute("transform","translate("+(-86+43*position)+" 0)");
   p.dotFirst.setAttribute("opacity",String(1-.7*pageTwo));p.dotSecond.setAttribute("opacity",String(.3+.7*pageTwo));
   p.appPages.style.filter="blur("+(3.2*phone)+"px)";p.appPages.setAttribute("opacity",String(1-.48*phone));
   p.notificationShade.setAttribute("opacity",String(.56*phone));p.appDots.setAttribute("opacity",String(1-.9*phone));
   p.phoneLive.setAttribute("opacity",String(phone));p.phoneLive.setAttribute("transform","translate(222 114) scale("+(0.85+.15*phone)+") translate(-222 -114)");
   p.sheen.setAttribute("opacity",String(.45+.55*Math.sin(Math.PI*desktop)+.45*Math.sin(Math.PI*phone)));
  }
 }

 let raf=0,visible=false,last=0,elapsed=0,previous=0,w=0,h=0,scale=1,ox=0,oy=0,light=false,dialogOpen=false;
 const dialog=$("detail");
 const hero=$("home"),metric=$("project-count"),metricLabel=$("metric-label"),metricWrap=metric?.closest(".project-total"),metricCanvas=$("metric-particles"),metricWindow=metric?.parentElement;
 let lastMetric="",metricCatalog=null,metricStats=null,metricCtx=null,mask=null,maskCtx=null,metricGeometry="",metricPoints=new Map(),metricScale=1,metricW=0,metricH=0;
 try{metricCtx=metricCanvas?.getContext("2d");mask=document.createElement("canvas");maskCtx=mask.getContext("2d",{willReadFrequently:true})}catch{}
 function stats(){
  if(metricCatalog===catalog&&metricStats)return metricStats;
  metricCatalog=catalog;
  const owned=catalog.filter(p=>p.slug!=="chronotif"&&/^lgg\//i.test(p.repo||"")&&/^https:\/\/github\.com\/lgg\//i.test(p.url||""));
  const repos=new Set(owned.map(p=>p.repo.toLowerCase()));
  if(featuredGroups.some(g=>g.slugs.includes("tunnel-deck")))repos.add("lgg/mcp-tunnel-deck");
  const communityGroups=decks.find(d=>d.id==="community-collections").groups;
  const community=new Set(owned.filter(p=>communityGroups.includes(p.group)).map(p=>p.repo.toLowerCase())).size;
  const flow=new Set(owned.filter(p=>p.group==="Flow Launcher Plugins").map(p=>p.repo.toLowerCase())).size;
  const total=repos.size,apps=total-community-flow;
  // Tab-specific counters count unique cards within each tab, without inflating ownership totals.
  const dev=new Set(appsWidgetEntries("Developer Tools").map(p=>p.slug)).size;
  const mobile=new Set(appsWidgetEntries("Mobile Applications").map(p=>p.slug)).size;
  return metricStats=[[total,"projects"],[apps,"apps & widgets"],[dev,"dev tools"],[mobile,"mobile apps"],[flow,"Flow Launcher plugins"],[community,"Community"]]
 }
 function updateMetric(index){if(!metric||!metricLabel||!catalog.length)return;const [number,label]=stats()[index];const key=index+":"+number;if(key===lastMetric)return;lastMetric=key;metric.textContent=String(number);metricLabel.textContent=label;metricWrap.dataset.metric=String(index);metricWrap.setAttribute("aria-label",number+" "+label)}
 const metricN=1050,metricNoise=Array.from({length:metricN},(_,i)=>{const a=Math.sin((i+1)*127.1)*43758.5453,b=Math.sin((i+1)*311.7)*19341.787;return [a-Math.floor(a),b-Math.floor(b)]});
 function prepareMetric(){if(!metricCtx||!maskCtx||!metricWindow)return false;const b=metricWindow.getBoundingClientRect(),r=metric.getBoundingClientRect(),style=getComputedStyle(metric);if(b.width<2||b.height<2)return false;const font=style.fontWeight+" "+style.fontSize+" "+style.fontFamily,spacing=parseFloat(style.letterSpacing)||0,ratio=Math.min(devicePixelRatio||1,1.75);const key=[Math.round(b.width),Math.round(b.height),font,spacing,ratio,Math.round(r.top-b.top)].join("|");if(metricGeometry===key)return true;metricGeometry=key;metricPoints.clear();metricW=b.width;metricH=b.height;metricScale=ratio;metricCanvas.width=Math.round(b.width*ratio);metricCanvas.height=Math.round(b.height*ratio);mask.width=Math.ceil(b.width);mask.height=Math.ceil(b.height);return true}
 function pointsFor(value){const key=String(value);if(metricPoints.has(key))return metricPoints.get(key);const st=getComputedStyle(metric),b=metricWindow.getBoundingClientRect(),r=metric.getBoundingClientRect();maskCtx.clearRect(0,0,mask.width,mask.height);maskCtx.font=st.fontWeight+" "+st.fontSize+" "+st.fontFamily;maskCtx.letterSpacing=st.letterSpacing;maskCtx.textBaseline="alphabetic";maskCtx.fillStyle="#fff";const m=maskCtx.measureText(key),fontHeight=(m.fontBoundingBoxAscent||parseFloat(st.fontSize)*.8)+(m.fontBoundingBoxDescent||parseFloat(st.fontSize)*.2);const baseline=r.top-b.top+(parseFloat(st.paddingTop)||0)+(parseFloat(st.lineHeight)-fontHeight)/2+(m.fontBoundingBoxAscent||parseFloat(st.fontSize)*.8);maskCtx.textAlign="center";maskCtx.fillText(key,b.width/2,baseline);const data=maskCtx.getImageData(0,0,mask.width,mask.height).data,raw=[];for(let y=1;y<mask.height;y+=2)for(let x=1;x<mask.width;x+=2)if(data[(y*mask.width+x)*4+3]>120)raw.push([x,y]);if(!raw.length)return null;raw.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const out=Array.from({length:metricN},(_,i)=>raw[Math.min(raw.length-1,Math.floor((i+.5)*raw.length/metricN))]);metricPoints.set(key,out);return out}
 function clearMetric(){if(metricCtx){metricCtx.setTransform(1,0,0,1,0,0);metricCtx.clearRect(0,0,metricCanvas.width,metricCanvas.height)}}
 function paintMetric(idx,local,next){if(!catalog.length||!metric)return;const canAnimate=!reduced.matches&&metricCtx&&maskCtx;const progress=local<hold?0:clamp((local-hold)/transition);const selected=canAnimate&&progress>=.5?next:canAnimate?idx:0;updateMetric(selected);metric.style.opacity="1";metricLabel.style.opacity="1";metricLabel.style.transform="";metricWrap.dataset.metricPhase="hold";clearMetric();if(!canAnimate||local<hold||!prepareMetric())return;
 const a=pointsFor(stats()[idx][0]),b=pointsFor(stats()[next][0]);if(!a||!b)return;metricWrap.dataset.metricPhase="morph";const p=progress;metric.style.opacity=String(p<.5?1-smooth(clamp(p/.24)):smooth(clamp((p-.76)/.24)));metricLabel.style.opacity=String(p<.5?1-smooth(clamp(p/.40)):smooth(clamp((p-.52)/.48)));metricLabel.style.transform="translateY("+(p<.5?-5*smooth(p*2):5*(1-smooth((p-.5)*2)))+"px)";
 drawMetricParticles(metricCtx,a,b,p,metricScale,metricW,metricH);
 }
 function drawMetricParticles(context,a,b,p,ratio,width,height){
  const e=smooth(p),burst=Math.pow(Math.sin(Math.PI*p),1.2);
 context.setTransform(ratio,0,0,ratio,0,0);const colors=light?["#424d64","#67778c","#98a7be"]:["#f2f5fc","#aebedb","#7489ad"];const opacity=Math.min(1,p*9,(1-p)*9);context.globalAlpha=opacity;const bins=[[],[],[]];for(let i=0;i<metricN;i++){const [n,k]=metricNoise[i],q=smooth(clamp((p-n*.12)/(1-n*.12))),ang=n*Math.PI*2+e*2.9,radius=(7+k*22)*burst*(desktop.matches?1:.62);const reflect=(v,max)=>v<2?4-v:v>max-2?2*(max-2)-v:v;const x=reflect(lerp(a[i][0],b[i][0],q)+Math.cos(ang)*radius,width),y=reflect(lerp(a[i][1],b[i][1],q)+Math.sin(ang)*radius*.68,height);bins[i%3].push([x,y,.52+k*.8])}for(let i=0;i<3;i++){context.fillStyle=colors[i];context.beginPath();for(const [x,y,r] of bins[i]){context.moveTo(x+r,y);context.arc(x,y,r,0,Math.PI*2)}context.fill()}context.globalAlpha=1;
 }
 function refreshMetric(){lastMetric="";const index=Math.floor((elapsed%cycle)/chapter);paintMetric(index,elapsed%chapter,(index+1)%scenes.length)}
 function syncMotion(){hero?.classList.toggle("motion-paused",!active())}
 function resize(){const rect=wrap.getBoundingClientRect();if(!rect.width||!rect.height)return false;const dpr=Math.min(devicePixelRatio||1,1.75);const nw=Math.max(1,Math.round(rect.width*dpr)),nh=Math.max(1,Math.round(rect.height*dpr));if(nw!==w||nh!==h){w=nw;h=nh;canvas.width=w;canvas.height=h;scale=Math.min(w/320,h/180);ox=(w-320*scale)/2;oy=(h-180*scale)/2}return true}
 function clear(){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h);ctx.setTransform(scale,0,0,scale,ox,oy)}
 function stage(scene,alpha,shift=0,zoom=1){scene.setAttribute("opacity",String(alpha));scene.setAttribute("transform","translate(160 90) scale("+zoom+") translate(-160 "+(-90+shift)+")")}
 function paintHoldMotion(scene,ms){const pulse=1+.045*Math.sin(ms*.003);for(const el of scene.querySelectorAll(".idea-pulse")){el.style.transformBox="fill-box";el.style.transformOrigin="center";el.style.transform="scale("+pulse+")";el.style.opacity=String(.42+.15*Math.sin(ms*.003))}
   const signal=scene.querySelector(".neural-signal");if(signal)signal.setAttribute("stroke-dashoffset",String(-ms*.042));}
 function paintTerminal(lines,cursor,typing,cursorVisible){let activeLine=0;for(let i=0;i<lines.length;i++){const v=clamp((typing-160-i*430)/430),code=lines[i].dataset.code;const shown=code.slice(0,Math.floor(v*code.length));if(lines[i].textContent!==shown)lines[i].textContent=shown;if(typing>=160+i*430)activeLine=i}if(cursor){const line=lines[activeLine];cursor.setAttribute("x",String(115+line.textContent.length*5.7));cursor.setAttribute("y",String(74+activeLine*14));cursor.setAttribute("opacity",cursorVisible&&Math.floor(typing/420)%2===0?".88":"0")}}
 function drawArtParticles(ctx,a,b,p){
  const e=smooth(p),burst=Math.pow(Math.sin(Math.PI*p),1.25);
   const bins=[[],[],[],[]];
   for(let i=0;i<N;i++){const k=particles[i],q=smooth(clamp((p-k.lag)/(1-k.lag))),sx=lerp(a[i][0],b[i][0],q),sy=lerp(a[i][1],b[i][1],q);const ang=k.phase+e*2.7;const radius=(11+k.spread*29)*burst;const x=Math.max(2,Math.min(318,sx+Math.cos(ang)*radius)),y=Math.max(2,Math.min(178,sy+Math.sin(ang)*radius*.62));bins[k.tone].push([x,y,k.size*(.6+.55*burst)])}
   const alpha=Math.min(1,p*8,(1-p)*8)*(.65+.35*burst);
   const palette=light?["#454c60","#697386","#9aa5b7","#293142"]:["#dce4f6","#aab9d5","#7585a5","#f0f3fc"];
   ctx.globalAlpha=alpha;for(let i=0;i<4;i++){ctx.fillStyle=palette[i];ctx.beginPath();for(const [x,y,r] of bins[i]){ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,Math.PI*2)}ctx.fill()}ctx.globalAlpha=1;
 }
 function paint(ms){
  if(!w&&!resize())return;clear();const t=((ms%cycle)+cycle)%cycle,idx=Math.floor(t/chapter),local=t-idx*chapter,next=(idx+1)%scenes.length;
  wrap.dataset.stage=String(idx);wrap.dataset.phase=local<hold?"hold":"morph";paintMetric(idx,local,next);
  paintLauncher(idx===4?Math.min(local,hold):0);
  for(let i=0;i<scenes.length;i++)stage(scenes[i],0);
  if(local<hold){stage(scenes[idx],1,Math.sin(ms*.0016)*1.7,1);
   paintHoldMotion(scenes[idx],ms);paintDetailMotion(scenes[idx],local);
  }else{
   const p=(local-hold)/transition;
   const oldAlpha=1-smooth(clamp(p/.30)),newAlpha=smooth(clamp((p-.70)/.30));
   stage(scenes[idx],oldAlpha,-p*3,1-.06*p);stage(scenes[next],newAlpha,3*(1-p),.94+.06*p);paintDetailMotion(scenes[idx],hold);paintDetailMotion(scenes[next],0);
   drawArtParticles(ctx,targets[idx],targets[next],p);
  }
  // Reveal the four terminal strokes progressively with a restrained blinking cursor.
  const typing=idx===1?local:idx===0&&local>=hold?0:hold;
  paintTerminal(lines,cursor,typing,idx===1&&local<hold);
  art.classList.add("ready");canvas.classList.add("ready");
 }
 function active(){return visible&&!document.hidden&&!dialogOpen&&!reduced.matches}
 function stop(){if(raf)cancelAnimationFrame(raf);raf=0;previous=0}
 function frame(now){raf=0;if(!active())return;if(previous)elapsed+=Math.max(0,now-previous);previous=now;if(now-last>=1000/(desktop.matches?30:24)){paint(elapsed);last=now}raf=requestAnimationFrame(frame)}
 function refresh(){stop();syncMotion();if(!visible||document.hidden||dialogOpen)return;light=document.documentElement.dataset.theme==="light";if(resize())paint(reduced.matches?0:elapsed);if(active())raf=requestAnimationFrame(frame)}
 const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;refresh()},{threshold:.08});observer.observe(wrap);
 new ResizeObserver(()=>{if(visible){resize();paint(reduced.matches?0:elapsed)}}).observe(wrap);
 new MutationObserver(()=>{light=document.documentElement.dataset.theme==="light";refreshMetric();if(visible)paint(reduced.matches?0:elapsed)}).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme","lang"]});
 if(dialog)new MutationObserver(()=>{dialogOpen=dialog.open;refresh()}).observe(dialog,{attributes:true,attributeFilter:["open"]});
 document.addEventListener("catalog-ready",refreshMetric);
 document.addEventListener("visibilitychange",refresh);desktop.addEventListener("change",refresh);reduced.addEventListener("change",refresh);
 // Initial static frame stays legible even before the intersection observer runs.
 if(resize())paint(0);
}
initIdeaCycle();
function initHeroHover(){const portrait=document.querySelector(".hero-story .portrait"),buttons=[...document.querySelectorAll(".hero-actions .primary,.hero-actions .follow")];for(const el of [portrait,...buttons].filter(Boolean)){el.addEventListener("pointermove",e=>{if(e.pointerType==="touch")return;const b=el.getBoundingClientRect();const x=Math.max(0,Math.min(1,(e.clientX-b.left)/b.width)),y=Math.max(0,Math.min(1,(e.clientY-b.top)/b.height));el.style.setProperty("--glass-x",x*100+"%");el.style.setProperty("--glass-y",y*100+"%");el.style.setProperty("--tilt-x",(y-.5)*-10+"deg");el.style.setProperty("--tilt-y",(x-.5)*10+"deg")},{passive:true});el.addEventListener("pointerleave",()=>{el.style.setProperty("--tilt-x","0deg");el.style.setProperty("--tilt-y","0deg")})}}
initHeroHover();

/* Delegated pointer lighting also applies after language/category re-render. */
$("categories").addEventListener("pointermove",e=>{const el=e.target.closest(".category-btn");if(!el||e.pointerType==="touch")return;const r=el.getBoundingClientRect();el.style.setProperty("--glass-x",((e.clientX-r.left)/r.width*100)+"%");el.style.setProperty("--glass-y",((e.clientY-r.top)/r.height*100)+"%")},{passive:true});

/* Optical feedback on project cards; delegated so pagination and localization retain it. */
$("sections").addEventListener("pointermove",e=>{const el=e.target.closest(".tile,.contact-actions .primary,.contact-actions .follow");if(!el||e.pointerType==="touch")return;const r=el.getBoundingClientRect();el.style.setProperty("--glass-x",((e.clientX-r.left)/r.width*100)+"%");el.style.setProperty("--glass-y",((e.clientY-r.top)/r.height*100)+"%")},{passive:true});
