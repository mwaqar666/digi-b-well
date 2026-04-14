import { Button, Notice, Spinner } from '@wordpress/components';
import { useDispatch, useSelect } from '@wordpress/data';
import { useEffect, useState } from '@wordpress/element';
import { Link } from 'react-router-dom';
import { deleteSection, listSections } from '../../api/sections';
import { SECTIONS_STORE_KEY } from '../../store/sections-store';
import type { Section } from '../../types/section';

type SectionsStoreDispatch = {
    setItems: (items: Section[]) => void;
    setLoading: (isLoading: boolean) => void;
    setError: (error: string | null) => void;
};

type SectionsStoreSelectors = {
    getItems: () => Section[];
    isLoading: () => boolean;
    getError: () => string | null;
};

const SectionsListPage = () => {
    const [feedback, setFeedback] = useState<string | null>(null);
    const { setItems, setLoading, setError } = useDispatch(SECTIONS_STORE_KEY) as SectionsStoreDispatch;

    const { items, isLoading, error } = useSelect((select) => {
        const store = select(SECTIONS_STORE_KEY) as SectionsStoreSelectors;
        return {
            items: store.getItems(),
            isLoading: store.isLoading(),
            error: store.getError(),
        };
    }, []);

    const loadSections = async () => {
        setLoading(true);
        setError(null);

        try {
            const sections = await listSections();
            setItems(sections);
        } catch (requestError) {
            setError(requestError instanceof Error ? requestError.message : 'Failed to load sections.');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (secUuid: string, secName: string) => {
        const confirmed = window.confirm(`Delete section \"${secName}\"?`);
        if (!confirmed) {
            return;
        }

        setFeedback(null);

        try {
            const deleted = await deleteSection(secUuid);
            if (!deleted) {
                throw new Error('Delete operation failed.');
            }
            setFeedback(`Section \"${secName}\" deleted.`);
            await loadSections();
        } catch (requestError) {
            setError(requestError instanceof Error ? requestError.message : 'Failed to delete section.');
        }
    };

    useEffect(() => {
        void loadSections();
    }, []);

    return (
        <div>
            <div className="digib-page-header">
                <h2>Sections</h2>
                <Link to="/sections/new">
                    <Button variant="primary">New Section</Button>
                </Link>
            </div>

            {feedback ? (
                <Notice status="success" isDismissible onRemove={() => setFeedback(null)}>
                    {feedback}
                </Notice>
            ) : null}

            {error ? (
                <Notice status="error" isDismissible onRemove={() => setError(null)}>
                    {error}
                </Notice>
            ) : null}

            {isLoading ? (
                <div className="digib-loading-state">
                    <Spinner />
                    <span>Loading sections...</span>
                </div>
            ) : null}

            {!isLoading && items.length === 0 ? (
                <Notice status="info" isDismissible={false}>
                    No sections yet. Create your first section.
                </Notice>
            ) : null}

            {!isLoading && items.length > 0 ? (
                <table className="widefat striped">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>UUID</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((section) => (
                            <tr key={section.sec_uuid}>
                                <td>{section.sec_name}</td>
                                <td>{section.sec_uuid}</td>
                                <td className="digib-actions-cell">
                                    <Link to={`/sections/${section.sec_uuid}`}>
                                        <Button variant="secondary">View</Button>
                                    </Link>
                                    <Link to={`/sections/${section.sec_uuid}/edit`}>
                                        <Button variant="tertiary">Edit</Button>
                                    </Link>
                                    <Button
                                        variant="link"
                                        isDestructive
                                        onClick={() => handleDelete(section.sec_uuid, section.sec_name)}
                                    >
                                        Delete
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : null}
        </div>
    );
};

export default SectionsListPage;
