import fs from 'node:fs'
import path from 'node:path'
import { beforeAll, describe, expect, it } from 'vitest'
import {
    $,
    elementByClass,
    frontmatter,
    listFiles,
    nera,
    pages,
    readPublic,
    stripTags,
    tempDir,
    writeFiles,
} from '@nera-static/test-utils'

const ROOT = path.resolve(import.meta.dirname, '..')
const ORIGIN = 'https://help.nera-pro.app'
const LANGUAGES = ['en', 'de']

// The addresses Nera Pro and its landing page link to: never rename these pages.
const LINKED_FROM_NERA_PRO = [
    'index.html',
    'content/edit-and-publish.html',
    'content/page-settings.html',
    'content/save-and-publish-later.html',
    'content/create-a-page.html',
    'content/images-and-files.html',
    'content/when-a-build-fails.html',
    'content/undo-a-change.html',
    'content/translate-a-page.html',
    'setup/create-a-site.html',
    'setup/publish-your-site.html',
    'setup/connect-a-site.html',
    'setup/use-your-own-domain.html',
    'account/invite-your-team.html',
    'account/plan-and-billing.html',
    'account/secure-your-account.html',
    'developers/connect-a-laravel-app.html',
].flatMap((page) => [page, `de/${page}`])

// Builds a copy of the site, so the tests never touch the working copy. With
// `files`, these are its only pages, so a new real guide never breaks a test.
async function buildCopy(files) {
    const site = tempDir('nera-pro-help-')
    for (const entry of ['config', 'pages', 'theme', 'package.json']) {
        fs.cpSync(path.join(ROOT, entry), path.join(site, entry), { recursive: true })
    }
    fs.symlinkSync(path.join(ROOT, 'node_modules'), path.join(site, 'node_modules'))
    if (files) {
        fs.rmSync(path.join(site, 'pages'), { recursive: true })
        writeFiles(site, files)
    }
    const { code, stdout, stderr } = await nera(site, ['build'], { root: ROOT })
    expect(code, stdout + stderr).toBe(0)
    return site
}

const guide = (title, lang, order) =>
    `---\nlayout: pages/default.pug\ntitle: ${title}\ndescription: ${title}.\n` +
    `lang: ${lang}\nslug: ${title.toLowerCase()}\norder: ${order}\n---\n\nText.\n`

const homes = {
    'pages/index.md': guide('Home', 'en', 0),
    'pages/de/index.md': guide('Home', 'de', 0),
}

// The navigation of a built page: [{ title, links }] per group
function groups(html) {
    const page = $(html)
    return page('.task-nav__group').get().map((group) => ({
        title: page(group).find('.task-nav__title').text().trim(),
        links: page(group).find('.task-nav__link').get().map((link) => page(link).attr('href')),
    }))
}

// Every URL the browser loads by itself: all but <a href> and the links to
// other addresses of the page
function resources(html) {
    const page = $(html)
    return [
        ...page('[src]').get().map((el) => page(el).attr('src')),
        ...page('link').not('[rel=canonical], [rel=alternate]').get().map((el) => page(el).attr('href')),
        ...page('[srcset]').get().flatMap((el) =>
            page(el).attr('srcset').split(',').map((candidate) => candidate.trim().split(/\s+/)[0])),
    ]
}

