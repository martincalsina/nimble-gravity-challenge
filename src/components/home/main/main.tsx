import { useEffect, useState } from "react";
import getJobs, { Job } from "../../../nimble-api/nimble-api";
import JobsList from "./jobslist/jobslist";
import "./main.css";
import Searchbar from "./searchbar/searchbar";

export default function Main() {

    const [jobs, setJobs] = useState<Job[]>([]);
    const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);

    const [loading, setLoading] = useState<boolean>(false);
    const [requestFailed, setRequestFailed] = useState(false);

    useEffect(() => {

        async function loadJobs() {

            setLoading(true);

            getJobs()
            .then((data: Job[]) => {
                //console.log(data);
                setJobs(data);
                setFilteredJobs(() => data);
            })
            .catch((e) => {
                console.log("An error ocurred while loading the jobs");
                setRequestFailed(true);
            })
            .finally(() => {
                setLoading(false);
            });
        }

        loadJobs();
        
    }, [])

    return (
        <main>
            <Searchbar jobs={jobs} filteredJobs={filteredJobs} setFilteredJobs={setFilteredJobs}/>
            <JobsList jobs={filteredJobs}/>
            {
                loading &&
                <div className="text-center">
                    <div className="spinner-border loading-icon" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            }
            {
                requestFailed &&
                <div className="alert alert-danger" role="alert">
                    An error ocurred while loading the open jobs, please try reloading the page.
                </div>
            }
        </main>
    )
}