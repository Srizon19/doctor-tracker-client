import { cookies } from "next/headers";

export async function apiServer(path){
    // Read the cookie from the incoming Next js request

    console.log("path: ", path);

    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    console.log("from api server: ", token);

    //Fetch directly from the Express backend.
    //We use an environment variable for the base URL

    const baseUrl = process.env.API_INTERNAL_URL || 'http://localhost:4000';
    
    console.log('URL to hit: ', `${baseUrl}/api${path}`)

    try {
         const res = await fetch(`${baseUrl}/api${path}`,{
            headers:{
                Cookie: `token=${token}`,  //forward the cookie manually
            },
            cache: 'no-store' //always fetch fresh data
        });

        if(!res.ok){
            throw new Error(`API error: ${res.status}`);
        }

        return res.json();
    } catch (error) {
        console.error('failed to fetch data: ',error.message);
    }

   
    

}