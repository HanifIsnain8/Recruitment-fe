import { User } from "@/types/user";

export default function ProfileCard({ user }: { user: User }) {
  return (
    <div className="flex items-center gap-6 rounded-xl bg-white p-6 border hover:shadow-md">
      <img
        src={user.profile.photoUrl}
        alt={`${user.profile.fullName} profile picture`}
        className="h-20 w-20 rounded-full object-cover ring-2 ring-gray-100"
      />
      
      <div className="flex-1">
        <p className="mb-1 text-xs font-medium uppercase tracking-wider text-gray-500">
          {user.role}
        </p>
        <h2 className="text-xl font-semibold text-gray-900">
          {user.profile.fullName}
        </h2>
        <p className="mt-1 text-sm text-gray-600">{user.email}</p>
      </div>
    </div>
  );
}