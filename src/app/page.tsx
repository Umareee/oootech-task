import { getDashboardData } from '@/actions/dashboard';
import Link from 'next/link';

export default async function Home() {
  const { businesses, users, recentTasks } = await getDashboardData();

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium">Total Businesses</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">{businesses.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium">Team Members</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">{users.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium">Recent Activity</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">{recentTasks.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Tasks */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-900">Recent Tasks</h2>
            <Link href="/tasks" className="text-sm text-blue-600 hover:text-blue-800">View All</Link>
          </div>
          <div className="divide-y divide-gray-100">
            {recentTasks.length === 0 ? (
              <div className="p-6 text-center text-gray-500">No recent tasks.</div>
            ) : (
              recentTasks.map((task) => (
                <div key={task.id} className="p-4 hover:bg-gray-50 flex justify-between items-center">
                  <div>
                    <h4 className="font-medium text-gray-900">{task.title}</h4>
                    <p className="text-xs text-gray-500 mt-1">
                      {task.project.business.name} • {task.project.name}
                    </p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                      task.status === 'DONE' ? 'bg-green-100 text-green-800' :
                      task.status === 'IN_PROGRESS' ? 'bg-blue-100 text-blue-800' :
                      task.status === 'REVIEW' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {task.status.replace('_', ' ')}
                    </span>
                    <span className="text-sm text-gray-600">
                      {task.assignee?.name || 'Unassigned'}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Business Overview */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-900">Businesses Overview</h2>
            <Link href="/businesses" className="text-sm text-blue-600 hover:text-blue-800">View All</Link>
          </div>
          <div className="divide-y divide-gray-100">
             {businesses.length === 0 ? (
              <div className="p-6 text-center text-gray-500">No businesses added yet.</div>
            ) : (
              businesses.slice(0, 5).map((business) => (
                <div key={business.id} className="p-4 hover:bg-gray-50">
                  <h4 className="font-medium text-gray-900">{business.name}</h4>
                  <p className="text-sm text-gray-500 mt-1">
                    {business.projects.length} Projects
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
