import { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import { supprimerNote,importantNote } from "./actions";
import { useNavigate } from "react-router-dom";

export default function Noteslist(){
    const notes = useSelector(state=>state);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [seulementImportant,setseulementImportant] = useState(false);
    const notesFiltrees = seulementImportant ? notes.filter(n=>n.important) : notes;

    return(
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3>Liste des notes</h3>
                <div className="form-check">
                    <input className="form-check-input" type="checkbox" checked={seulementImportant} onChange={e=>setseulementImportant(e.target.checked)} />
                    <label className="form-check-label">Seulement les importantes</label>
                </div>
            </div>
            {notesFiltrees.length===0 ? (
                <div className="alert alert-info text-center">
                    Aucune note disponible.
                </div>
            ) : (
                <div className="row">
                    {notesFiltrees.map(note=>(
                        <div className="col-md-6 col-lg-4 mb-3" key={note.id}>
                            <div className="card shadow-sm h-100">
                                <div className="card-body">
                                    <h5 className="card-title">
                                        {note.titre}
                                        {note.important && <span className="badge bg-warning text-dark ms-2">Importante</span>}
                                    </h5>
                                    <p className="card-text">{note.contenu}</p>
                                </div>
                                <div className="card-footer bg-white d-flex flex-wrap gap-2">
                                    <button className="btn btn-sm btn-warning" onClick={()=>navigate(`/modifier/${note.id}`)}>Modifier</button>
                                    <button className="btn btn-sm btn-danger" onClick={()=>dispatch(supprimerNote(note.id))}>Supprimer</button>
                                    <button className="btn btn-sm btn-outline-success" onClick={()=>dispatch(importantNote(note.id))}>
                                        {note.important ? "Pas importante" : "Important"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
            <div className="text-muted mt-2">Nombre de notes : {notes.length}</div>
        </div>
    );
}