import { Notice } from '@wordpress/components';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from '../layout/MainLayout';
import SectionDetailsPage from '../pages/sections/SectionDetailsPage';
import SectionFormPage from '../pages/sections/SectionFormPage';
import SectionsListPage from '../pages/sections/SectionsListPage';

const PlaceholderPage = ({ title }: { title: string }) => {
    return (
        <Notice status="info" isDismissible={false}>
            {title} CRUD will be added after Sections is finalized.
        </Notice>
    );
};

const AppRouter = () => {
    return (
        <HashRouter>
            <Routes>
                <Route path="/" element={<MainLayout />}>
                    <Route index element={<Navigate to="/sections" replace />} />
                    <Route path="sections" element={<SectionsListPage />} />
                    <Route path="sections/new" element={<SectionFormPage mode="create" />} />
                    <Route path="sections/:secUuid" element={<SectionDetailsPage />} />
                    <Route path="sections/:secUuid/edit" element={<SectionFormPage mode="edit" />} />

                    <Route path="languages" element={<PlaceholderPage title="Language" />} />
                    <Route path="participant-types" element={<PlaceholderPage title="Participant Type" />} />
                    <Route path="question-types" element={<PlaceholderPage title="Question Type" />} />
                    <Route path="attempt-statuses" element={<PlaceholderPage title="Attempt Status" />} />
                    <Route path="answers" element={<PlaceholderPage title="Answer" />} />
                    <Route path="*" element={<Navigate to="/sections" replace />} />
                </Route>
            </Routes>
        </HashRouter>
    );
};

export default AppRouter;
