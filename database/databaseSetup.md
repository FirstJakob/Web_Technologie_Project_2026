# Stack

We are using PostgreSQL with Prisma ORM. The database has been containerized with docker, so ensure that you have docker.

## Working with the database for the first time

navigate to backend and run ``npm install``
1. Ensure you have the env file with the database URL set up ``DATABASE_URL="postgresql://postgres:postgres@localhost:6500/postgres_db?schema=public"``.
2. Navigate to backend.
3. Test docker actually runs ``docker compose up -d``.
4. Run ``npx prisma migrate dev`` and ``npx prisma generate`` then ``npx prisma db seed``.
5. Ensure container is reachable with ``http://localhost:3000/api/test-db``.

If your port 6500 is occupied with another service, change your env and compose file, DO NOT COMMIT THESE CHANGES.

If tables change then run step 4 again.

This is what it should look like

![Working DB](img.png)

### Useful commands

```
npx prisma format
npx prisma validate
npx prisma studio

npx prisma migrate reset
npx prisma db seed
```
