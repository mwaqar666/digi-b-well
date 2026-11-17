#!/bin/sh

set -e

WORDPRESS_PATH="/var/www/html"

# Database host is overridable so the SAME script works on the shared server,
# where the DB is not called "db" (e.g. DB_HOST="localhost").
DB_HOST="${DB_HOST:-db:3306}"

# DIAGNOSTIC
echo "--- ENVIRONMENT CHECK ---"
echo "WORDPRESS_PORT: $WORDPRESS_PORT"
echo "WORDPRESS_DB_NAME: $WORDPRESS_DB_NAME"
echo "WORDPRESS_DB_USER: $WORDPRESS_DB_USER"
echo "DB_HOST: $DB_HOST"
echo "--------------------------"

# Wait for DB to be ready
echo "Waiting for database..."
while ! wp db check --dbuser="$WORDPRESS_DB_USER" --dbpass="$WORDPRESS_DB_PASSWORD" --skip-ssl --path="$WORDPRESS_PATH"; do
  sleep 1
done

# 0. Generate wp-config.php if not present
if [ ! -f "$WORDPRESS_PATH/wp-config.php" ]; then0u
  echo "Generating wp-config.php..."
  wp config create \
    --dbname="$WORDPRESS_DB_NAME" \
    --dbuser="$WORDPRESS_DB_USER" \
    --dbpass="$WORDPRESS_DB_PASSWORD" \
    --dbhost="$DB_HOST" \
    --path="$WORDPRESS_PATH"
    
  echo "Setting WP_HOME and WP_SITEURL..."
  wp config set WP_HOME "http://localhost:${WORDPRESS_PORT}" --path="$WORDPRESS_PATH"
  wp config set WP_SITEURL "http://localhost:${WORDPRESS_PORT}" --path="$WORDPRESS_PATH"
else
  echo "wp-config.php already exists."
fi

# 1. Install WordPress if not present
if ! wp core is-installed --path="$WORDPRESS_PATH"; then
  echo "WordPress is not installed, installing now..."
  wp core install \
    --url="http://localhost:${WORDPRESS_PORT}" \
    --title="Digi-B Toolkit" \
    --admin_user="${WORDPRESS_ADMIN_USER}" \
    --admin_password="${WORDPRESS_ADMIN_PASSWORD}" \
    --admin_email="${WORDPRESS_ADMIN_EMAIL}" \
    --path="$WORDPRESS_PATH"
    
  echo "Setting up permalink rewrite rules..."
  wp rewrite structure '/%postname%/' --hard --path="$WORDPRESS_PATH"
else
  echo "WordPress is already installed."
fi

# 2. Verify Composer dependencies for Digi-B Core are present.
#    NOTE: composer is NOT available inside the container. Run this on the HOST
#    (native filesystem) so vendor/ appears via the bind mount:
#
#        cd admin && composer install --no-interaction --no-dev
#
#    This is ALSO the command you run on the shared server, so local == production.
PLUGIN_DIR="$WORDPRESS_PATH/wp-content/plugins/digi-b-core"
if [ -f "$PLUGIN_DIR/composer.json" ] && [ ! -d "$PLUGIN_DIR/vendor" ]; then
  echo "ERROR: vendor/ is missing in $PLUGIN_DIR."
  echo "Run on the HOST before continuing:"
  echo "  cd $PWD/admin && composer install --no-interaction --no-dev"
  echo "(This avoids the 'utime failed' error caused by composer writing into a Windows bind mount.)"
  exit 1
else
  echo "Composer dependencies already present."
fi

# 3. Ensure Digi-B Core is activated
if ! wp plugin is-active digi-b-core --path="$WORDPRESS_PATH"; then
  echo "Activating Digi-B Core plugin..."
  wp plugin activate digi-b-core --path="$WORDPRESS_PATH"
else
  echo "Digi-B Core plugin is already activated."
fi

echo "Setup complete!"