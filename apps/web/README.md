# WORLD Web

The discovery page uses a local preview catalogue when `VITE_API_BASE_URL`
is not configured. Set that variable to the API origin to load public worlds
from `GET /api/v1/worlds?visibility=public`.

Example local environment:

```dotenv
VITE_API_BASE_URL=http://localhost:3001
```

The API must allow the web origin through CORS before browser integration.
Creator profiles and authenticated creator tools are not wired yet.
