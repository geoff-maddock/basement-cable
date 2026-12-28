#!/bin/sh
# joins src/ into index.html
set -e
cd "$(dirname "$0")"
js=$(mktemp -d)/game.js
cat src/*.js > "$js"
node --check "$js"
{ cat src/00-head.html "$js"; printf '\n</script>\n</body>\n</html>\n'; } > index.html
