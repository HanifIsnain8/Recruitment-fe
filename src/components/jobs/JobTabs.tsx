export type JobTabKey = "Detail" | "Application" | "Interviews" | "Offers";

interface JobTabsProps {
  active: JobTabKey;
  onChange: (key: JobTabKey) => void;
}

const tabs: { key: JobTabKey; label: string }[] = [
  { key: "Detail", label: "Detail" },  
  { key: "Application", label: "Application" },
  { key: "Interviews", label: "Interviews" },
  { key: "Offers", label: "Offers" },
];

export default function JobTabs({ active, onChange }: JobTabsProps) {
  return (
    <div className="flex gap-2 mb-6 shadow-sm p-3 rounded-lg border border-gray-200 hover:shadow-md">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onChange(tab.key)}
          className={`
              px-6 py-2 rounded-lg font-medium transition
              ${
                active === tab.key
                  ? "bg-blue-500 text-white"
                  : "bg-white text-gray-600 hover:bg-gray-100"
              }
            `}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
