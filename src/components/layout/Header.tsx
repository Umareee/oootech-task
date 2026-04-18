export function Header() {
  return (
    <header className="bg-white border-b border-gray-200 h-16 flex items-center px-6 justify-between">
      <div className="text-xl font-semibold text-gray-800">Overview</div>
      <div className="flex items-center space-x-4">
        {/* Placeholder for user profile/actions */}
        <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
          U
        </div>
      </div>
    </header>
  );
}
