## API Documentation

🔗 [Photo Booth API Documentation (via Postman)](https://elements.getpostman.com/redirect?entityId=32420372-44a5a912-1a77-40da-adc1-9eed80af237f&entityType=collection)

You can test all the API endpoints using the Postman collection above.

**Set Global Variable:**
{{BASE_API_URL}} = `http://localhost:3000/api`

### ✨ Available Endpoints

| Method | Endpoint           | Description                              |
|--------|--------------------|------------------------------------------|
| GET    | `/news`            | View all news articles                   |
| GET    | `/news/:id`        | View a single news article by ID         |
| POST   | `/news`            | Add a new news article                   |
| PATCH  | `/news/:id`        | Update `title` and/or `description`      |
| DELETE | `/news/:id`        | Delete a news article by ID              |

