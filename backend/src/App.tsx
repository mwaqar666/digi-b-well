import { __ } from '@wordpress/i18n';

/**
 * The main application component.
 * This will grow into your Assessment & Question Management Dashboard.
 */
const App = () => {
    return (
        <div className="digib-admin-wrap" style={{ padding: '20px', maxWidth: '1200px' }}>
            <header style={{ marginBottom: '40px', borderBottom: '1px solid #ddd', paddingBottom: '20px' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '10px', color: '#1e1e1e' }}>
                    {__('Digi-B Toolkit Dashboard', 'digib')}
                </h1>
                <p style={{ color: '#666', fontSize: '1.2rem' }}>
                    {__('Manage your Assessments, Sections, and Question Groups with strict relational integrity.', 'digib')}
                </p>
            </header>

            <main style={{ background: '#fff', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '20px', color: '#007cba' }}>
                    {__('System Status: Ready', 'digib')}
                </h2>
                <div style={{ padding: '20px', background: '#f0f6fb', borderLeft: '4px solid #007cba', borderRadius: '4px' }}>
                    <p style={{ margin: 0, fontWeight: '500' }}>
                        {__('React & TypeScript are initialized. Awaiting database schema definition...', 'digib')}
                    </p>
                    <code style={{ display: 'block', marginTop: '10px', opacity: 0.7 }}>
                        {__('Connected via @wordpress/scripts build system.', 'digib')}
                    </code>
                </div>
            </main>
        </div>
    );
};

export default App;
