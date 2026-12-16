import { useEffect, useState } from "react";

function useFetch(url) {
  let [data, setData] = useState([]);
  let [loading, setLoading] = useState(true);
  let [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        let response = await fetch(url);
        if (!response.ok) throw new Error();
        let result = await response.json();
        setData(result);
      } catch {
        setError("حدث خطأ أثناء جلب البيانات");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [url]);

  return { data, loading, error };
}

export default useFetch;
