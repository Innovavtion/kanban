### Create Postgres in Docker

**Скачивание образа / снимка докер:**
```bash
docker pull postgres
```

**Запуск контейнера докер:**
```bash
docker run --name <name> -e POSTGRES_PASSWORD=<password> -d -p <your port>:5432 postgres
```

**Пример:**
```bash
docker run --name kanban -e POSTGRES_PASSWORD=password -d -p 7000:5432 postgres
```

**Url для подключения к бд:**
```
postgres://<user>:<password>@<host>:<port>/<database>

postgres://postgres:password@localhost:7000/postgres
```

- - -