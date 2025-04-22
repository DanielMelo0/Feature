import { useState, useEffect } from "react";
import { request } from "../request";

const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const res = await request.get(url);
        setData(res.data.data);
      } catch (error) {
        setError(error);
        console.error("Erro ao buscar dados:", error);
      }
      setIsLoading(false);
    };
    fetchData();
  }, [url]);
  console.log("API URL:", request.defaults.baseURL);

  return { data, isLoading, error };
};

export default useFetch;
