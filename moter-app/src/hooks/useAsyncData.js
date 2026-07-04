import { useEffect, useState, useCallback } from "react";

/**
 * Hook موحّد لأي شاشة تعرض بيانات قادمة من نداء (حقيقي أو وهمي).
 * يُرجع { data, status, error, reload } حيث status ∈ "loading" | "success" | "error".
 * الشاشة تقرر ماذا تعرض حسب status (Loading / Empty / Error / المحتوى الفعلي).
 *
 * مثال:
 *   const { data, status, error, reload } = useAsyncData(() => fetchMock(ORDERS));
 */
export function useAsyncData(fetcher, deps = []) {
  const [state, setState] = useState({ status: "loading", data: null, error: null });

  const load = useCallback(() => {
    setState((s) => ({ ...s, status: "loading", error: null }));
    fetcher()
      .then((data) => setState({ status: "success", data, error: null }))
      .catch((error) => setState({ status: "error", data: null, error }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    load();
  }, [load]);

  return { ...state, reload: load };
}
