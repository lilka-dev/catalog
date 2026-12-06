// Community features backed by lilka-catalog-api: GitHub sign-in, publishing
// apps, "My apps" and the moderation queue.
//
// The API address comes from <meta name="lilka-api">. When it is empty the
// whole feature stays hidden and the catalog works exactly as before.

const COMMUNITY_STRINGS = {
  uk: {
    'tab-share': 'Опублікувати',
    'tab-my': 'Мої додатки',
    'tab-mod': 'Модерація',
    'sign-in': 'Увійти через GitHub',
    'sign-out': 'Вийти',
    'sign-in-short': 'Увійти',
    'sign-in-required': 'Щоб публікувати додатки, увійдіть через GitHub.',
    'sign-in-why': 'Потрібен лише публічний профіль: імʼя та аватар. Доступу до ваших репозиторіїв каталог не отримує.',
    'banned': 'Ваш обліковий запис заблоковано модератором.',
    'share-title': 'Опублікувати додаток, шпалери чи мод',
    'share-intro': 'Після завантаження файли перевіряє антивірус, а потім модератор. Додаток зʼявиться в каталозі й на Лілці після схвалення.',
    'target': 'Що публікуємо',
    'target-group-new': 'Опублікувати нове',
    'target-group-version': 'Нова версія для',
    'target-new-app': 'Новий додаток або гра',
    'target-new-wallpaper': 'Нові шпалери',
    'target-new-mod': 'Новий мод (корпус, деталь для друку)',
    'target-existing': '{name} — {kind}',
    'section-app-app': 'Про додаток',
    'section-app-wallpaper': 'Про шпалери',
    'section-app-mod': 'Про мод',
    'section-version': 'Версія та файли',
    'kind': 'Тип',
    'kind-app': 'Додаток / гра',
    'kind-wallpaper': 'Шпалери',
    'kind-mod': 'Мод (корпус, деталь для друку)',
    'model-files': 'Файли моделі (STL, 3MF, STEP…)',
    'slug': 'Ідентифікатор',
    'slug-hint': 'Латиниця, цифри та дефіс. Стане частиною адреси й не змінюється.',
    'name-uk': 'Назва (українською)',
    'name-en': 'Назва (англійською)',
    'short-uk': 'Короткий опис (українською)',
    'short-en': 'Короткий опис (англійською)',
    'desc-uk': 'Повний опис, Markdown (українською)',
    'desc-en': 'Повний опис, Markdown (англійською)',
    'sources': 'Вихідний код (посилання)',
    'license': 'Ліцензія',
    'version': 'Версія',
    'keira-version': 'Мінімальна версія Keira',
    'entry-type': 'Тип файлу запуску',
    'entry-lua': 'Lua-скрипт (.lua)',
    'entry-archive': 'Архів (.zip, .tar.gz)',
    'entry-binary': 'Прошивка (.bin)',
    'changelog': 'Що нового',
    'entry-file': 'Файл запуску',
    'entry-file-hint': 'Файл, який Лілка запускає, коли ви відкриваєте додаток: скрипт .lua, прошивка .bin або архів. Решту файлів додайте в «Додаткові файли».',
    'extra-files': 'Додаткові файли (модулі, ресурси)',
    'icon': 'Іконка (PNG/JPEG)',
    'screenshots': 'Знімки екрана (до 6)',
    'files-hint': 'Імена файлів: латиниця, цифри, крапка, дефіс і підкреслення. До 8 МБ на файл, 24 МБ разом.',
    'keep-title': 'Залишити з версії {version}',
    'keep-hint': 'Ці файли копіюються з затвердженої версії, додавати їх знову не треба. Новий файл з тією ж назвою замінює старий.',
    'keep-icon': 'Іконку ({name})',
    'keep-screenshots': 'Знімки екрана ({count}); нові додаються до них',
    'keep-files': 'Додаткові файли ({count})',
    'keep-model-files': 'Файли моделі ({count})',
    'add-files': '+ Додати файли',
    'drop-files': 'або перетягніть сюди',
    'picked-count': '{count} з {max}',
    'remove-file': 'Прибрати {name}',
    'submit': 'Надіслати на перевірку',
    'uploading': 'Завантаження… {percent}%',
    'creating': 'Створення додатка…',
    'done-title': 'Надіслано!',
    'done-text': 'Версію {version} отримано. Стан перевірки — у розділі «Мої додатки».',
    'go-my': 'До моїх додатків',
    'my-title': 'Мої додатки',
    'my-empty': 'Ви ще нічого не опублікували.',
    'new-version': 'Нова версія',
    'edit': 'Редагувати',
    'save': 'Зберегти',
    'cancel': 'Скасувати',
    'hide': 'Сховати з каталогу',
    'unhide': 'Повернути в каталог',
    'confirm-hide': 'Сховати додаток із каталогу? Його можна буде повернути.',
    'view-in-catalog': 'Відкрити в каталозі',
    'versions': 'Версії',
    'no-versions': 'Версій ще немає.',
    'status-draft': 'чернетка',
    'status-published': 'опубліковано',
    'status-hidden': 'приховано',
    'status-pending_scan': 'перевірка антивірусом',
    'status-pending_review': 'чекає модератора',
    'status-approved': 'схвалено',
    'status-rejected': 'відхилено',
    'status-infected': 'знайдено загрозу',
    'review-note': 'Коментар модератора',
    'rating-title': 'Оцінка',
    'rating-none': 'Ще ніхто не оцінив.',
    // Plural forms by Intl.PluralRules: one / few / many (and other)
    'rating-summary-one': '★ {average} · {count} оцінка',
    'rating-summary-few': '★ {average} · {count} оцінки',
    'rating-summary-many': '★ {average} · {count} оцінок',
    'rating-summary-other': '★ {average} · {count} оцінки',
    'rating-yours': 'Ваша оцінка:',
    'rating-star': '{n} з 5',
    'rating-sign-in': 'Увійдіть, щоб оцінити',
    'rating-thanks': 'Дякуємо! Ваша оцінка ({stars}★) зʼявиться в списку протягом години.',
    'rating-removed': 'Оцінку прибрано. Список оновиться протягом години.',
    'rating-remove': 'Прибрати оцінку',
    'rating-own': 'Свій застосунок оцінити не можна.',
    'files-removed': 'Файли цієї версії видалено після відхилення.',
    'file-gone': 'Цього файлу вже немає.',
    'scan-detail': 'Результат антивірусу',
    'mod-title': 'Модерація',
    'mod-empty': 'Тут порожньо.',
    'mod-reports': 'Скарги',
    'mod-no-reports': 'Відкритих скарг немає.',
    'approve': 'Схвалити',
    'reject': 'Відхилити',
    'reject-reason': 'Причина відхилення (побачить автор):',
    'approve-note': 'Коментар для автора (необовʼязково):',
    'resolve': 'Закрити скаргу',
    'ban': 'Заблокувати автора',
    'confirm-ban': 'Заблокувати {login}? Усі його додатки буде приховано.',
    'hand-over': 'Передати автору',
    'hand-over-prompt': 'GitHub-логін автора (він має хоча б раз увійти на сайт):',
    'unclaimed': 'ще не передано автору',
    'mod-apps': 'Усі елементи',
    'mod-users': 'Користувачі',
    'owner': 'Власник',
    'confirm-owner': 'Передати «{slug}» користувачу {login}?',
    'role-user': 'користувач',
    'role-moderator': 'модератор',
    'role-banned': 'заблоковано',
    'role-main_admin': 'головний адмін',
    'role-admin': 'адмін',
    'mod-roles': 'Ролі',
    'role': 'Роль',
    'roles-matrix': 'Хто що може',
    'roles-matrix-hint': 'Дозволи кожної ролі задано в api/src/permissions.ts. Заблоковані не можуть нічого.',
    'roles-permission': 'Дозвіл',
    'roles-you': 'ви',
    'roles-main': 'Головні адміни',
    'roles-main-hint': 'Можуть усе, зокрема призначати інших головних адмінів. Власну роль не змінює ніхто, тож хоча б один головний адмін лишається завжди.',
    'roles-staff': 'Адміни й модератори',
    'roles-no-main': 'Головних адмінів немає. Призначте першого через D1 (див. README).',
    'roles-no-staff': 'Поки нікого.',
    'roles-granted': 'призначив {by} · {date}',
    'roles-granted-date': 'з {date}',
    'roles-add': 'Додати до команди',
    'roles-add-hint': 'Людина має хоча б раз увійти на сайт. Роль діє одразу, без повторного входу.',
    'roles-login': 'GitHub-логін',
    'roles-grant': 'Призначити',
    'confirm-role': 'Змінити роль {login} на «{role}»?',
    'role-changed': 'Роль змінено.',
    'perm-review': 'Перевіряти завантаження: перегляд файлів, схвалення, відхилення',
    'perm-reports': 'Бачити й закривати скарги',
    'perm-items.edit': 'Редагувати будь-який елемент, приховувати й публікувати, змінювати автора й власника',
    'perm-items.delete': 'Видаляти елементи назавжди',
    'perm-items.import': 'Імпортувати додатки зі старого репозиторію',
    'perm-users.view': 'Бачити всіх користувачів і їхню активність',
    'perm-users.manage': 'Довіряти авторам, вести нотатки, завершувати сесії, прибирати оцінки',
    'perm-users.ban': 'Блокувати й розблоковувати',
    'perm-roles.moderator': 'Призначати й знімати модераторів',
    'perm-roles.admin': 'Призначати й знімати адмінів',
    'perm-roles.main_admin': 'Призначати й знімати головних адмінів (крім себе)',
    'perm-limits.exempt': 'Без лімітів на елементи, завантаження й зміни',
    'system-account': 'обліковий запис каталогу',
    'items-count': 'елементів: {n}',
    'joined': 'з {date}',
    'unban': 'Розблокувати',
    'confirm-unban': 'Розблокувати {login}? Приховані додатки автор зможе повернути сам, крім тих, які сховав модератор.',
    'filter': 'Пошук',
    'manage': 'Керувати',
    'details': 'Докладно',
    'close': 'Згорнути',
    'author-line': 'Рядок автора (порожньо — логін власника)',
    'created-by': 'Створив',
    'created-by-import': 'імпорт',
    'versions-count': 'версій: {n}',
    'pending-count': 'чекають: {n}',
    'reports-count': 'скарг: {n}',
    'publish': 'Опублікувати',
    'delete-item': 'Видалити назавжди',
    'confirm-delete': 'Це видалить «{slug}», усі версії, файли, оцінки й скарги. Щоб підтвердити, введіть назву папки:',
    'deleted': 'Видалено.',
    'saved': 'Збережено.',
    'item-reports': 'Скарги на цей елемент',
    'no-reports-item': 'Скарг немає.',
    'resolved': 'закрито',
    'trusted': 'Довірений автор',
    'trusted-hint': 'Без лімітів на кількість елементів (3 на день, 20 усього, 5 на перевірці). Перевірка антивірусом і модератором лишається.',
    'mod-note': 'Нотатка модераторів (бачать лише модератори)',
    'sign-out-all': 'Завершити всі сесії',
    'confirm-sign-out-all': 'Вийти з усіх пристроїв для {login}?',
    'signed-out': 'Завершено сесій: {n}.',
    'remove-ratings': 'Прибрати всі оцінки',
    'confirm-remove-ratings': 'Прибрати всі оцінки від {login}?',
    'ratings-removed': 'Прибрано оцінок: {n}.',
    'user-stats': 'Створив: {created} (сьогодні: {today}) · оцінок: {ratings} · активних сесій: {sessions}',
    'last-sign-in': 'Останній вхід: {date}',
    'never-signed-in': 'Ще не входив',
    'user-items': 'Елементи',
    'user-reports': 'Скарги від користувача',
    'handed-over': 'передано',
    'note-badge': 'є нотатка',
    'preview': 'Попередній перегляд',
    'preview-hint': 'Так елемент виглядатиме в каталозі та на Лілці після схвалення.',
    'preview-user-hint': 'Профіль користувача та все, що він опублікував.',
    'preview-card': 'Картка в списку',
    'preview-page': 'Сторінка елемента',
    'preview-review': 'Перевірка версії',
    'preview-back': '← Назад',
    'preview-refresh': 'Оновити',
    'preview-no-version': 'Версій ще немає: показано лише опис.',
    'preview-missing': 'Цією мовою немає: {fields}. Каталог покаже текст іншою мовою.',
    'field-name': 'назви',
    'field-short': 'короткого опису',
    'field-description': 'опису',
    'field-changelog': 'списку змін',
    'entry-type-short': 'Запуск',
    'created': 'Створено',
    'updated': 'Оновлено',
    'edit-item': 'Редагувати',
    'edit-version': 'Редагувати версію',
    'changelog-uk': 'Що нового (українською)',
    'changelog-en': 'Що нового (англійською)',
    'version-files-hint': 'Файли змінити не можна: вони вже перевірені. Для нових файлів автор надсилає версію знову.',
    'upload-again': 'Виправити й надіслати знову',
    'rejected-hint': 'Цю версію можна виправити й надіслати знову з тим самим номером.',
    'rejected-mod-hint': 'Автор може виправити й надіслати цю версію знову з тим самим номером. Опис ви можете змінити самі через «Редагувати».',
    'shown-range': '{from}–{to} з {total}',
    'prev-page': 'Попередня сторінка',
    'next-page': 'Наступна сторінка',
    'view': 'Переглянути',
    'download': 'Завантажити',
    'by': 'від',
    'loading': 'Завантаження...',
    'error': 'Помилка: {message}',
    'err-name': 'Файл «{name}»: дозволені лише латиниця, цифри, «.», «_» і «-».',
    'err-dup': 'Імʼя «{name}» використано двічі.',
    'err-size': 'Файл «{name}» більший за 8 МБ.',
    'err-total': 'Разом файли більші за 24 МБ.',
    'err-entry': 'Оберіть файл запуску.',
    'err-entry-type': 'Файл «{name}» не відповідає обраному типу запуску.',
    'err-image': '«{name}» має бути PNG або JPEG.',
    'err-shots': 'Не більше 6 знімків екрана.',
    'err-files': 'Не більше 16 додаткових файлів.',
    'err-model-files': 'Не більше 16 файлів моделі.',
    // My apps: drafts, withdrawn uploads, items a moderator hid
    'delete-draft': 'Видалити',
    'confirm-delete-draft': 'Видалити «{slug}» разом з усіма завантаженнями? Ідентифікатор звільниться.',
    'withdraw': 'Відкликати',
    'confirm-withdraw': 'Відкликати версію {version}? Файли буде видалено, номер можна буде використати знову.',
    'mod-hidden-title': 'Сховано модератором',
    'mod-hidden-hint': 'Повернути елемент у каталог може лише модератор. Якщо щось виправили, напишіть у Discord спільноти Лілки.',
    // Note dialog: approve, reject, hide
    'note-text': 'Текст',
    'note-presets': 'Готові причини',
    'note-presets-hint': 'Натисніть, щоб додати до тексту; його можна змінити.',
    'ok': 'Готово',
    'hide-reason': 'Чому ховаємо (побачить автор, необовʼязково):',
    // Review: what changed since the approved version
    'changes-vs': 'Порівняно з версією {version}, яку зараз отримують пристрої:',
    'changes-first': 'Перша версія: усі файли нові.',
    'change-added': 'новий',
    'change-changed': 'змінено',
    'change-same': 'без змін',
    'change-kept': 'залишено з {version}',
    'change-removed': 'прибрано',
    'show-diff': 'Що змінилося',
    'hide-diff': 'Сховати зміни',
    'diff-too-big': 'Файли завеликі для порівняння в браузері; відкрийте обидва окремо.',
    'diff-same-lines': '… {n} рядків без змін …',
    // Moderation log
    'mod-log': 'Журнал',
    'log-title': 'Журнал дій команди',
    'log-hint': 'Хто що зробив: перевірки, приховування, передачі, блокування, ролі. Нотатки про користувачів сюди не потрапляють, лише факт зміни.',
    'log-filter-app': 'Елемент (ідентифікатор)',
    'log-filter-user': 'Користувач (логін)',
    'log-apply': 'Показати',
    'log-reset': 'Усі записи',
    'log-more': 'Ще',
    'log-empty': 'Записів немає.',
    'log-open': 'Увесь журнал',
    'log-system': 'система',
    'log-version.approve': 'схвалює версію',
    'log-version.reject': 'відхиляє версію',
    'log-version.withdraw': 'відкликає версію',
    'log-version.edit': 'редагує текст версії',
    'log-item.edit': 'редагує',
    'log-item.hide': 'ховає з каталогу',
    'log-item.publish': 'публікує',
    'log-item.owner': 'передає власність',
    'log-item.author': 'змінює рядок автора',
    'log-item.delete': 'видаляє',
    'log-item.import': 'імпортує',
    'log-report.resolve': 'закриває скаргу на',
    'log-user.ban': 'блокує',
    'log-user.unban': 'розблоковує',
    'log-user.trust': 'змінює довіру до',
    'log-user.note': 'змінює нотатку про',
    'log-user.sign_out': 'завершує сесії',
    'log-user.ratings': 'прибирає оцінки',
    'log-user.role': 'змінює роль',
    'log-not-latest': 'не стала актуальною: є вища версія',
    'log-fields': 'поля: {fields}',
    'log-count': 'кількість: {n}',
    'log-trusted-yes': 'довірений',
    'log-trusted-no': 'не довірений',
    'log-draft': 'чернетка',
    'log-replaced': 'повторно',
    'perm-log': 'Бачити журнал дій команди',
  },
  en: {
    'tab-share': 'Publish',
    'tab-my': 'My apps',
    'tab-mod': 'Moderation',
    'sign-in': 'Sign in with GitHub',
    'sign-out': 'Sign out',
    'sign-in-short': 'Sign in',
    'sign-in-required': 'Sign in with GitHub to publish apps.',
    'sign-in-why': 'Only your public profile is used: name and avatar. The catalog gets no access to your repositories.',
    'banned': 'Your account was banned by a moderator.',
    'share-title': 'Publish an app, wallpaper or mod',
    'share-intro': 'Uploaded files are scanned by an antivirus and then reviewed by a moderator. The app appears in the catalog and on Lilka once approved.',
    'target': 'What to publish',
    'target-group-new': 'Publish something new',
    'target-group-version': 'New version of',
    'target-new-app': 'New app or game',
    'target-new-wallpaper': 'New wallpaper',
    'target-new-mod': 'New mod (case, printable part)',
    'target-existing': '{name} — {kind}',
    'section-app-app': 'About the app',
    'section-app-wallpaper': 'About the wallpaper',
    'section-app-mod': 'About the mod',
    'section-version': 'Version and files',
    'kind': 'Type',
    'kind-app': 'App / game',
    'kind-wallpaper': 'Wallpaper',
    'kind-mod': 'Mod (case, printable part)',
    'model-files': 'Model files (STL, 3MF, STEP…)',
    'slug': 'Identifier',
    'slug-hint': 'Latin letters, digits and dashes. Becomes part of the address and cannot change.',
    'name-uk': 'Name (Ukrainian)',
    'name-en': 'Name (English)',
    'short-uk': 'Short description (Ukrainian)',
    'short-en': 'Short description (English)',
    'desc-uk': 'Full description, Markdown (Ukrainian)',
    'desc-en': 'Full description, Markdown (English)',
    'sources': 'Source code (link)',
    'license': 'License',
    'version': 'Version',
    'keira-version': 'Minimum Keira version',
    'entry-type': 'Entry file type',
    'entry-lua': 'Lua script (.lua)',
    'entry-archive': 'Archive (.zip, .tar.gz)',
    'entry-binary': 'Firmware (.bin)',
    'changelog': 'What\'s new',
    'entry-file': 'Entry file',
    'entry-file-hint': 'The file Lilka starts when you open the app: a .lua script, .bin firmware or an archive. Put the rest of the files into Extra files.',
    'extra-files': 'Extra files (modules, resources)',
    'icon': 'Icon (PNG/JPEG)',
    'screenshots': 'Screenshots (up to 6)',
    'files-hint': 'File names: Latin letters, digits, dot, dash and underscore. Up to 8 MB per file, 24 MB total.',
    'keep-title': 'Keep from version {version}',
    'keep-hint': 'These are copied from the approved version, no need to attach them again. A new file with the same name replaces the old one.',
    'keep-icon': 'Icon ({name})',
    'keep-screenshots': 'Screenshots ({count}); new ones are added to them',
    'keep-files': 'Extra files ({count})',
    'keep-model-files': 'Model files ({count})',
    'add-files': '+ Add files',
    'drop-files': 'or drop them here',
    'picked-count': '{count} of {max}',
    'remove-file': 'Remove {name}',
    'submit': 'Send for review',
    'uploading': 'Uploading… {percent}%',
    'creating': 'Creating the app…',
    'done-title': 'Sent!',
    'done-text': 'Version {version} was received. Check its review status in "My apps".',
    'go-my': 'Go to my apps',
    'my-title': 'My apps',
    'my-empty': 'You have not published anything yet.',
    'new-version': 'New version',
    'edit': 'Edit',
    'save': 'Save',
    'cancel': 'Cancel',
    'hide': 'Hide from catalog',
    'unhide': 'Return to catalog',
    'confirm-hide': 'Hide the app from the catalog? You can bring it back later.',
    'view-in-catalog': 'Open in catalog',
    'versions': 'Versions',
    'no-versions': 'No versions yet.',
    'status-draft': 'draft',
    'status-published': 'published',
    'status-hidden': 'hidden',
    'status-pending_scan': 'antivirus scan',
    'status-pending_review': 'waiting for moderator',
    'status-approved': 'approved',
    'status-rejected': 'rejected',
    'status-infected': 'threat found',
    'review-note': 'Moderator note',
    'rating-title': 'Rating',
    'rating-none': 'No ratings yet.',
    'rating-summary-one': '★ {average} · {count} rating',
    'rating-summary-other': '★ {average} · {count} ratings',
    'rating-yours': 'Your rating:',
    'rating-star': '{n} of 5',
    'rating-sign-in': 'Sign in to rate',
    'rating-thanks': 'Thanks! Your rating ({stars}★) shows in the list within an hour.',
    'rating-removed': 'Rating removed. The list updates within an hour.',
    'rating-remove': 'Remove rating',
    'rating-own': 'You cannot rate your own app.',
    'files-removed': 'The files of this version were deleted when it was rejected.',
    'file-gone': 'This file is no longer available.',
    'scan-detail': 'Antivirus result',
    'mod-title': 'Moderation',
    'mod-empty': 'Nothing here.',
    'mod-reports': 'Reports',
    'mod-no-reports': 'No open reports.',
    'approve': 'Approve',
    'reject': 'Reject',
    'reject-reason': 'Reason for rejection (the author will see it):',
    'approve-note': 'Note for the author (optional):',
    'resolve': 'Resolve',
    'ban': 'Ban author',
    'confirm-ban': 'Ban {login}? All of their apps will be hidden.',
    'hand-over': 'Hand over to author',
    'hand-over-prompt': 'GitHub login of the author (they must have signed in once):',
    'unclaimed': 'not handed over yet',
    'mod-apps': 'All items',
    'mod-users': 'Users',
    'owner': 'Owner',
    'confirm-owner': 'Hand "{slug}" over to {login}?',
    'role-user': 'user',
    'role-moderator': 'moderator',
    'role-banned': 'banned',
    'role-main_admin': 'main admin',
    'role-admin': 'admin',
    'mod-roles': 'Roles',
    'role': 'Role',
    'roles-matrix': 'Who can do what',
    'roles-matrix-hint': "Each role's permissions are set in api/src/permissions.ts. Banned users can do nothing.",
    'roles-permission': 'Permission',
    'roles-you': 'you',
    'roles-main': 'Main admins',
    'roles-main-hint': 'They can do everything, including making other main admins. Nobody changes their own role, so at least one main admin always stays.',
    'roles-staff': 'Admins and moderators',
    'roles-no-main': 'There are no main admins. Grant the first one through D1 (see the README).',
    'roles-no-staff': 'Nobody yet.',
    'roles-granted': 'granted by {by} · {date}',
    'roles-granted-date': 'since {date}',
    'roles-add': 'Add to the team',
    'roles-add-hint': 'They must have signed in at least once. The role applies right away, without signing in again.',
    'roles-login': 'GitHub login',
    'roles-grant': 'Grant',
    'confirm-role': 'Change the role of {login} to "{role}"?',
    'role-changed': 'Role changed.',
    'perm-review': 'Review uploads: preview files, approve, reject',
    'perm-reports': 'See and close reports',
    'perm-items.edit': 'Edit any item, hide or publish it, change its author and owner',
    'perm-items.delete': 'Delete items for good',
    'perm-items.import': 'Import apps from the old repository',
    'perm-users.view': 'See every user and their activity',
    'perm-users.manage': 'Trust authors, keep notes, end sessions, remove ratings',
    'perm-users.ban': 'Ban and unban users',
    'perm-roles.moderator': 'Make and remove moderators',
    'perm-roles.admin': 'Make and remove admins',
    'perm-roles.main_admin': 'Make and remove main admins (not themselves)',
    'perm-limits.exempt': 'No limits on items, uploads and changes',
    'system-account': 'catalog account',
    'items-count': 'items: {n}',
    'joined': 'since {date}',
    'unban': 'Unban',
    'confirm-unban': 'Unban {login}? They can return their hidden apps themselves, except those a moderator hid.',
    'filter': 'Search',
    'manage': 'Manage',
    'details': 'Details',
    'close': 'Close',
    'author-line': 'Author line (empty: the owner\'s login)',
    'created-by': 'Created by',
    'created-by-import': 'import',
    'versions-count': 'versions: {n}',
    'pending-count': 'waiting: {n}',
    'reports-count': 'reports: {n}',
    'publish': 'Publish',
    'delete-item': 'Delete for good',
    'confirm-delete': 'This deletes "{slug}" with all versions, files, ratings and reports. Type the folder name to confirm:',
    'deleted': 'Deleted.',
    'saved': 'Saved.',
    'item-reports': 'Reports on this item',
    'no-reports-item': 'No reports.',
    'resolved': 'resolved',
    'trusted': 'Trusted author',
    'trusted-hint': 'No item limits (3 a day, 20 in all, 5 waiting for review). Uploads are still scanned and reviewed.',
    'mod-note': 'Moderator note (only moderators see it)',
    'sign-out-all': 'End all sessions',
    'confirm-sign-out-all': 'Sign {login} out on every device?',
    'signed-out': 'Sessions ended: {n}.',
    'remove-ratings': 'Remove all ratings',
    'confirm-remove-ratings': 'Remove every rating {login} gave?',
    'ratings-removed': 'Ratings removed: {n}.',
    'user-stats': 'Created: {created} (today: {today}) · ratings: {ratings} · active sessions: {sessions}',
    'last-sign-in': 'Last sign-in: {date}',
    'never-signed-in': 'Never signed in',
    'user-items': 'Items',
    'user-reports': 'Reports by this user',
    'handed-over': 'handed over',
    'note-badge': 'has a note',
    'preview': 'Preview',
    'preview-hint': 'How the item will look in the catalog and on Lilka once approved.',
    'preview-user-hint': 'The user\'s profile and everything they published.',
    'preview-card': 'Card in the list',
    'preview-page': 'Item page',
    'preview-review': 'Version review',
    'preview-back': '← Back',
    'preview-refresh': 'Refresh',
    'preview-no-version': 'No versions yet: only the description is shown.',
    'preview-missing': 'Missing in this language: {fields}. The catalog shows the other language instead.',
    'field-name': 'name',
    'field-short': 'short description',
    'field-description': 'description',
    'field-changelog': 'changelog',
    'entry-type-short': 'Entry',
    'created': 'Created',
    'updated': 'Updated',
    'edit-item': 'Edit',
    'edit-version': 'Edit version',
    'changelog-uk': 'Changelog (Ukrainian)',
    'changelog-en': 'Changelog (English)',
    'version-files-hint': 'Files cannot be changed: they have been scanned. For new files the author uploads the version again.',
    'upload-again': 'Fix and upload again',
    'rejected-hint': 'You can fix this version and upload it again under the same number.',
    'rejected-mod-hint': 'The author can fix this version and upload it again under the same number. You can change the description yourself with Edit.',
    'shown-range': '{from}–{to} of {total}',
    'prev-page': 'Previous page',
    'next-page': 'Next page',
    'view': 'View',
    'download': 'Download',
    'by': 'by',
    'loading': 'Loading...',
    'error': 'Error: {message}',
    'err-name': 'File "{name}": only Latin letters, digits, ".", "_" and "-" are allowed.',
    'err-dup': 'Name "{name}" is used twice.',
    'err-size': 'File "{name}" is larger than 8 MB.',
    'err-total': 'Files are larger than 24 MB in total.',
    'err-entry': 'Choose an entry file.',
    'err-entry-type': 'File "{name}" does not match the chosen entry type.',
    'err-image': '"{name}" must be a PNG or JPEG.',
    'err-shots': 'At most 6 screenshots.',
    'err-files': 'At most 16 extra files.',
    'err-model-files': 'At most 16 model files.',
    // My apps: drafts, withdrawn uploads, items a moderator hid
    'delete-draft': 'Delete',
    'confirm-delete-draft': 'Delete "{slug}" with all its uploads? The identifier becomes free again.',
    'withdraw': 'Withdraw',
    'confirm-withdraw': 'Withdraw version {version}? Its files are deleted and the number can be used again.',
    'mod-hidden-title': 'Hidden by a moderator',
    'mod-hidden-hint': 'Only a moderator can return it to the catalog. If you fixed something, write in the Lilka community Discord.',
    // Note dialog: approve, reject, hide
    'note-text': 'Text',
    'note-presets': 'Ready reasons',
    'note-presets-hint': 'Click one to add it to the text; you can edit it.',
    'ok': 'Done',
    'hide-reason': 'Why it is hidden (the author will see it, optional):',
    // Review: what changed since the approved version
    'changes-vs': 'Compared with version {version}, the one devices get now:',
    'changes-first': 'First version: every file is new.',
    'change-added': 'new',
    'change-changed': 'changed',
    'change-same': 'unchanged',
    'change-kept': 'kept from {version}',
    'change-removed': 'removed',
    'show-diff': 'What changed',
    'hide-diff': 'Hide changes',
    'diff-too-big': 'The files are too big to compare in the browser; open both on their own.',
    'diff-same-lines': '… {n} unchanged lines …',
    // Moderation log
    'mod-log': 'Log',
    'log-title': 'What the team did',
    'log-hint': 'Who did what: reviews, hiding, hand-overs, bans, roles. Notes about users are not copied here, only that one changed.',
    'log-filter-app': 'Item (identifier)',
    'log-filter-user': 'User (login)',
    'log-apply': 'Show',
    'log-reset': 'All entries',
    'log-more': 'More',
    'log-empty': 'No entries.',
    'log-open': 'Whole log',
    'log-system': 'system',
    'log-version.approve': 'approves version',
    'log-version.reject': 'rejects version',
    'log-version.withdraw': 'withdraws version',
    'log-version.edit': 'edits the text of version',
    'log-item.edit': 'edits',
    'log-item.hide': 'hides from the catalog',
    'log-item.publish': 'publishes',
    'log-item.owner': 'hands over',
    'log-item.author': 'changes the author line of',
    'log-item.delete': 'deletes',
    'log-item.import': 'imports',
    'log-report.resolve': 'closes a report on',
    'log-user.ban': 'bans',
    'log-user.unban': 'unbans',
    'log-user.trust': 'changes trust for',
    'log-user.note': 'changes the note about',
    'log-user.sign_out': 'ends the sessions of',
    'log-user.ratings': 'removes the ratings of',
    'log-user.role': 'changes the role of',
    'log-not-latest': 'did not become the latest: a higher version exists',
    'log-fields': 'fields: {fields}',
    'log-count': 'count: {n}',
    'log-trusted-yes': 'trusted',
    'log-trusted-no': 'not trusted',
    'log-draft': 'draft',
    'log-replaced': 'again',
    'perm-log': 'See the moderation log',
  },
};

