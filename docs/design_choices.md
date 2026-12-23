# Sylvarium Project Design Choices

## AI Policy
Every single line of code that is not from external libraries is typed entirely by human fingers. Apart from this guarantee, AI usage may occur.

## Project design
### Aesthetics
Every visible detail of the current publicly available version of blog website is deliberately designed by the author and reflect the definition of utmost beauty in author's mind.

## Scope and functionality
### Markdown support
Currently only plain .md is supported. Files with .mdx suffix will not work at the moment.

## Technical details
### Basic principles
- Single source of truth
- Make everything simple but not simpler
- Low coupling, high cohesion

### i18n subsystem
#### Timezone
For each language there is a set timezone at build time. For countries with multiple timezones, their mainland's mid-longitude timezone is chosen. For example, for United States it is the mountain timezone, as they have Alaska. For Australia, Adelaide timezone is chosen. It is expected that users from different regions might see different dates.

### URL infra
#### Article slugs
Article slugs are permanent by design and stable. They typically end with a number to prevent further name clashes. It does not change with the translation. The connector between words or numbers is a dash, and only lowercase letters and numbers are used.

#### URL generator
Centralized component responsible for generating blog URLs, single source of truth. 

#### The trailing slash
We keep all trailing slashes at the end of each page. For example, blog.leo-maxwell.com/en-au/

## Content management
### Article structures
- Each article with all its resources reside under one single folder named its slug. Every artefact described below, without further notes, are directly under this folder.
- One markdown file per language, named by the locale such as `zh-hans.md` or `en-au.md`, each holds the blog text (including title and subtitle, anything that is specific to this language) but reuse the same resources (such as images).
- The metadata is a dedicated TOML file called `metadata.toml` describing the metadata of this article, such as dates, tags and category. It stores information about everything that is shared across multiple translations of an article, like the identity card.

### Metadata management
- Dates follow the only format internally: YYYY-MM-DDTHH:mm:ss±HH:MM such as 2015-10-21T12:00:00+08:00 but are displayed with localization. The time shall always be the noon.
- The keys of tags and categories are in English (US) internally, but are localized when displayed.
- Centralized metadata manager and handler, who translates them and catches invalid tags/categories' keys.

### Publishing
- An article is only published once all translations are available. If missing translations are found, build fails. If extra translations exist under the article folder, they are ignored.
- We allow unpublished drafts to exist but they are also checked by Astro's schema validation.
- Articles in draft state do not get published hence missing translations is fine.

### Missing pages
A single 404 page with error message in every language the blog supports shall be shown if the URL the user typed is wrong.