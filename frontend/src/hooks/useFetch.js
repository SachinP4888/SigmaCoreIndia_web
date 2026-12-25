import { useCallback, useEffect, useState } from "react";

// Loads data from a service: const { data, loading, error, reload } = useFetch(getProducts);
const useFetch = (loader, key = "") => {
    const [state, setState] = useState({ data: null, loading: true, error: "" });
    const [version, setVersion] = useState(0);

    useEffect(() => {
        let active = true;
        setState((previous) => ({ ...previous, loading: true, error: "" }));
        loader()
            .then((data) => active && setState({ data, loading: false, error: "" }))
            .catch((error) => active && setState({ data: null, loading: false, error: error.message }));
        return () => {
            active = false;
        };
        // loader is identified by key, so inline functions are fine
    }, [key, version]); // eslint-disable-line react-hooks/exhaustive-deps

    const reload = useCallback(() => setVersion((v) => v + 1), []);
    return { ...state, reload };
};

export default useFetch;
