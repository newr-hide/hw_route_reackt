import S from './App.module.css'
import { Menu } from '../Menu/Menu';

  export default function App() {
    return (
      <Router>
        <div>
          <Menu />
          <div className={S.page}>
            <Route path="/" exact component={HomePage} />
            <Route path="/drift" component={DriftPage} />
            <Route path="/timeattack" component={TimeAttackPage} />
            <Route path="/forza" component={ForzaPage} />
          </div>
        </div>
      </Router>
    );
  }