# content/index.md        front page; each bullet is a project box
# content/posts/NAME.md   post at /posts/NAME/, needs `title:` and `date:`
# content/drafts/NAME.md  draft, gitignored; move it to content/posts/ to publish it
# content/NAME.md         other page at /NAME/, linked from the top bar
# public/images/x.png     use as ![](/images/x.png)

_default:
    @just --list --unsorted

# start a draft: just new some-name
new name:
    @mkdir -p content/drafts
    @test ! -e content/drafts/{{name}}.md || { echo "content/drafts/{{name}}.md already exists"; exit 1; }
    @printf -- '---\ntitle: {{name}}\ndate: %s\n---\n\n' "$(date +%F)" > content/drafts/{{name}}.md
    @echo content/drafts/{{name}}.md

# live-reloading local site, drafts included
preview: _deps
    npx astro dev --open

# check, build, push and deploy what is committed
publish: check
    git push origin master
    npx --yes wrangler@4.177.0 pages deploy dist --project-name hiina-space --branch main

# everything publish does except push and deploy
check: _deps
    #!/usr/bin/env bash
    set -euo pipefail
    [ "$(git branch --show-current)" = master ] || { echo "not on master"; exit 1; }
    dirty=$(git status --porcelain --untracked-files=no; git ls-files --others --exclude-standard -- content public)
    [ -z "$dirty" ] || { echo "commit these first:"; echo "$dirty"; exit 1; }
    persona-lint --all
    npx astro build
    [ -s dist/index.html ] && [ -s dist/404.html ]

_deps:
    @[ node_modules/.package-lock.json -nt package-lock.json ] || npm ci --no-audit --no-fund
