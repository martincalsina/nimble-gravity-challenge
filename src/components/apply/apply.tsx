import { Link, useParams } from "react-router-dom";
import "./apply.css"
import CandidateInfoModal from "./candidateInfoModal/candidateInfoModal";
import { useState } from "react";

export default function Apply() {

    const {id, title} = useParams();
    
    const [uuid, setUuid] = useState<string>("");
    const [candidateId, setCandidateId] = useState<string>("");
    const [repoUrl, setRepoUrl] = useState<string>("");
    const jobId = id;
    
    function fillFormWith(uuid: string, candidateId: string, repoUrl: string) {
        setUuid(uuid);
        setCandidateId(candidateId);
        setRepoUrl(repoUrl);
    }

    return (
        <div className="form-container">
            <div>
                <p className="h2">{title}</p>
                <p className="fs-6 fw-lighter">{id}</p>
            </div>
            <form>
                <p>Complete the following form with your candidate information to apply.</p>
                <div className="input-group mb-3">
                    <span className="input-group-text">UUID</span>
                    <input onChange={(e) => setUuid(e.target.value)} 
                    type="text" className="form-control" name="uuid" placeholder="uuid" />
                </div>
                <div className="input-group mb-3">
                    <span className="input-group-text">candidateId</span>
                    <input onChange={(e) => setCandidateId(e.target.value)}  
                    type="text" className="form-control" name="candidateId" placeholder="candidateid" />
                </div>
                <div className="input-group mb-3">
                    <span className="input-group-text">Repo URL</span>
                    <input onChange={(e) => setRepoUrl(e.target.value)}  
                    type="text" className="form-control" name="repoUrl" placeholder="repo" />
                </div>
            </form>
            <CandidateInfoModal fillFormWith={fillFormWith} />
        </div>
    )
}