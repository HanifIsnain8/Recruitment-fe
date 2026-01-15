interface StatusBadgeProps {
  status: string;
}

const STATUS_STYLE_MAP: Record<string, string> = {
  APPLIED: "bg-gray-100 text-gray-700",
  ACCEPTED: "bg-green-100 text-green-700",
  REJECTED: "bg-red-100 text-red-700",
  INTERVIEW: "bg-yellow-100 text-yellow-700",
  OFFERED: "bg-blue-100 text-blue-700",
  SCHEDULED: "bg-blue-100 text-blue-700",
  RESCHEDULE_REQUESTED: "bg-yellow-100 text-yellow-700",
  COMPLETED: "bg-green-100 text-green-700",
  CANCELED: "bg-red-100 text-red-700",
  PENDING: "bg-yellow-100 text-yellow-700",
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const className = STATUS_STYLE_MAP[status] ?? "bg-gray-100 text-gray-700";

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${className}`}>
      {status}
    </span>
  );
}
