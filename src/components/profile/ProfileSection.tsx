export default function ProfileSection({
  title,
  items,
}: {
  title: string;
  items: [string, string][];
}) {
  return (
    <div className="rounded-xl bg-white p-6 border hover:shadow-md ">
      <h3 className="mb-6 text-lg font-semibold text-gray-900">{title}</h3>
      
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {items.map(([label, value]) => (
          <div key={label} className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
              {label}
            </p>
            <p className="text-sm font-medium text-gray-900">
              {value || "-"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}