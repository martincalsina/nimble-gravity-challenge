import "./jobs.css";

type Props = {
    title: string;
    id: number;
}

export default function JobItem({title, id}: Props) {

    return (
        <li className="list-group-item job-item">
                <p>{title}</p>
                <input className="btn btn-primary" type="button" value="Apply"/>
        </li>
    )
    
}