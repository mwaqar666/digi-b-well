<?php

namespace DigiB\Database;

use Illuminate\Database\Connection;
use Illuminate\Database\Schema\Blueprint;

class Schema
{
    public function __construct(private Connection $db) {}

    /**
     * Create the database tables.
     */
    public function init()
    {
        $schema = $this->db->setTablePrefix("")->getSchemaBuilder();

        // 1. Participant Types
        $schema->create("digib_participant_types", function (Blueprint $table) {
            $table->bigIncrements("pt_id");
            $table->uuid("pt_uuid")->unique()->default($this->db->raw("UUID()"));
            $table->string("pt_name");
            $table->timestamp("pt_created_at")->useCurrent();
            $table->timestamp("pt_updated_at")->useCurrent()->useCurrentOnUpdate();
            $table->softDeletes("pt_deleted_at");
        });


        // 2. Sections
        $schema->create("digib_sections", function (Blueprint $table) {
            $table->bigIncrements("sec_id");
            $table->uuid("sec_uuid")->unique()->default($this->db->raw("UUID()"));
            $table->string("sec_name");
            $table->timestamp("sec_created_at")->useCurrent();
            $table->timestamp("sec_updated_at")->useCurrent()->useCurrentOnUpdate();
            $table->softDeletes("sec_deleted_at");
        });


        // 3. Question Types
        $schema->create("digib_question_types", function (Blueprint $table) {
            $table->bigIncrements("qt_id");
            $table->uuid("qt_uuid")->unique()->default($this->db->raw("UUID()"));
            $table->string("qt_name");
            $table->timestamp("qt_created_at")->useCurrent();
            $table->timestamp("qt_updated_at")->useCurrent()->useCurrentOnUpdate();
            $table->softDeletes("qt_deleted_at");
        });


        // 4. Languages
        $schema->create("digib_languages", function (Blueprint $table) {
            $table->bigIncrements("lang_id");
            $table->uuid("lang_uuid")->unique()->default($this->db->raw("UUID()"));
            $table->string("lang_name");
            $table->string("lang_symbol", 10);
            $table->timestamp("lang_created_at")->useCurrent();
            $table->timestamp("lang_updated_at")->useCurrent()->useCurrentOnUpdate();
            $table->softDeletes("lang_deleted_at");
        });


        // 5. Answers
        $schema->create("digib_answers", function (Blueprint $table) {
            $table->bigIncrements("ans_id");
            $table->uuid("ans_uuid")->unique()->default($this->db->raw("UUID()"));
            $table->string("ans_text");
            $table->integer("ans_value");
            $table->timestamp("ans_created_at")->useCurrent();
            $table->timestamp("ans_updated_at")->useCurrent()->useCurrentOnUpdate();
            $table->softDeletes("ans_deleted_at");
        });


        // 6. Attempt Statuses
        $schema->create("digib_attempt_statuses", function (Blueprint $table) {
            $table->bigIncrements("as_id");
            $table->uuid("as_uuid")->unique()->default($this->db->raw("UUID()"));
            $table->string("as_name");
            $table->timestamp("as_created_at")->useCurrent();
            $table->timestamp("as_updated_at")->useCurrent()->useCurrentOnUpdate();
            $table->softDeletes("as_deleted_at");
        });


        // 7. Participants
        $schema->create("digib_participants", function (Blueprint $table) {
            $table->bigIncrements("p_id");
            $table->uuid("p_uuid")->unique()->default($this->db->raw("UUID()"));
            $table->unsignedBigInteger("p_pt_id");
            $table->string("p_name");
            $table->timestamp("p_created_at")->useCurrent();
            $table->timestamp("p_updated_at")->useCurrent()->useCurrentOnUpdate();
            $table->softDeletes("p_deleted_at");

            $table->foreign("p_pt_id")->references("pt_id")->on("digib_participant_types")->onDelete("cascade");
        });


        // 8. Attempts
        $schema->create("digib_attempts", function (Blueprint $table) {
            $table->bigIncrements("att_id");
            $table->uuid("att_uuid")->unique()->default($this->db->raw("UUID()"));
            $table->unsignedBigInteger("att_p_id");
            $table->unsignedBigInteger("att_as_id");
            $table->timestamp("att_started_at")->nullable();
            $table->timestamp("att_completed_at")->nullable();
            $table->timestamp("att_created_at")->useCurrent();
            $table->timestamp("att_updated_at")->useCurrent()->useCurrentOnUpdate();
            $table->softDeletes("att_deleted_at");

            $table->foreign("att_p_id")->references("p_id")->on("digib_participants")->onDelete("cascade");
            $table->foreign("att_as_id")->references("as_id")->on("digib_attempt_statuses")->onDelete("cascade");
        });


        // 9. Participant Type Sections
        $schema->create("digib_participant_type_sections", function (Blueprint $table) {
            $table->bigIncrements("pts_id");
            $table->uuid("pts_uuid")->unique()->default($this->db->raw("UUID()"));
            $table->unsignedBigInteger("pts_pt_id");
            $table->unsignedBigInteger("pts_sec_id");
            $table->timestamp("pts_created_at")->useCurrent();
            $table->timestamp("pts_updated_at")->useCurrent()->useCurrentOnUpdate();
            $table->softDeletes("pts_deleted_at");

            $table->foreign("pts_pt_id")->references("pt_id")->on("digib_participant_types")->onDelete("cascade");
            $table->foreign("pts_sec_id")->references("sec_id")->on("digib_sections")->onDelete("cascade");
        });


        // 10. Questions
        $schema->create("digib_questions", function (Blueprint $table) {
            $table->bigIncrements("q_id");
            $table->uuid("q_uuid")->unique()->default($this->db->raw("UUID()"));
            $table->unsignedBigInteger("q_qt_id");
            $table->unsignedBigInteger("q_pts_id");
            $table->timestamp("q_created_at")->useCurrent();
            $table->timestamp("q_updated_at")->useCurrent()->useCurrentOnUpdate();
            $table->softDeletes("q_deleted_at");

            $table->foreign("q_qt_id")->references("qt_id")->on("digib_question_types")->onDelete("cascade");
            $table->foreign("q_pts_id")->references("pts_id")->on("digib_participant_type_sections")->onDelete("cascade");
        });


        // 11. Question Languages
        $schema->create("digib_question_langs", function (Blueprint $table) {
            $table->bigIncrements("ql_id");
            $table->uuid("ql_uuid")->unique()->default($this->db->raw("UUID()"));
            $table->unsignedBigInteger("ql_q_id");
            $table->unsignedBigInteger("ql_lang_id");
            $table->text("ql_question_text");
            $table->timestamp("ql_created_at")->useCurrent();
            $table->timestamp("ql_updated_at")->useCurrent()->useCurrentOnUpdate();
            $table->softDeletes("ql_deleted_at");

            $table->foreign("ql_q_id")->references("q_id")->on("digib_questions")->onDelete("cascade");
            $table->foreign("ql_lang_id")->references("lang_id")->on("digib_languages")->onDelete("cascade");
        });


        // 12. Attempt Question Answers
        $schema->create("digib_attempt_question_answers", function (Blueprint $table) {
            $table->bigIncrements("aqa_id");
            $table->uuid("aqa_uuid")->unique()->default($this->db->raw("UUID()"));
            $table->unsignedBigInteger("aqa_att_id");
            $table->unsignedBigInteger("aqa_q_id");
            $table->unsignedBigInteger("aqa_ans_id");
            $table->timestamp("aqa_created_at")->useCurrent();
            $table->timestamp("aqa_updated_at")->useCurrent()->useCurrentOnUpdate();
            $table->softDeletes("aqa_deleted_at");

            $table->foreign("aqa_att_id")->references("att_id")->on("digib_attempts")->onDelete("cascade");
            $table->foreign("aqa_q_id")->references("q_id")->on("digib_questions")->onDelete("cascade");
            $table->foreign("aqa_ans_id")->references("ans_id")->on("digib_answers")->onDelete("cascade");
        });
    }
}
