
export function checkAndGenerateFullUrl(fileUrl:string) {
    const apiUrl = import.meta.env.VITE_BASE_URL;

          if(!fileUrl) return "";

    const fullUrl = (fileUrl.startsWith('http') || fileUrl.startsWith('blob:'))
          ? fileUrl 
        : `${apiUrl}${fileUrl}`;


          return fullUrl;
}
