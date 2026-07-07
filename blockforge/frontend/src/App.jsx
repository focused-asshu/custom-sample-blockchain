import Layout from './components/Layout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Wallet from './pages/Wallet.jsx';
import Transactions from './pages/Transactions.jsx';
import Mining from './pages/Mining.jsx';
import Explorer from './pages/Explorer.jsx';
import Network from './pages/Network.jsx';
import Settings from './pages/Settings.jsx';

const pages = {
  Dashboard,
  Wallet,
  Transactions,
  Mining,
  Explorer,
  Network,
  Settings
};

export default function App() {
  return <Layout pages={pages} />;
}
