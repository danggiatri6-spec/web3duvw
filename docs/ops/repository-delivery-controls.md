# Repository delivery controls

The repository is public, so never commit credentials, private user data,
production storage keys or signed upload URLs.

## Recommended branch protection

Apply these settings in GitHub repository settings before production work:

- Protect `main` and `develop`; require pull requests for changes.
- Require the CI workflow and CodeQL checks after their first successful runs.
- Require at least one independent review for changes to auth, uploads,
  moderation, payments and infrastructure.
- Require conversation resolution and prevent force-push/deletion.
- Restrict production environment deployment to approved reviewers.
- Use short-lived GitHub Actions permissions and least-privilege secrets.

## Automated checks

- CI installs the pnpm workspace and runs the repository build.
- CodeQL analyzes TypeScript/JavaScript changes.
- Dependency Review blocks pull requests introducing high-severity vulnerable
  dependencies or the configured denied licenses.

These workflow files do not themselves enable GitHub branch protection. An
owner must configure the repository rulesets in GitHub settings.
