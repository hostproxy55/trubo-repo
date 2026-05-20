# @repo/db

Shared database package for the monorepo.

## Setup

Create `packages/db/.env`:

```bash
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/DB_NAME"
```

## Run From Repo Root

```bash
bun run db:generate
bun run db:migrate
bun run db:push
bun run db:studio
```

## Run Inside The Package

```bash
cd packages/db
bun run generate
bun run migrate
bun run push
bun run studio
```

## Use In Apps

Add the package to an app:

```bash
bun add @repo/db --cwd apps/server
```

Then import it:

```ts
import { prisma } from "@repo/db";
```
