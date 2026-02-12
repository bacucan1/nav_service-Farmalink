import { SuggestResponse, StrategyType } from '../types';

const BASE_URL = 'http://localhost:3000/api';

export function getCurrentLocation(): Promise<{ latitude: number; longitude: number }> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocalización no soportada'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (error) => {
        reject(new Error('Error al obtener ubicación: ' + error.message));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000,
      }
    );
  });
}

export async function fetchSuggestions(query: string): Promise<SuggestResponse> {
  const res = await fetch(`${BASE_URL}/suggest?q=${encodeURIComponent(query)}`);
  if (!res.ok) throw new Error('Error al obtener sugerencias');
  return res.json();
}

export async function fetchSearch(
  query: string,
  strategy: StrategyType = 'partial',
  category?: string,
  userLocation?: { latitude: number; longitude: number }
): Promise<SuggestResponse> {
  const params = new URLSearchParams({ q: query, strategy });
  if (category) params.set('category', category);
  if (userLocation) {
    params.set('lat', userLocation.latitude.toString());
    params.set('lon', userLocation.longitude.toString());
  }

  const res = await fetch(`${BASE_URL}/search?${params}`);
  if (!res.ok) throw new Error('Error en la búsqueda');
  return res.json();
}

export async function fetchCategories(): Promise<{
  categories: string[];
  strategies: StrategyType[];
}> {
  const res = await fetch(`${BASE_URL}/categories`);
  if (!res.ok) throw new Error('Error al obtener categorías');
  return res.json();
}