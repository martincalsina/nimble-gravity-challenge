const BASE_URL = "https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net";

export type Job = {
    id: number,
    title: string
};

export default async function getJobs() {

    const url = `${BASE_URL}/api/jobs/get-list`;
    const request = new Request(url, {method: "GET"});

    const response = await fetch(request);
        
    if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
    }

    const result: Job[] = await response.json();
    return result

}

export type Candidate = {
    uuid: string;
    candidateId: string;
    applicationId: string;
    firstName: string;
    lastName: string;
    email: string;
}

export async function getCandidateByEmail(email: string) {

    const url = `${BASE_URL}/api/candidate/get-by-email?email=${email}`;
    const request = new Request(url, {method: "GET"});

    const response = await fetch(request);

    if (!response.ok) {
        // this would be because of a not found email
        throw new Error(`Response status: ${response.status}`);
    } 

    const result: Candidate = await response.json();
    return result;

}

export type Application = {
    uuid: string;
    jobId: string;
    candidateId: string;
    applicationId: string;
    repoUrl: string;
}



export async function applyToJob(application: Application) {

    //setTimeout(() => {console.log("ok")}, 3000);
    //return;

    const url = `${BASE_URL}/api/candidate/apply-to-job`;
    const request = new Request(url, {method: "POST", body: JSON.stringify(application)})

    const response = await fetch(request);

    if (!response.ok) {
        throw new Error(`Response status: ${response.status}`)
    }

    const result = await response.json();
    return result;

}