// Tab labels live in index.html as [data-i18n]; the main script applies them
Object.assign(UI_STRINGS.uk, COMMUNITY_STRINGS.uk);
Object.assign(UI_STRINGS.en, COMMUNITY_STRINGS.en);

// Same limits and rules as the API, so mistakes show up before a long upload
// Ready reasons for a rejection: a click adds the text, the moderator edits it.
// In the moderator's language; most authors read both
const REJECT_PRESETS = {
  uk: [
    ['Немає знімків', 'Додайте іконку й хоча б один знімок екрана, щоб було видно, що це за застосунок.'],
    ['Посилання на код', 'Посилання на вихідний код не відкривається або веде не на цей застосунок.'],
    ['Не запускається', 'На Лілці застосунок не запускається або одразу завершується з помилкою.'],
    ['Замалий опис', 'Опис надто короткий: напишіть, що робить застосунок і як ним керувати.'],
    ['Дублікат', 'Такий елемент уже є в каталозі. Надішліть нову версію наявного замість окремого.'],
    ['Ліцензія', 'Не вказано ліцензію, або вона не дозволяє поширювати ці файли.'],
    ['Зайві файли', 'У завантаженні є файли, які застосунку не потрібні (збірка, кеш, чужий код). Приберіть їх.'],
  ],
  en: [
    ['No screenshots', 'Add an icon and at least one screenshot, so people can see what the app is.'],
    ['Source link', 'The link to the source code does not open or points at something else.'],
    ['Does not start', 'On Lilka the app does not start or quits right away with an error.'],
    ['Description too short', 'The description is too short: say what the app does and how to control it.'],
    ['Duplicate', 'This item is already in the catalog. Send a new version of it instead of a separate one.'],
    ['License', 'There is no license, or it does not allow sharing these files.'],
    ['Extra files', 'The upload has files the app does not need (build output, cache, someone else\'s code). Remove them.'],
  ],
};

// Opened inline in the review; anything else is compared by checksum only
const TEXT_FILE_RE = /\.(lua|txt|md|json|ya?ml|ini|cfg|csv|toml|py|js)$/i;

/**
 * Line diff of two texts: [' ' | '+' | '-', line] pairs, or null when the
 * changed middle is too big to compare here. Common head and tail are cut
 * first, so a small change in a big file costs little.
 */
function lineDiff(oldText, newText, limit = 4000000) {
  const a = oldText.split('\n');
  const b = newText.split('\n');
  let start = 0;
  while (start < a.length && start < b.length && a[start] === b[start]) start++;
  let endA = a.length;
  let endB = b.length;
  while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) {
    endA--;
    endB--;
  }
  const n = endA - start;
  const m = endB - start;
  if (n * m > limit) return null;
  // Longest common subsequence of the middle, filled from the end
  const width = m + 1;
  const lcs = new Uint32Array((n + 1) * width);
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      lcs[i * width + j] = a[start + i] === b[start + j] ?
          lcs[(i + 1) * width + j + 1] + 1 :
          Math.max(lcs[(i + 1) * width + j], lcs[i * width + j + 1]);
    }
  }
  const ops = [];
  for (let k = 0; k < start; k++) ops.push([' ', a[k]]);
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (a[start + i] === b[start + j]) {
      ops.push([' ', a[start + i]]);
      i++;
      j++;
    } else if (lcs[(i + 1) * width + j] >= lcs[i * width + j + 1]) {
      ops.push(['-', a[start + i++]]);
    } else {
      ops.push(['+', b[start + j++]]);
    }
  }
  while (i < n) ops.push(['-', a[start + i++]]);
  while (j < m) ops.push(['+', b[start + j++]]);
  for (let k = endA; k < a.length; k++) ops.push([' ', a[k]]);
  return ops;
}

const FILENAME_RE = /^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/;
const SLUG_RE = /^[a-z0-9][a-z0-9-]{1,47}$/;
const MAX_FILE_BYTES = 8 * 1024 * 1024;
const MAX_UPLOAD_BYTES = 24 * 1024 * 1024;
const MAX_SCREENSHOTS = 6;
const MAX_EXTRA_FILES = 16;
// Moderation lists: queue cards carry a whole version, so fewer per page
const QUEUE_PAGE_SIZE = 10;
const MOD_PAGE_SIZE = 20;
const TOKEN_KEY = 'lilka-token';
const LOGIN_STARTED_KEY = 'lilka-login-started';
// GitHub's consent page plus a slow network; the API's OAuth state lives 10 minutes
const LOGIN_WINDOW_MS = 10 * 60 * 1000;

function formatSize(bytes) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function entryTypeOf(name) {
  const lower = name.toLowerCase();
  if (lower.endsWith('.lua')) return 'lua';
  if (lower.endsWith('.bin')) return 'binary';
  if (/\.(zip|tar|tar\.gz|tgz)$/.test(lower)) return 'archive';
  return null;
}

// GitHub mark, inline so the sign-in button needs no extra request
const GITHUB_ICON = '<svg class="github-icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">' +
    '<path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 ' +
    '0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 ' +
    '1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15' +
    '-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 ' +
    '2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 ' +
    '1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';

class CommunityUI {
  constructor(app) {
    this.app = app;
    this.views = ['share', 'my', 'mod'];
    this.api = this.readApiUrl();
    this.token = null;
    this.user = null;
    // slug -> stars of the signed-in user, from /auth/me
    this.ratings = {};
    this.myApps = [];
    this.modStatus = 'pending_review';
    // Zero-based page of the open moderation tab, and its search
    this.modPage = 0;
    this.modSearch = '';
    // Preview window: object URLs of the images it fetched, and a counter so
    // a slow answer cannot draw over a preview opened after it
    this.previewImages = new Map();
    this.previewSeq = 0;
    // Resolves once the session is known, so routing can wait for it
    this.ready = this.api ? this.restoreSession() : Promise.resolve();
  }

  get enabled() {
    return !!this.api;
  }

  handles(type) {
    return this.enabled && this.views.includes(type);
  }

  // <meta name="lilka-api"> in production; a localStorage override is
  // there for developing against `wrangler dev`
  readApiUrl() {
    let url = '';
    try {
      url = localStorage.getItem('lilka-api-url') || '';
    } catch (e) {
      url = '';
    }
    if (!url) {
      const meta = document.querySelector('meta[name="lilka-api"]');
      url = meta ? meta.content.trim() : '';
    }
    return url.replace(/\/$/, '');
  }

  t(key, vars = {}) {
    const strings = COMMUNITY_STRINGS[this.app.currentLang] ||
        COMMUNITY_STRINGS[this.app.defaultLanguage];
    const text = strings[key] || COMMUNITY_STRINGS.en[key] || key;
    return text.replace(/\{(\w+)\}/g, (_, name) =>
        vars[name] !== undefined ? String(vars[name]) : '');
  }

