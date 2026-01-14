export function mapArraytoObject<T>(
  values: any[],
  keys: (keyof T)[],
): Partial<T> {
  return keys.reduce((acc, key, index) => {
    acc[key] = values[index];
    return acc;
  }, {} as Partial<T>);
}
