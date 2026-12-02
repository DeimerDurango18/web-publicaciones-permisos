import { useCallback, useEffect, useRef, useState } from "react";
import { VERSION_ENDPOINT } from "../config";

const initialState = {
  data: null,
  error: "",
  loading: true,
};

export function useRelease() {
  const [state, setState] = useState(initialState);
  const [attempt, setAttempt] = useState(0);
  const requestId = useRef(0);

  const retry = useCallback(() => {
    setAttempt((value) => value + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const currentId = ++requestId.current;

    setState((previous) => ({
      data: previous.data,
      error: "",
      loading: true,
    }));

    fetch(`${VERSION_ENDPOINT}?t=${Date.now()}`, {
      cache: "no-store",
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("No se pudo consultar la versión.");
        }
        return response.json();
      })
      .then((data) => {
        if (requestId.current !== currentId) return;
        if (!data || typeof data.version !== "string") {
          throw new Error("La respuesta de versión no es válida.");
        }
        setState({ data, error: "", loading: false });
      })
      .catch((error) => {
        if (error.name === "AbortError" || requestId.current !== currentId) {
          return;
        }
        setState((previous) => ({
          data: previous.data,
          error: error.message || "No se pudo consultar la versión.",
          loading: false,
        }));
      });

    return () => controller.abort();
  }, [attempt]);

  return { ...state, retry };
}
