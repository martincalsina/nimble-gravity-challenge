const BASE_URL = "https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net";

export type Job = {
    id: number,
    title: string
};

export default async function getJobs() {

    const url = `${BASE_URL}/api/jobs/get-list`;
    const request = new Request(url, {method: "GET"});

    try {
        const response = await fetch(request);
        
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result: Job[] = await response.json();
        return result

    } catch (error: any) {
        console.error(error.message);
        return [];
    }

}