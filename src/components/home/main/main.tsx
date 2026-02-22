import { useEffect, useState } from "react";
import getJobs, { Job } from "../../../nimble-api/nimble-api";
import JobsList from "./jobslist/jobslist";
import "./main.css";
import Searchbar from "./searchbar/searchbar";
import FeedbackBar from "../../shared/feedbackBar";
import LoadingIcon from "./loading/loadingIcon";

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
            .catch(() => {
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
            <LoadingIcon show={loading}/>
            <FeedbackBar show={requestFailed} success={false}
                text="An error ocurred while loading the open jobs, please try reloading the page." />
        </main>
    )
}