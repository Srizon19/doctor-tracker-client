export async function apiClient(path, options){
    const res = await fetch(`/api${path}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers
        }
    });

    const data = await res.json();

    if(!res.ok){
        throw new Error(data.message || 'Something went wrong');
    }

    return data;
}