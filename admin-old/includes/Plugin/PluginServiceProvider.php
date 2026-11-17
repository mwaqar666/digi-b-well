<?php

namespace DigiB\Plugin;

use DigiB\Contracts\ServiceProvider;

class PluginServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        // No container bindings for the admin plugin layer.
    }

    public function run(): void
    {
        add_action('admin_menu', function () {
            $this->registerAdminMenu();
        });

        add_action('admin_enqueue_scripts', function ($hook) {
            $this->enqueueAdminAssets($hook);
        });

        add_action('template_redirect', function () {
            $this->handleHeadlessRedirect();
        });
    }

    public function registerAdminMenu()
    {
        add_menu_page(
            __('Digi-B Toolkit', 'digib'),
            __('Digi-B Toolkit', 'digib'),
            'manage_options',
            'digib-toolkit',
            function () {
                $this->renderAdminApp();
            },
            'dashicons-rest-api',
            30,
        );
    }

    public function enqueueAdminAssets($hook)
    {
        if ($hook !== 'toplevel_page_digib-toolkit') {
            return;
        }

        $asset_file_path = plugin_dir_path(DIGIB_PLUGIN_FILE).'build/index.asset.php';
        if (! file_exists($asset_file_path)) {
            return;
        }

        $asset_file = include $asset_file_path;

        wp_enqueue_script(
            'digib-admin-js',
            plugins_url('build/index.js', DIGIB_PLUGIN_FILE),
            $asset_file['dependencies'],
            $asset_file['version'],
            true,
        );

        wp_enqueue_style(
            'digib-admin-css',
            plugins_url('build/index.css', DIGIB_PLUGIN_FILE),
            ['wp-components'],
            $asset_file['version'],
        );
    }

    public function renderAdminApp()
    {
        echo '<div id="digib-admin-app"></div>';
    }

    public function handleHeadlessRedirect()
    {
        if (! is_admin() && ! defined('REST_REQUEST')) {
            wp_redirect(admin_url());
            exit;
        }
    }
}
