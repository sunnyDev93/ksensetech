export const parseBloodPressure = (bp: string): { systolic: number | null; diastolic: number | null } => {
  if (!bp || typeof bp !== 'string') return { systolic: null, diastolic: null };
  
  const match = bp.match(/(\d+)\/(\d+)/);
  if (!match) return { systolic: null, diastolic: null };
  
  return {
    systolic: parseInt(match[1], 10),
    diastolic: parseInt(match[2], 10)
  };
};

export const parseTemperature = (temp: number | string): number | null => {
  if (temp === null || temp === undefined || temp === '') return null;
  const numTemp = typeof temp === 'string' ? parseFloat(temp) : temp;
  return isNaN(numTemp) ? null : numTemp;
};

export const parseAge = (age: number | string): number | null => {
  if (age === null || age === undefined || age === '') return null;
  const numAge = typeof age === 'string' ? parseInt(age, 10) : age;
  return isNaN(numAge) ? null : numAge;
};