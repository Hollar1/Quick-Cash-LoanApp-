import { useEffect, useState } from "react";
import { axiosInstance } from "./axiosInstance";

function useFetcherFun(url) {
  const [fetchedData, setFetchedData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    if (!url) return;
    const goFetchData = async () => {
      try {
        const response = await axiosInstance.get(url);
        if (response) {
          setFetchedData(response.data);
          setLoading(false);
        }
      } catch (error) {
        if (error) {
          setErrorMessage(
            error.response?.data?.message || "Something went wrong!"
          );
        }
      } finally {
        setLoading(false);
      }
    };
    goFetchData();
  }, [url]);

  return { fetchedData, loading, errorMessage };
}
export default useFetcherFun;
