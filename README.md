```zsh
npm init -y
```

```zsh
npm i express
```

```zsh
npm i -D typescript ts-node-dev @types/express @types/node
```

Добавили скрипты в package.json:

```json
    "dev": "ts-node-dev src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js",
```

Инициализация ts

```zsh
npx tsc --init
```

Изменили конфиг tsconfig.json

```json
{
  // Visit https://aka.ms/tsconfig to read more about this file
  "compilerOptions": {
    "rootDir": "./src",
    "outDir": "./dist",
    "module": "commonjs",
    "target": "es2020",
    "lib": ["ES2020"],
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

Создали папку src и файл index.ts

```ts
import express from "express";

const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "Hello!!" });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT} \n http://localhost:${PORT}`);
});
```
