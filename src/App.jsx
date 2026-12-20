import { BrowserRouter,Route,Routes,Link } from "react-router-dom";
import Ajouter from "./ajoute";
import Modifier from "./modifier";
import Noteslist from "./noteslist";

function App(){
    return(
        <BrowserRouter>
            <nav className="navbar navbar-expand bg-primary mb-4">
                <div className="container">
                    <Link className="navbar-brand text-white fw-bold" to="/">Gestion Notes</Link>
                    <div className="navbar-nav">
                        <Link className="nav-link text-white" to="/">Accueil</Link>
                        <Link className="nav-link text-white" to="/ajouter">Nouvelle note</Link>
                    </div>
                </div>
            </nav>
            <div className="container">
                <Routes>
                    <Route path="/" element={<Noteslist />} />
                    <Route path="/ajouter" element={<Ajouter />} />
                    <Route path="/modifier/:id" element={<Modifier />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}
export default App;