/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * Converts a plain object to FormData.
 * Handles nested objects and arrays if necessary, but kept simple for most API use cases.
 */
export function objectToFormData(obj: Record<string, any>): FormData {
  const formData = new FormData();

  Object.entries(obj).forEach(([key, value]) => {
    if (value === null || value === undefined) {
      return;
    }

    if (value instanceof File) {
      formData.append(key, value);
    } else if (value instanceof Blob) {
      formData.append(key, value, "blob");
    } else if (Array.isArray(value)) {
      value.forEach((item, index) => {
        const arrayKey = `${key}[${index}]`;
        if (
          typeof item === "object" &&
          !(item instanceof File) &&
          !(item instanceof Blob)
        ) {
          // Recursive call for objects in arrays if needed, but usually flat is safer for basic APIs
          formData.append(arrayKey, JSON.stringify(item));
        } else {
          formData.append(arrayKey, item);
        }
      });
    } else if (typeof value === "object") {
      formData.append(key, JSON.stringify(value));
    } else {
      formData.append(key, String(value));
    }
  });

  return formData;
}
