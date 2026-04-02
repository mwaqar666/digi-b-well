<?php
/**
 * Plugin Name: Digi-B Core
 * Description: Core functionality for Digi-B Toolkit, including Assessment schema and Gutenberg blocks.
 * Version: 1.0.0
 * Author: Engineer
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Register Assessment Custom Post Type
 */
function digib_register_assessment_cpt() {
    $args = array(
        'public'             => true,
        'label'              => 'Assessments',
        'show_in_rest'       => true, // Required for Gutenberg
        'supports'           => array( 'title', 'editor', 'revisions' ),
        'menu_icon'          => 'dashicons-clipboard',
        'has_archive'        => true,
        'show_in_graphql'     => true,
        'graphql_single_name' => 'assessment',
        'graphql_plural_name' => 'assessments',
    );
    register_post_type( 'assessment', $args );
}
add_action( 'init', 'digib_register_assessment_cpt' );

/**
 * Register Gutenberg Blocks for Assessment Schema
 */
function digib_register_blocks() {
    // Section Block
    register_block_type( 'digib/section', array(
        'title'           => 'Assessment Section',
        'icon'            => 'layout',
        'category'        => 'design',
        'attributes'      => array(
            'sectionId'    => array( 'type' => 'string' ),
            'sectionTitle' => array( 'type' => 'string' ),
        ),
        // Allow only Question Groups inside
        'allowed_blocks'  => array( 'digib/question-group' ),
    ) );

    // Question Group Block
    register_block_type( 'digib/question-group', array(
        'title'           => 'Question Group',
        'icon'            => 'list-view',
        'category'        => 'design',
        'attributes'      => array(
            'questionGroupId'   => array( 'type' => 'string' ),
            'questionGroupTitle' => array( 'type' => 'string' ),
            'questionGroupType'  => array( 'type' => 'string', 'default' => 'DemandQuestion' ),
        ),
        'parent'          => array( 'digib/section' ),
        'allowed_blocks'  => array( 'digib/question' ),
    ) );

    // Question Block
    register_block_type( 'digib/question', array(
        'title'           => 'Question',
        'icon'            => 'help',
        'category'        => 'design',
        'attributes'      => array(
            'questionId'    => array( 'type' => 'string' ),
            'questionTitle' => array( 'type' => 'string' ),
        ),
        'parent'          => array( 'digib/question-group' ),
    ) );
}
add_action( 'init', 'digib_register_blocks' );

/**
 * Register GraphQL Fields to expose structured block data
 */
add_action( 'graphql_register_types', function() {
    
    register_graphql_object_type( 'AssessmentQuestion', array(
        'fields' => array(
            'questionId'    => array( 'type' => 'String' ),
            'questionTitle' => array( 'type' => 'String' ),
        ),
    ) );

    register_graphql_object_type( 'AssessmentQuestionGroup', array(
        'fields' => array(
            'questionGroupId'        => array( 'type' => 'String' ),
            'questionGroupTitle'     => array( 'type' => 'String' ),
            'questionGroupType'      => array( 'type' => 'String' ),
            'questionGroupQuestions' => array( 'type' => array( 'list_of' => 'AssessmentQuestion' ) ),
        ),
    ) );

    register_graphql_object_type( 'AssessmentSection', array(
        'fields' => array(
            'sectionId'             => array( 'type' => 'String' ),
            'sectionTitle'          => array( 'type' => 'String' ),
            'sectionQuestionGroups' => array( 'type' => array( 'list_of' => 'AssessmentQuestionGroup' ) ),
        ),
    ) );

    register_graphql_field( 'Assessment', 'assessmentData', array(
        'type' => array( 'list_of' => 'AssessmentSection' ),
        'description' => __( 'Structured assessment data from blocks', 'digib' ),
        'resolve' => function( $post ) {
            $blocks = parse_blocks( $post->post_content );
            $sections = array();

            foreach ( $blocks as $block ) {
                if ( $block['blockName'] === 'digib/section' ) {
                    $section = array(
                        'sectionId'             => $block['attrs']['sectionId'] ?? '',
                        'sectionTitle'          => $block['attrs']['sectionTitle'] ?? '',
                        'sectionQuestionGroups' => array(),
                    );

                    foreach ( $block['innerBlocks'] as $group_block ) {
                        if ( $group_block['blockName'] === 'digib/question-group' ) {
                            $group = array(
                                'questionGroupId'        => $group_block['attrs']['questionGroupId'] ?? '',
                                'questionGroupTitle'     => $group_block['attrs']['questionGroupTitle'] ?? '',
                                'questionGroupType'      => $group_block['attrs']['questionGroupType'] ?? '',
                                'questionGroupQuestions' => array(),
                            );

                            foreach ( $group_block['innerBlocks'] as $question_block ) {
                                if ( $question_block['blockName'] === 'digib/question' ) {
                                    $group['questionGroupQuestions'][] = array(
                                        'questionId'    => $question_block['attrs']['questionId'] ?? '',
                                        'questionTitle' => $question_block['attrs']['questionTitle'] ?? '',
                                    );
                                }
                            }
                            $section['sectionQuestionGroups'][] = $group;
                        }
                    }
                    $sections[] = $section;
                }
            }
            return $sections;
        }
    ) );
} );
