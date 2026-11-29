# TypeScript Cake Orders

A small TypeScript example that reads cake data from a CSV file, maps each row into domain objects, and logs the resulting orders with Winston.

## Requirements

- Node.js
- npm
- TypeScript tooling installed through the project dependencies

## Install

```bash
npm install
```

## Build and run

Compile the TypeScript source and run the generated JavaScript:

```bash
npx tsc
node build/index.js
```

The application reads `src/Data/Cake order.csv` and writes log output to the console and to the `logs` directory.

## Current runtime flow

1. `src/index.ts` calls `readCSVFile` from `src/util/parser.ts`.
2. `CSVCakeMapper` converts each CSV row into a `Cake` instance.
3. `OrderMapper` wraps the cake in an `Order` instance.
4. `OrderBuilder` and `CakeBuilder` construct the domain objects.
5. Winston logs the mapped orders.
6. `index.ts` also creates one cake directly with `CakeBuilder` as a builder example.

## Project structure

```text
src/
  index.ts                  Application entry point
  config/index.ts           Environment-based configuration
  Data/Cake order.csv       Sample input data
  mappers/                  CSV and domain mapping classes
  model/                    Cake, order, and item domain objects
  model/builders/           Cake and order builders
  repository/file/          Generic repository contract
  util/parser.ts            CSV read/write helpers
  util/logger.ts            Winston logger setup
  util/exceptions/          Repository exception definitions
```

## CSV format

The sample file currently contains one header row followed by cake rows. Each row must use these columns, in this order:

| Position | Column | Type |
| ---: | --- | --- |
| 1 | `type` | string |
| 2 | `flavor` | string |
| 3 | `filling` | string |
| 4 | `size` | number |
| 5 | `layers` | number |
| 6 | `frostingType` | string |
| 7 | `frostingFlavor` | string |
| 8 | `decorationType` | string |
| 9 | `decorationColor` | string |
| 10 | `customMessage` | string |
| 11 | `shape` | string |
| 12 | `allergies` | string |
| 13 | `specialIngredients` | string |
| 14 | `packagingType` | string |

`readCSVFile` trims values and skips empty lines. It returns a `Promise<string[][]>` and does not currently treat the first row as a header automatically.

## Main abstractions

### Mappers

`IMapper<T, U>` defines a single operation:

```ts
map(data: T): U
```

- `CSVCakeMapper` maps a `string[]` to a `Cake`.
- `OrderMapper` composes an item mapper and maps a `string[]` to an `IOrder`.

### Domain models

- `Cake` implements `IItem` and exposes getters for the cake attributes.
- `Order` implements `IOrder` and contains an item, price, quantity, and id.
- `ItemCategory.Cake` identifies cake items.

The model fields are private and are populated through the builders. Consumers should use the public getters rather than accessing fields directly.

### Builders

- `CakeBuilder` provides fluent setters for all 14 cake fields.
- `OrderBuilder` provides fluent setters for the order item, price, quantity, and id.

### Repository contract

`src/repository/file/IRepository.ts` defines the generic `IRepository<T>` contract:

- `create(item)` returns a `Promise<ID>`.
- `get(id)` returns a `Promise<T>`.
- `getAll()` returns a `Promise<T[]>`.
- `update(item)` returns a `Promise<void>`.
- `delete(item)` returns a `Promise<void>`.

The repository interface is a contract only; this project does not currently provide a concrete repository implementation or connect the application to persistent storage.

## CSV and order limitations

The sample CSV contains cake fields only. `OrderMapper` currently assumes that every row also ends with:

1. a numeric price
2. a numeric quantity

It parses the final two values with `parseInt` and uses the first value as the order id. Because the supplied CSV has no id, price, or quantity columns, the current demo produces `NaN` for price and quantity and also maps the header row as data.

To represent complete orders, either:

- add `id`, `price`, and `quantity` columns to the CSV and update `CSVCakeMapper` so it maps only the cake portion; or
- use the CSV as cake-only input and map cakes without `OrderMapper`.

The CSV path in `src/index.ts` uses `src/data/Cake order.csv`, while the checked-in directory is named `src/Data`. This works on Windows because the default filesystem is case-insensitive, but the path should be made casing-consistent before running on a case-sensitive system.

## Configuration and logs

Configuration is loaded from an optional `.env` file:

```env
NODE_ENV=development
LOG_DIR=./logs
```

- `NODE_ENV=development` enables debug logging.
- `LOG_DIR` supplies the configured log directory value.
- Console logs are enabled by default.
- `logs/all.log` receives all logs.
- `logs/error.log` receives error-level logs.
- `logs/exceptions.log` receives uncaught exception logs.

The logger currently uses the literal `logs` path for its regular file transports, so keep the `logs` directory available when running the application.

## Development notes

Compile-time checking is available through TypeScript:

```bash
npx tsc --noEmit
```

The `npm test` script is currently a placeholder and exits with an error. `tests/example.test.ts` does not contain tests yet. Add focused tests for the parser, mappers, builders, and repository implementation as those parts are completed.

## User authentication

The HTTP API supports user registration at `POST /users`, login at
`POST /auth/login`, and logout at `POST /auth/logout`. Passwords are stored as
scrypt hashes. Login returns a bearer token that expires after 24 hours; send
it in the `Authorization: Bearer <token>` header for user profile and order
operations. User profile operations are available at `/users/me`.

The user API specification is in `docs/OpenApi.yaml` and its Swagger UI is
available at `/user-api-docs`. The existing order API documentation remains
separate.
