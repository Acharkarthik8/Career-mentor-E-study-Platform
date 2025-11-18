import axios, { AxiosResponse } from "axios";
import "./AxiosInterceptor";


export const BASE_URL = "http://localhost:5000/"

interface QueryParams {
    [key: string]: string | number | boolean | null | undefined
}

interface PathParams {
    [key: string]: string | number | boolean | null | undefined
}

interface HttpRequestOptions {
    path: string
    queryParams?: QueryParams | null
    body?: any
    pathParams?: PathParams | null
}

// Function to convert object to query parameters
const toQueryParams = (queryParams: QueryParams): string => {
    if (!queryParams || Object.keys(queryParams).length === 0) {
        throw new Error("Query parameters cannot be empty")
    }
    return new URLSearchParams(queryParams as Record<string, string>).toString()
}

// HTTP GET Request
export const httpGet = async ({ path, queryParams = null }: HttpRequestOptions): Promise<AxiosResponse<any>> => {
    if (queryParams) {
        path = `${path}?${toQueryParams(queryParams)}`
    }

    try {
        const response = await axios.get(`${BASE_URL}${path}`)
        return response
    } catch (error: any) {
        console.error(error.message)
        throw new Error(error.message)
    }
}

// HTTP POST Request
export const httpPost = async ({ path, queryParams = null, body = null }: HttpRequestOptions): Promise<AxiosResponse<any>> => {
    if (queryParams) {
        path = `${path}?${toQueryParams(queryParams)}`
    }

    try {
        const response = await axios.post(`${BASE_URL}${path}`, body)
        return response;
    } catch (error: any) {
        console.error(error)
        throw error;
    }
}

// PUT
export const httpPut = async ({
    path,
    body = {},
    queryParams = null,
    pathParams = null,
}: HttpRequestOptions): Promise<AxiosResponse<any>> => {

    // Replace path parameters if placeholders exist
    if (pathParams) {
        Object.keys(pathParams).forEach((key) => {
            const value = pathParams[key];
            if (value !== undefined && value !== null) {
                if (path.includes(`:${key}`)) {
                    // Replace placeholder
                    path = path.replace(`:${key}`, encodeURIComponent(String(value)));
                } else {
                    // Append to path if placeholder not found
                    path = `${path}/${encodeURIComponent(String(value))}`;
                }
            }
        });
    }

    // Append query parameters
    if (queryParams) {
        path = `${path}?${toQueryParams(queryParams)}`;
    }

    try {
        const response = await axios.put(`${BASE_URL}${path}`, body);
        return response;
    } catch (error: any) {
        console.error(error.message);
        throw new Error(error.message);
    }
};

interface GetFileParams {
    path: string;
    queryParams?: Record<string, any> | null;
}

interface GetReportParams {
    path: string;
    body?: any | null;
    queryParams?: Record<string, any> | null;
}

interface FileUploadParams {
    path: string;
    file: Blob;
    fieldName?: string;
    extraData?: Record<string, any>;
}

export const httpFileUpload = async ({
    path,
    file,
    fieldName = "file",
    extraData = {},
}: FileUploadParams): Promise<AxiosResponse<any>> => {
    try {
        // Validate file
        if (!file || !(file instanceof File)) {
            throw new Error("Invalid file object");
        }
        console.log("extrData", extraData);

        // Create FormData
        const formData = new FormData();
        formData.append(fieldName, file, file.name);

        // Add extra data
        Object.entries(extraData).forEach(([key, value]) => {
            if (value !== null && value !== undefined) {
                formData.append(key, String(value));
            }
        });

        // Debug logs
        console.log("=== BEFORE AXIOS POST ===");
        console.log("Path:", `${BASE_URL}${path}`);
        console.log("FormData entries:");
        for (let pair of formData.entries()) {
            console.log(pair[0], pair[1]);
        }
        console.log("========================");

        // ✅ CRITICAL: Send FormData directly as the second parameter
        // Don't wrap it in an object, don't add config here
        const response = await axios.post(`${BASE_URL}${path}`, formData);

        return response;
    } catch (error) {
        console.error("File upload failed:", error);
        throw error;
    }
};

export const getFile = async ({
    path,
    queryParams = null
}: GetFileParams): Promise<AxiosResponse<ArrayBuffer>> => {
    let fullPath = path;
    if (queryParams) {
        fullPath = `${path}?${toQueryParams(queryParams)}`;
    }

    const instance = axios.create({
        baseURL: BASE_URL,
    });

    // const token = getAuthToken();

    try {
        const response = await instance.get<ArrayBuffer>(`${BASE_URL}${fullPath}`, {
            responseType: 'arraybuffer',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/pdf',
                // ...(token && { 'Authorization': `Bearer ${token}` })
            }
        });
        return response;
    } catch (error) {
        console.error(error);
        throw error;
    }
};

export const getFileExport = async ({
    path,
    queryParams = null
}: GetFileParams): Promise<AxiosResponse<ArrayBuffer>> => {
    let fullPath = path;
    if (queryParams) {
        fullPath = `${path}?${toQueryParams(queryParams)}`;
    }

    const instance = axios.create({
        baseURL: BASE_URL,
    });

    // const token = getAuthToken();

    try {
        const response = await instance.get<ArrayBuffer>(`${BASE_URL}${fullPath}`, {
            responseType: 'arraybuffer',
            headers: {
                'Content-Type': 'application/json',
                'Accept': '*/*',
                // ...(token && { 'Authorization': `Bearer ${token}` })
            }
        });
        return response;
    } catch (error) {
        console.error(error);
        throw error;
    }
};

export const getReport = async ({
    path,
    body = null,
    queryParams = null
}: GetReportParams): Promise<AxiosResponse<ArrayBuffer>> => {
    let fullPath = path;
    if (queryParams) {
        fullPath = `${path}?${toQueryParams(queryParams)}`;
    }

    const instance = axios.create({
        baseURL: BASE_URL,
    });

    try {
        const response = await instance.post<ArrayBuffer>(
            `${BASE_URL}${fullPath}`,
            body,
            {
                responseType: 'arraybuffer',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': '*/*',
                },
            }
        );
        return response;
    } catch (error) {
        console.error(error);
        throw error;
    }
};



