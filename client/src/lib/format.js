export function titleCase(value) {
  if (!value) return value || '';
  return String(value).replace(/\b[a-z]/g, (c) => c.toUpperCase());
}

export function normalizeLanguages(languages) {
  const list = Array.isArray(languages) ? languages : [languages];
  return [
    ...new Set(
      list
        .flatMap((l) => String(l || '').split(/[\s,;]+/).filter(Boolean))
        .map((l) => titleCase(l))
    ),
  ];
}