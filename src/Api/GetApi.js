export const fetchProducts = async () => {
  try {
    const response = await fetch('https://69a7bb832cd1d055269167fa.mockapi.io/api/v1/users');
    const data = await response.json();
    return data;
  } catch (error) {
    console.log('API Error:', error);
    return [];
  }
};
