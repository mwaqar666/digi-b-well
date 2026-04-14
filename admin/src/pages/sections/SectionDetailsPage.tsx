import { Button, Notice, Spinner } from '@wordpress/components';
import { useDispatch, useSelect } from '@wordpress/data';
import { useEffect } from '@wordpress/element';
import { Link, useParams } from 'react-router-dom';
import { getSection } from '../../api/sections';
import { SECTIONS_STORE_KEY } from '../../store/sections-store';
import type { Section } from '../../types/section';

type SectionsStoreDispatch = {
    setCurrent: (current: Section | null) => void;
    setLoading: (isLoading: boolean) => void;
    setError: (error: string | null) => void;
};

type SectionsStoreSelectors = {
    getCurrent: () => Section | null;
    isLoading: () => boolean;
    getError: () => string | null;
};

const SectionDetailsPage = () => {
    const { secUuid } = useParams();
    const { setCurrent, setLoading, setError } = useDispatch(SECTIONS_STORE_KEY) as SectionsStoreDispatch;

    const { current, isLoading, error } = useSelect((select) => {
        const store = select(SECTIONS_STORE_KEY) as SectionsStoreSelectors;
        return {
            current: store.getCurrent(),
            isLoading: store.isLoading(),
            error: store.getError(),
        };
    }, []);

    useEffect(() => {
        if (!secUuid) {
            setError('Missing section UUID in route.');
            return;
        }

        setLoading(true);
        setError(null);

        void getSection(secUuid)
            .then((section) => {
                setCurrent(section);
            })
            .catch((requestError) => {
                setError(requestError instanceof Error ? requestError.message : 'Failed to fetch section.');
            })
            .finally(() => {
                setLoading(false);
            });
    }, [secUuid]);

    return (
        <div>
            <div className="digib-page-header">
                <h2>Section Details</h2>
                <div className="digib-actions-cell">
                    <Link to="/sections">
                        <Button variant="secondary">Back</Button>
                    </Link>
                    {secUuid ? (
                        <Link to={`/sections/${secUuid}/edit`}>
                            <Button variant="primary">Edit</Button>
                        </Link>
                    ) : null}
                </div>
            </div>

            {error ? (
                <Notice status="error" isDismissible onRemove={() => setError(null)}>
                    {error}
                </Notice>
            ) : null}

            {isLoading ? (
                <div className="digib-loading-state">
                    <Spinner />
                    <span>Loading section...</span>
                </div>
            ) : null}

            {!isLoading && current ? (
                <div className="digib-details-grid">
                    <div>
                        <strong>Name</strong>
                        <p>{current.sec_name}</p>
                    </div>
                    <div>
                        <strong>UUID</strong>
                        <p>{current.sec_uuid}</p>
                    </div>
                    <div>
                        <strong>Created At</strong>
                        <p>{current.sec_created_at ?? 'N/A'}</p>
                    </div>
                    <div>
                        <strong>Updated At</strong>
                        <p>{current.sec_updated_at ?? 'N/A'}</p>
                    </div>
                </div>
            ) : null}
        </div>
    );
};

export default SectionDetailsPage;
