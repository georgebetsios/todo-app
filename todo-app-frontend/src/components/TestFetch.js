import React, { useEffect } from 'react';

function TestFetch() {
  useEffect(() => {
    let aborted = false;
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          console.info('[TestFetch] No token in localStorage — skipping fetch.');
          return;
        }

        const res = await fetch(`${API_URL}/tasks`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
          console.warn(`[TestFetch] Request failed: ${res.status}`, data);
          return;
        }

        if (!aborted) console.log('Fetch test data:', data);
      } catch (err) {
        if (!aborted) console.error('Fetch test error:', err);
      }
    };

    fetchData();

    return () => {
      aborted = true;
    };
  }, []);

  return <div>Test fetch running — check console.</div>;
}

export default TestFetch;
