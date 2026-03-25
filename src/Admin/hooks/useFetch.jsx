import { useEffect, useState } from "react";

const useFetch = (apiFunc, params) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const fetchData = async () => {
    try {
      if (!apiFunc) return;
      setLoading(true);
      setError(null);
      const res = params
        ? await apiFunc(params)
        : await apiFunc();

      setData(res?.data?.data || []);
    } catch (err) {
      setError("Error while fetching data");
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [params]);

  return { data, loading, error, refetch: fetchData };
};

export default useFetch;