<?php

/**
 * Plugin Name: Digi-B Core
 * Description: Core functionality for Digi-B Toolkit, including Assessment schema and Gutenberg blocks.
 * Version: 1.0.0
 * Author: Engineer
 */

if (!defined('ABSPATH')) {
    exit;
}

/**
 * Enqueue scripts for Gutenberg blocks in the editor
 */
function digib_enqueue_block_editor_assets()
{
    wp_enqueue_script(
        'digib-core-blocks-js',
        // Since we are mapped to a plugin folder, we use plugins_url
        plugins_url('digi-b-core-blocks.js', __FILE__),
        ['wp-blocks', 'wp-element', 'wp-block-editor', 'wp-components', 'wp-data'],
        filemtime(plugin_dir_path(__FILE__) . 'digi-b-core-blocks.js')
    );
}
add_action('enqueue_block_editor_assets', 'digib_enqueue_block_editor_assets');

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
 * Register Assessment Custom Post Type
 */
function digib_register_assessment_cpt()
{
    $labels = [
        'name' => 'Assessments',
        'singular_name' => 'Assessment',
        'add_new_item' => 'Add New Assessment',
        'edit_item' => 'Edit Assessment',
        'all_items' => 'All Assessments',
    ];

    $args = [
        'labels' => $labels,
        'public' => true,
        'publicly_queryable' => false, // Hide from frontend
        'show_in_rest' => true,
        'supports' => ['editor', 'revisions'], // Removed 'title'
        'menu_icon' => 'dashicons-clipboard',
        'has_archive' => false,
        'show_in_graphql' => true,
        'graphql_single_name' => 'assessment',
        'graphql_plural_name' => 'assessments',
        'template' => [
            ['digib/section', []]
        ],
        'template_lock' => 'all',
    ];
    register_post_type('assessment', $args);
}
add_action('init', 'digib_register_assessment_cpt');

/**
 * Register Question Group Custom Post Type
 */
function digib_register_question_group_cpt()
{
    $labels = [
        'name' => 'Question Groups',
        'singular_name' => 'Question Group',
        'add_new_item' => 'Add New Question Group',
        'all_items' => 'All Question Groups',
    ];

    $args = [
        'labels' => $labels,
        'public' => true,
        'publicly_queryable' => false,
        'show_in_rest' => true,
        'supports' => ['title', 'editor', 'revisions'],
        'menu_icon' => 'dashicons-list-view',
        'show_in_graphql' => true,
        'graphql_single_name' => 'questionGroup',
        'graphql_plural_name' => 'questionGroups',
    ];
    register_post_type('question_group', $args);
}
add_action('init', 'digib_register_question_group_cpt');

/**
 * Register Gutenberg Blocks for Assessment Schema
 */
function digib_register_blocks()
{
    // Section Block
    register_block_type('digib/section', [
        'title' => 'Assessment Section',
        'icon' => 'layout',
        'category' => 'design',
        'attributes' => [
            'sectionId' => ['type' => 'string'],
            'sectionTitle' => ['type' => 'string'],
        ],
        // Allow only Question Groups inside
        'allowed_blocks' => ['digib/question-group'],
    ]);

    // Question Group Block
    register_block_type('digib/question-group', [
        'title' => 'Question Group',
        'icon' => 'list-view',
        'category' => 'design',
        'attributes' => [
            'questionGroupId' => ['type' => 'string'],
            'questionGroupTitle' => ['type' => 'string'],
            'questionGroupType' => ['type' => 'string', 'default' => 'DemandQuestion'],
        ],
        'parent' => ['digib/section'],
        'allowed_blocks' => ['digib/question'],
    ]);

    // Question Block
    register_block_type('digib/question', [
        'title' => 'Question',
        'icon' => 'help',
        'category' => 'design',
        'attributes' => [
            'questionId' => ['type' => 'string'],
            'questionTitle' => ['type' => 'string'],
        ],
        'parent' => ['digib/question-group'],
    ]);
}
add_action('init', 'digib_register_blocks');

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
