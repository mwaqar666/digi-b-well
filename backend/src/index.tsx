import { createRoot } from '@wordpress/element';
import App from './App';

/**
 * Initialize the React application.
 * Matches the div ID we created in digi-b-core.php
 */
const container = document.getElementById('digib-admin-app');
if (container) {
    const root = createRoot(container);
    root.render(<App />);
}
