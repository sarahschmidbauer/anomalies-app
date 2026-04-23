// base url for the NASA APOD API 
const BASE_URL = 'https://api.nasa.gov/planetary/apod';
const API_KEY = 'DEMO_KEY';
// 'DEMO_KEY';

// type for one APOD result
export type ApodData = {
  date: string;
  explanation: string;
  media_type: string;
  service_version: string;
  title: string;
  url: string;
  copyright?: string;  // optional - not every image has a copyright
};

// function to fetch APOD images from NASA API
// asynchrone -> app doesnt stop until answer from nasa server
// return value: ApodItems between from and to in a list (only with image media type)
export async function fetchAPOD(fromDate: string, toDate: string): Promise<ApodData[]> {
    try {
  // 1. send request to NASA
  // fetch = get request -> read data
  const response = await fetch(
    `${BASE_URL}?api_key=${API_KEY}&start_date=${fromDate}&end_date=${toDate}`
  );
  // 2. check if server responded with an error (404, 500 etc.) -> http error handling
  if (!response.ok) {
    throw new Error(`Sorry! Server error (${response.status}) - please try again`)
  }

  // 3. convert response to JavaScript objects
  const data = await response.json()
  console.log('fetchAPOD data:', data); // debug

  // 4. ensure the response is always treated as an array 
  // API may return a single object when only one date is requested
  const items: ApodData[] = Array.isArray(data) ? data : [data]

  // 5. filter out videos - only return images
  return items.filter((item: ApodData) => item.media_type === 'image')

} catch (error) {
     // Keep original error if its a real Error Object
    if (error instanceof Error) {
      console.log('fetchAPOD error:', error.message); // debug
      throw error;
}
    // network error handling (no connection or server is unreachable)
    throw new Error('Network error – please check your internet connection')
} }