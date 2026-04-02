(function (blocks, element, blockEditor, components, data) {
    var el = element.createElement;
    var RichText = blockEditor.RichText;
    var InnerBlocks = blockEditor.InnerBlocks;
    var InspectorControls = blockEditor.InspectorControls;
    var SelectControl = components.SelectControl;
    var PanelBody = components.PanelBody;
    var TextControl = components.TextControl;
    var useSelect = data.useSelect;

    // Helper to generate IDs
    var generateId = (prefix) => prefix + '-' + Math.random().toString(36).substr(2, 5).toUpperCase();

    // --- Section Block ---
    blocks.registerBlockType('digib/section', {
        title: 'Assessment Section',
        icon: 'layout',
        category: 'design',
        attributes: {
            sectionId: { type: 'string' },
            sectionTitle: { type: 'string' },
        },
        edit: function (props) {
            // Auto-generate ID if missing
            if (!props.attributes.sectionId) {
                props.setAttributes({ sectionId: generateId('S') });
            }

            return [
                el(InspectorControls, {},
                    el(PanelBody, { title: 'Section Settings' },
                        el(TextControl, {
                            label: 'Section ID (Auto)',
                            value: props.attributes.sectionId,
                            onChange: (val) => props.setAttributes({ sectionId: val })
                        })
                    )
                ),
                el('div', { className: 'digib-section-editor', style: { border: '1px solid #ddd', padding: '20px', marginBottom: '20px' } },
                    el(RichText, {
                        tagName: 'h2',
                        placeholder: 'Section Title...',
                        value: props.attributes.sectionTitle,
                        onChange: (val) => props.setAttributes({ sectionTitle: val })
                    }),
                    el(InnerBlocks, {
                        allowedBlocks: ['digib/question-group-selector'],
                        template: [['digib/question-group-selector', {}]]
                    })
                )
            ];
        },
        save: function () { return el(InnerBlocks.Content); }
    });

    // --- Question Group SELECTOR Block (Used inside Assessments) ---
    blocks.registerBlockType('digib/question-group-selector', {
        title: 'Linked Question Group',
        icon: 'admin-links',
        category: 'design',
        attributes: {
            questionGroupId: { type: 'string' }, // This stores the POST ID of the question_group CPT
        },
        edit: function (props) {
            // Fetch Question Groups from CMS
            var questionGroups = useSelect(function (select) {
                return select('core').getEntityRecords('postType', 'question_group', { per_page: -1 });
            }, []);

            var options = [{ label: '-- Select a Group --', value: '' }];
            if (questionGroups) {
                questionGroups.forEach(function (group) {
                    options.push({ label: group.title.rendered || 'Untitled Group', value: group.id.toString() });
                });
            }

            return el('div', { className: 'digib-group-selector', style: { background: '#f9f9f9', padding: '15px', borderLeft: '4px solid #007cba' } },
                el(SelectControl, {
                    label: 'Link to Question Group',
                    value: props.attributes.questionGroupId,
                    options: options,
                    onChange: (val) => props.setAttributes({ questionGroupId: val })
                }),
                props.attributes.questionGroupId && el('p', { style: { fontSize: '11px', color: '#666' } }, 'ID: ' + props.attributes.questionGroupId)
            );
        },
        save: function () { return null; }
    });

    // --- Question Block (Used inside Question Group CPT) ---
    blocks.registerBlockType('digib/question', {
        title: 'Question',
        icon: 'help',
        category: 'design',
        attributes: {
            questionId: { type: 'string' },
            questionTitle: { type: 'string' },
        },
        edit: function (props) {
            // Auto-generate ID if missing
            if (!props.attributes.questionId) {
                props.setAttributes({ questionId: generateId('Q') });
            }

            return el('div', { className: 'digib-question-editor', style: { marginBottom: '10px', padding: '10px', background: '#fff', border: '1px solid #eee' } },
                el(TextControl, {
                    label: 'Question ID',
                    value: props.attributes.questionId,
                    onChange: (val) => props.setAttributes({ questionId: val })
                }),
                el(RichText, {
                    tagName: 'p',
                    placeholder: 'Type Question here...',
                    value: props.attributes.questionTitle,
                    onChange: (val) => props.setAttributes({ questionTitle: val })
                })
            );
        },
        save: function () { return null; }
    });

})(
    window.wp.blocks,
    window.wp.element,
    window.wp.blockEditor,
    window.wp.components,
    window.wp.data
);
