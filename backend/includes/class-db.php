<?php

namespace DigiB;

if (!defined('ABSPATH')) {
    exit;
}

/**
 * Database Controller
 * Handles table creation and schema updates using dbDelta.
 */
class DB
{
    /**
     * Initialize and run the schema update.
     */
    public static function init()
    {
        global $wpdb;

        $charset_collate = $wpdb->get_charset_collate();
        require_once(ABSPATH . 'wp-admin/includes/upgrade.php');

        // 1. Participants Table
        $table_participants = $wpdb->prefix . 'digib_participants';
        $sql_participants = "CREATE TABLE $table_participants (
            p_id bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
            p_name varchar(255) NOT NULL,
            p_created_at timestamp DEFAULT CURRENT_TIMESTAMP,
            p_updated_at timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            p_deleted_at timestamp NULL DEFAULT NULL,
            PRIMARY KEY  (p_id)
        ) $charset_collate;";

        // 2. Sections Table
        $table_sections = $wpdb->prefix . 'digib_sections';
        $sql_sections = "CREATE TABLE $table_sections (
            sec_id bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
            sec_name varchar(255) NOT NULL,
            sec_created_at timestamp DEFAULT CURRENT_TIMESTAMP,
            sec_updated_at timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            sec_deleted_at timestamp NULL DEFAULT NULL,
            PRIMARY KEY  (sec_id)
        ) $charset_collate;";

        // 3. Question Types Table
        $table_qtypes = $wpdb->prefix . 'digib_question_types';
        $sql_qtypes = "CREATE TABLE $table_qtypes (
            qt_id bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
            qt_name varchar(255) NOT NULL,
            qt_created_at timestamp DEFAULT CURRENT_TIMESTAMP,
            qt_updated_at timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            qt_deleted_at timestamp NULL DEFAULT NULL,
            PRIMARY KEY  (qt_id)
        ) $charset_collate;";

        // 4. Languages Table
        $table_languages = $wpdb->prefix . 'digib_languages';
        $sql_languages = "CREATE TABLE $table_languages (
            lang_id bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
            lang_name varchar(255) NOT NULL,
            lang_symbol varchar(10) NOT NULL,
            lang_created_at timestamp DEFAULT CURRENT_TIMESTAMP,
            lang_updated_at timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            lang_deleted_at timestamp NULL DEFAULT NULL,
            PRIMARY KEY  (lang_id)
        ) $charset_collate;";

        // 5. Participant Sections Junction Table
        $table_p_sections = $wpdb->prefix . 'digib_participant_sections';
        $sql_p_sections = "CREATE TABLE $table_p_sections (
            p_sec_id bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
            p_sec_p_id bigint(20) UNSIGNED NOT NULL,
            p_sec_sec_id bigint(20) UNSIGNED NOT NULL,
            p_sec_created_at timestamp DEFAULT CURRENT_TIMESTAMP,
            p_sec_updated_at timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            p_sec_deleted_at timestamp NULL DEFAULT NULL,
            PRIMARY KEY  (p_sec_id),
            KEY p_sec_p_id (p_sec_p_id),
            KEY p_sec_sec_id (p_sec_sec_id)
        ) $charset_collate;";

        // 6. Questions Table
        $table_questions = $wpdb->prefix . 'digib_questions';
        $sql_questions = "CREATE TABLE $table_questions (
            q_id bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
            q_qt_id bigint(20) UNSIGNED NOT NULL,
            q_p_sec_id bigint(20) UNSIGNED NOT NULL,
            q_created_at timestamp DEFAULT CURRENT_TIMESTAMP,
            q_updated_at timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            q_deleted_at timestamp NULL DEFAULT NULL,
            PRIMARY KEY  (q_id),
            KEY q_qt_id (q_qt_id),
            KEY q_p_sec_id (q_p_sec_id)
        ) $charset_collate;";

        // 7. Question Languages Table
        $table_q_langs = $wpdb->prefix . 'digib_question_langs';
        $sql_q_langs = "CREATE TABLE $table_q_langs (
            ql_id bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
            ql_q_id bigint(20) UNSIGNED NOT NULL,
            ql_lang_id bigint(20) UNSIGNED NOT NULL,
            ql_question_text text NOT NULL,
            ql_created_at timestamp DEFAULT CURRENT_TIMESTAMP,
            ql_updated_at timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            ql_deleted_at timestamp NULL DEFAULT NULL,
            PRIMARY KEY  (ql_id),
            KEY ql_q_id (ql_q_id),
            KEY ql_lang_id (ql_lang_id)
        ) $charset_collate;";

        // 8. Question Answers Table
        $table_q_answers = $wpdb->prefix . 'digib_question_answers';
        $sql_q_answers = "CREATE TABLE $table_q_answers (
            qa_id bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
            qa_text varchar(255) NOT NULL,
            qa_value int(11) NOT NULL,
            qa_created_at timestamp DEFAULT CURRENT_TIMESTAMP,
            qa_updated_at timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            qa_deleted_at timestamp NULL DEFAULT NULL,
            PRIMARY KEY  (qa_id)
        ) $charset_collate;";

        dbDelta($sql_participants);
        dbDelta($sql_sections);
        dbDelta($sql_qtypes);
        dbDelta($sql_languages);
        dbDelta($sql_p_sections);
        dbDelta($sql_questions);
        dbDelta($sql_q_langs);
        dbDelta($sql_q_answers);
    }
}
