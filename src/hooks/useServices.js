// src/hooks/useServices.js
import { useEffect, useState } from 'react';
import { fetchServicesList } from '../services/logService';

export const useServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        setLoading(true);

        const list = await fetchServicesList(); // could be strings or {value,label}

        const normalized = list.map((item) => {
          if (typeof item === 'string') {
            return { value: item, label: item };
          }
          if (item && typeof item === 'object') {
            // if already normalized, don't wrap again
            const v = item.value ?? item.name ?? item.service ?? '';
            const l =
              typeof item.label === 'string'
                ? item.label
                : item.name ?? item.service ?? String(v);

            return { value: String(v), label: String(l) };
          }
          return { value: '', label: String(item ?? '') };
        });

        const options = [{ value: '', label: 'All Services' }, ...normalized];

        if (!cancelled) setServices(options);
      } catch (err) {
        console.error(err);
        if (!cancelled) setError(err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => { cancelled = true; };
  }, []);

  return { services, loading, error };
};
