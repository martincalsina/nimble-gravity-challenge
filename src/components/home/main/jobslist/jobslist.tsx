import { Job } from "../../../../nimble-api/nimble-api";
import JobItem from "./jobItem";

type Props = {
    jobs: Job[];
}

export default function JobsList({jobs}: Props) {
    return (
        <ul className="list-group list-group-flush">
            {
                jobs.map((job) => <JobItem title={job.title} id={job.id}/>)
            }
        </ul>
    )
}