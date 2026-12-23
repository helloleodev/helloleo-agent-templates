# Contributing

Thank you for your interest in helloleo templates.

## Where templates come from

helloleo is the source of truth. A template is built in helloleo, shared by its author and approved by the helloleo team. Then an export opens a pull request here with the template's folder. A maintainer reviews every pull request and the checks must pass before it is merged.

Please don't edit a template folder by hand: the next export would overwrite it. To change a template, change it in helloleo, or open an issue describing the problem.

The gallery pages (`README.md`, `apps/README.md`, `agents/README.md`) are generated. Don't edit them either.

## Repository layout

```text
apps/<name>/      an app: its code, template.json, README.md and preview image
agents/<name>/    an agent: template.json, README.md, agent.json, instructions.md,
                  skills/, routines/ and permissions.json
archive/          templates no longer maintained (created when first needed)
schema/           template.schema.json, the format of template.json
scripts/          validate.mjs and build-gallery.mjs
```

## Naming

- **Folders** are lowercase words separated by hyphens. An app starts with the system it is built for and leaves out filler words: `odoo-stock-dashboard`, `netsuite-mobile-inventory-count`. An app for several systems has no prefix. An agent is named after its persona and role: `luca-accounting-assistant`.
- **Branches** made by the export are `export/<apps|agents>/<name>`. Other branches are `<type>/<short-description>`, for example `docs/security-policy`.
- **Commits and pull request titles** follow [Conventional Commits](https://www.conventionalcommits.org/):

  ```text
  feat(apps): add odoo-stock-dashboard
  chore(agents): update luca-accounting-assistant
  chore(apps): archive odoo-minimal-pos-interface
  fix(scripts): accept .webp previews
  docs: explain the folder naming rule
  ```

  Pull requests are squash-merged, so the pull request title becomes the commit on `main`.

## Checks

Every pull request runs:

- `npm run validate`: every `template.json` matches the schema, each template has a README and a preview image, and no file looks like a secret or a link to a customer's system;
- `npm run gallery:check`: the gallery pages are up to date;
- a secret scan of the whole repository.

Run them locally with Node.js 22 (see `.nvmrc`); nothing needs to be installed:

```sh
npm run validate
npm run gallery:check
npm run gallery        # rewrites the gallery pages
```

## Security

Never put secrets, tokens, customer data or a customer's system address in a pull request. To report a vulnerability, follow [SECURITY.md](SECURITY.md).

## License

By contributing, you agree that your contribution is released under the [MIT license](LICENSE).
