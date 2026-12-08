# Candide Developer Documentation Website

![Alt text](./static/img/posters/atelier-meta-web.png "Candide Logo")

This website is built using [Docusaurus 3](https://docusaurus.io/), a modern static website generator.

### Installation

```
$ yarn
```

### Local Development

```
$ yarn start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

### Build

```
$ yarn build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

### Forwarding Address route catalog

The coverage page and its JSON download use `static/data/forwarding-address-routes.json`. Local builds use the checked-in snapshot. A live refresh reads two build variables.

- `FORWARDER_TEAM_API_KEY` is a server-side team API key for the production forwarder.
- `FORWARDER_SOURCE_CHAIN_IDS` is a JSON array of numeric source chain IDs. Pass the full set from the active forwarder deployment so newly enabled chains are queried.

The build calls `forwarding_getRoutes` for each source and replaces the snapshot after all responses succeed. To refresh the file independently, run `node scripts/refresh-forwarding-routes.mjs` with the same variables. Trigger the docs build after production route changes and periodically to pick up changes in bridge availability.

### Deployment

Using SSH:

```
$ USE_SSH=true yarn deploy
```

Not using SSH:

```
$ GIT_USER=<Your GitHub username> yarn deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.
