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
    
    function fillFormWith(uuid: string, candidateId: string) {
        setUuid(uuid);
        setCandidateId(candidateId);
    }

    return (
        <div className="form-container">
            <Link to="/">
                <a className="link-dark link-offset-2 link-offset-3-hover link-underline-opacity-0 link-underline-opacity-75-hover">
                    Go back home
                </a>
            </Link>
            <div>
                <p className="h2">{title}</p>
                <p className="fs-6 fw-lighter">jobId: {id}</p>
            </div>
            <form>
                <p>Complete the following form with your candidate information to apply.</p>
                <div className="input-group mb-3">
                    <span className="input-group-text">UUID</span>
                    <input onChange={(e) => setUuid(e.target.value)} value={uuid}
                    type="text" className="form-control" name="UUID" placeholder="a1b2c3d4-..." />
                </div>
                <div className="input-group mb-3">
                    <span className="input-group-text">candidateId</span>
                    <input onChange={(e) => setCandidateId(e.target.value)} value={candidateId}
                    type="text" className="form-control" name="candidateId" placeholder="a1b2c3d4" />
                </div>
                <div className="input-group mb-3">
                    <span className="input-group-text">Repo URL</span>
                    <input onChange={(e) => setRepoUrl(e.target.value)} value={repoUrl}
                    type="text" className="form-control" name="repoUrl" placeholder="https://github.com/your-user/your-repo" />
                </div>
            </form>
            <CandidateInfoModal fillFormWith={fillFormWith} />
        </div>
    )
}