#!/usr/bin/env bash
# Mirror each module's documentation into docs/modules/<module>/ and refresh the
# platform guides in docs/platform/. Module repos are the source of truth; this site
# is a view. Run nightly in CI (sync-docs.yml) or locally before `npm run build`.
set -euo pipefail
cd "$(dirname "$0")/.."
ORG="https://github.com/ExCITE-Informatics-Platform"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT

# slug|repo|label|position
MODULES="
wintehr|WintEHR|WintEHR|1
broadsea|Broadsea|Broadsea|2
jupyterhubclassroom|JupyterHubClassroom|JupyterHubClassroom|3
informaticsclassroom|InformaticsClassroom|InformaticsClassroom|4
informaticscourses|InformaticsCourses|InformaticsCourses|5
"

front_matter() { # title
  printf -- '---\ntitle: "%s"\n---\n\n' "$1"
}

# Docusaurus treats <angle-bracket placeholders> outside code fences as HTML in MDX; we
# keep files as .md (CommonMark via markdown.format=detect) so they render verbatim.
copy_md() { # src dest title [slug] — images under docs/screenshots/ are served from /img/modules/<slug>/
  front_matter "$3" > "$2"
  sed -e '1{/^# /d}' "$1" >> "$2"
  if [ -n "${4:-}" ]; then
    sed -i -e "s#](docs/screenshots/#](/img/modules/$4/#g" -e "s#](screenshots/#](/img/modules/$4/#g" -e "s#](\.\./docs/screenshots/#](/img/modules/$4/#g" \
           -e 's#](\.\./README\.md#](../index.md#g' -e 's#](README\.md#](index.md#g' "$2"
  fi
}

echo "$MODULES" | sed '/^$/d' | while IFS='|' read -r slug repo label pos; do
  echo "→ $repo"
  git clone --quiet --depth 1 "$ORG/$repo" "$TMP/$repo"
  out="docs/modules/$slug"
  rm -rf "$out"; mkdir -p "$out"
  printf '{ "label": "%s", "position": %s, "link": { "type": "doc", "id": "modules/%s/index" } }\n' "$label" "$pos" "$slug" > "$out/_category_.json"
  copy_md "$TMP/$repo/README.md" "$out/index.md" "$label" "$slug"
  # top-level guides other than README
  for f in "$TMP/$repo"/*.md; do
    base="$(basename "$f" .md)"
    case "$base" in README|CLAUDE|CODE_OF_CONDUCT) continue ;; esac
    copy_md "$f" "$out/$base.md" "$(echo "$base" | tr '_' ' ' | sed 's/\b\(.\)/\u\1/g')" "$slug"
  done
  # docs/ folder, flattened one level
  if [ -d "$TMP/$repo/docs" ]; then
    mkdir -p "$out/docs"
    find "$TMP/$repo/docs" -maxdepth 1 -name '*.md' ! -name 'CLAUDE.md' | while read -r f; do
      base="$(basename "$f" .md)"
      copy_md "$f" "$out/docs/$base.md" "$(echo "$base" | tr '_' ' ' | sed 's/\b\(.\)/\u\1/g')" "$slug"
    done
    # images referenced from docs
    if [ -d "$TMP/$repo/docs/screenshots" ]; then
      mkdir -p "static/img/modules/$slug"; cp "$TMP/$repo"/docs/screenshots/* "static/img/modules/$slug/" 2>/dev/null || true
    fi
  fi
done

# Platform guides from the umbrella repo
echo "→ ExCITE (platform guides)"
git clone --quiet --depth 1 "$ORG/ExCITE" "$TMP/ExCITE"
rewrite_links() { # file — repo-relative links in the umbrella repo become site routes
  sed -i \
    -e 's#](DEPLOYMENT\.md#](/docs/platform/deployment#g' \
    -e 's#](PREREQUISITES\.md#](/docs/platform/prerequisites#g' \
    -e 's#](INTEGRATION\.md#](/docs/platform/integration#g' \
    -e 's#](FEATURES\.md#](/docs/platform/features#g' \
    -e 's#](CONTRIBUTING\.md#](/docs/platform/contributing#g' \
    -e 's#](\.\./WintEHR/README\.md)#](/docs/modules/wintehr)#g' \
    -e 's#](\.\./Broadsea/README\.md)#](/docs/modules/broadsea)#g' \
    -e 's#](\.\./JupyterHubClassroom/README\.md)#](/docs/modules/jupyterhubclassroom)#g' \
    -e 's#](\.\./InformaticsClassroom/README\.md)#](/docs/modules/informaticsclassroom)#g' \
    -e 's#](\.\./InformaticsCourses/README\.md)#](/docs/modules/informaticscourses)#g' \
    -e 's#](link-to-issues)#](https://github.com/ExCITE-Informatics-Platform/ExCITE/issues)#g' \
    -e 's#ORIGINAL-ORG/ExCITE#ExCITE-Informatics-Platform/ExCITE#g' \
    -e "s#Educational and Clinical Information Technology Environment#Educators' Clinical Informatics Training Environment#g" \
    "$1"
}
strip_costs() { # file — the site carries no pricing; drop cost rows, estimates and the Azure cost section
  sed -i -e '/^| \*\*Cost\*\* |/d' -e '/^\*\*Total Cost Estimate\*\*/d' "$1"
  awk '/^### Azure Cost Optimization/{skip=1; next} skip && /^#{2,3} /{skip=0} !skip' "$1" > "$1.tmp" && mv "$1.tmp" "$1"
}
add_guide() { # file title slug position
  printf -- '---\ntitle: "%s"\nslug: /platform/%s\nsidebar_position: %s\n---\n\n' "$2" "$3" "$4" > "docs/platform/$3.md"
  sed -e '1{/^# /d}' -e '/^\*\*Last Updated\*\*/d' "$TMP/ExCITE/$1" >> "docs/platform/$3.md"
  rewrite_links "docs/platform/$3.md"
  strip_costs "docs/platform/$3.md"
}
add_guide DEPLOYMENT.md    "Deployment guide"  deployment    1
add_guide PREREQUISITES.md "Prerequisites"     prerequisites 2
add_guide INTEGRATION.md   "Integration guide" integration   3
add_guide FEATURES.md      "Features"          features      4
add_guide CONTRIBUTING.md  "Contributing"      contributing  5
echo "done"
