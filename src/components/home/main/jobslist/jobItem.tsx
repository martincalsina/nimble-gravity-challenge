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
                <input className="btn btn-primary" type="button" value="Apply"/>
        </li>
    )
    
}