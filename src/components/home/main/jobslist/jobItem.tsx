import { Link } from "react-router-dom";
import "./jobs.css";

type Props = {
    title: string;
    id: number;
}

export default function JobItem({title, id}: Props) {

    return (
        <li key={id} className="list-group-item job-item">
                <div className="job-details">
                    <p className="fs-5">{title}</p>
                    <p className="fs-6 fw-lighter">{`id: ${id}`}</p>
                </div>
                <Link to={`/apply/${id}/${title}`}>
                    <button className="btn btn-primary apply-btn" type="button">Apply</button>
                </Link>
        </li>
    )
    
}