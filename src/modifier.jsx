import { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import { useNavigate,useParams } from "react-router-dom";
import { modifierNote } from "./actions";

export default function Modifier(){
    const {id} = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const notes = useSelector(state=>state);
    const note = notes.find(n=>n.id===Number(id));
    const [titre,settitre] = useState(note?.titre ?? "");
    const [contenu,setcontenu] = useState(note?.contenu ?? "");

    function noteModifier(e){
        e.preventDefault();
        dispatch(modifierNote({id:Number(id),titre,contenu}));
        navigate("/");
    }

    if(!note) return <p className="alert alert-danger">Note introuvable</p>;

    return(
        <div className="card shadow-sm mx-auto" style={{maxWidth:"650px"}}>
            <div className="card-header bg-primary text-white">
                <h4 className="mb-0">Modifier la note</h4>
            </div>
            <form onSubmit={noteModifier} className="card-body">
                <div className="mb-3">
                    <label className="form-label fw-bold">Titre</label>
                    <input type="text" className="form-control" value={titre} onChange={e=>settitre(e.target.value)} required />
                </div>
                <div className="mb-3">
                    <label className="form-label fw-bold">Contenu</label>
                    <textarea className="form-control" rows="4" value={contenu} onChange={e=>setcontenu(e.target.value)} required></textarea>
                </div>
                <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-primary">Enregistrer</button>
                    <button type="button" className="btn btn-secondary" onClick={()=>navigate("/")}>Annuler</button>
                </div>
            </form>
        </div>
    );
}