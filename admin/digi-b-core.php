<?php

/**
 * Plugin Name: Digi-B Toolkit
 * Description: Core functionality for Digi-B Toolkit.
 * Version: 1.0.0
 * Author: Muhammad Waqar
 */

use DigiB\Plugin\Plugin;

if (!defined("ABSPATH")) {
    exit;
}

// Define Plugin File Constant
define("DIGIB_PLUGIN_FILE", __FILE__);

// 1. Initialize Composer Autoloader
if (file_exists(__DIR__ . "/vendor/autoload.php")) {
    require_once __DIR__ . "/vendor/autoload.php";
}

// 2. Initialize the Plugin
$plugin = Plugin::init();

$plugin->run();
