export async function fetchData(url, method='GET', body=null, options = {}){

    const httpMethod = method.toUpperCase();
    const isBodyAllowed = !['GET','HEAD'].includes(httpMethod);

    const browserSetsContentType = body instanceof FormData
                               || body instanceof Blob
                               || body instanceof URLSearchParams;

    const config = {
        method: httpMethod,
        headers: {
            'Accept': 'application/json',
            ...(isBodyAllowed && body && !browserSetsContentType
                ? {'Content-Type': 'application/json'}
                : {}),
            ...options.headers,
        },
        ...options,
    };

    if(isBodyAllowed && body !== null && body !== undefined){
        const isPlainObject = typeof body === 'object' && !(body instanceof FormData) && !(body instanceof Blob) && !(body instanceof URLSearchParams);
        config.body = isPlainObject ? JSON.stringify(body) : body;
    }

    try {
        const response = await fetch(url,config);

        if(!response.ok){
            let errorData = null;

            try {
                errorData = await response.json();
            } catch (error) {
                errorData = await response.text();
            }

            throw new Error(
                `HTTP ${response.status} - ${response.statusText}`,
                {cause:errorData}
            );

        }

        if(response.status === 204 || response.status === 205){
            return null;
        }

        const contentType = response.headers.get('content-type') || '';
        if(contentType.includes('application/json')){
            return await response.json();
        }

        return await response.json();

    } catch (error) {
        throw new Error(
            `Error en fetchData (${url}): ${error.message}`,{
                cause:error
            }
        )
    }

}
