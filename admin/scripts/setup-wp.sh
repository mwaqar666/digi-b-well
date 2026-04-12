#!/bin/sh

# 🔍 DIAGNOSTIC
echo "--- ENVIRONMENT CHECK ---"
echo "WP_PORT: $WP_PORT"
echo "WP_ADMIN_USER: $WP_ADMIN_USER"
echo "WP_ADMIN_PASSWORD: $WP_ADMIN_PASSWORD"
echo "WP_ADMIN_EMAIL: $WP_ADMIN_EMAIL"
echo "--------------------------"

# Wait for DB to be ready
echo "Waiting for database..."
while ! wp db check --skip-ssl --allow-root --path=/var/www/html; do
  sleep 1
done


# 1. Install WordPress if not present
if ! wp core is-installed --allow-root --path=/var/www/html; then
  echo "WordPress is not installed, installing now..."
  wp core install \
    --url="http://localhost:${WP_PORT}" \
    --title="Digi-B Toolkit" \
    --admin_user="${WP_ADMIN_USER}" \
    --admin_password="${WP_ADMIN_PASSWORD}" \
    --admin_email="${WP_ADMIN_EMAIL}" \
    --allow-root \
    --path=/var/www/html
    
  echo "Setting up permalink rewrite rules..."
  wp rewrite structure '/%postname%/' --hard --allow-root --path=/var/www/html
else
  echo "WordPress is already installed."
fi

# 2. Ensure Digi-B Core is activated
if ! wp plugin is-active digi-b-core --allow-root --path=/var/www/html; then
  echo "Activating Digi-B Core plugin..."
  wp plugin activate digi-b-core --allow-root --path=/var/www/html
else
  echo "Digi-B Core plugin is already activated."
fi

echo "Setup complete!"

# 4. Execute passed arguments (e.g., from docker compose run wp-cli ...)
if [ $# -gt 0 ]; then
  exec wp "$@" --allow-root --path=/var/www/html
else
  echo "No additional commands passed. Exiting container."
fi
