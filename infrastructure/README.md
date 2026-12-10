# Infrastructure

Local development and deployment assets live here. Initial services planned:
- PostgreSQL for application metadata.
- S3-compatible object storage for creator assets.
- Optional Redis for queues/cache when justified.

Never commit real credentials. Use `.env.example` with placeholders and local-only defaults.
