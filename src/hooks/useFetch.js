import { useEffect, useState } from "react";

function useFetch(apiFunction, dependencies = []) {

  const [data, setData] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  useEffect(() => {

    const fetchData = async () => {

      try {

        setLoading(true);

        const result = await apiFunction();

        setData(result);

      } catch (err) {

        console.error(err);

        setError(err);

      } finally {

        setLoading(false);

      }

    };

    fetchData();

  }, dependencies);

  return {

    data,

    loading,

    error,

    setData,

  };

}

export default useFetch;