  esc(text) {
    return this.app.escapeHtml(text == null ? '' : String(text));
  }

  // --- Roles ---------------------------------------------------------------
  // The API decides; these only choose which controls to show. The list of
  // permissions comes with /auth/me, the matrix itself from /mod/roles

  can(permission) {
    return !!this.user && (this.user.permissions || []).includes(permission);
  }

  isStaffRole(role) {
    return ['main_admin', 'admin', 'moderator'].includes(role);
  }

  isStaff() {
    return !!this.user && this.isStaffRole(this.user.role);
  }

  /** Staff roles the signed-in user may grant and take back. */
  assignableRoles() {
    return ['main_admin', 'admin', 'moderator'].filter(role => this.can(`roles.${role}`));
  }

  /** Same rules as roleChangeRefusal in api/src/permissions.ts. */
  canChangeRole(target) {
    const assignable = this.assignableRoles();
    if (!assignable.length || target.system || target.id === this.user.id) return false;
    return target.role === 'user' || assignable.includes(target.role);
  }

  roleName(role) {
    return this.t(`role-${role}`);
  }

  roleSelect(target) {
    const options = [...this.assignableRoles(), 'user'];
    return `
      <label class="form-field mod-role">
        <span class="form-label">${this.esc(this.t('role'))}</span>
        <select data-role-of="${this.esc(target.login)}" data-current="${this.esc(target.role)}">
          ${options.map(role => `<option value="${role}" ${role === target.role ? 'selected' : ''}>${
              this.esc(this.roleName(role))}</option>`).join('')}
        </select>
      </label>`;
  }

  /** Role selects in `box`: confirm, PUT, then `done(login, role)` or put the old value back. */
  bindRoleSelects(box, done) {
    box.querySelectorAll('select[data-role-of]').forEach(select => {
      select.addEventListener('change', async () => {
        const login = select.dataset.roleOf;
        const role = select.value;
        if (!confirm(this.t('confirm-role', {login, role: this.roleName(role)}))) {
          select.value = select.dataset.current;
          return;
        }
        try {
          await this.request('PUT', `/mod/users/${encodeURIComponent(login)}/role`, {role});
          select.dataset.current = role;
          done(login, role);
        } catch (error) {
          select.value = select.dataset.current;
          alert(this.t('error', {message: error.message}));
        }
      });
    });
  }

  // --- Session -------------------------------------------------------------

  async restoreSession() {
    // The API sends the token back in the fragment, which never reaches a
    // server or the analytics script's page URL
    const match = location.hash.match(/lilka_token=([^&]+)/);
    if (match) {
      history.replaceState(history.state, '', location.pathname + location.search);
      // Only a sign-in started in this tab may set the session; otherwise a
      // link carrying someone else's token would quietly sign the visitor in
      // as that person, and their uploads would land in that account
      let started = 0;
      try {
        started = Number(sessionStorage.getItem(LOGIN_STARTED_KEY)) || 0;
        sessionStorage.removeItem(LOGIN_STARTED_KEY);
      } catch (e) {
        started = 0;
      }
      if (Date.now() - started < LOGIN_WINDOW_MS) {
        this.saveToken(decodeURIComponent(match[1]));
      }
    }
    if (!this.token) {
      try {
        this.token = localStorage.getItem(TOKEN_KEY);
      } catch (e) {
        this.token = null;
      }
    }

    if (this.token) {
      try {
        const {user, ratings} = await this.request('GET', '/auth/me');
        this.user = user;
        this.ratings = ratings || {};
      } catch (e) {
        // Expired or revoked: behave as signed out. A rate limit or a network
        // hiccup is not a reason to sign the user out for good
        if (e.status === 401) this.saveToken(null);
      }
    }
    this.renderAccount();
  }

  saveToken(token) {
    this.token = token;
    try {
      if (token) {
        localStorage.setItem(TOKEN_KEY, token);
      } else {
        localStorage.removeItem(TOKEN_KEY);
      }
    } catch (e) {
      // Private mode: the session then lasts until the tab is closed
    }
  }

  signIn() {
    if (window.umami) window.umami.track('community-sign-in');
    try {
      sessionStorage.setItem(LOGIN_STARTED_KEY, String(Date.now()));
    } catch (e) {
      // Without sessionStorage the returned token is ignored; nothing else to do
    }
    location.href = `${this.api}/auth/login?return=${
        encodeURIComponent(location.href)}`;
  }

  async signOut() {
    try {
      await this.request('POST', '/auth/logout');
    } catch (e) {
      // The token is dropped locally either way
    }
    this.saveToken(null);
    this.user = null;
    this.ratings = {};
    this.renderAccount();
    if (this.views.includes(this.app.currentType)) this.show(this.app.currentType);
  }

  renderAccount() {
    const box = document.getElementById('account');
    document.querySelectorAll('.tab-button.community-tab').forEach(btn => {
      btn.hidden = !this.enabled;
    });
    if (!box) return;
    box.hidden = !this.enabled;
    if (!this.enabled) return;

    if (!this.user) {
      box.innerHTML = `
        <button class="account-signin" id="signInBtn">
          ${GITHUB_ICON}<span>${this.esc(this.t('sign-in-short'))}</span>
        </button>`;
      box.querySelector('#signInBtn').addEventListener('click', () => this.signIn());
      return;
    }

    const items = [['my', this.t('tab-my')]];
    if (this.isStaff()) items.push(['mod', this.t('tab-mod')]);
    box.innerHTML = `
      <button class="account-trigger" aria-haspopup="menu" aria-expanded="false">
        ${this.user.avatar_url ? `<img src="${this.esc(this.avatarUrl(this.user.avatar_url))}" alt="" class="account-avatar">` : ''}
        <span class="account-login">${this.esc(this.user.login)}</span>
        <span class="account-caret" aria-hidden="true">▾</span>
      </button>
      <div class="account-menu" role="menu" hidden>
        ${items.map(([type, label]) =>
            `<button role="menuitem" data-view="${type}">${this.esc(label)}</button>`).join('')}
        <hr>
        <button role="menuitem" class="account-signout">${this.esc(this.t('sign-out'))}</button>
      </div>`;

    const trigger = box.querySelector('.account-trigger');
    const menu = box.querySelector('.account-menu');
    const setOpen = open => {
      menu.hidden = !open;
      trigger.setAttribute('aria-expanded', String(open));
    };
    trigger.addEventListener('click', () => setOpen(menu.hidden));
    menu.querySelectorAll('[data-view]').forEach(btn => btn.addEventListener('click', () => {
      setOpen(false);
      if (window.umami) window.umami.track('tab-navigation', {tab: btn.dataset.view});
      this.show(btn.dataset.view);
    }));
    menu.querySelector('.account-signout').addEventListener('click', () => {
      setOpen(false);
      this.signOut();
    });

    // The menu is rebuilt on every render, so close it via whatever is current
    if (!this.menuListeners) {
      this.menuListeners = true;
      document.addEventListener('click', e => {
        const current = document.querySelector('#account .account-menu');
        if (current && !current.hidden && !e.target.closest('#account')) {
          current.hidden = true;
          document.querySelector('#account .account-trigger')
              .setAttribute('aria-expanded', 'false');
        }
      });
      document.addEventListener('keydown', e => {
        const current = document.querySelector('#account .account-menu');
        if (e.key === 'Escape' && current && !current.hidden) {
          current.hidden = true;
          const btn = document.querySelector('#account .account-trigger');
          btn.setAttribute('aria-expanded', 'false');
          btn.focus();
        }
      });
    }
  }

  avatarUrl(url, size = 48) {
    try {
      const parsed = new URL(url);
      parsed.searchParams.set('s', String(size));
      return parsed.toString();
    } catch (e) {
      return url;
    }
  }

  // --- Rating in the details view ------------------------------------------

  /**
   * Requests: none to show the average (listing.json on Pages) or your own
   * rating (it came with /auth/me), one to rate or remove a rating. Only
   * signed-in users can rate; the list picks new averages up on the next
   * hourly mirror run, this section shows them at once.
   */
  async mountRating(modalBody, type, slug, entry) {
    if (!this.enabled || !['apps', 'wallpapers', 'mods'].includes(type)) return;
    const section = document.createElement('div');
    section.className = 'modal-section rating-section';
    const header = modalBody.querySelector('.modal-header');
    if (header) header.after(section); else modalBody.prepend(section);
    section.innerHTML = `
      <h3>${this.esc(this.t('rating-title'))}</h3>
      <p class="rating-summary"></p>
      <div class="rating-action"></div>
      <p class="community-hint rating-message" hidden></p>`;
    const summary = section.querySelector('.rating-summary');
    const showSummary = (rating) => {
      summary.textContent = rating && rating.count ?
          this.t(`rating-summary-${new Intl.PluralRules(this.app.currentLang).select(rating.count)}`,
              {average: rating.average, count: rating.count}) :
          this.t('rating-none');
    };
    // Opened from the Authors page or a direct link: the list of this kind may
    // not be loaded yet. It is a static file on Pages, not a Worker request
    if (!entry) {
      await this.app.loadListing(type);
      entry = this.app.listingEntry(type, slug);
    }
    showSummary(entry && entry.rating);

    await this.ready;
    const action = section.querySelector('.rating-action');
    const message = section.querySelector('.rating-message');
    const say = (text) => {
      message.textContent = text;
      message.hidden = !text;
    };
    if (!this.user) {
      action.innerHTML = `<button class="btn-sm rating-sign-in">${this.esc(this.t('rating-sign-in'))}</button>`;
      action.querySelector('button').addEventListener('click', () => this.signIn());
      return;
    }
    if (this.user.role === 'banned') return;
    // The API refuses it too; this spares the request
    if (entry && String(entry.author || '').toLowerCase() === `@${this.user.login}`.toLowerCase()) {
      say(this.t('rating-own'));
      return;
    }

    action.innerHTML = `<span class="community-hint">${this.esc(this.t('rating-yours'))}</span>
      <span class="rating-stars" role="group">${[1, 2, 3, 4, 5].map(n =>
          `<button class="rating-star" data-stars="${n}" title="${this.esc(this.t('rating-star', {n}))}"
              aria-label="${this.esc(this.t('rating-star', {n}))}">★</button>`).join('')}</span>
      <button class="btn-sm rating-remove" hidden>${this.esc(this.t('rating-remove'))}</button>`;
    const stars = [...action.querySelectorAll('.rating-star')];
    const remove = action.querySelector('.rating-remove');
    const show = (n) => stars.forEach(b => {
      b.classList.toggle('on', Number(b.dataset.stars) <= n);
      b.setAttribute('aria-pressed', String(Number(b.dataset.stars) === (this.ratings[slug] || 0)));
    });
    const settle = () => {
      show(this.ratings[slug] || 0);
      remove.hidden = !this.ratings[slug];
    };
    settle();
    action.querySelector('.rating-stars').addEventListener('mouseleave', settle);
    const busy = (on) => [...stars, remove].forEach(b => { b.disabled = on; });

    stars.forEach(button => {
      button.addEventListener('mouseenter', () => show(Number(button.dataset.stars)));
      button.addEventListener('click', async () => {
        const n = Number(button.dataset.stars);
        // Same stars again: nothing to send
        if (this.ratings[slug] === n) return;
        busy(true);
        try {
          const result = await this.request('PUT', `/apps/${encodeURIComponent(slug)}/rating`, {stars: n});
          this.ratings[slug] = n;
          showSummary(result);
          say(this.t('rating-thanks', {stars: n}));
          if (window.umami) window.umami.track('rate', {item: slug, stars: n});
        } catch (error) {
          say(error.status === 403 ? this.t('rating-own') : this.t('error', {message: error.message}));
        } finally {
          busy(false);
          settle();
        }
      });
    });
    remove.addEventListener('click', async () => {
      busy(true);
      try {
        await this.request('DELETE', `/apps/${encodeURIComponent(slug)}/rating`);
        delete this.ratings[slug];
        say(this.t('rating-removed'));
      } catch (error) {
        say(this.t('error', {message: error.message}));
      } finally {
        busy(false);
        settle();
      }
    });
  }

  // --- API -------------------------------------------------------------------

