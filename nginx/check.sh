set -eu

base="http://127.0.0.1:8080"

expect() {
  path="$1"
  status="$2"
  text="$3"
  response="$(wget -S -O - "$base$path" 2>&1 || true)"
  case "$response" in
    *"HTTP/1.1 $status"*"$text"* | *"$text"*"HTTP/1.1 $status"*) echo "OK $status $path" ;;
    *)
      echo "Réponse inattendue pour $path, attendu : $status et $text" >&2
      exit 1
      ;;
  esac
}

expect / 200 "<html lang=\"fr\""
expect /en/ 200 "<html lang=\"en\""
expect /legal/ 200 "<html lang=\"fr\""
expect /en/legal/ 200 "<html lang=\"en\""
expect /robots.txt 200 "Sitemap:"
expect /sitemap-index.xml 200 "<sitemapindex"
expect /introuvable 404 "404 Not Found"
expect / 200 "Content-Security-Policy: base-uri 'none'"
expect / 200 "X-Content-Type-Options: nosniff"
