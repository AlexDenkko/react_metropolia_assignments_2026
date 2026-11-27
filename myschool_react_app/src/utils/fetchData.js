const fetchData = async (url, options = {}) => {
  const response = await fetch(url, options);
  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const error = await response.json();
      if (typeof error.message === 'string') message = error.message;
    } catch {
      // The server did not return JSON.
    }
    throw new Error(message);
  }
  return response.json();
};

export default fetchData;
