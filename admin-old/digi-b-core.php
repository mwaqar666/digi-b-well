<?php

use DigiB\Plugin\Plugin;

/**
 * Plugin Name: Digi-B Toolkit
 * Description: Core functionality for Digi-B Toolkit.
 * Version: 1.0.0
 * Author: Muhammad Waqar
 */
if (! defined('ABSPATH')) {
    exit;
}

// Define Plugin File Constant
define('DIGIB_PLUGIN_FILE', __FILE__);

// 1. Initialize Composer Autoloader
if (! file_exists(__DIR__.'/vendor/autoload.php')) {
    // Dependencies are missing (run `composer install` in this folder).
    // Add an admin notice instead of a fatal error so the site stays up.
    add_action('admin_notices', function () {
        echo '<div class="notice notice-error"><p><strong>Digi-B Toolkit:</strong> '
            .'Composer dependencies are missing. Run <code>composer install</code> '
            .'in the plugin directory.</p></div>';
    });

    return;
}

require_once __DIR__.'/vendor/autoload.php';

// 2. Initialize the Plugin
Plugin::init();
