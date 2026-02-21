import "./searchbar.css";

export default function Searchbar() {

    return (
        <div className="searchSection">
            <p className="availableJobs">There are 2 jobs available</p>
            <div className="input-group mb-3 w-50">
                <button className="btn btn-outline-secondary" type="button" id="button-addon1">Button</button>
                <input type="text" className="form-control" placeholder="search bar"/>
            </div>
        </div>
    )

}