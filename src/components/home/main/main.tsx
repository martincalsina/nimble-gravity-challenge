import { useEffect, useState } from "react";
import getJobs, { Job } from "../../../nimble-api/nimble-api";
import JobsList from "./jobslist/jobslist";
import "./main.css";
import Searchbar from "./searchbar/searchbar";

export default function Main() {

    const [jobs, setJobs] = useState<Job[]>([]);
    const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);

    useEffect(() => {

        async function loadJobs() {
            getJobs()
            .then((data: Job[]) => {
                //console.log(data);
                setJobs(data);
                setFilteredJobs(() => data);
            })
            .catch((e) => {
                console.log("An error ocurred while loading the jobs");
            });
        }

        loadJobs();
        
    }, [])

    return (
        <main>
            <Searchbar jobs={jobs} filteredJobs={filteredJobs} setFilteredJobs={setFilteredJobs}/>
            <JobsList jobs={filteredJobs}/>
        </main>
    )
}