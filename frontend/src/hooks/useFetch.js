import { useCallback, useEffect, useState } from 'react';
import api, { message } from '../services/api';
export default function useFetch(url) {
  const [state, set] = useState({ loading: true });
  const load = useCallback(() => api.get(url).then((r) => set({ ...r.data })).catch((e) => set({ error: message(e) })), [url]);
  useEffect(() => { load(); }, [load]);
  return { ...state, reload: load };
}
