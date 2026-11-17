#!/bin/bash

set -e

SCRIPT_DIR="$(dirname "$(readlink -f "$0")")"
WORDPRESS_PATH="/var/www/html"

echo "Script directory: $SCRIPT_DIR"
echo "WordPress path: $WORDPRESS_PATH"

case "${1:-}" in
  install)
    shift
    exec bash "$SCRIPT_DIR/install.sh" "$@"
    ;;
  db)
    shift
    exec bash "$SCRIPT_DIR/db.sh" "$@"
    ;;
  config)
    shift
    exec bash "$SCRIPT_DIR/config.sh" "$@"
    ;;
  shell)
    shift
    exec wp shell --path="$WORDPRESS_PATH"
    ;;
  *)
    # Fallback: treat all args as raw WP-CLI command
    exec wp "$@" --path="$WORDPRESS_PATH"
    ;;
esac