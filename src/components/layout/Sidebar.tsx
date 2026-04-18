import Link from 'next/link';

export function Sidebar() {
  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold">Agency OS</h1>
      </div>
      <nav className="flex-1 px-4 space-y-2">
        <Link href="/" className="block px-4 py-2 rounded hover:bg-gray-800 transition-colors">
          Dashboard
        </Link>
        <Link href="/businesses" className="block px-4 py-2 rounded hover:bg-gray-800 transition-colors">
          Businesses
        </Link>
        <Link href="/tasks" className="block px-4 py-2 rounded hover:bg-gray-800 transition-colors">
          Tasks
        </Link>
        <Link href="/team" className="block px-4 py-2 rounded hover:bg-gray-800 transition-colors">
          Team
        </Link>
      </nav>
      <div className="p-4 border-t border-gray-800 text-sm text-gray-400">
        &copy; {new Date().getFullYear()} Agency OS
      </div>
    </div>
  );
}
