# Department and Employee UI

A web interface for managing departments and employees, built with Next.js. I made it to try out a REST API from a browser instead of Postman. The API is a separate project and must be running for the pages to work.

## Pages

- **Departments:** list, add, edit and delete departments
- **Employees:** list, add, edit and delete employees, with name, email, salary, joining date and department
- **Adjust salary:** send a department and a performance score (0-100) to the API, which adjusts the salaries

It also has a light and dark theme, confirmation dialogs before deleting, and success and error notifications.

## Built with

Next.js 15, React 19, TypeScript, Material UI and Axios.

## Run it

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. The app expects the API at `http://localhost:8080`. To use another address, create `.env.local`:

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:9000
```

## API endpoints used

| Method | Path |
|---|---|
| GET, POST | `/departments` |
| PUT, DELETE | `/departments/{id}` |
| GET, POST | `/employees` |
| PUT, DELETE | `/employees/{id}` |
| POST | `/employees/adjust-salary` |
