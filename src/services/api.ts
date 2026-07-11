/**
 * Base API utility that determines whether to use mock data or real endpoints
 * based on the NEXT_PUBLIC_USE_MOCK_DATA environment variable.
 */

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_DATA !== 'false';

// Helper to simulate network delay for mock responses
export const simulateNetworkDelay = async <T>(data: T, delay = 800): Promise<T> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(data);
    }, delay + Math.random() * 500); // randomize slightly
  });
};

/**
 * Core fetch wrapper. If USE_MOCK is true, it returns the provided mock data after a delay.
 * Otherwise, it performs a real fetch to the provided endpoint.
 */
export const fetchWithFallback = async <T>(endpoint: string, mockData: T, options?: RequestInit): Promise<T> => {
  if (USE_MOCK) {
    console.debug(`[MOCK API] Intercepted call to ${endpoint}`);
    return simulateNetworkDelay(mockData);
  }

  // Ensure endpoint is fully qualified or relative to current origin
  const url = endpoint.startsWith('http') ? endpoint : `/api${endpoint}`;
  
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  return response.json();
};
