import { useState, useEffect } from "react";

const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP Error status :  ${ response.status }`);
        }
        const result = await response.json();
        setData(result);
      }
      catch (err) {
        setError(err);
      }
      finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [url]);
  // Initialize state variables for data, loading, and error
  return { data, loading, error };

 
    // Create an async function to fetch data

    
      // Make a fetch request to the given URL

      // Check if the response is not okay and throw an error

      // Convert response to JSON and update data state
    
      // Set the error message in case of failure
   
      // Ensure loading state is set to false after fetch
    

  

  // Return the data, loading, and error states
};

export default useFetch;
