# Nera Pro Help

The help for the users of [Nera Pro](https://nera-pro.app), in English and German, for https://help.nera-pro.app. It is a [Nera](https://nera.js.org) site and can be edited in Nera Pro itself.

## Add a guide

A guide is one Markdown file per language. No template and no configuration changes.

1. **Choose the group.** The folder decides where the guide appears:

   | Folder | English heading | German heading |
   |---|---|---|
   | `content/` | Edit your site | Webseite bearbeiten |
   | `setup/` | Set up a site | Webseite einrichten |
   | `account/` | Team and account | Team und Konto |
   | `developers/` | Building the site for a client? | Sie bauen die Webseite für Ihre Kundschaft? |

2. **Create `pages/<folder>/<name>.md`** for English and **`pages/de/<folder>/<name>.md`** for German, with the same file name:

   ```markdown
   ---
   layout: pages/default.pug
   title: Create a new page
   description: One sentence for the home page and search results.
   lang: en
   slug: create-a-page
   order: 20
   ---

   The text starts here, without a heading of its own: the title above is the page's heading.

   ## The first step
   ```

   - `lang` is `en` or `de`.
   - `slug` is the same in both languages and used by no other guide. It connects the two.
   - `order` is the position in the group, lowest first, and the same in both languages. Steps of ten leave room.

3. **Check it:** `npx nera validate && npx nera build --check && npm test`. The tests fail when a translation is missing, a link leads nowhere or something loads from another host.

The guide then shows up in the navigation of every page and, with its description, on the home page. A group without a guide is not shown.

The file name is the address: `pages/content/create-a-page.md` becomes `/content/create-a-page.html`. Nera Pro links to some pages, listed in `test/site.test.js`; never rename those. It also links three sections: "Nothing was published" of `content/when-a-build-fails.md`, "When the GitLab token has expired" of `setup/connect-a-site.md` and "When a site is read-only" of `account/plan-and-billing.md`. Their headings are therefore written as HTML with a fixed `id`, the same in both languages.

### Screenshots

Put pictures into `theme/assets/images/` and use them as `![What the picture shows](/images/name.png)`. The text in the brackets is for readers who cannot see the picture, so write it in the guide's language. Show no personal data: this repository and the site are public.

## Development

Node.js 22.12 or later.

```bash
npm install
npm run dev      # build, serve on http://localhost:3000, rebuild on change
npm run lint     # nera-stan
npm test
```

| Where | What |
|---|---|
| `config/app.yaml` | the address, the groups in their order, and every text of the templates in both languages |
| `config/simple-page-list.yaml` | which folder feeds which group; a new group needs a line per language here |
| `config/cms.yaml` | the names of a guide's fields in Nera Pro |
| `theme/views/` | one layout and one page template |
| `theme/assets/css/main.css` | the look, after Nera Pro's |

## License

MIT, see [LICENSE](LICENSE). The IBM Plex fonts in `theme/assets/fonts/` are under the [SIL Open Font License](theme/assets/fonts/LICENSE.txt).
