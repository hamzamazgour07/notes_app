import { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ajouNote } from "./actions";

export default function Ajouter(){
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const notes = useSelector(state=>state);
    const [titre,settitre] = useState("");
    const [contenu,setcontenu] = useState("");

    function noteAjouter(e){
        e.preventDefault();
        const nouveauId = notes.length>0 ? Math.max(...notes.map(n=>n.id))+1 : 1;
        const nouvelleNote = {
            id:nouveauId,
            titre:titre,
            contenu:contenu,
            important:false
        };
        dispatch(ajouNote(nouvelleNote));
        navigate("/");
    }

    return(
        <div className="card shadow-sm mx-auto" style={{maxWidth:"650px"}}>
            <div className="card-header bg-primary text-white">
                <h4 className="mb-0">Ajouter une note</h4>
            </div>
            <form onSubmit={noteAjouter} className="card-body">
                <div className="mb-3">
                    <label className="form-label fw-bold">Titre</label>
                    <input type="text" className="form-control" placeholder="Saisir le titre..." value={titre} onChange={e=>settitre(e.target.value)} required />
                </div>
                <div className="mb-3">
                    <label className="form-label fw-bold">Contenu</label>
                    <textarea className="form-control" rows="4" placeholder="Écrire votre note..." value={contenu} onChange={e=>setcontenu(e.target.value)} required></textarea>
                </div>
                <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-primary">Ajouter</button>
                    <button type="button" className="btn btn-secondary" onClick={()=>navigate("/")}>Annuler</button>
                </div>
            </form>
        </div>
    );
}