// Utility to replace {city} tokens across strings, arrays, and shallow objects
export const withCity = (val, city) => {
  if (val == null) return val;
  if (typeof val === "string") return val.replaceAll("{city}", city);
  if (Array.isArray(val)) return val.map((v) => withCity(v, city));
  if (typeof val === "object") {
    const out = Array.isArray(val) ? [] : {};
    for (const k in val) out[k] = withCity(val[k], city);
    return out;
  }
  return val;
};
