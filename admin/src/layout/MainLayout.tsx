import { Button } from '@wordpress/components';
import { Link, NavLink, Outlet } from 'react-router-dom';

type NavItem = {
    to: string;
    label: string;
    comingSoon?: boolean;
};

const navItems: NavItem[] = [
    { to: '/sections', label: 'Sections' },
    { to: '/languages', label: 'Languages', comingSoon: true },
    { to: '/participant-types', label: 'Participant Types', comingSoon: true },
    { to: '/question-types', label: 'Question Types', comingSoon: true },
    { to: '/attempt-statuses', label: 'Attempt Statuses', comingSoon: true },
    { to: '/answers', label: 'Answers', comingSoon: true },
];

const MainLayout = () => {
    return (
        <div className="digib-admin-wrap">
            <header className="digib-admin-header">
                <div>
                    <h1>Digi-B Toolkit</h1>
                    <p>Headless WordPress admin for assessment resources.</p>
                </div>
                <Link to="/sections/new">
                    <Button variant="secondary">Add Section</Button>
                </Link>
            </header>

            <div className="digib-admin-content">
                <aside className="digib-admin-sidebar">
                    <nav>
                        {navItems.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                className={({ isActive }) =>
                                    `digib-admin-nav-item ${isActive ? 'is-active' : ''}`
                                }
                            >
                                {item.label}
                                {item.comingSoon ? <small>Coming soon</small> : null}
                            </NavLink>
                        ))}
                    </nav>
                </aside>

                <section className="digib-admin-main">
                    <Outlet />
                </section>
            </div>
        </div>
    );
};

export default MainLayout;
