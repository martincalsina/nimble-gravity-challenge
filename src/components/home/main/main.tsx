import JobsList from "./jobslist/jobslist";
import "./main.css";
import Searchbar from "./searchbar/searchbar";

export default function Main() {
    return (
        <main>
            <Searchbar/>
            <JobsList />
        </main>
    )
}