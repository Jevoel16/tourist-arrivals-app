# Contributing

Thanks for taking a look. Issues and pull requests are welcome.

## Branches and commits

- Branch from `main` with a prefix: `feat/short-description`, `fix/short-description`.
- Use [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `refactor:`, `chore:`, `style:`, `perf:`, `test:`, `ci:`. Keep the subject under 72 characters, for example `feat: add CSV export`.
- Versions follow SemVer and are bumped once per release, not per commit.
- Update the README with every change that affects how the app looks, runs or is configured.

## Checks

Run the same checks as CI before you commit. In `frontend/` (Node 26, see `.nvmrc`):

```bash
npm run lint
npm run typecheck
npm test
npm run format:check
npm run build
```

From the repository root:

```bash
python -m py_compile Home.py ui.py pages/*.py backend/*.py backend/routers/*.py backend/services/*.py
```

## License

By contributing you agree that your changes are covered by the [Sprucetrap Source-Available License 1.0](LICENSE).
