import { createRoot } from '@wordpress/element';
import App from './App';

/**
 * Initialize the React application.
 * Matches the div ID we created in digi-b-core.php
 */
const container = document.getElementById('digib-admin-app');
if (!container) throw new Error("Could not find the container element!");

const root = createRoot(container);
root.render(<App />);
