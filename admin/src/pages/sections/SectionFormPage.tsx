import { Button, Notice, TextControl } from '@wordpress/components';
import { useEffect, useState } from '@wordpress/element';
import type { FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { createSection, getSection, updateSection } from '../../api/sections';

type SectionFormPageProps = {
    mode: 'create' | 'edit';
};

const SectionFormPage = ({ mode }: SectionFormPageProps) => {
    const navigate = useNavigate();
    const { secUuid } = useParams();
    const [secName, setSecName] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isLoading, setIsLoading] = useState(mode === 'edit');
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (mode !== 'edit' || !secUuid) {
            return;
        }

        setIsLoading(true);
        void getSection(secUuid)
            .then((section) => {
                setSecName(section.sec_name);
                setError(null);
            })
            .catch((requestError) => {
                setError(requestError instanceof Error ? requestError.message : 'Failed to load section.');
            })
            .finally(() => {
                setIsLoading(false);
            });
    }, [mode, secUuid]);

    const validate = (): boolean => {
        const trimmed = secName.trim();
        if (trimmed.length < 5) {
            setError('Section name must be at least 5 characters.');
            return false;
        }
        if (trimmed.length > 255) {
            setError('Section name must not exceed 255 characters.');
            return false;
        }
        return true;
    };

    const onSubmit = async (event: FormEvent) => {
        event.preventDefault();
        setError(null);

        if (!validate()) {
            return;
        }

        setIsSubmitting(true);

        try {
            const payload = { sec_name: secName.trim() };
            if (mode === 'create') {
                await createSection(payload);
            } else if (secUuid) {
                await updateSection(secUuid, payload);
            }

            navigate('/sections');
        } catch (requestError) {
            setError(requestError instanceof Error ? requestError.message : 'Failed to save section.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div>
            <div className="digib-page-header">
                <h2>{mode === 'create' ? 'Create Section' : 'Edit Section'}</h2>
                <Link to="/sections">
                    <Button variant="secondary">Back to Sections</Button>
                </Link>
            </div>

            {error ? (
                <Notice status="error" isDismissible onRemove={() => setError(null)}>
                    {error}
                </Notice>
            ) : null}

            {isLoading ? <p>Loading section...</p> : null}

            {!isLoading ? (
                <form className="digib-form" onSubmit={onSubmit}>
                    <TextControl
                        label="Section Name"
                        value={secName}
                        onChange={(value) => setSecName(value)}
                        help="Required. 5 to 255 characters."
                    />

                    <div className="digib-form-actions">
                        <Button variant="primary" type="submit" isBusy={isSubmitting} disabled={isSubmitting}>
                            {mode === 'create' ? 'Create Section' : 'Save Changes'}
                        </Button>
                        <Link to="/sections">
                            <Button variant="tertiary">Cancel</Button>
                        </Link>
                    </div>
                </form>
            ) : null}
        </div>
    );
};

export default SectionFormPage;
