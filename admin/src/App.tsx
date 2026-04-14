import AppRouter from './routes/AppRouter';
import { registerStores } from './store';
import './admin-app.css';

registerStores();

const App = () => {
    return <AppRouter />;
};

export default App;