const withoutQuery = (url) => url.split(/[?#]/)[0]

const sources = listFiles(path.join(ROOT, 'pages'), ['.md'])
const english = sources.filter((file) => !file.startsWith('de/'))
const german = sources.filter((file) => file.startsWith('de/'))

describe('the help site', () => {
    let site
    let built

    beforeAll(async () => {
        site = await buildCopy()
        built = pages(path.join(site, 'public'))
    })

    it('renders every page', () => {
        expect(built.map(({ file }) => file)).toEqual(sources.map((file) => file.replace(/\.md$/, '.html')))
    })

    it('has every page in English and German, under the same name', () => {
        expect(german).toEqual(english.map((file) => `de/${file}`))
    })

    it.each(LANGUAGES)('writes the language, slug and order a page in %s needs', (lang) => {
        const slugs = (lang === 'en' ? english : german).map((file) => {
            const meta = frontmatter(path.join(ROOT, 'pages', file))
            const twin = frontmatter(path.join(ROOT, 'pages', lang === 'en' ? `de/${file}` : file.slice(3)))
            expect(meta.lang, file).toBe(lang)
            expect(meta.description, file).toBeTruthy()
            expect([meta.slug, meta.order], file).toEqual([twin.slug, twin.order])
            if (!file.endsWith('index.md')) {
                expect(meta.order, file).toBeTypeOf('number')
            }
            return meta.slug
        })
        expect(new Set(slugs).size).toBe(slugs.length)
    })

    it('gives both languages of a page the same sections and pictures, each with an alt text', () => {
        const outline = (file) => {
            const page = $(readPublic(site, file))
            return page('main').find('h2, h3, img').get().map((el) =>
                el.tagName === 'img' ? [withoutQuery(page(el).attr('src')), Boolean(page(el).attr('alt'))] : el.tagName)
        }
        for (const file of english.map((source) => source.replace(/\.md$/, '.html'))) {
            const own = outline(file)
            expect(outline(`de/${file}`), file).toEqual(own)
            expect(own.filter((entry) => Array.isArray(entry) && !entry[1]), file).toEqual([])
        }
    })

    it('keeps the addresses Nera Pro links to', () => {
        expect(built.map(({ file }) => file)).toEqual(expect.arrayContaining(LINKED_FROM_NERA_PRO))
    })

    it.each(['', 'de/'])('keeps the section a refused publish links to in %scontent/when-a-build-fails.html', (folder) => {
        const page = $(readPublic(site, `${folder}content/when-a-build-fails.html`))
        expect(page('h2').first().attr('id')).toBe('nothing-was-published')
        expect(page('[id=nothing-was-published]')).toHaveLength(1)
    })

    it.each(['', 'de/'])('keeps the section a saved change of a changed page links to in %scontent/save-and-publish-later.html', (folder) => {
        const page = $(readPublic(site, `${folder}content/save-and-publish-later.html`))
        expect(page('h2[id=page-changed-since]')).toHaveLength(1)
        expect(page('[id=page-changed-since]')).toHaveLength(1)
    })

    it.each(['', 'de/'])('keeps the section a rejected GitLab token links to in %ssetup/connect-a-site.html', (folder) => {
        const page = $(readPublic(site, `${folder}setup/connect-a-site.html`))
        expect(page('h2[id=token-expired]')).toHaveLength(1)
        expect(page('[id=token-expired]')).toHaveLength(1)
    })

    it.each(['', 'de/'])('keeps the section a read-only site links to in %saccount/plan-and-billing.html', (folder) => {
        const page = $(readPublic(site, `${folder}account/plan-and-billing.html`))
        expect(page('h2[id=read-only]')).toHaveLength(1)
        expect(page('[id=read-only]')).toHaveLength(1)
    })

    it('lists every guide once in the navigation of every page in its language', () => {
        for (const { file, html } of built) {
            const own = (file.startsWith('de/') ? german : english).filter((source) => !source.endsWith('index.md'))
            expect(groups(html).flatMap(({ links }) => links).sort(), file)
                .toEqual(own.map((source) => `/${source.replace(/\.md$/, '.html')}`).sort())
        }
    })

    it('leads from each page to its translation', () => {
        for (const { file, html } of built) {
            const page = $(html)
            const name = file.replace(/^de\//, '')
            expect(page('html').attr('lang'), file).toBe(file.startsWith('de/') ? 'de' : 'en')
            expect(page('.language-switch__link').get().map((link) => page(link).attr('href')), file)
                .toEqual([`/${name}`, `/de/${name}`])
            expect(page('.language-switch__link[aria-current]').attr('hreflang'), file)
                .toBe(page('html').attr('lang'))
            const translation = `/${file.startsWith('de/') ? '' : 'de/'}${name}`.replace(/index\.html$/, '')
            expect(page('link[rel=alternate]').attr('href'), file).toBe(`${ORIGIN}${translation}`)
        }
    })

    it('links only to pages and files of the site that exist', () => {
        for (const { file, html } of built) {
            const page = $(html)
            const links = page('a[href]').get().map((link) => page(link).attr('href'))
            for (const url of [...links, ...resources(html)].filter((link) => !/^(https:|mailto:|#)/.test(link))) {
                expect(url, file).toMatch(/^\/[^/]/)
                expect(fs.existsSync(path.join(site, 'public', withoutQuery(url))), `${file} -> ${url}`).toBe(true)
            }
        }
    })

    it('links within a page only to sections that exist', () => {
        for (const { file, html } of built) {
            const page = $(html)
            for (const url of page('a[href^="#"]').get().map((link) => page(link).attr('href'))) {
                expect(page(`[id="${url.slice(1)}"]`), `${file} -> ${url}`).toHaveLength(1)
            }
        }
    })

    it('loads nothing from another host', () => {
        for (const { file, html } of built) {
            expect(resources(html).filter((url) => !/^\/[^/]/.test(url)), file).toEqual([])
            expect(html, file).not.toMatch(/<(iframe|script|style)\b/)
        }
        const css = readPublic(site, 'css/main.css')
        const urls = [...css.matchAll(/url\(\s*['"]?([^'")]+)/g)].map((match) => match[1])
        expect(urls.length).toBeGreaterThan(0)
        for (const url of urls) {
            expect(fs.existsSync(path.join(site, 'public', withoutQuery(url))), url).toBe(true)
        }
        expect(css).not.toContain('@import')
    })

    it('links the legal pages and the developer documentation in the page\'s language', () => {
        const footer = (file) => {
            const page = $(readPublic(site, file))
            return page('.site-footer a').get().map((link) => page(link).attr('href'))
        }
        expect(footer('index.html')).toEqual([
            'https://nera.js.org/docs/index.html',
            'https://nera-pro.app/impressum',
            'https://nera-pro.app/privacy',
            'https://nera-pro.app/terms',
        ])
        expect(footer('de/index.html')).toEqual([
            'https://nera.js.org/de/docs/index.html',
            'https://nera-pro.app/impressum',
            'https://nera-pro.app/datenschutz',
            'https://nera-pro.app/agb',
        ])
    })
})

describe('adding a guide', () => {
    it('needs only its two files to be in the right group and order', async () => {
        const site = await buildCopy({
            ...homes,
            'pages/setup/second.md': guide('Second', 'en', 20),
            'pages/setup/zfirst.md': guide('Zfirst', 'en', 3),
            'pages/de/setup/second.md': guide('Second', 'de', 20),
            'pages/de/setup/zfirst.md': guide('Zfirst', 'de', 3),
        })
        const setup = (file) => groups(readPublic(site, file)).find(({ links }) => links[0].includes('/setup/'))

        expect(setup('index.html')).toEqual({
            title: 'Set up a site',
            links: ['/setup/zfirst.html', '/setup/second.html'],
        })
        expect(setup('de/setup/second.html')).toEqual({
            title: 'Webseite einrichten',
            links: ['/de/setup/zfirst.html', '/de/setup/second.html'],
        })
        expect(readPublic(site, 'index.html')).toContain('Zfirst.</p>')
        expect(stripTags(elementByClass(readPublic(site, 'setup/second.html'), 'p', 'eyebrow')))
            .toBe('~Set up a site')
    })

    it('shows the groups in the order of config/app.yaml, an empty one not at all', async () => {
        const site = await buildCopy({
            ...homes,
            'pages/developers/c.md': guide('C', 'en', 1),
            'pages/content/a.md': guide('A', 'en', 1),
            'pages/account/b.md': guide('B', 'en', 1),
            'pages/de/developers/c.md': guide('C', 'de', 1),
        })

        expect(groups(readPublic(site, 'index.html')).map(({ title }) => title))
            .toEqual(['Edit your site', 'Team and account', 'Building the site for a client?'])
        expect(groups(readPublic(site, 'de/index.html')).map(({ title }) => title))
            .toEqual(['Sie bauen die Webseite für Ihre Kundschaft?'])
    })
})