  async request(method, path, body) {
    const headers = {};
    if (this.token) headers.Authorization = `Bearer ${this.token}`;
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    const response = await fetch(`${this.api}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const error = new Error(data.error || `HTTP ${response.status}`);
      error.status = response.status;
      throw error;
    }
    return data;
  }

  // fetch() cannot report upload progress, XMLHttpRequest can
  upload(path, form, onProgress) {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', `${this.api}${path}`);
      if (this.token) xhr.setRequestHeader('Authorization', `Bearer ${this.token}`);
      xhr.upload.addEventListener('progress', (e) => {
        if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100));
      });
      xhr.addEventListener('load', () => {
        let data = {};
        try {
          data = JSON.parse(xhr.responseText);
        } catch (e) {
          data = {};
        }
        if (xhr.status >= 200 && xhr.status < 300) {
          resolve(data);
        } else {
          reject(new Error(data.error || `HTTP ${xhr.status}`));
        }
      });
      xhr.addEventListener('error', () => reject(new Error('network error')));
      xhr.send(form);
    });
  }

  // Unapproved files need the session, so plain links would not work
  async fetchFile(url) {
    const response = await fetch(url, {
      headers: this.token ? {Authorization: `Bearer ${this.token}`} : {},
    });
    if (response.status === 404) throw new Error(this.t('file-gone'));
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.blob();
  }

  // --- Views -----------------------------------------------------------------

  container() {
    return document.getElementById('community');
  }

  async show(type, params = new URLSearchParams()) {
    await this.ready;
    this.app.currentType = type;
    this.app.showView(type);
    const query = new URLSearchParams();
    query.set('type', type);
    if (type === 'share' && params.get('app')) query.set('app', params.get('app'));
    if (type === 'share' && params.get('app') && params.get('version')) query.set('version', params.get('version'));
    if (location.search !== `?${query}`) {
      history.pushState({type}, '', `?${query}`);
    }
    window.scrollTo({top: 0});

    const box = this.container();
    if (!this.user) {
      box.innerHTML = this.renderSignInPrompt();
      box.querySelector('.community-sign-in').addEventListener('click', () => this.signIn());
      return;
    }
    if (this.user.role === 'banned') {
      box.innerHTML = `<div class="community-panel"><p>${this.esc(this.t('banned'))}</p></div>`;
      return;
    }

    box.innerHTML = `<div class="loading">${this.esc(this.t('loading'))}</div>`;
    try {
      if (type === 'share') await this.showShare(params.get('app'), params.get('version'));
      if (type === 'my') await this.showMyApps();
      if (type === 'mod') await this.showModeration();
    } catch (error) {
      box.innerHTML = `<div class="error" style="display:block">${
          this.esc(this.t('error', {message: error.message}))}</div>`;
    }
  }

  // Re-render after a language switch
  refresh() {
    this.renderAccount();
    if (this.views.includes(this.app.currentType)) {
      const params = new URLSearchParams(location.search);
      this.show(this.app.currentType, params);
    }
  }

  renderSignInPrompt() {
    return `
      <div class="community-panel community-center">
        <p>${this.esc(this.t('sign-in-required'))}</p>
        <button class="download-btn community-sign-in">${this.esc(this.t('sign-in'))}</button>
        <p class="community-hint">${this.esc(this.t('sign-in-why'))}</p>
      </div>`;
  }

  statusBadge(status) {
    return `<span class="status-badge status-${this.esc(status)}">${
        this.esc(this.t(`status-${status}`))}</span>`;
  }

  appName(app) {
    const name = app.name || {};
    return name[this.app.currentLang] || name.uk || name.en || app.slug;
  }

  // One request with every version and its review state; fetching each app
  // on its own cost a Worker request per app every time the page opened
  async loadMyApps() {
    const {items} = await this.request(
        'GET', `/users/${encodeURIComponent(this.user.login)}/apps?versions`);
    this.myApps = items;
    return this.myApps;
  }

  // The API stores UTC as `YYYY-MM-DD HH:MM:SS`; show it in the viewer's time
  formatTime(value) {
    if (!value) return '';
    const date = new Date(`${String(value).replace(' ', 'T')}Z`);
    if (Number.isNaN(date.getTime())) return String(value);
    return date.toLocaleString(this.app.currentLang === 'uk' ? 'uk-UA' : 'en-GB', {
      year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
    });
  }

  // --- Publish ---------------------------------------------------------------

  /**
   * `again` is the number of a rejected version to send once more: its text
   * fields are filled in from it, the files have to be chosen again (the API
   * deleted them with the rejection).
   */
  async showShare(preselect, again) {
    const apps = await this.loadMyApps();
    const box = this.container();
    const field = (id, label, input, hint = '') => `
      <label class="form-field" for="${id}">
        <span class="form-label">${this.esc(this.t(label))}</span>
        ${input}
        ${hint ? `<span class="community-hint">${this.esc(this.t(hint))}</span>` : ''}
      </label>`;
    // A list that grows with every pick or drop, see bindFilePicker
    const picker = (id, label, accept = '') => `
      <div class="form-field file-picker" data-picker="${id}">
        <span class="form-label" id="${id}Label">${this.esc(this.t(label))}</span>
        <ul class="file-picks" hidden></ul>
        <div class="file-picker-bar">
          <label class="file-add">
            <input id="${id}" type="file" multiple${accept ? ` accept="${accept}"` : ''} aria-labelledby="${id}Label">
            <span>${this.esc(this.t('add-files'))}</span>
          </label>
          <span class="community-hint file-drop-hint">${this.esc(this.t('drop-files'))}</span>
          <span class="community-hint file-picker-count"></span>
        </div>
      </div>`;

    box.innerHTML = `
      <div class="community-panel">
        <h2>${this.esc(this.t('share-title'))}</h2>
        <p class="community-hint">${this.esc(this.t('share-intro'))}</p>
        <form id="shareForm" class="community-form" novalidate>
          ${field('target', 'target', `
            <select id="target" name="target">
              <optgroup label="${this.esc(this.t('target-group-new'))}">
                ${['app', 'wallpaper', 'mod'].map(kind => `<option value="new:${kind}">${
                    this.esc(this.t(`target-new-${kind}`))}</option>`).join('')}
              </optgroup>
              ${apps.length ? `<optgroup label="${this.esc(this.t('target-group-version'))}">
                ${apps.map(a => this.targetOption(a.slug, this.appName(a), a.kind, a.slug === preselect)).join('')}
              </optgroup>` : ''}
            </select>`)}

          <fieldset id="appFields">
            <legend id="appLegend"></legend>
            <div class="form-row">
              ${field('slug', 'slug', '<input id="slug" name="slug" maxlength="48" autocomplete="off">', 'slug-hint')}
            </div>
            <div class="form-row">
              ${field('name_uk', 'name-uk', '<input id="name_uk" name="name_uk" maxlength="64">')}
              ${field('name_en', 'name-en', '<input id="name_en" name="name_en" maxlength="64">')}
            </div>
            <div class="form-row">
              ${field('short_uk', 'short-uk', '<input id="short_uk" name="short_uk" maxlength="200">')}
              ${field('short_en', 'short-en', '<input id="short_en" name="short_en" maxlength="200">')}
            </div>
            <div class="form-row">
              ${field('description_uk', 'desc-uk', '<textarea id="description_uk" name="description_uk" rows="5"></textarea>')}
              ${field('description_en', 'desc-en', '<textarea id="description_en" name="description_en" rows="5"></textarea>')}
            </div>
            <div class="form-row">
              ${field('sources_url', 'sources', '<input id="sources_url" name="sources_url" type="url" placeholder="https://github.com/you/your-game">')}
              ${field('license', 'license', '<input id="license" name="license" maxlength="64" placeholder="MIT">')}
            </div>
          </fieldset>

          <fieldset>
            <legend>${this.esc(this.t('section-version'))}</legend>
            <div class="form-row">
              ${field('version', 'version', '<input id="version" name="version" maxlength="32" value="1.0.0">')}
              <div class="program-only">${field('keira_version', 'keira-version', '<input id="keira_version" name="keira_version" maxlength="32" value="1.0.0">')}</div>
              <div class="program-only">${field('entry_type', 'entry-type', `
                <select id="entry_type" name="entry_type">
                  <option value="lua">${this.esc(this.t('entry-lua'))}</option>
                  <option value="archive">${this.esc(this.t('entry-archive'))}</option>
                  <option value="binary">${this.esc(this.t('entry-binary'))}</option>
                </select>`)}</div>
            </div>
            ${field('changelog', 'changelog', '<textarea id="changelog" name="changelog" rows="3"></textarea>')}
            <div class="keep-box" id="keepBox" hidden>
              <span class="form-label" id="keepTitle"></span>
              <div class="keep-options">
                ${['icon', 'screenshots', 'files'].map(part => `
                  <label class="keep-option" data-keep="${part}">
                    <input type="checkbox" id="keep_${part}">
                    <span></span>
                  </label>`).join('')}
              </div>
              <span class="community-hint">${this.esc(this.t('keep-hint'))}</span>
            </div>
            <div class="form-row">
              <div class="program-only">${field('entry', 'entry-file', '<input id="entry" name="entry" type="file" accept=".lua,.zip,.tar,.gz,.tgz,.bin">', 'entry-file-hint')}</div>
              ${picker('files', 'extra-files')}
            </div>
            <div class="form-row">
              ${field('icon', 'icon', '<input id="icon" name="icon" type="file" accept="image/png,image/jpeg">')}
              ${picker('screenshots', 'screenshots', 'image/png,image/jpeg')}
            </div>
            <p class="community-hint">${this.esc(this.t('files-hint'))}</p>
          </fieldset>

          <div class="form-error" id="shareError" hidden></div>
          <div class="form-actions">
            <button type="submit" class="download-btn" id="shareSubmit">${this.esc(this.t('submit'))}</button>
            <span class="community-hint" id="shareProgress"></span>
          </div>
        </form>
      </div>`;

    const form = box.querySelector('#shareForm');
    const target = form.querySelector('#target');
    // The one dropdown says both what kind of thing it is and whether it is
    // new: `new:<kind>` creates an item, anything else is the slug of one of
    // the user's items that gets a new version. A mod is a printable part:
    // no entry file and no Keira version
    const syncTarget = () => {
      const isNew = target.value.startsWith('new:');
      const existing = apps.find(a => a.slug === target.value);
      const kind = isNew ? target.value.slice(4) : (existing ? existing.kind : 'app');
      form.dataset.kind = kind;
      form.querySelector('#appFields').hidden = !isNew;
      form.querySelector('#appLegend').textContent = this.t(`section-app-${kind}`);
      form.querySelector('#slug').placeholder = {app: 'my-game', wallpaper: 'my-wallpaper', mod: 'my-case'}[kind];
      const isMod = kind === 'mod';
      form.querySelectorAll('.program-only').forEach(el => el.hidden = isMod);
      form.querySelector('#filesLabel').textContent = this.t(isMod ? 'model-files' : 'extra-files');
      this.syncKeep(form, existing);
      this.suggestVersion(form, existing);
    };
    target.addEventListener('change', syncTarget);
    form.querySelector('#version').addEventListener('input', () => {
      form.dataset.versionTouched = '1';
    });
    syncTarget();

    const rejected = again && (apps.find(a => a.slug === preselect)?.versions || [])
        .find(v => v.version === again && (v.status === 'rejected' || v.status === 'infected'));
    if (rejected) {
      form.querySelector('#version').value = rejected.version;
      if (rejected.keira_version) form.querySelector('#keira_version').value = rejected.keira_version;
      if (rejected.entry_type) form.querySelector('#entry_type').value = rejected.entry_type;
      form.querySelector('#changelog').value = rejected.changelog || '';
    }

    // Suggest an identifier from the name until the user types their own
    const slug = form.querySelector('#slug');
    let slugTouched = false;
    slug.addEventListener('input', () => {
      slugTouched = true;
    });
    for (const id of ['name_en', 'name_uk']) {
      form.querySelector(`#${id}`).addEventListener('input', () => {
        if (slugTouched) return;
        const source = form.querySelector('#name_en').value || form.querySelector('#name_uk').value;
        slug.value = source.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48);
      });
    }

    form.querySelector('#entry').addEventListener('change', (e) => {
      const file = e.target.files[0];
      const type = file && entryTypeOf(file.name);
      if (type) form.querySelector('#entry_type').value = type;
    });

    form.picked = {
      files: this.bindFilePicker(form, 'files', MAX_EXTRA_FILES),
      screenshots: this.bindFilePicker(form, 'screenshots', MAX_SCREENSHOTS),
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.submitShare(form);
    });
  }

  // A file input forgets its earlier files on every new pick, so the list is
  // kept here instead: each pick or drop adds to it, a file picked again
  // under the same name replaces the old one, and ✕ takes one out. Returns
  // the live array that validateFiles and submitShare read.
  bindFilePicker(form, id, max) {
    const box = form.querySelector(`[data-picker="${id}"]`);
    const input = box.querySelector('input');
    const list = box.querySelector('.file-picks');
    const count = box.querySelector('.file-picker-count');
    const picked = [];

    const render = () => {
      list.hidden = !picked.length;
      list.innerHTML = picked.map((file, i) => `
        <li>
          <span class="file-pick-name" title="${this.esc(file.name)}">${this.esc(file.name)}</span>
          <span class="file-pick-size">${formatSize(file.size)}</span>
          <button type="button" class="file-pick-remove" data-remove="${i}"
                  aria-label="${this.esc(this.t('remove-file', {name: file.name}))}">✕</button>
        </li>`).join('');
      count.textContent = picked.length ? this.t('picked-count', {count: picked.length, max}) : '';
      count.classList.toggle('over', picked.length > max);
    };
    const add = (files) => {
      // The API drops empty parts, and a dropped folder arrives as one
      for (const file of [...files].filter(f => f.size > 0)) {
        const same = picked.findIndex(f => f.name === file.name);
        if (same >= 0) picked[same] = file;
        else picked.push(file);
      }
      render();
    };

    input.addEventListener('change', () => {
      add(input.files);
      // Lets the same file be picked again after it was removed
      input.value = '';
    });
    list.addEventListener('click', (e) => {
      const button = e.target.closest('[data-remove]');
      if (!button) return;
      picked.splice(Number(button.dataset.remove), 1);
      render();
      input.focus();
    });
    box.addEventListener('dragover', (e) => {
      e.preventDefault();
      box.classList.add('dragging');
    });
    box.addEventListener('dragleave', (e) => {
      if (!box.contains(e.relatedTarget)) box.classList.remove('dragging');
    });
    box.addEventListener('drop', (e) => {
      e.preventDefault();
      box.classList.remove('dragging');
      add(e.dataTransfer.files);
    });
    return picked;
  }

  // "Keep from version X": what the approved version has that the new one can
  // reuse (keep_* on the upload). Icon and screenshots are on by default,
  // extra files off: they usually change together with the code
  syncKeep(form, existing) {
    const previous = (existing && existing.latest_version) || null;
    form.previous = previous;
    const box = form.querySelector('#keepBox');
    if (!previous) {
      box.hidden = true;
      return;
    }
    const isMod = form.dataset.kind === 'mod';
    const parts = {
      icon: previous.icon ? this.t('keep-icon', {name: previous.icon.name}) : '',
      screenshots: previous.screenshots.length ?
          this.t('keep-screenshots', {count: previous.screenshots.length}) : '',
      files: previous.files.length ?
          this.t(isMod ? 'keep-model-files' : 'keep-files', {count: previous.files.length}) : '',
    };
    for (const [part, text] of Object.entries(parts)) {
      const row = box.querySelector(`[data-keep="${part}"]`);
      row.hidden = !text;
      row.querySelector('span').textContent = text;
      row.querySelector('input').checked = !!text && part !== 'files';
    }
    form.querySelector('#keepTitle').textContent = this.t('keep-title', {version: previous.version});
    box.hidden = !Object.values(parts).some(Boolean);
  }

  // What keep_* will carry over, minus files picked again under the same name
  // (the API stores the new one then)
  keptFiles(form) {
    const previous = form.previous;
    const box = form.querySelector('#keepBox');
    const on = (part) => {
      const row = box.querySelector(`[data-keep="${part}"]`);
      return !!previous && !box.hidden && !row.hidden && row.querySelector('input').checked;
    };
    const entry = [...form.querySelector('#entry').files];
    const notPicked = (list) => (name) => !list.some(f => f.name === name);
    return {
      icon: on('icon') ? previous.icon.name : null,
      screenshots: on('screenshots') ?
          previous.screenshots.map(s => s.name).filter(notPicked(form.picked.screenshots)) : [],
      files: on('files') ?
          previous.files.map(f => f.name).filter(notPicked([...form.picked.files, ...entry])) : [],
    };
  }

  // A new version has to be higher than the earlier ones, so the form offers
  // the next one after the latest upload (1.2.3 → 1.2.4) and the Keira
  // version and entry type it had, until the author types their own
  suggestVersion(form, existing) {
    const last = existing && (existing.versions || [])
        .find(v => v.status !== 'rejected' && v.status !== 'infected');
    if (!last) {
      if (!form.dataset.versionTouched) form.querySelector('#version').value = '1.0.0';
      return;
    }
    if (!form.dataset.versionTouched) {
      const m = /^(v?(?:\d+\.)*)(\d+)$/.exec(last.version);
      if (m) form.querySelector('#version').value = `${m[1]}${Number(m[2]) + 1}`;
    }
    if (last.keira_version) form.querySelector('#keira_version').value = last.keira_version;
    if (last.entry_type && last.entry_type !== 'js') form.querySelector('#entry_type').value = last.entry_type;
  }

  targetOption(slug, name, kind, selected) {
    return `<option value="${this.esc(slug)}"${selected ? ' selected' : ''}>${
        this.esc(this.t('target-existing', {name, kind: this.t(`kind-${kind}`)}))}</option>`;
  }

  validateFiles(form) {
    const entry = form.querySelector('#entry').files[0];
    const extra = form.picked.files;
    const icon = [...form.querySelector('#icon').files];
    const shots = form.picked.screenshots;
    const entryType = form.querySelector('#entry_type').value;
    const isMod = form.dataset.kind === 'mod';

    if (!isMod) {
      if (!entry) return this.t('err-entry');
      if (entryTypeOf(entry.name) !== entryType) return this.t('err-entry-type', {name: entry.name});
    }
    // Kept files count toward the limits as the API counts them
    const kept = this.keptFiles(form);
    if (extra.length + kept.files.length > MAX_EXTRA_FILES) return this.t(isMod ? 'err-model-files' : 'err-files');
    if (shots.length + kept.screenshots.length > MAX_SCREENSHOTS) return this.t('err-shots');

    // The same picture may be both the icon and a screenshot
    const seen = new Map();
    let total = 0;
    for (const file of [...(isMod || !entry ? [] : [entry]), ...extra, ...icon, ...shots]) {
      if (!FILENAME_RE.test(file.name)) return this.t('err-name', {name: file.name});
      if (seen.has(file.name)) {
        if (seen.get(file.name) !== file.size) return this.t('err-dup', {name: file.name});
        continue;
      }
      seen.set(file.name, file.size);
      if (file.size > MAX_FILE_BYTES) return this.t('err-size', {name: file.name});
      total += file.size;
    }
    if (total > MAX_UPLOAD_BYTES) return this.t('err-total');
    for (const file of [...icon, ...shots]) {
      if (!/\.(png|jpe?g)$/i.test(file.name)) return this.t('err-image', {name: file.name});
    }
    return null;
  }

  async submitShare(form) {
    const errorBox = form.querySelector('#shareError');
    const progress = form.querySelector('#shareProgress');
    const submit = form.querySelector('#shareSubmit');
    const value = (id) => form.querySelector(`#${id}`).value.trim();
    const showError = (message) => {
      errorBox.textContent = message;
      errorBox.hidden = false;
      progress.textContent = '';
      submit.disabled = false;
    };

    errorBox.hidden = true;
    const fileError = this.validateFiles(form);
    if (fileError) return showError(fileError);

    const isNew = value('target').startsWith('new:');
    let slug = value('target');
    if (isNew) {
      slug = value('slug');
      if (!SLUG_RE.test(slug)) return showError(`${this.t('slug')}: ${this.t('slug-hint')}`);
    }

    submit.disabled = true;
    try {
      if (isNew) {
        progress.textContent = this.t('creating');
        await this.request('POST', '/apps', {
          slug,
          kind: form.dataset.kind,
          name: {uk: value('name_uk'), en: value('name_en')},
          short_description: {uk: value('short_uk'), en: value('short_en')},
          description: {uk: value('description_uk'), en: value('description_en')},
          sources_url: value('sources_url'),
          license: value('license'),
        });
        // If the upload below fails, a retry must add a version to this app
        // instead of trying to create it again
        const target = form.querySelector('#target');
        target.insertAdjacentHTML('beforeend', this.targetOption(
            slug, value('name_uk') || value('name_en') || slug, form.dataset.kind, true));
        target.value = slug;
        form.querySelector('#appFields').hidden = true;
      }

      const data = new FormData();
      const isMod = form.dataset.kind === 'mod';
      const ids = isMod ? ['version', 'changelog'] :
                          ['version', 'keira_version', 'entry_type', 'changelog'];
      for (const id of ids) data.append(id, value(id));
      if (!isMod) data.append('entry', form.querySelector('#entry').files[0]);
      for (const file of form.picked.files) data.append('files', file);
      for (const file of form.querySelector('#icon').files) data.append('icon', file);
      for (const file of form.picked.screenshots) data.append('screenshots', file);
      const kept = this.keptFiles(form);
      if (kept.icon) data.append('keep_icon', '1');
      if (kept.screenshots.length) data.append('keep_screenshots', '1');
      if (kept.files.length) data.append('keep_files', '1');

      const version = await this.upload(
          `/apps/${encodeURIComponent(slug)}/versions`, data,
          (percent) => progress.textContent = this.t('uploading', {percent}));
      if (window.umami) window.umami.track('community-upload', {app: slug});
      this.renderShareDone(version);
    } catch (error) {
      showError(this.t('error', {message: error.message}));
    }
  }

  renderShareDone(version) {
    const box = this.container();
    box.innerHTML = `
      <div class="community-panel community-center">
        <h2>✅ ${this.esc(this.t('done-title'))}</h2>
        <p>${this.esc(this.t('done-text', {version: version.version}))}</p>
        <button class="download-btn" id="goMy">${this.esc(this.t('go-my'))}</button>
      </div>`;
    box.querySelector('#goMy').addEventListener('click', () => this.show('my'));
  }

  // --- My apps ---------------------------------------------------------------

  async showMyApps() {
    const apps = await this.loadMyApps();
    const box = this.container();
    if (!apps.length) {
      box.innerHTML = `
        <div class="community-panel community-center">
          <h2>${this.esc(this.t('my-title'))}</h2>
          <p>${this.esc(this.t('my-empty'))}</p>
          <button class="download-btn" id="goShare">${this.esc(this.t('share-title'))}</button>
        </div>`;
      box.querySelector('#goShare').addEventListener('click', () => this.show('share'));
      return;
    }

    box.innerHTML = `<h2 class="community-title">${this.esc(this.t('my-title'))}</h2>
      <div class="community-list">${apps.map(a => this.renderMyApp(a)).join('')}</div>`;

    box.querySelectorAll('[data-action]').forEach(btn => {
      btn.addEventListener('click', () => this.onMyAppAction(btn));
    });
    box.querySelectorAll('[data-withdraw]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const slug = btn.closest('.community-card').dataset.slug;
        if (!confirm(this.t('confirm-withdraw', {version: btn.dataset.version}))) return;
        try {
          await this.request('DELETE', `/apps/${encodeURIComponent(slug)}/versions/${btn.dataset.withdraw}`);
          await this.showMyApps();
        } catch (error) {
          alert(this.t('error', {message: error.message}));
        }
      });
    });
    this.bindFileButtons(box);
  }

  renderMyApp(app) {
    const [catalogType] = app.catalog_path.split('/');
    // Never approved: a draft or only rejected uploads, which the author may delete
    const approved = !!app.latest_version || app.versions.some(v => v.status === 'approved');
    return `
      <div class="community-card" data-slug="${this.esc(app.slug)}">
        <div class="community-card-head">
          <div>
            <h3>${this.esc(this.appName(app))}</h3>
            <code class="community-slug">${this.esc(app.slug)}</code>
            ${this.statusBadge(app.status)}
          </div>
          <div class="community-actions">
            <button class="btn-sm" data-action="new-version">${this.esc(this.t('new-version'))}</button>
            <button class="btn-sm" data-action="edit">${this.esc(this.t('edit'))}</button>
            ${app.status === 'published' ?
                `<a class="btn-sm" href="?type=${catalogType}&item=${encodeURIComponent(app.slug)}">${this.esc(this.t('view-in-catalog'))}</a>
                 <button class="btn-sm" data-action="hide">${this.esc(this.t('hide'))}</button>` : ''}
            ${app.status === 'hidden' && !app.mod_hidden && approved ?
                `<button class="btn-sm" data-action="unhide">${this.esc(this.t('unhide'))}</button>` : ''}
            ${approved ? '' : `<button class="btn-sm danger" data-action="delete">${this.esc(this.t('delete-draft'))}</button>`}
          </div>
        </div>
        ${app.mod_hidden ? this.renderModHidden(app) : ''}
        <div class="community-edit" hidden></div>
        <h4>${this.esc(this.t('versions'))}</h4>
        ${app.versions.length ? app.versions.map((v, i) => this.renderVersion(v, true, {withdraw: true}) + (
            // Only the newest: after a later upload the rejected one is history
            i === 0 && (v.status === 'rejected' || v.status === 'infected') ? `
              <div class="community-actions">
                <span class="community-hint">${this.esc(this.t('rejected-hint'))}</span>
                <button class="btn-sm" data-action="upload-again" data-version="${this.esc(v.version)}">${this.esc(this.t('upload-again'))}</button>
              </div>` : '')).join('') :
            `<p class="community-hint">${this.esc(this.t('no-versions'))}</p>`}
      </div>`;
  }

  /** Why an item is out of the catalog when a moderator took it out: My apps and Manage. */
  renderModHidden(app, {forOwner = true} = {}) {
    // .community-note keeps whitespace (pre-wrap), so the markup has none between its parts
    const title = `<strong>${this.esc(this.t('mod-hidden-title'))}</strong>`;
    const note = app.hidden_note ? `: ${this.esc(app.hidden_note)}` : '';
    const hint = forOwner ? `<div class="community-hint">${this.esc(this.t('mod-hidden-hint'))}</div>` : '';
    return `<div class="community-note">${title}${note}${hint}</div>`;
  }

  renderVersion(v, withFiles = true, {withdraw = false} = {}) {
    const notes = [];
    if (v.review_note) {
      notes.push(`<div class="community-note"><strong>${this.esc(this.t('review-note'))}:</strong> ${this.esc(v.review_note)}</div>`);
    }
    if (v.scan_detail && v.status === 'infected') {
      notes.push(`<pre class="community-note">${this.esc(v.scan_detail)}</pre>`);
    }
    const files = [v.entry, ...v.files, v.icon, ...v.screenshots]
        .filter((f, i, all) => f && all.findIndex(o => o && o.name === f.name) === i);
    const created = this.formatTime(v.created_at);
    const meta = v.entry_type ?
        `${this.esc(v.entry_type)} · Keira ≥ ${this.esc(v.keira_version)} · ${this.esc(created)}` :
        this.esc(created);
    // The API deletes the files of rejected and infected versions; offering
    // to open them would only end in "not found"
    const removed = v.status === 'rejected' || v.status === 'infected';
    return `
      <div class="community-version">
        <div class="community-version-head">
          <strong>${this.esc(v.version)}</strong>
          ${this.statusBadge(v.status)}
          <span class="community-hint">${meta}</span>
          ${withdraw && (v.status === 'pending_scan' || v.status === 'pending_review') ?
              `<button class="btn-sm" data-withdraw="${v.id}" data-version="${this.esc(v.version)}">${this.esc(this.t('withdraw'))}</button>` : ''}
        </div>
        ${v.changelog ? `<div class="community-hint">${this.esc(v.changelog)}</div>` : ''}
        ${notes.join('')}
        ${withFiles && removed ? `<div class="community-hint">${this.esc(this.t('files-removed'))}</div>` : ''}
        ${withFiles && !removed ? `<div class="community-files">${files.map(f => `
          <span class="community-file">
            ${this.esc(f.name)}
            <button class="btn-sm" data-file-view="${this.esc(f.url)}" data-name="${this.esc(f.name)}">${this.esc(this.t('view'))}</button>
            <button class="btn-sm" data-file-download="${this.esc(f.url)}" data-name="${this.esc(f.name)}">⬇</button>
          </span>`).join('')}</div>
          <div class="community-preview" hidden></div>` : ''}
      </div>`;
  }

  // Lua and text open inline (that is what a reviewer reads), images as
  // pictures, everything else downloads
  bindFileButtons(root) {
    root.querySelectorAll('[data-file-view]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const preview = btn.closest('.community-version').querySelector('.community-preview');
        const name = btn.dataset.name;
        try {
          const blob = await this.fetchFile(btn.dataset.fileView);
          if (/\.(png|jpe?g)$/i.test(name)) {
            preview.innerHTML = `<img src="${URL.createObjectURL(blob)}" alt="${this.esc(name)}">`;
          } else if (/\.(lua|txt|md|json)$/i.test(name)) {
            const code = document.createElement('code');
            code.className = 'language-lua';
            code.textContent = await blob.text();
            preview.innerHTML = '<pre></pre>';
            preview.querySelector('pre').appendChild(code);
            if (window.hljs) window.hljs.highlightElement(code);
          } else {
            this.saveBlob(blob, name);
            return;
          }
          preview.hidden = false;
        } catch (error) {
          preview.textContent = this.t('error', {message: error.message});
          preview.hidden = false;
        }
      });
    });
    root.querySelectorAll('[data-file-download]').forEach(btn => {
      btn.addEventListener('click', async () => {
        try {
          this.saveBlob(await this.fetchFile(btn.dataset.fileDownload), btn.dataset.name);
        } catch (error) {
          alert(this.t('error', {message: error.message}));
        }
      });
    });
  }

  /**
   * A note for an approval, a rejection or hiding, in a dialog instead of
   * prompt(): room for a few lines and, for rejections, ready reasons.
   * Resolves to the trimmed text, '' when left empty, or null when cancelled.
   */
  askNote({title, required = false, presets = []}) {
    return new Promise(resolve => {
      const dialog = document.createElement('dialog');
      dialog.className = 'note-dialog';
      dialog.setAttribute('aria-labelledby', 'noteDialogTitle');
      dialog.innerHTML = `
        <form method="dialog" class="community-form">
          <h3 id="noteDialogTitle">${this.esc(title)}</h3>
          ${presets.length ? `
            <div class="note-presets" role="group" aria-label="${this.esc(this.t('note-presets'))}">
              ${presets.map(([label], i) => `<button type="button" class="btn-sm" data-preset="${i}">${this.esc(label)}</button>`).join('')}
            </div>
            <p class="community-hint">${this.esc(this.t('note-presets-hint'))}</p>` : ''}
          <label class="form-field"><span class="form-label">${this.esc(this.t('note-text'))}</span>
            <textarea rows="5" maxlength="2000"></textarea>
          </label>
          <div class="form-actions">
            <button class="download-btn" type="submit">${this.esc(this.t('ok'))}</button>
            <button class="btn-sm" type="button" data-cancel>${this.esc(this.t('cancel'))}</button>
          </div>
        </form>`;
      document.body.appendChild(dialog);
      const textarea = dialog.querySelector('textarea');
      let result = null;
      dialog.querySelectorAll('[data-preset]').forEach(btn => btn.addEventListener('click', () => {
        const text = presets[btn.dataset.preset][1];
        const current = textarea.value.trim();
        textarea.value = current ? `${current}\n${text}` : text;
        textarea.focus();
      }));
      dialog.querySelector('form').addEventListener('submit', (event) => {
        const value = textarea.value.trim();
        if (required && !value) {
          event.preventDefault();
          textarea.focus();
          return;
        }
        result = value;
      });
      dialog.querySelector('[data-cancel]').addEventListener('click', () => dialog.close());
      dialog.addEventListener('close', () => {
        dialog.remove();
        resolve(result);
      });
      dialog.showModal();
      textarea.focus();
    });
  }

  askRejectReason() {
    return this.askNote({
      title: this.t('reject-reason'),
      required: true,
      presets: REJECT_PRESETS[this.app.currentLang] || REJECT_PRESETS.en,
    });
  }

  /**
   * What a version changes against `previous`, the approved version devices
   * get now: every stored file as new, changed, unchanged, kept or removed,
   * by checksum. Changed text files get a button that shows the line diff.
   */
  renderChanges(version, previous) {
    const urls = v => {
      const map = new Map();
      for (const f of [v.entry, ...(v.files || []), v.icon, ...(v.screenshots || [])]) if (f) map.set(f.name, f.url);
      return map;
    };
    const now = urls(version);
    const before = previous ? urls(previous) : new Map();
    const old = new Map((previous ? previous.checksums || [] : []).map(c => [c.name, c]));
    const kept = new Set(version.kept || []);
    const short = c => `${formatSize(c.size)} · sha256 <code>${this.esc(c.sha256.slice(0, 12))}…</code>`;
    const rows = (version.checksums || []).map(c => {
      const was = old.get(c.name);
      const state = !previous ? 'added' : kept.has(c.name) ? 'kept' : !was ? 'added' : was.sha256 === c.sha256 ? 'same' : 'changed';
      const label = state === 'kept' ? this.t('change-kept', {version: previous.version}) : this.t(`change-${state}`);
      const diff = state === 'changed' && TEXT_FILE_RE.test(c.name) && now.has(c.name) && before.has(c.name) ?
          ` <button class="btn-sm" data-diff-old="${this.esc(before.get(c.name))}" data-diff-new="${this.esc(now.get(c.name))}"
               data-name="${this.esc(c.name)}">${this.esc(this.t('show-diff'))}</button>` : '';
      return `<li class="change change-${state}"><span class="change-tag">${this.esc(label)}</span>
          <code>${this.esc(c.name)}</code> <span class="community-hint">${short(c)}</span>${diff}</li>`;
    });
    if (previous) {
      const names = new Set((version.checksums || []).map(c => c.name));
      for (const c of previous.checksums || []) {
        if (!names.has(c.name)) {
          rows.push(`<li class="change change-removed"><span class="change-tag">${this.esc(this.t('change-removed'))}</span>
              <code>${this.esc(c.name)}</code> <span class="community-hint">${short(c)}</span></li>`);
        }
      }
    }
    if (!rows.length) return '';
    return `
      <div class="community-changes">
        <div class="community-hint">${this.esc(previous ?
            this.t('changes-vs', {version: previous.version}) : this.t('changes-first'))}</div>
        <ul class="change-list">${rows.join('')}</ul>
        <div class="community-diff" hidden></div>
      </div>`;
  }

  bindDiffButtons(root) {
    root.querySelectorAll('[data-diff-old]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const box = btn.closest('.community-changes').querySelector('.community-diff');
        if (box.dataset.name === btn.dataset.name && !box.hidden) {
          box.hidden = true;
          btn.textContent = this.t('show-diff');
          return;
        }
        root.querySelectorAll('[data-diff-old]').forEach(other => { other.textContent = this.t('show-diff'); });
        box.dataset.name = btn.dataset.name;
        box.hidden = false;
        box.textContent = this.t('loading');
        try {
          const [before, after] = await Promise.all([
            this.fetchFile(btn.dataset.diffOld).then(b => b.text()),
            this.fetchFile(btn.dataset.diffNew).then(b => b.text()),
          ]);
          box.innerHTML = `<div class="community-hint"><code>${this.esc(btn.dataset.name)}</code></div>${this.renderDiff(before, after)}`;
          btn.textContent = this.t('hide-diff');
        } catch (error) {
          box.textContent = this.t('error', {message: error.message});
        }
      });
    });
  }

  /** Changed lines with 3 lines around them; longer unchanged runs fold into one line. */
  renderDiff(before, after) {
    const ops = lineDiff(before, after);
    if (!ops) return `<p class="community-hint">${this.esc(this.t('diff-too-big'))}</p>`;
    const CONTEXT = 3;
    const near = ops.map(() => false);
    ops.forEach(([kind], i) => {
      if (kind === ' ') return;
      for (let k = Math.max(0, i - CONTEXT); k <= Math.min(ops.length - 1, i + CONTEXT); k++) near[k] = true;
    });
    const lines = [];
    let skipped = 0;
    const flush = () => {
      if (skipped) lines.push(`<span class="diff-skip">${this.esc(this.t('diff-same-lines', {n: skipped}))}</span>`);
      skipped = 0;
    };
    ops.forEach(([kind, text], i) => {
      if (!near[i]) {
        skipped++;
        return;
      }
      flush();
      const cls = kind === '+' ? 'diff-add' : kind === '-' ? 'diff-del' : 'diff-ctx';
      lines.push(`<span class="${cls}">${kind} ${this.esc(text)}</span>`);
    });
    flush();
    // Every line is its own block, so they are joined without newlines
    return `<pre class="diff">${lines.join('')}</pre>`;
  }

  // --- Moderation log ----------------------------------------------------------

  /** One line of the log: when, who, what, on what, and the note or change. */
  renderLogEntry(e) {
    const d = e.detail || {};
    const targets = [];
    if (e.app_slug) targets.push(`<code>${this.esc(e.app_slug)}</code>`);
    if (e.version) targets.push(`<strong>${this.esc(e.version)}</strong>`);
    // On an item or a version the user is its owner; on a hand-over, the new one (in from → to)
    if (e.user_login && e.action !== 'item.owner') {
      targets.push(/^(item|version)\./.test(e.action) ?
          `<span class="community-hint">(@${this.esc(e.user_login)})</span>` : `@${this.esc(e.user_login)}`);
    }
    const facts = [];
    const value = v => v === null || v === undefined || v === '' ? '—' : String(v);
    if (d.from !== undefined || d.to !== undefined) {
      const name = e.action === 'user.role' ? v => this.roleName(v) : value;
      facts.push(`${this.esc(name(d.from))} → ${this.esc(name(d.to))}`);
    }
    if (d.latest === false) facts.push(this.esc(this.t('log-not-latest')));
    if (Array.isArray(d.fields)) facts.push(this.esc(this.t('log-fields', {fields: d.fields.join(', ')})));
    if (typeof d.trusted === 'boolean') facts.push(this.esc(this.t(d.trusted ? 'log-trusted-yes' : 'log-trusted-no')));
    for (const key of ['sessions', 'ratings', 'hidden', 'versions']) {
      if (typeof d[key] === 'number') facts.push(this.esc(this.t('log-count', {n: d[key]})));
    }
    if (d.draft) facts.push(this.esc(this.t('log-draft')));
    if (d.replaced) facts.push(this.esc(this.t('log-replaced')));
    const quote = d.note || d.reason;
    return `
      <div class="log-entry">
        <div>
          <span class="community-hint">${this.esc(this.formatTime(e.created_at))}</span>
          <strong>${e.actor ? `@${this.esc(e.actor)}` : this.esc(this.t('log-system'))}</strong>
          ${this.esc(this.t(`log-${e.action}`))} ${targets.join(' ')}
          ${facts.length ? `<span class="community-hint">· ${facts.join(' · ')}</span>` : ''}
        </div>
        ${quote ? `<div class="community-note">${this.esc(quote)}</div>` : ''}
      </div>`;
  }

  /** A short log of one item or one user, inside Manage and Details. */
  renderLogSection(log, filter) {
    return `
      <h4>${this.esc(this.t('mod-log'))}</h4>
      ${log.items.length ? `<div class="log-list">${log.items.map(e => this.renderLogEntry(e)).join('')}</div>` :
          `<p class="community-hint">${this.esc(this.t('log-empty'))}</p>`}
      ${log.has_more ? `<button class="btn-sm" data-log-open="${this.esc(JSON.stringify(filter))}">${this.esc(this.t('log-open'))}</button>` : ''}`;
  }

  bindLogOpen(root) {
    root.querySelectorAll('[data-log-open]').forEach(btn => btn.addEventListener('click', () => {
      this.logFilter = JSON.parse(btn.dataset.logOpen);
      this.modStatus = 'log';
      this.show('mod');
    }));
  }

  /** The Log tab: newest first, 50 at a time, for one item or one user if asked. */
  async showLog(filter) {
    const current = this.logFilter || {};
    const query = (before) => {
      const params = new URLSearchParams();
      if (current.app) params.set('app', current.app);
      if (current.user) params.set('user', current.user);
      if (before) params.set('before', before);
      const text = params.toString();
      return `/mod/log${text ? `?${text}` : ''}`;
    };
    const first = await this.request('GET', query());
    const box = this.container();
    box.innerHTML = `
      ${filter}
      <h3 class="community-title">${this.esc(this.t('log-title'))}</h3>
      <p class="community-hint">${this.esc(this.t('log-hint'))}</p>
      <form class="community-form log-filter">
        <div class="form-row">
          <label class="form-field"><span class="form-label">${this.esc(this.t('log-filter-app'))}</span>
            <input name="app" value="${this.esc(current.app || '')}" autocomplete="off" spellcheck="false"></label>
          <label class="form-field"><span class="form-label">${this.esc(this.t('log-filter-user'))}</span>
            <input name="user" value="${this.esc(current.user || '')}" autocomplete="off" spellcheck="false"></label>
        </div>
        <div class="form-actions">
          <button class="download-btn" type="submit">${this.esc(this.t('log-apply'))}</button>
          ${current.app || current.user ? `<button class="btn-sm" type="button" data-log-reset>${this.esc(this.t('log-reset'))}</button>` : ''}
        </div>
      </form>
      <div class="log-list">${first.items.length ? first.items.map(e => this.renderLogEntry(e)).join('') :
          `<p class="community-hint">${this.esc(this.t('log-empty'))}</p>`}</div>
      <button class="btn-sm" data-log-more ${first.has_more ? '' : 'hidden'}>${this.esc(this.t('log-more'))}</button>`;

    const form = box.querySelector('.log-filter');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      this.logFilter = {
        app: form.elements.app.value.trim(),
        user: form.elements.user.value.trim().replace(/^@/, ''),
      };
      this.show('mod');
    });
    box.querySelector('[data-log-reset]')?.addEventListener('click', () => {
      this.logFilter = {};
      this.show('mod');
    });
    const list = box.querySelector('.log-list');
    const more = box.querySelector('[data-log-more]');
    let last = first.items.length ? first.items[first.items.length - 1].id : null;
    more.addEventListener('click', async () => {
      try {
        const page = await this.request('GET', query(last));
        list.insertAdjacentHTML('beforeend', page.items.map(e => this.renderLogEntry(e)).join(''));
        if (page.items.length) last = page.items[page.items.length - 1].id;
        more.hidden = !page.has_more;
      } catch (error) {
        alert(this.t('error', {message: error.message}));
      }
    });
  }

  saveBlob(blob, name) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async onMyAppAction(btn) {
    const card = btn.closest('.community-card');
    const slug = card.dataset.slug;
    const action = btn.dataset.action;
    const path = `/apps/${encodeURIComponent(slug)}`;
    try {
      if (action === 'new-version') {
        this.show('share', new URLSearchParams({app: slug}));
        return;
      }
      if (action === 'upload-again') {
        this.show('share', new URLSearchParams({app: slug, version: btn.dataset.version}));
        return;
      }
      if (action === 'edit') {
        this.renderEditForm(card, this.myApps.find(a => a.slug === slug));
        return;
      }
      if (action === 'hide') {
        if (!confirm(this.t('confirm-hide'))) return;
        await this.request('PATCH', path, {status: 'hidden'});
      }
      if (action === 'unhide') {
        await this.request('PATCH', path, {status: 'published'});
      }
      if (action === 'delete') {
        if (!confirm(this.t('confirm-delete-draft', {slug}))) return;
        await this.request('DELETE', path, {confirm: slug});
      }
      await this.showMyApps();
    } catch (error) {
      alert(this.t('error', {message: error.message}));
    }
  }

  renderEditForm(card, app) {
    const box = card.querySelector('.community-edit');
    const input = (id, label, value, tag = 'input') => `
      <label class="form-field"><span class="form-label">${this.esc(this.t(label))}</span>
        ${tag === 'textarea' ?
            `<textarea data-field="${id}" rows="4">${this.esc(value)}</textarea>` :
            `<input data-field="${id}" value="${this.esc(value)}">`}
      </label>`;
    const n = app.name || {}, s = app.short_description || {}, d = app.description || {};
    box.innerHTML = `
      <div class="community-form">
        <div class="form-row">${input('name_uk', 'name-uk', n.uk)}${input('name_en', 'name-en', n.en)}</div>
        <div class="form-row">${input('short_uk', 'short-uk', s.uk)}${input('short_en', 'short-en', s.en)}</div>
        <div class="form-row">${input('description_uk', 'desc-uk', d.uk, 'textarea')}${input('description_en', 'desc-en', d.en, 'textarea')}</div>
        <div class="form-row">${input('sources_url', 'sources', app.sources_url)}${input('license', 'license', app.license)}</div>
        <div class="form-error" hidden></div>
        <div class="form-actions">
          <button class="download-btn" data-edit="save">${this.esc(this.t('save'))}</button>
          <button class="btn-sm" data-edit="cancel">${this.esc(this.t('cancel'))}</button>
        </div>
      </div>`;
    box.hidden = false;
    const get = (id) => box.querySelector(`[data-field="${id}"]`).value.trim();
    box.querySelector('[data-edit="cancel"]').addEventListener('click', () => {
      box.hidden = true;
    });
    box.querySelector('[data-edit="save"]').addEventListener('click', async () => {
      try {
        await this.request('PATCH', `/apps/${encodeURIComponent(app.slug)}`, {
          name: {uk: get('name_uk'), en: get('name_en')},
          short_description: {uk: get('short_uk'), en: get('short_en')},
          description: {uk: get('description_uk'), en: get('description_en')},
          sources_url: get('sources_url'),
          license: get('license'),
        });
        await this.showMyApps();
      } catch (error) {
        const errorBox = box.querySelector('.form-error');
        errorBox.textContent = this.t('error', {message: error.message});
        errorBox.hidden = false;
      }
    });
  }

  // --- Moderation ------------------------------------------------------------

  async showModeration() {
    if (!this.isStaff()) {
      this.container().innerHTML = `<p class="community-hint">${this.esc(this.t('mod-empty'))}</p>`;
      return;
    }
    const statuses = this.can('review') ? ['pending_review', 'pending_scan', 'infected', 'rejected', 'approved'] : [];
    // Only the tabs this role can use; Roles is there for every staff member
    const tabs = [
      ...statuses.map(s => [s, this.t(`status-${s}`)]),
      ...(this.can('items.edit') ? [['apps', this.t('mod-apps')]] : []),
      ...(this.can('users.view') ? [['users', this.t('mod-users')]] : []),
      ...(this.can('log') ? [['log', this.t('mod-log')]] : []),
      ['roles', this.t('mod-roles')],
    ];
    if (!tabs.some(([s]) => s === this.modStatus)) this.modStatus = tabs[0][0];
    const filter = `
      <h2 class="community-title">${this.esc(this.t('mod-title'))}</h2>
      <div class="community-filter">
        ${tabs.map(([s, label]) => `<button class="page-btn ${s === this.modStatus ? 'active' : ''}" data-status="${s}">${
            this.esc(label)}</button>`).join('')}
      </div>`;
    const bindTabs = (box) => box.querySelectorAll('[data-status]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.modStatus = btn.dataset.status;
        // A search is kept only for a jump from a user to their item, or into the log
        this.modSearch = '';
        this.logFilter = {};
        this.modPage = 0;
        this.show('mod');
      });
    });
    if (this.modStatus === 'apps' || this.modStatus === 'users') {
      await this.showModerationLists(filter);
      bindTabs(this.container());
      return;
    }
    if (this.modStatus === 'roles') {
      await this.showRoles(filter);
      bindTabs(this.container());
      return;
    }
    if (this.modStatus === 'log') {
      await this.showLog(filter);
      bindTabs(this.container());
      return;
    }

    // A page at a time: the approved tab alone holds every version the
    // catalog has ever published
    const offset = this.modPage * QUEUE_PAGE_SIZE;
    const [queue, reports] = await Promise.all([
      this.request('GET', `/mod/queue?status=${this.modStatus}&limit=${QUEUE_PAGE_SIZE}&offset=${offset}`),
      this.can('reports') ? this.request('GET', '/mod/reports') : {items: []},
    ]);
    // An API from before paging sends up to 100 items and no total
    const total = typeof queue.total === 'number' ? queue.total : queue.items.length;
    const pages = typeof queue.total === 'number' ? Math.max(1, Math.ceil(total / QUEUE_PAGE_SIZE)) : 1;
    if (this.modPage >= pages && this.modPage > 0) {
      // The last item of the last page was just approved or rejected
      this.modPage = pages - 1;
      await this.showModeration();
      return;
    }
    const box = this.container();
    const pager = this.renderPager(this.modPage, pages);

    box.innerHTML = `
      ${filter}
      ${queue.items.length ? `<p class="community-hint mod-range">${
          this.esc(this.rangeText(offset, queue.items.length, total))}</p>` : ''}
      ${pager}
      <div class="community-list">
        ${queue.items.length ? queue.items.map(item => this.renderQueueItem(item)).join('') :
            `<p class="community-hint">${this.esc(this.t('mod-empty'))}</p>`}
      </div>
      ${pager}
      <h3 class="community-title">${this.esc(this.t('mod-reports'))}</h3>
      <div class="community-list">
        ${reports.items.length ? reports.items.map(r => `
          <div class="community-card" data-report="${r.id}">
            <div class="community-card-head">
              <div>
                <code class="community-slug">${this.esc(r.slug)}</code>
                <span class="community-hint">${this.esc(this.t('by'))} ${this.esc(r.reporter)} · ${this.esc(this.formatTime(r.created_at))}</span>
                <p>${this.esc(r.reason)}</p>
              </div>
              <div class="community-actions">
                <button class="btn-sm" data-preview-app="${this.esc(r.slug)}">${this.esc(this.t('preview'))}</button>
                <button class="btn-sm" data-resolve="${r.id}">${this.esc(this.t('resolve'))}</button>
              </div>
            </div>
          </div>`).join('') : `<p class="community-hint">${this.esc(this.t('mod-no-reports'))}</p>`}
      </div>`;

    bindTabs(box);
    this.bindPager(box, page => {
      this.modPage = page;
      this.show('mod');
    });
    box.querySelectorAll('[data-mod]').forEach(btn => {
      btn.addEventListener('click', () => this.onModAction(btn));
    });
    box.querySelectorAll('[data-resolve]').forEach(btn => {
      btn.addEventListener('click', async () => {
        await this.request('POST', `/mod/reports/${btn.dataset.resolve}/resolve`);
        this.show('mod');
      });
    });
    this.bindPanelToggles(box);
    this.bindPreviewButtons(box);
    this.bindFileButtons(box);
    this.bindDiffButtons(box);
  }

  /** "21–40 of 135" above a page of results. */
  rangeText(start, count, total) {
    return this.t('shown-range', {from: start + 1, to: start + count, total});
  }

  /** Page buttons like the catalog's: the first, the last and up to 7 around the current one. */
  renderPager(page, pages) {
    if (pages <= 1) return '';
    const max = 7;
    let start = Math.max(0, page - Math.floor(max / 2));
    const end = Math.min(pages - 1, start + max - 1);
    start = Math.max(0, end - max + 1);
    const button = i => `<button class="page-btn${i === page ? ' active' : ''}" data-page="${i}"${
        i === page ? ' aria-current="page"' : ''}>${i + 1}</button>`;
    const gap = '<span class="page-ellipsis">...</span>';
    const numbers = [];
    if (start > 0) numbers.push(button(0), start > 1 ? gap : '');
    for (let i = start; i <= end; i++) numbers.push(button(i));
    if (end < pages - 1) numbers.push(end < pages - 2 ? gap : '', button(pages - 1));
    return `
      <nav class="pagination mod-pager">
        <button class="btn" data-page="${page - 1}" aria-label="${this.esc(this.t('prev-page'))}"${page === 0 ? ' disabled' : ''}>←</button>
        <div class="page-numbers">${numbers.join('')}</div>
        <button class="btn" data-page="${page + 1}" aria-label="${this.esc(this.t('next-page'))}"${
            page >= pages - 1 ? ' disabled' : ''}>→</button>
      </nav>`;
  }

  bindPager(root, onPage) {
    root.querySelectorAll('.mod-pager [data-page]').forEach(btn => btn.addEventListener('click', () => {
      if (!btn.disabled) onPage(Number(btn.dataset.page));
    }));
  }

  /**
   * The Apps and Users tabs. Both need the user list (the owner selector
   * offers everyone who has signed in), so they share one pair of requests.
   * The lists come whole, so searching costs no requests; only one page of
   * cards is drawn, since every item card carries a selector of all users.
   */
  async showModerationLists(filter) {
    const isApps = this.modStatus === 'apps';
    const [apps, users] = await Promise.all([
      isApps ? this.request('GET', '/mod/apps') : null,
      this.request('GET', '/mod/users'),
    ]);
    const box = this.container();
    const options = users.items.filter(u => u.role !== 'banned')
        .map(u => `<option value="${this.esc(u.login)}">${this.esc(u.system ? `${u.login} (${this.t('system-account')})` : u.login)}</option>`)
        .join('');
    const all = isApps ? apps.items : users.items;
    const searchText = isApps ?
        a => [a.slug, a.name.uk || '', a.name.en || '', a.author, a.owner, a.created_by || ''].join(' ').toLowerCase() :
        u => [u.login, u.name || ''].join(' ').toLowerCase();

    box.innerHTML = `
      ${filter}
      <div class="form-field mod-search">
        <input type="search" placeholder="${this.esc(this.t('filter'))}" aria-label="${this.esc(this.t('filter'))}">
      </div>
      <div class="mod-results"></div>`;
    const search = box.querySelector('.mod-search input');
    const results = box.querySelector('.mod-results');

    const draw = () => {
      const q = this.modSearch.trim().toLowerCase();
      const matches = q ? all.filter(x => searchText(x).includes(q)) : all;
      const pages = Math.max(1, Math.ceil(matches.length / MOD_PAGE_SIZE));
      this.modPage = Math.min(this.modPage, pages - 1);
      const start = this.modPage * MOD_PAGE_SIZE;
      const page = matches.slice(start, start + MOD_PAGE_SIZE);
      const pager = this.renderPager(this.modPage, pages);
      results.innerHTML = `
        ${page.length ? `<p class="community-hint mod-range">${this.esc(this.rangeText(start, page.length, matches.length))}</p>` : ''}
        ${pager}
        <div class="community-list">
          ${page.length ? page.map(x => isApps ? this.renderModApp(x, options) : this.renderModUser(x)).join('') :
              `<p class="community-hint">${this.esc(this.t('mod-empty'))}</p>`}
        </div>
        ${pager}`;
      this.bindPager(results, n => {
        this.modPage = n;
        draw();
        window.scrollTo({top: 0});
      });
      this.bindListCards(results);
    };

    search.value = this.modSearch;
    search.addEventListener('input', () => {
      this.modSearch = search.value;
      this.modPage = 0;
      draw();
    });
    draw();
  }

  /** Owner selectors, ban buttons, panels and previews of one drawn page of cards. */
  bindListCards(root) {
    root.querySelectorAll('select[data-owner-of]').forEach(select => {
      select.value = select.dataset.current;
      select.addEventListener('change', async () => {
        const slug = select.dataset.ownerOf;
        const login = select.value;
        if (!confirm(this.t('confirm-owner', {slug, login}))) {
          select.value = select.dataset.current;
          return;
        }
        try {
          await this.request('PATCH', `/apps/${encodeURIComponent(slug)}`, {owner: login});
          select.dataset.current = login;
        } catch (error) {
          select.value = select.dataset.current;
          alert(this.t('error', {message: error.message}));
        }
      });
    });
    root.querySelectorAll('[data-user-action]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const login = btn.dataset.login;
        const action = btn.dataset.userAction;
        if (!confirm(this.t(`confirm-${action}`, {login}))) return;
        try {
          await this.request('POST', `/mod/users/${encodeURIComponent(login)}/${action}`);
          this.show('mod');
        } catch (error) {
          alert(this.t('error', {message: error.message}));
        }
      });
    });
    this.bindPanelToggles(root);
    this.bindPreviewButtons(root);
  }

  // Panels load on demand: one or two requests when opened, none for the list
  bindPanelToggles(root) {
    const toggle = (btn, open) => btn.addEventListener('click', async () => {
      const panel = btn.closest('.community-card').querySelector('.mod-panel');
      if (!panel.hidden) {
        panel.hidden = true;
        btn.textContent = btn.dataset.label;
        return;
      }
      btn.dataset.label = btn.dataset.label || btn.textContent;
      btn.textContent = this.t('close');
      panel.hidden = false;
      panel.innerHTML = `<div class="loading">${this.esc(this.t('loading'))}</div>`;
      try {
        await open(panel);
      } catch (error) {
        panel.innerHTML = `<p class="form-error">${this.esc(this.t('error', {message: error.message}))}</p>`;
      }
    });
    root.querySelectorAll('[data-manage]').forEach(btn =>
      toggle(btn, panel => this.renderItemPanel(panel, btn.dataset.manage)));
    root.querySelectorAll('[data-details]').forEach(btn =>
      toggle(btn, panel => this.renderUserPanel(panel, btn.dataset.details)));
  }

  bindPreviewButtons(root) {
    root.querySelectorAll('[data-preview-app]').forEach(btn => btn.addEventListener('click', () => {
      const versionId = Number(btn.dataset.previewVersion) || null;
      this.previewApp(btn.dataset.previewApp, {versionId});
    }));
    root.querySelectorAll('[data-preview-user]').forEach(btn => btn.addEventListener('click', () =>
      this.previewUser(btn.dataset.previewUser)));
  }

  // --- Preview -----------------------------------------------------------------

  /**
   * Opens the catalog's details window for a preview. `load(body, alive)`
   * fills it; `alive()` turns false once another preview was opened or the
   * window was closed, so a slow answer draws nothing.
   */
  async openPreview(load) {
    const modal = document.getElementById('modal');
    const body = document.getElementById('modalBody');
    const seq = ++this.previewSeq;
    const alive = () => seq === this.previewSeq && modal.style.display === 'block';
    // Not a catalog item: a language switch must not re-render it as one
    this.app._currentManifest = null;
    this.app._currentManifestName = null;
    this.releasePreviewImages();
    body.innerHTML = `<div class="loading">${this.esc(this.t('loading'))}</div>`;
    modal.style.display = 'block';
    const content = modal.querySelector('.modal-content');
    if (content) content.scrollTop = 0;
    try {
      await load(body, alive);
    } catch (error) {
      if (alive()) {
        body.innerHTML = `<p class="form-error">${this.esc(this.t('error', {message: error.message}))}</p>`;
      }
    }
  }

  // Files of unapproved versions need the session, so an <img> cannot load
  // them by URL. Each is fetched once per preview and kept as an object URL,
  // so switching the language or the version costs no requests
  previewImage(url) {
    if (!this.previewImages.has(url)) {
      this.previewImages.set(url, this.fetchFile(url)
          .then(blob => URL.createObjectURL(blob))
          .catch(() => null));
    }
    return this.previewImages.get(url);
  }

  releasePreviewImages() {
    for (const pending of this.previewImages.values()) {
      pending.then(url => url && URL.revokeObjectURL(url));
    }
    this.previewImages = new Map();
  }

  /**
   * An item as the catalog will show it, built from the API rather than the
   * mirror so it works before approval: the card in the list, the item page,
   * then the version under review with its files. `versionId` picks the
   * version (the newest by default); `back` returns to where it was opened.
   */
  async previewApp(slug, {versionId = null, back = null} = {}) {
    await this.openPreview(async (body, alive) => {
      const app = await this.request('GET', `/apps/${encodeURIComponent(slug)}`);
      if (!alive()) return;
      const newest = app.versions.length ? app.versions[0].id : null;
      await this.renderAppPreview(body, {
        app,
        back,
        lang: this.app.currentLang,
        versionId: app.versions.some(v => v.id === versionId) ? versionId : newest,
      }, alive);
    });
  }

  async renderAppPreview(body, state, alive) {
    const {app, lang} = state;
    const other = lang === 'uk' ? 'en' : 'uk';
    const version = app.versions.find(v => v.id === state.versionId) || null;
    // The API deletes the files of rejected and infected versions
    const removed = !!version && (version.status === 'rejected' || version.status === 'infected');
    const text = map => (map && (map[lang] || map[other])) || '';
    // The catalog falls back to the other language; the moderator should know
    const missing = [['field-name', app.name], ['field-short', app.short_description], ['field-description', app.description]]
        .filter(([, map]) => map && !map[lang] && map[other])
        .map(([key]) => this.t(key));

    const images = version && !removed ? [version.icon, ...version.screenshots].filter(Boolean) : [];
    const urls = new Map();
    await Promise.all(images.map(async f => {
      const url = await this.previewImage(f.url);
      if (url) urls.set(f.name, url);
    }));
    if (!alive()) return;
    const icon = version && version.icon ? urls.get(version.icon.name) : null;
    const shots = images.filter(f => f !== version.icon).map(f => urls.get(f.name)).filter(Boolean);
    this.app.currentScreenshots = shots;

    // Same rule as the catalog: a relative image named like the icon or a
    // screenshot shows that file
    const markdown = source => {
      if (!source || !source.trim()) return '';
      const template = document.createElement('template');
      template.innerHTML = this.app.renderMarkdown(source);
      template.content.querySelectorAll('img[src]').forEach(img => {
        const src = img.getAttribute('src');
        if (/^([a-z][a-z0-9+.-]*:|\/)/i.test(src)) return;
        let file = src.split(/[?#]/)[0].split('/').pop();
        try {
          file = decodeURIComponent(file);
        } catch (e) {
          return;
        }
        if (urls.has(file)) img.setAttribute('src', urls.get(file));
      });
      return template.innerHTML;
    };
    const section = (title, html) => html ?
        `<div class="modal-section"><h3>${title}</h3><div class="markdown-content">${html}</div></div>` : '';
    const changelog = version ?
        (lang === 'en' ? version.changelog_en || version.changelog : version.changelog || version.changelog_en) : '';

    const name = text(app.name) || app.slug;
    const sources = app.sources_url && /^https?:\/\//i.test(app.sources_url) ?
        `<a href="${this.esc(app.sources_url)}" target="_blank" rel="noopener noreferrer nofollow ugc">${this.esc(app.sources_url)}</a>` : '—';
    const facts = [
      ['slug', `<code>${this.esc(app.slug)}</code>`],
      ['kind', this.esc(this.t(`kind-${app.kind}`))],
      ['owner', this.esc(app.owner ? app.owner.login : '')],
      ...(version && version.entry_type ? [
        ['keira-version', `≥ ${this.esc(version.keira_version)}`],
        ['entry-type-short', this.esc(version.entry_type)],
      ] : []),
      ['license', this.esc(app.license || '—')],
      ['sources', sources],
      ['created', this.esc(this.formatTime(app.created_at))],
      ['updated', this.esc(this.formatTime(app.updated_at))],
    ];
    const versionSelect = app.versions.length > 1 ? `
      <select class="mod-preview-version" aria-label="${this.esc(this.t('version'))}">
        ${app.versions.map(v => `<option value="${v.id}"${v.id === state.versionId ? ' selected' : ''}>${
            this.esc(v.version)} · ${this.esc(this.t(`status-${v.status}`))}</option>`).join('')}
      </select>` : '';
    const waiting = !!version && (version.status === 'pending_review' || version.status === 'pending_scan');
    const canApprove = this.can('review') && !!version && version.status === 'pending_review';
    const canReject = this.can('review') && waiting;
    const previous = app.latest_version && version && app.latest_version.id !== version.id ? app.latest_version : null;

    body.innerHTML = `
      <div class="mod-preview">
        <div class="mod-preview-bar">
          <div class="mod-preview-title">
            ${state.back ? `<button class="btn-sm" data-preview-back>${this.esc(this.t('preview-back'))}</button>` : ''}
            <strong>${this.esc(this.t('preview'))}</strong>
            ${this.statusBadge(app.status)}
          </div>
          <div class="community-actions">
            <span class="mod-preview-langs">${['uk', 'en'].map(l => `<button class="page-btn${l === lang ? ' active' : ''}" data-preview-lang="${l}">${
                l.toUpperCase()}</button>`).join('')}</span>
            ${versionSelect}
            <button class="btn-sm" data-preview-refresh>${this.esc(this.t('preview-refresh'))}</button>
          </div>
        </div>
        <p class="community-hint">${this.esc(this.t('preview-hint'))}</p>
        ${missing.length ? `<p class="community-hint mod-alert">${this.esc(this.t('preview-missing', {fields: missing.join(', ')}))}</p>` : ''}
        ${version ? '' : `<p class="community-hint mod-alert">${this.esc(this.t('preview-no-version'))}</p>`}

        <div class="mod-preview-top">
          <div>
            <div class="mod-preview-label">${this.esc(this.t('preview-card'))}</div>
            <div class="item-card mod-preview-card">
              ${icon ? `<img src="${icon}" alt="" class="icon">` : ''}
              <h3>${this.esc(name)}</h3>
              <div class="author">${this.esc(app.author)}</div>
              <div class="short-desc">${this.esc(text(app.short_description))}</div>
            </div>
          </div>
          <dl class="mod-preview-facts">
            ${facts.map(([key, value]) => `<dt>${this.esc(this.t(key))}</dt><dd>${value}</dd>`).join('')}
          </dl>
        </div>

        <div class="mod-preview-label">${this.esc(this.t('preview-page'))}</div>
        <div class="mod-preview-page">
          <div class="modal-header">
            <h2>${this.esc(name)}</h2>
            <div class="author">${this.esc(app.author)}</div>
          </div>
          ${icon ? `<img src="${icon}" alt="" class="modal-icon">` : ''}
          ${shots.length ? `
            <div class="modal-section">
              <h3>📷 Screenshots</h3>
              <div class="screenshots-gallery">
                ${shots.map((url, i) => `<img src="${url}" alt="Screenshot" class="screenshot-thumb" data-index="${i}">`).join('')}
              </div>
            </div>` : ''}
          ${section('📝 Description', markdown(text(app.description)))}
          ${section('📋 Changelog', markdown(changelog))}
          ${version && version.security ? this.app.renderSecuritySection({security: version.security}) : ''}
          ${app.sources_url ? this.app.renderSourcesSection({
              sources: {type: app.sources_type || 'url', location: {origin: app.sources_url}}}) : ''}
        </div>

        ${version ? `
          <div class="mod-preview-label">${this.esc(this.t('preview-review'))}</div>
          <div class="mod-preview-review">
            ${this.renderVersion(version)}
            ${version.scan_detail && version.status !== 'infected' ?
                `<div class="community-hint">${this.esc(this.t('scan-detail'))}: ${this.esc(version.scan_detail)}</div>` : ''}
            ${waiting ? this.renderChanges(version, previous) : ''}
            ${removed ? `<p class="community-hint">${this.esc(this.t('rejected-mod-hint'))}</p>` : ''}
          </div>` : ''}

        <div class="form-actions mod-preview-actions">
          ${canApprove ? `<button class="download-btn" data-preview-review="approve">${this.esc(this.t('approve'))}</button>` : ''}
          ${canReject ? `<button class="btn-sm" data-preview-review="reject">${this.esc(this.t('reject'))}</button>` : ''}
          ${this.can('items.edit') ? `<button class="btn-sm" data-preview-edit>${this.esc(this.t('edit-item'))}</button>` : ''}
        </div>
        <div class="community-card mod-preview-editor" hidden><div class="mod-panel"></div></div>
      </div>`;

    const rerender = change => this.renderAppPreview(body, {...state, ...change}, alive);
    body.querySelector('[data-preview-back]')?.addEventListener('click', () => state.back());
    body.querySelectorAll('[data-preview-lang]').forEach(btn =>
      btn.addEventListener('click', () => rerender({lang: btn.dataset.previewLang})));
    body.querySelector('.mod-preview-version')?.addEventListener('change', (e) =>
      rerender({versionId: Number(e.target.value)}));
    body.querySelector('[data-preview-refresh]').addEventListener('click', () =>
      this.previewApp(app.slug, {versionId: state.versionId, back: state.back}));
    body.querySelectorAll('.screenshot-thumb').forEach(img =>
      img.addEventListener('click', () => this.app.openLightbox(Number(img.dataset.index))));
    body.querySelectorAll('[data-preview-review]').forEach(btn =>
      btn.addEventListener('click', () => this.reviewFromPreview(version, btn.dataset.previewReview)));
    body.querySelector('[data-preview-edit]')?.addEventListener('click', async () => {
      const editor = body.querySelector('.mod-preview-editor');
      editor.hidden = !editor.hidden;
      if (editor.hidden) return;
      const panel = editor.querySelector('.mod-panel');
      panel.innerHTML = `<div class="loading">${this.esc(this.t('loading'))}</div>`;
      try {
        await this.renderItemPanel(panel, app.slug);
      } catch (error) {
        panel.innerHTML = `<p class="form-error">${this.esc(this.t('error', {message: error.message}))}</p>`;
      }
      editor.scrollIntoView({behavior: 'smooth', block: 'start'});
    });
    this.bindSecurityButtons(body);
    this.bindFileButtons(body);
    this.bindDiffButtons(body);
  }

  async reviewFromPreview(version, action) {
    const note = action === 'approve' ? await this.askNote({title: this.t('approve-note')}) : await this.askRejectReason();
    if (note === null || (action === 'reject' && !note)) return;
    try {
      await this.request('POST', `/mod/versions/${version.id}/${action}`,
          action === 'approve' ? {note: note || undefined} : {note});
    } catch (error) {
      alert(this.t('error', {message: error.message}));
      return;
    }
    this.app.closeModal();
    this.show('mod');
  }

  // The catalog's security section, with its info toggle and copy buttons
  bindSecurityButtons(root) {
    const infoBtn = root.querySelector('.security-info-btn');
    const info = root.querySelector('.security-info');
    if (infoBtn && info) {
      infoBtn.addEventListener('click', (e) => {
        e.preventDefault();
        info.hidden = !info.hidden;
        infoBtn.setAttribute('aria-expanded', String(!info.hidden));
      });
    }
    root.querySelectorAll('.copy-hash-btn').forEach(btn => btn.addEventListener('click', (e) => {
      e.preventDefault();
      navigator.clipboard.writeText(btn.dataset.hash).then(() => {
        const original = btn.textContent;
        btn.textContent = '✓';
        setTimeout(() => btn.textContent = original, 1500);
      });
    }));
  }

  /** A user at a glance: profile, standing and everything they own, each item one click from its preview. */
  async previewUser(login) {
    await this.openPreview(async (body, alive) => {
      const {user, stats, items, reports} = await this.request('GET', `/mod/users/${encodeURIComponent(login)}`);
      if (!alive()) return;
      const role = user.system ? this.t('system-account') : this.t(`role-${user.role}`);
      const facts = [user.location, user.company].filter(Boolean).map(f => this.esc(f));
      if (user.blog && /^https?:\/\//i.test(user.blog)) {
        facts.push(`<a href="${this.esc(user.blog)}" target="_blank" rel="noopener noreferrer nofollow ugc">${this.esc(user.blog)}</a>`);
      }
      if (!user.system) {
        facts.push(`<a href="https://github.com/${encodeURIComponent(user.login)}" target="_blank" rel="noopener noreferrer">GitHub</a>`);
      }
      const lastSignIn = stats.last_sign_in ?
          this.t('last-sign-in', {date: this.formatTime(stats.last_sign_in)}) : this.t('never-signed-in');
      body.innerHTML = `
        <div class="mod-preview">
          <div class="mod-preview-bar">
            <div class="mod-preview-title">
              <strong>${this.esc(this.t('preview'))}</strong>
              ${user.role === 'banned' ? `<span class="status-badge status-rejected">${this.esc(role)}</span>` : ''}
            </div>
          </div>
          <p class="community-hint">${this.esc(this.t('preview-user-hint'))}</p>
          <div class="mod-user-hero">
            ${user.avatar_url ?
                `<img src="${this.esc(this.avatarUrl(user.avatar_url, 160))}" alt="" class="mod-user-avatar">` :
                '<div class="mod-user-avatar"></div>'}
            <div>
              <h2>${this.esc(user.name || user.login)}</h2>
              <div class="community-hint">@${this.esc(user.login)} · ${this.esc(role)}${
                  user.trusted ? ` · ${this.esc(this.t('trusted'))}` : ''}</div>
              ${user.bio ? `<p>${this.esc(user.bio)}</p>` : ''}
              ${facts.length ? `<p class="community-hint">${facts.join(' · ')}</p>` : ''}
              <p class="community-hint">${this.esc(this.t('joined', {date: this.formatTime(user.created_at)}))} · ${this.esc(lastSignIn)}</p>
              <p class="community-hint">${this.esc(this.t('user-stats', {
                  created: stats.created, today: stats.created_today, ratings: stats.ratings, sessions: stats.sessions}))}</p>
            </div>
          </div>
          ${user.mod_note ? `<div class="community-note"><strong>${this.esc(this.t('mod-note'))}:</strong> ${this.esc(user.mod_note)}</div>` : ''}
          <div class="modal-section">
            <h3>${this.esc(this.t('user-items'))} · ${items.length}</h3>
            ${items.length ? `<div class="mod-user-grid">${items.map(a => `
              <button type="button" class="mod-user-card" data-preview-item="${this.esc(a.slug)}">
                <strong>${this.esc(this.appName(a))}</strong>
                <code class="community-slug">${this.esc(a.slug)}</code>
                <span>${this.statusBadge(a.status)}</span>
                <span class="community-hint">${this.esc(this.t(`kind-${a.kind}`))} · ${this.esc(this.formatTime(a.created_at))}${
                    a.own ? '' : ` · ${this.esc(this.t('handed-over'))}`}</span>
              </button>`).join('')}</div>` : `<p class="community-hint">${this.esc(this.t('mod-empty'))}</p>`}
          </div>
          <div class="modal-section">
            <h3>${this.esc(this.t('user-reports'))}</h3>
            ${reports.length ? reports.map(r => `
              <div class="community-note"><code>${this.esc(r.slug)}</code> ${this.esc(r.reason)}
                <span class="community-hint">· ${this.esc(this.formatTime(r.created_at))}${r.resolved ? ` · ${this.esc(this.t('resolved'))}` : ''}</span>
              </div>`).join('') : `<p class="community-hint">${this.esc(this.t('no-reports-item'))}</p>`}
          </div>
        </div>`;
      body.querySelectorAll('[data-preview-item]').forEach(btn => btn.addEventListener('click', () =>
        this.previewApp(btn.dataset.previewItem, {back: () => this.previewUser(login)})));
    });
  }

  /**
   * Roles: the permission matrix as the API defines it, the main admins,
   * admins and moderators with who granted the role, and a form to add
   * someone. One request, two when the form needs the user list.
   */
  async showRoles(filter) {
    const assignable = this.assignableRoles();
    const [roles, users] = await Promise.all([
      this.request('GET', '/mod/roles'),
      assignable.length && this.can('users.view') ? this.request('GET', '/mod/users') : null,
    ]);
    const columns = roles.roles.filter(role => role !== 'banned');
    const mark = yes => yes ?
        `<span class="perm-yes" role="img" aria-label="✓">✓</span>` :
        `<span class="perm-no" role="img" aria-label="—">—</span>`;
    const person = u => `
      ${u.avatar_url ? `<img src="${this.esc(this.avatarUrl(u.avatar_url))}" alt="" class="account-avatar">` : ''}
      <div>
        <h3>${this.esc(u.name || u.login)}</h3>
        <code class="community-slug">@${this.esc(u.login)}</code>`;
    const staffCard = u => {
      const granted = u.granted_by ?
          this.t('roles-granted', {by: `@${u.granted_by}`, date: this.formatTime(u.granted_at)}) :
          this.t('roles-granted-date', {date: this.formatTime(u.granted_at)});
      const target = {id: u.id, login: u.login, role: u.role};
      return `
        <div class="community-card">
          <div class="community-card-head">
            <div class="role-person">${person(u)}
                <span class="community-hint">${this.esc(this.roleName(u.role))} · ${this.esc(granted)}</span>
              </div>
            </div>
            <div class="community-actions">${this.canChangeRole(target) ? this.roleSelect(target) : ''}</div>
          </div>
        </div>`;
    };
    const mains = roles.staff.filter(u => u.role === 'main_admin');
    const others = roles.staff.filter(u => u.role !== 'main_admin');
    // Candidates for the form: people who signed in and have no role yet
    const candidates = users ? users.items.filter(u => !u.system && u.role === 'user') : [];

    this.container().innerHTML = `
      ${filter}
      <h3 class="community-title">${this.esc(this.t('roles-matrix'))}</h3>
      <div class="role-matrix-wrap">
        <table class="role-matrix">
          <thead>
            <tr>
              <th scope="col">${this.esc(this.t('roles-permission'))}</th>
              ${columns.map(role => `<th scope="col" class="${role === this.user.role ? 'is-you' : ''}">
                <span class="role-name">${this.esc(this.roleName(role))}</span>${
                    role === this.user.role ? `<div class="community-hint">${this.esc(this.t('roles-you'))}</div>` : ''}
              </th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${roles.permissions.map(permission => `
              <tr>
                <th scope="row">${this.esc(this.t(`perm-${permission}`))}<div class="community-hint"><code>${this.esc(permission)}</code></div></th>
                ${columns.map(role => `<td class="${role === this.user.role ? 'is-you' : ''}">${
                    mark((roles.matrix[role] || []).includes(permission))}</td>`).join('')}
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
      <p class="community-hint">${this.esc(this.t('roles-matrix-hint'))}</p>

      <h3 class="community-title">${this.esc(this.t('roles-main'))}</h3>
      <div class="community-list">
        ${mains.length ? mains.map(staffCard).join('') :
            `<p class="community-hint mod-alert">${this.esc(this.t('roles-no-main'))}</p>`}
        <p class="community-hint">${this.esc(this.t('roles-main-hint'))}</p>
      </div>

      <h3 class="community-title">${this.esc(this.t('roles-staff'))}</h3>
      <div class="community-list">
        ${others.length ? others.map(staffCard).join('') :
            `<p class="community-hint">${this.esc(this.t('roles-no-staff'))}</p>`}
      </div>

      ${assignable.length ? `
        <h3 class="community-title">${this.esc(this.t('roles-add'))}</h3>
        <form class="community-panel community-form role-add">
          <div class="form-row">
            <label class="form-field"><span class="form-label">${this.esc(this.t('roles-login'))}</span>
              <input name="login" list="roleCandidates" required autocomplete="off" spellcheck="false">
              <datalist id="roleCandidates">${candidates.map(u =>
                  `<option value="${this.esc(u.login)}">${this.esc(u.name || '')}</option>`).join('')}</datalist>
            </label>
            <label class="form-field"><span class="form-label">${this.esc(this.t('role'))}</span>
              <select name="role">${assignable.map(role =>
                  `<option value="${role}">${this.esc(this.roleName(role))}</option>`).join('')}</select>
            </label>
          </div>
          <p class="community-hint">${this.esc(this.t('roles-add-hint'))}</p>
          <div class="form-error" hidden></div>
          <div class="form-actions">
            <button class="download-btn" type="submit">${this.esc(this.t('roles-grant'))}</button>
          </div>
        </form>` : ''}`;

    const box = this.container();
    this.bindRoleSelects(box, () => this.show('mod'));
    const form = box.querySelector('.role-add');
    if (form) {
      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        const login = form.elements.login.value.trim().replace(/^@/, '');
        const role = form.elements.role.value;
        const errorBox = form.querySelector('.form-error');
        errorBox.hidden = true;
        if (!login || !confirm(this.t('confirm-role', {login, role: this.roleName(role)}))) return;
        try {
          await this.request('PUT', `/mod/users/${encodeURIComponent(login)}/role`, {role});
          this.show('mod');
        } catch (error) {
          errorBox.textContent = this.t('error', {message: error.message});
          errorBox.hidden = false;
        }
      });
    }
  }

  /** Everything about one item: fields, status, versions with files and review, reports, delete. */
  async renderItemPanel(panel, slug) {
    const path = `/apps/${encodeURIComponent(slug)}`;
    const [app, reports, log] = await Promise.all([
      this.request('GET', path),
      this.request('GET', `/mod/reports?slug=${encodeURIComponent(slug)}`),
      this.can('log') ? this.request('GET', `/mod/log?app=${encodeURIComponent(slug)}`) : null,
    ]);
    const n = app.name || {}, s = app.short_description || {}, d = app.description || {};
    const field = (id, label, value, tag = 'input') => `
      <label class="form-field"><span class="form-label">${this.esc(this.t(label))}</span>
        ${tag === 'textarea' ?
            `<textarea data-field="${id}" rows="5">${this.esc(value)}</textarea>` :
            `<input data-field="${id}" value="${this.esc(value)}">`}
      </label>`;
    const [catalogType] = app.catalog_path.split('/');
    // Imported items keep their historic author line; null shows the owner's login
    const authorLine = app.author === `@${app.owner.login}` ? '' : app.author;
    panel.innerHTML = `
      ${app.mod_hidden ? this.renderModHidden(app, {forOwner: false}) : ''}
      <div class="community-form">
        <div class="form-row">${field('name_uk', 'name-uk', n.uk)}${field('name_en', 'name-en', n.en)}</div>
        <div class="form-row">${field('short_uk', 'short-uk', s.uk)}${field('short_en', 'short-en', s.en)}</div>
        <div class="form-row">${field('description_uk', 'desc-uk', d.uk, 'textarea')}${field('description_en', 'desc-en', d.en, 'textarea')}</div>
        <div class="form-row">${field('sources_url', 'sources', app.sources_url)}${field('license', 'license', app.license)}</div>
        <div class="form-row">${field('author', 'author-line', authorLine)}</div>
        <div class="form-error" hidden></div>
        <p class="community-hint mod-saved" hidden></p>
        <div class="form-actions">
          <button class="download-btn" data-item="save">${this.esc(this.t('save'))}</button>
          ${app.status === 'published' ?
              `<button class="btn-sm" data-item="hide">${this.esc(this.t('hide'))}</button>
               <a class="btn-sm" href="?type=${this.esc(catalogType)}&item=${encodeURIComponent(app.slug)}">${this.esc(this.t('view-in-catalog'))}</a>` :
              `<button class="btn-sm" data-item="publish">${this.esc(this.t('publish'))}</button>`}
          ${this.can('items.delete') ?
              `<button class="btn-sm danger" data-item="delete">${this.esc(this.t('delete-item'))}</button>` : ''}
        </div>
      </div>
      <h4>${this.esc(this.t('versions'))}</h4>
      ${app.versions.length ? app.versions.map(v => {
        // Rejected and infected versions have no files left: the author sends them again
        const editable = v.status !== 'rejected' && v.status !== 'infected';
        return `
        <div class="mod-version" data-version="${v.id}">
          ${this.renderVersion(v)}
          ${v.status === 'pending_review' || v.status === 'pending_scan' ?
              this.renderChanges(v, app.latest_version && app.latest_version.id !== v.id ? app.latest_version : null) : ''}
          <div class="community-actions">
            ${this.can('review') && v.status === 'pending_review' ? `<button class="download-btn" data-review="approve">${this.esc(this.t('approve'))}</button>` : ''}
            ${this.can('review') && editable && v.status !== 'approved' ?
                `<button class="btn-sm" data-review="reject">${this.esc(this.t('reject'))}</button>` : ''}
            <button class="btn-sm" data-preview-app="${this.esc(app.slug)}" data-preview-version="${v.id}">${this.esc(this.t('preview'))}</button>
            ${editable && this.can('review') ? `<button class="btn-sm" data-edit-version>${this.esc(this.t('edit-version'))}</button>` : ''}
          </div>
          ${editable && this.can('review') ? `
            <div class="community-form mod-version-edit" hidden>
              ${v.entry_type ? `
                <label class="form-field"><span class="form-label">${this.esc(this.t('keira-version'))}</span>
                  <input data-version-field="keira_version" maxlength="32" value="${this.esc(v.keira_version)}">
                </label>` : ''}
              <div class="form-row">
                <label class="form-field"><span class="form-label">${this.esc(this.t('changelog-uk'))}</span>
                  <textarea data-version-field="changelog" rows="3">${this.esc(v.changelog || '')}</textarea>
                </label>
                <label class="form-field"><span class="form-label">${this.esc(this.t('changelog-en'))}</span>
                  <textarea data-version-field="changelog_en" rows="3">${this.esc(v.changelog_en || '')}</textarea>
                </label>
              </div>
              <p class="community-hint">${this.esc(this.t('version-files-hint'))}</p>
              <div class="form-actions">
                <button class="download-btn" data-save-version>${this.esc(this.t('save'))}</button>
              </div>
            </div>` : editable ? '' : `<p class="community-hint">${this.esc(this.t('rejected-mod-hint'))}</p>`}
        </div>`;
      }).join('') : `<p class="community-hint">${this.esc(this.t('no-versions'))}</p>`}
      <h4>${this.esc(this.t('item-reports'))}</h4>
      ${reports.items.length ? reports.items.map(r => `
        <div class="community-note">
          ${this.esc(r.reason)}
          <div class="community-hint">${this.esc(this.t('by'))} ${this.esc(r.reporter)} · ${this.esc(this.formatTime(r.created_at))}${
              r.resolved ? ` · ${this.esc(this.t('resolved'))}` :
                  ` · <button class="btn-sm" data-resolve-report="${r.id}">${this.esc(this.t('resolve'))}</button>`}</div>
        </div>`).join('') : `<p class="community-hint">${this.esc(this.t('no-reports-item'))}</p>`}
      ${log ? this.renderLogSection(log, {app: slug}) : ''}`;
    this.bindFileButtons(panel);
    this.bindDiffButtons(panel);
    this.bindLogOpen(panel);

    const get = (id) => panel.querySelector(`[data-field="${id}"]`).value.trim();
    const errorBox = panel.querySelector('.form-error');
    const saved = panel.querySelector('.mod-saved');
    const run = async (work, message) => {
      errorBox.hidden = true;
      saved.hidden = true;
      try {
        await work();
        if (message) {
          saved.textContent = message;
          saved.hidden = false;
        }
        return true;
      } catch (error) {
        errorBox.textContent = this.t('error', {message: error.message});
        errorBox.hidden = false;
        return false;
      }
    };
    const reload = () => this.renderItemPanel(panel, slug);

    panel.querySelector('[data-item="save"]').addEventListener('click', () => run(() =>
      this.request('PATCH', path, {
        name: {uk: get('name_uk'), en: get('name_en')},
        short_description: {uk: get('short_uk'), en: get('short_en')},
        description: {uk: get('description_uk'), en: get('description_en')},
        sources_url: get('sources_url'),
        license: get('license'),
        author: get('author') || null,
      }), this.t('saved')));
    panel.querySelectorAll('[data-item="hide"], [data-item="publish"]').forEach(btn => btn.addEventListener('click', async () => {
      let body = {status: 'published'};
      if (btn.dataset.item === 'hide') {
        // The owner sees the reason in My apps; only a moderator brings the item back
        const note = await this.askNote({title: this.t('hide-reason')});
        if (note === null) return;
        body = {status: 'hidden', note: note || undefined};
      }
      if (await run(() => this.request('PATCH', path, body))) reload();
    }));
    panel.querySelector('[data-item="delete"]')?.addEventListener('click', async () => {
      const typed = prompt(this.t('confirm-delete', {slug}), '');
      if (typed === null) return;
      if (await run(() => this.request('DELETE', `/mod/apps/${encodeURIComponent(slug)}`, {confirm: typed.trim()}))) {
        panel.closest('.community-card').innerHTML = `<p class="community-hint">${this.esc(this.t('deleted'))} <code>${this.esc(slug)}</code></p>`;
      }
    });
    panel.querySelectorAll('[data-review]').forEach(btn => btn.addEventListener('click', async () => {
      const id = btn.closest('.mod-version').dataset.version;
      let body;
      if (btn.dataset.review === 'approve') {
        const note = await this.askNote({title: this.t('approve-note')});
        if (note === null) return;
        body = {note: note || undefined};
      } else {
        const note = await this.askRejectReason();
        if (!note) return;
        body = {note};
      }
      if (await run(() => this.request('POST', `/mod/versions/${id}/${btn.dataset.review}`, body))) reload();
    }));
    panel.querySelectorAll('[data-resolve-report]').forEach(btn => btn.addEventListener('click', async () => {
      if (await run(() => this.request('POST', `/mod/reports/${btn.dataset.resolveReport}/resolve`))) reload();
    }));
    panel.querySelectorAll('[data-edit-version]').forEach(btn => btn.addEventListener('click', () => {
      const form = btn.closest('.mod-version').querySelector('.mod-version-edit');
      form.hidden = !form.hidden;
    }));
    panel.querySelectorAll('[data-save-version]').forEach(btn => btn.addEventListener('click', async () => {
      const box = btn.closest('.mod-version');
      const body = {};
      box.querySelectorAll('[data-version-field]').forEach(input => {
        const value = input.value.trim();
        body[input.dataset.versionField] = input.dataset.versionField === 'keira_version' ? value : value || null;
      });
      if (await run(() => this.request('PATCH', `/mod/versions/${box.dataset.version}`, body))) reload();
    }));
    this.bindPreviewButtons(panel);
  }

  /** One user: profile, activity, items, reports; note, trusted, sessions, ratings, ban. */
  async renderUserPanel(panel, login) {
    const base = `/mod/users/${encodeURIComponent(login)}`;
    const [{user, stats, items, reports}, log] = await Promise.all([
      this.request('GET', base),
      this.can('log') ? this.request('GET', `/mod/log?user=${encodeURIComponent(login)}`) : null,
    ]);
    const facts = [user.location, user.company].filter(Boolean).map(f => this.esc(f));
    if (user.blog && /^https?:\/\//i.test(user.blog)) {
      facts.push(`<a href="${this.esc(user.blog)}" target="_blank" rel="noopener noreferrer nofollow ugc">${this.esc(user.blog)}</a>`);
    }
    const lastSignIn = stats.last_sign_in ?
        this.t('last-sign-in', {date: this.formatTime(stats.last_sign_in)}) : this.t('never-signed-in');
    // Staff are not banned: whoever may take the role away does that first (the API refuses too)
    const banAction = !this.can('users.ban') || user.system || this.isStaffRole(user.role) ? '' : user.role === 'banned' ?
        `<button class="btn-sm" data-user="unban">${this.esc(this.t('unban'))}</button>` :
        `<button class="btn-sm danger" data-user="ban">${this.esc(this.t('ban'))}</button>`;
    const granted = user.role_granted_at ? ` · ${this.t(user.role_granted_by ? 'roles-granted' : 'roles-granted-date',
        {by: user.role_granted_by, date: this.formatTime(user.role_granted_at)})}` : '';
    const roleLine = user.system ? '' : this.canChangeRole(user) ?
        `<div class="form-row">${this.roleSelect(user)}</div>` :
        `<p class="community-hint">${this.esc(this.t('role'))}: ${this.esc(this.roleName(user.role))}${this.esc(granted)}</p>`;
    const manage = this.can('users.manage');
    panel.innerHTML = `
      ${user.bio ? `<p>${this.esc(user.bio)}</p>` : ''}
      ${facts.length ? `<p class="community-hint">${facts.join(' · ')}</p>` : ''}
      <p class="community-hint">${this.esc(this.t('user-stats', {
          created: stats.created, today: stats.created_today, ratings: stats.ratings, sessions: stats.sessions}))} · ${
          this.esc(lastSignIn)}</p>
      ${roleLine}
      <div class="community-form">
        ${user.system || !manage ? '' : `
          <label class="mod-check">
            <input type="checkbox" data-user-field="trusted" ${user.trusted ? 'checked' : ''}>
            <span><strong>${this.esc(this.t('trusted'))}</strong><br><span class="community-hint">${this.esc(this.t('trusted-hint'))}</span></span>
          </label>`}
        ${manage ? `
          <label class="form-field"><span class="form-label">${this.esc(this.t('mod-note'))}</span>
            <textarea data-user-field="note" rows="3" maxlength="2000">${this.esc(user.mod_note || '')}</textarea>
          </label>` : ''}
        <div class="form-error" hidden></div>
        <p class="community-hint mod-saved" hidden></p>
        <div class="form-actions">
          ${manage ? `<button class="download-btn" data-user="save">${this.esc(this.t('save'))}</button>` : ''}
          ${user.system || !manage ? '' : `
            <button class="btn-sm" data-user="sign-out">${this.esc(this.t('sign-out-all'))}</button>
            <button class="btn-sm" data-user="ratings">${this.esc(this.t('remove-ratings'))}</button>`}
          ${banAction}
        </div>
      </div>
      <h4>${this.esc(this.t('user-items'))}</h4>
      ${items.length ? `<div class="mod-user-items">${items.map(a => `
        <div class="mod-user-item">
          <button class="btn-sm" data-goto="${this.esc(a.slug)}">${this.esc(a.name[this.app.currentLang] || a.name.uk || a.name.en || a.slug)}</button>
          <button class="btn-sm" data-preview-app="${this.esc(a.slug)}">${this.esc(this.t('preview'))}</button>
          ${this.statusBadge(a.status)}
          <span class="community-hint">${this.esc(a.kind)} · ${this.esc(this.formatTime(a.created_at))}${a.own ? '' : ` · ${this.esc(this.t('handed-over'))}`}</span>
        </div>`).join('')}</div>` : `<p class="community-hint">${this.esc(this.t('mod-empty'))}</p>`}
      <h4>${this.esc(this.t('user-reports'))}</h4>
      ${reports.length ? reports.map(r => `
        <div class="community-note"><code>${this.esc(r.slug)}</code> ${this.esc(r.reason)}
          <span class="community-hint">· ${this.esc(this.formatTime(r.created_at))}${r.resolved ? ` · ${this.esc(this.t('resolved'))}` : ''}</span>
        </div>`).join('') : `<p class="community-hint">${this.esc(this.t('no-reports-item'))}</p>`}
      ${log ? this.renderLogSection(log, {user: login}) : ''}`;
    this.bindLogOpen(panel);

    const errorBox = panel.querySelector('.form-error');
    const saved = panel.querySelector('.mod-saved');
    const run = async (work, message) => {
      errorBox.hidden = true;
      saved.hidden = true;
      try {
        const result = await work();
        if (message) {
          saved.textContent = message(result);
          saved.hidden = false;
        }
        return true;
      } catch (error) {
        errorBox.textContent = this.t('error', {message: error.message});
        errorBox.hidden = false;
        return false;
      }
    };
    this.bindRoleSelects(panel, () => this.renderUserPanel(panel, login));
    panel.querySelector('[data-user="save"]')?.addEventListener('click', () => {
      const trusted = panel.querySelector('[data-user-field="trusted"]');
      const body = {note: panel.querySelector('[data-user-field="note"]').value.trim() || null};
      if (trusted) body.trusted = trusted.checked;
      run(() => this.request('PATCH', base, body), () => this.t('saved'));
    });
    panel.querySelector('[data-user="sign-out"]')?.addEventListener('click', () => {
      if (!confirm(this.t('confirm-sign-out-all', {login}))) return;
      run(() => this.request('POST', `${base}/sign-out`), r => this.t('signed-out', {n: r.sessions}));
    });
    panel.querySelector('[data-user="ratings"]')?.addEventListener('click', () => {
      if (!confirm(this.t('confirm-remove-ratings', {login}))) return;
      run(() => this.request('DELETE', `${base}/ratings`), r => this.t('ratings-removed', {n: r.ratings}));
    });
    panel.querySelectorAll('[data-user="ban"], [data-user="unban"]').forEach(btn => btn.addEventListener('click', async () => {
      const action = btn.dataset.user;
      if (!confirm(this.t(`confirm-${action}`, {login}))) return;
      if (await run(() => this.request('POST', `${base}/${action}`))) this.renderUserPanel(panel, login);
    }));
    // An item opens in All items, found by its folder name
    panel.querySelectorAll('[data-goto]').forEach(btn => btn.addEventListener('click', () => {
      this.modSearch = btn.dataset.goto;
      this.modStatus = 'apps';
      this.modPage = 0;
      this.show('mod');
    }));
    this.bindPreviewButtons(panel);
  }

  renderModApp(a, options) {
    const name = a.name[this.app.currentLang] || a.name.uk || a.name.en || a.slug;
    const facts = [
      this.t('versions-count', {n: a.versions}),
      a.pending ? this.t('pending-count', {n: a.pending}) : '',
      a.rating && a.rating.count ? `★ ${a.rating.average} (${a.rating.count})` : '',
      a.open_reports ? this.t('reports-count', {n: a.open_reports}) : '',
      `${this.t('created-by')}: ${a.created_by || this.t('created-by-import')}`,
    ].filter(Boolean);
    return `
      <div class="community-card" data-slug="${this.esc(a.slug)}">
        <div class="community-card-head">
          <div>
            <h3>${this.esc(name)}</h3>
            <code class="community-slug">${this.esc(a.slug)}</code>
            ${this.statusBadge(a.status)}
            <span class="community-hint">${this.esc(a.kind)} · ${this.esc(this.t('by'))} ${this.esc(a.author)}${
                a.unclaimed ? ` · ${this.esc(this.t('unclaimed'))}` : ''}</span>
            <div class="community-hint${a.open_reports ? ' mod-alert' : ''}">${this.esc(facts.join(' · '))}</div>
          </div>
          <div class="community-actions">
            <label class="form-field mod-owner">
              <span class="form-label">${this.esc(this.t('owner'))}</span>
              <select data-owner-of="${this.esc(a.slug)}" data-current="${this.esc(a.owner)}">${options}</select>
            </label>
            <button class="btn-sm" data-preview-app="${this.esc(a.slug)}">${this.esc(this.t('preview'))}</button>
            <button class="btn-sm" data-manage="${this.esc(a.slug)}">${this.esc(this.t('manage'))}</button>
          </div>
        </div>
        <div class="mod-panel" hidden></div>
      </div>`;
  }

  renderModUser(u) {
    const role = u.system ? this.t('system-account') : this.roleName(u.role);
    // The catalog account and staff cannot be banned (the API refuses too)
    const action = !this.can('users.ban') || u.system || this.isStaffRole(u.role) ? '' : u.role === 'banned' ?
        `<button class="btn-sm" data-user-action="unban" data-login="${this.esc(u.login)}">${this.esc(this.t('unban'))}</button>` :
        `<button class="btn-sm danger" data-user-action="ban" data-login="${this.esc(u.login)}">${this.esc(this.t('ban'))}</button>`;
    const profile = u.system ? '' :
        ` · <a href="https://github.com/${encodeURIComponent(u.login)}" target="_blank" rel="noopener noreferrer">GitHub</a>`;
    const flags = [u.trusted ? this.t('trusted') : '', u.has_note ? this.t('note-badge') : ''].filter(Boolean);
    return `
      <div class="community-card" data-login="${this.esc(u.login)}">
        <div class="community-card-head">
          <div>
            <h3>${this.esc(u.name || u.login)}</h3>
            <code class="community-slug">@${this.esc(u.login)}</code>
            <span class="community-hint">${this.esc(role)} · ${this.esc(this.t('items-count', {n: u.items}))} · ${
                this.esc(this.t('joined', {date: this.formatTime(u.created_at)}))}${profile}</span>
            ${flags.length ? `<div class="community-hint">${this.esc(flags.join(' · '))}</div>` : ''}
          </div>
          <div class="community-actions">
            <button class="btn-sm" data-preview-user="${this.esc(u.login)}">${this.esc(this.t('preview'))}</button>
            <button class="btn-sm" data-details="${this.esc(u.login)}">${this.esc(this.t('details'))}</button>
            ${action}
          </div>
        </div>
        <div class="mod-panel" hidden></div>
      </div>`;
  }

  renderQueueItem({app, version, previous}) {
    const name = app.name[this.app.currentLang] || app.name.uk || app.name.en || app.slug;
    const canApprove = version.status === 'pending_review';
    // Rejected and infected ones are decided: their files are gone
    const canReject = version.status === 'pending_review' || version.status === 'pending_scan';
    const removed = version.status === 'rejected' || version.status === 'infected';
    return `
      <div class="community-card" data-version="${version.id}" data-owner="${this.esc(app.owner)}" data-slug="${this.esc(app.slug)}" data-author="${this.esc(app.author || '')}">
        <div class="community-card-head">
          <div>
            <h3>${this.esc(name)}</h3>
            <code class="community-slug">${this.esc(app.slug)}</code>
            <span class="community-hint">${this.esc(app.kind)} · ${this.esc(this.t('by'))} ${this.esc(app.author || app.owner)}${
                app.unclaimed ? ` · ${this.esc(this.t('unclaimed'))}` : ''}</span>
          </div>
          <div class="community-actions">
            <button class="btn-sm" data-preview-app="${this.esc(app.slug)}" data-preview-version="${version.id}">${this.esc(this.t('preview'))}</button>
            ${canApprove ? `<button class="download-btn" data-mod="approve">${this.esc(this.t('approve'))}</button>` : ''}
            ${canReject ? `<button class="btn-sm" data-mod="reject">${this.esc(this.t('reject'))}</button>` : ''}
            ${this.can('items.edit') ? `<button class="btn-sm" data-manage="${this.esc(app.slug)}">${this.esc(this.t('edit-item'))}</button>` : ''}
            ${app.unclaimed ?
                // Imported apps are owned by the catalog account: banning it
                // would hide all of them, so the action here is the hand-over
                `<button class="btn-sm" data-mod="hand-over">${this.esc(this.t('hand-over'))}</button>` :
                this.can('users.ban') ? `<button class="btn-sm danger" data-mod="ban">${this.esc(this.t('ban'))}</button>` : ''}
          </div>
        </div>
        ${this.renderVersion(version)}
        ${version.scan_detail && version.status !== 'infected' ?
            `<div class="community-hint">${this.esc(this.t('scan-detail'))}: ${this.esc(version.scan_detail)}</div>` : ''}
        ${version.status === 'pending_review' || version.status === 'pending_scan' ? this.renderChanges(version, previous) : ''}
        ${removed ? `<p class="community-hint">${this.esc(this.t('rejected-mod-hint'))}</p>` : ''}
        <div class="mod-panel" hidden></div>
      </div>`;
  }

  async onModAction(btn) {
    const card = btn.closest('.community-card');
    const id = card.dataset.version;
    try {
      if (btn.dataset.mod === 'approve') {
        const note = await this.askNote({title: this.t('approve-note')});
        if (note === null) return;
        await this.request('POST', `/mod/versions/${id}/approve`, {note: note || undefined});
      }
      if (btn.dataset.mod === 'reject') {
        const note = await this.askRejectReason();
        if (!note) return;
        await this.request('POST', `/mod/versions/${id}/reject`, {note});
      }
      if (btn.dataset.mod === 'hand-over') {
        const login = prompt(this.t('hand-over-prompt'), card.dataset.author.replace(/^@/, ''));
        if (!login) return;
        await this.request('PATCH', `/apps/${encodeURIComponent(card.dataset.slug)}`, {owner: login.trim()});
      }
      if (btn.dataset.mod === 'ban') {
        const login = card.dataset.owner;
        if (!confirm(this.t('confirm-ban', {login}))) return;
        await this.request('POST', `/mod/users/${encodeURIComponent(login)}/ban`);
      }
      this.show('mod');
    } catch (error) {
      alert(this.t('error', {message: error.message}));
    }
  }
}
