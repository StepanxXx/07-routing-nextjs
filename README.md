# NoteHub

NoteHub — застосунок на Next.js для перегляду та керування особистими нотатками.
Він працює з REST API, підтримує пошук, пагінацію, створення, видалення та
окремі сторінки нотаток.

## Можливості

- перегляд списку нотаток із пагінацією;
- пошук із затримкою запиту 500 мс;
- створення нотаток у модальному вікні з валідацією форми;
- видалення нотаток;
- перегляд повної інформації про нотатку на динамічному маршруті;
- серверне попереднє завантаження даних і гідратація кешу TanStack Query;
- кешування та автоматичне оновлення даних після мутацій;
- індикатор завантаження, повідомлення про успішні операції та помилки;
- окремі сторінки обробки помилок для маршрутів нотаток.

## Технології

- Next.js 16 (App Router) і React 19;
- TypeScript;
- TanStack Query;
- Axios;
- Formik і Yup;
- CSS Modules;
- React Hot Toast, React Paginate, React Loader Spinner та use-debounce;
- React Compiler;
- ESLint і Prettier.

## Вимоги

- Node.js `20.9+`;
- npm;
- URL NoteHub API та токен доступу.

## Встановлення і запуск

1. Клонуйте репозиторій і перейдіть до каталогу проєкту:

   ```bash
   git clone https://github.com/StepanxXx/07-routing-nextjs.git
   cd 07-routing-nextjs
   ```

2. Встановіть залежності:

   ```bash
   npm install
   ```

3. Створіть у корені проєкту файл `.env`:

   ```env
   NEXT_PUBLIC_NOTEHUB_URL=https://your-notehub-api.example.com
   NEXT_PUBLIC_NOTEHUB_TOKEN=your_access_token
   ```

   `NEXT_PUBLIC_NOTEHUB_URL` — базова адреса API, а `NEXT_PUBLIC_NOTEHUB_TOKEN`
   — токен, який надсилається в заголовку `Authorization: Bearer <token>`. Файли
   `.env*` виключені з Git.

4. Запустіть сервер розробки:

   ```bash
   npm run dev
   ```

5. Відкрийте [http://localhost:3000](http://localhost:3000).

## Маршрути

| Маршрут               | Опис                             |
| --------------------- | -------------------------------- |
| `/`                   | Головна сторінка                 |
| `/notes`              | Список усіх нотаток              |
| `/notes/filter/[tag]` | Нотатки, відфільтровані за тегом |
| `/notes/filter/all`   | Список усіх нотаток із фільтрами |
| `/notes/[id]`         | Детальна інформація про нотатку  |

## Доступні команди

| Команда                | Призначення                             |
| ---------------------- | --------------------------------------- |
| `npm run dev`          | Запуск локального сервера розробки      |
| `npm run build`        | Створення production-збірки             |
| `npm run start`        | Запуск зібраного застосунку             |
| `npm run lint`         | Перевірка коду ESLint                   |
| `npm run format`       | Форматування файлів через Prettier      |
| `npm run format:check` | Перевірка форматування без зміни файлів |

## Структура проєкту

```text
app/          # маршрути, layout, loading/error UI та сторінки App Router
components/   # UI-компоненти та їхні CSS Modules
hooks/        # клієнтські запити й мутації TanStack Query
lib/          # функції для роботи з NoteHub API
providers/    # глобальні React-провайдери
public/       # статичні ресурси
types/        # TypeScript-типи нотаток
```

Опис контракту API збережений у файлі [`swagger.json`](./swagger.json).

## Перевірка перед публікацією

```bash
npm run lint
npm run format:check
npm run build
```
