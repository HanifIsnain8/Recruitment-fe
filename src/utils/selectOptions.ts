export const mapToOptions = (
  data: Record<string, string>
) =>
  Object.entries(data).map(([value, label]) => ({
    value,
    label,
  }));
