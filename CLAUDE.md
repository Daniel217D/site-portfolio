# CLAUDE.md

Точка входа Claude Code в проект **site-portfolio** — сайт-портфолио на Nuxt 3 (Vue, TypeScript), Spec-Driven Development + Feature-Sliced Design.

## Принцип работы

Перед реализацией: определить тип задачи → свериться со спецификациями в `specs/` (источник требований) → применить правила из `.claude/skills/` (источник прикладных правил). Если реализация расходится со спецификацией — приоритет у спецификации; при изменении поведения спецификация обновляется **до** кода.

Полная точка входа для агента и таблица маршрутизации «тип задачи → спеки + skills» — в [AGENTS.md](AGENTS.md).

## Skills (`.claude/skills/`)

Нативные Claude Code Skills, подхватываются автоматически:

- `project-structure` — размещение файлов по FSD-слоям в `src/`
- `fsd-rules` — зоны ответственности слоёв, архитектурные решения
- `nuxt-page` — создание страниц (маршруты `/`, `/p`, `/p/:project_name`), FSD + SSG
- `demo-component` — интерактивные demo с внешним ML API
- `reveal-presentation` — встраивание Reveal.js в страницы проектов
- `testing` — обязательные проверки и Definition of Done
- `ci-cd` — Docker и GitHub Actions
- `git-workflow` — ветки, коммиты, PR

## Спецификации (`specs/`)

`_project.md`, `project.md` (контекст), `architecture.md`, `routing.md`, `projects.md`, `demo-api.md`, `testing.md`, `ci-cd.md`, `git-workflow.md`.

## Структура кода

FSD внутри `src/`: `app/ · pages/ · widgets/ · features/ · entities/ · shared/`.

## Команды

```bash
npm run dev        # dev-сервер
npm run typecheck
npm run lint
npm run test:unit  # Vitest, non-watch
npm run generate   # статическая сборка (SSG)
npm run check      # всё вместе
```

Definition of Done: спеки обновлены · код реализован · typecheck/lint/unit проходят · `generate` собирается · README обновлён при необходимости.

## Запуск в Docker

```bash
docker compose up -d --build   # Nuxt dev на http://localhost:3000
```

## Ограничения

- Целевой формат — **SSG**: не полагаться на обязательный production Node.js runtime.
- Пользовательский текст — на русском; без i18n без отдельной спецификации.
- `NUXT_PUBLIC_DEMO_API_*` — публичная конфигурация; реальные секреты в `.env` не коммитить.
