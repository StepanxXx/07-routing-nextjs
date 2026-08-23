# NoteHub

NoteHub — клієнтський застосунок для перегляду та керування нотатками. Дані завантажуються з REST API, а інтерфейс дозволяє шукати, створювати й видаляти нотатки та переходити між сторінками результатів.

## Можливості

- отримання списку нотаток із сервера;
- пошук нотаток із затримкою запиту (debounce);
- пагінація результатів;
- створення нотаток у модальному вікні;
- валідація назви, тексту й категорії нотатки;
- видалення нотаток;
- кешування та оновлення серверних даних;
- індикатор завантаження й повідомлення про успішні операції та помилки;
- React Query Devtools у режимі розробки.

## Технології

- React 19 і TypeScript;
- Vite 8 та React Compiler;
- TanStack Query;
- Axios;
- Formik і Yup;
- CSS Modules;
- React Hot Toast, React Paginate та React Loader Spinner;
- ESLint.

## Вимоги

- Node.js `20.19+` або `22.12+`;
- npm;
- URL NoteHub API та токен доступу.

## Встановлення і запуск

1. Клонуйте репозиторій та перейдіть до каталогу проєкту:

   ```bash
   git clone https://github.com/StepanxXx/05-notehub.git
   cd 05-notehub
   ```

2. Встановіть залежності:

   ```bash
   npm install
   ```

3. Створіть у корені проєкту файл `.env`:

   ```env
   VITE_NOTEHUB_URL=https://your-notehub-api.example.com
   VITE_NOTEHUB_TOKEN=your_access_token
   ```

   `VITE_NOTEHUB_URL` має містити базову адресу API, а `VITE_NOTEHUB_TOKEN` — токен, який надсилається в заголовку `Authorization: Bearer <token>`. Не додавайте `.env` до Git.

4. Запустіть сервер розробки:

   ```bash
   npm run dev
   ```

Після запуску відкрийте адресу, яку виведе Vite (типово `http://localhost:5173`).

## Доступні команди

| Команда                | Призначення                              |
| ---------------------- | ---------------------------------------- |
| `npm run dev`          | Запуск локального сервера з HMR          |
| `npm run build`        | Перевірка TypeScript і production-збірка |
| `npm run lint`         | Перевірка коду ESLint                    |
| `npm run format`       | Форматування файлів через Prettier       |
| `npm run format:check` | Перевірка форматування без зміни файлів  |
| `npm run preview`      | Локальний перегляд production-збірки     |

## Структура проєкту

```text
src/
├── components/   # UI-компоненти та їхні CSS Modules
├── hooks/        # Запити й мутації TanStack Query
├── services/     # HTTP-запити до NoteHub API
├── types/        # Типи нотаток, тегів і параметрів запитів
└── main.tsx      # Точка входу та провайдер React Query
```

Опис контракту API також збережений у файлі [`swagger.json`](./swagger.json).

## Перевірка перед публікацією

```bash
npm run lint
npm run format:check
npm run build
```
