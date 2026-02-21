import JobItem from "./jobItem";

export default function JobsList() {
    return (
        <ul className="list-group list-group-flush">
            <JobItem title={"Job 1"} id={1}/>
            <JobItem title={"Job 2"} id={2}/>
            <JobItem title={"Job 3"} id={3}/>
        </ul>
    )
}