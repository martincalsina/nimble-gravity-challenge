import { useState } from "react";
import { Job } from "../../../../nimble-api/nimble-api";
import "./searchbar.css";

type Props = {
    jobs: Job[];
    filteredJobs: Job[];
    setFilteredJobs: (args: Job[]) => void;
}

export default function Searchbar({jobs, filteredJobs, setFilteredJobs}: Props) {

    const [searchQuery, setSearchQuery] = useState<string>("");
    
    function filterJobs() {
        setFilteredJobs(
            jobs.filter(job => 
                job.title.toLowerCase().includes(searchQuery.toLowerCase().trim())
            )
        );
    }

    function handleSearch() {
        filterJobs();
    }

    function availableJobsMessage() {
        
        const amountAvailable = filteredJobs.length;
        
        if (amountAvailable == 1) {
            return "There is 1 job available";
        } else {
            return `There are ${amountAvailable} jobs available`;
        }

    }

    return (
        <div className="searchSection">
            <p className="availableJobs fs-4">{availableJobsMessage()}</p>
            <form onSubmit={(e) => {
                e.preventDefault()
                handleSearch();
            }} className="input-group mb-3 w-50">
                
                    <button onClick={handleSearch} className="btn btn-outline-secondary" type="button" id="button-addon1">Search</button>
                    <input onChange={(e) => setSearchQuery(e.target.value)}
                        type="text"
                        className="form-control text-end"
                        placeholder="Write your desire job's name here" />
            </form>
        </div>
    )

}