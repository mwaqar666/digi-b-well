<?php

/**
 * Plugin Name: Digi-B Core
 * Description: Core functionality for Digi-B Toolkit.
 * Version: 1.0.0
 * Author: Muhammad Waqar
 */

if (!defined('ABSPATH')) {
    exit;
}

// 1. Initialize Composer Autoloader
if (file_exists(__DIR__ . '/vendor/autoload.php')) {
    require_once __DIR__ . '/vendor/autoload.php';
}

// 2. Initialize Database & Models on Activation
register_activation_hook(__FILE__, ['DigiB\DB', 'init']);


add_action('enqueue_block_editor_assets', 'digib_enqueue_block_editor_assets');

/**
 * Enqueue the React Admin App
 */
function digib_enqueue_admin_assets($hook)
{
    // Only load on our custom plugin page
    if ('toplevel_page_digib-toolkit' !== $hook) {
        return;
    }

    $asset_file = include plugin_dir_path(__FILE__) . 'build/index.asset.php';

    wp_enqueue_script(
        'digib-admin-js',
        plugins_url('build/index.js', __FILE__),
        $asset_file['dependencies'],
        $asset_file['version'],
        true
    );

    wp_enqueue_style(
        'digib-admin-css',
        plugins_url('build/index.css', __FILE__),
        ['wp-components'],
        $asset_file['version']
    );
}
add_action('admin_enqueue_scripts', 'digib_enqueue_admin_assets');

/**
 * Register the Admin Menu
 */
function digib_register_admin_menu()
{
    add_menu_page(
        __('Digi-B Toolkit', 'digib'),
        __('Digi-B Toolkit', 'digib'),
        'manage_options',
        'digib-toolkit',
        'digib_render_admin_app',
        'dashicons-rest-api',
        30
    );
}
add_action('admin_menu', 'digib_register_admin_menu');

/**
 * Render the App Container
 */
function digib_render_admin_app()
{
    echo '<div id="digib-admin-app"></div>';
}

/**
 * Headless Redirect: Redirect all frontend traffic to /wp-admin
 */
function digib_headless_redirect()
{
    if (!is_admin() && !defined('REST_REQUEST') && !defined('GRAPHQL_HTTP_REQUEST')) {
        wp_redirect(admin_url());
        exit;
    }
}
add_action('template_redirect', 'digib_headless_redirect');

/**
 * Register GraphQL Fields to expose structured block data
 */
add_action('graphql_register_types', function () {

    register_graphql_object_type('AssessmentQuestion', [
        'fields' => [
            'questionId' => ['type' => 'String'],
            'questionTitle' => ['type' => 'String'],
        ],
    ]);

    register_graphql_object_type('AssessmentQuestionGroup', [
        'fields' => [
            'questionGroupId' => ['type' => 'String'],
            'questionGroupTitle' => ['type' => 'String'],
            'questionGroupType' => ['type' => 'String'],
            'questionGroupQuestions' => ['type' => ['list_of' => 'AssessmentQuestion']],
        ],
    ]);

    register_graphql_object_type('AssessmentSection', [
        'fields' => [
            'sectionId' => ['type' => 'String'],
            'sectionTitle' => ['type' => 'String'],
            'sectionQuestionGroups' => ['type' => ['list_of' => 'AssessmentQuestionGroup']],
        ],
    ]);

    register_graphql_field('Assessment', 'assessmentData', [
        'type' => ['list_of' => 'AssessmentSection'],
        'description' => __('Structured assessment data from blocks', 'digib'),
        'resolve' => function ($post) {
            $blocks = parse_blocks($post->post_content);
            $sections = [];

            foreach ($blocks as $block) {
                if ($block['blockName'] !== 'digib/section') {
                    continue;
                }

                $section = [
                    'sectionId' => $block['attrs']['sectionId'] ?? '',
                    'sectionTitle' => $block['attrs']['sectionTitle'] ?? '',
                    'sectionQuestionGroups' => [],
                ];

                foreach ($block['innerBlocks'] as $group_block) {
                    if ($group_block['blockName'] !== 'digib/question-group') {
                        continue;
                    }

                    // Fetch the actual Question Group Post data
                    $group_post_id = $group_block['attrs']['questionGroupId'] ?? null;
                    if (!$group_post_id) {
                        continue;
                    }

                    $group_post = get_post($group_post_id);
                    if (!$group_post) {
                        continue;
                    }

                    $group = [
                        'questionGroupId' => (string)$group_post->ID,
                        'questionGroupTitle' => $group_post->post_title,
                        'questionGroupType' => get_post_meta($group_post->ID, '_question_group_type', true) ?: 'DemandQuestion',
                        'questionGroupQuestions' => [],
                    ];

                    // Parse the Questions within the Question Group post content
                    $group_content_blocks = parse_blocks($group_post->post_content);
                    foreach ($group_content_blocks as $q_block) {
                        if ($q_block['blockName'] !== 'digib/question') {
                            continue;
                        }

                        $group['questionGroupQuestions'][] = [
                            'questionId' => $q_block['attrs']['questionId'] ?? '',
                            'questionTitle' => $q_block['attrs']['questionTitle'] ?? '',
                        ];
                    }

                    $section['sectionQuestionGroups'][] = $group;
                }
                $sections[] = $section;
            }
            return $sections;
        }
    ]);
});
