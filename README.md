# Nuxt 4.7.1 and Nuxt Content 3.17.0 blog with Pages CMS

Four Markdown stories and local cover images, ready to edit in [Pages CMS](https://app.pagescms.org/). The content and configuration live in your GitHub repository.

## Start a project

1. [Use this template](https://github.com/pagescms/nuxt-blog-template/generate) to create a GitHub repository.
2. Open [Pages CMS](https://app.pagescms.org/), sign in with GitHub and grant the GitHub App access to the new repository.
3. Choose the repository and open **Posts**. Edit **Swimming before sunrise** and save. Check the commit in `content/blog/`.

## Run locally

Use Node.js 24.22.2 or a newer 24.x release and npm. Clone your repository and run these commands from its root.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000/). Pull the latest commit after saving in Pages CMS.

## Edit content

- [`.pages.yml`](.pages.yml) defines the editor fields and upload locations.
- [`content/blog/`](content/blog/) contains the posts and their YAML front matter.
- [`public/uploads/`](public/uploads/) stores images. Select a cover in the editor.

`content.config.ts` defines the `posts` collection. Try editing the text inside the `::callout` block in **Swimming before sunrise**. Keep the opening and closing markers so Nuxt renders the callout component. Each file produces a route under `/blog/`. The static build follows links from the homepage. Nuxt Content builds its local index from the Markdown files.

## Build and deploy

Run `npm run build` and publish the contents of `.output/public/` at your domain root. Configure your host to build from your publishing branch after each push. Pages CMS commits the files to GitHub. Your host runs the build and deploys the result.

[Nuxt Content setup guide](https://pagescms.org/docs/integrations/nuxt/) · [Pages CMS configuration](https://pagescms.org/docs/configuration/) · [MIT license](LICENSE)
