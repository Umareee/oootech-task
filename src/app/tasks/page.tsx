import { prisma } from '@/lib/prisma';
import { updateTaskStatus, createTask } from '@/actions/dashboard';
import { revalidatePath } from 'next/cache';
import { StatusSelect } from './StatusSelect';

export default async function TasksPage() {
  const [tasks, projects, users] = await Promise.all([
    prisma.task.findMany({
      include: {
        project: { include: { business: true } },
        assignee: true,
      },
      orderBy: { updatedAt: 'desc' }
    }),
    prisma.project.findMany({ include: { business: true }, orderBy: { name: 'asc' } }),
    prisma.user.findMany({ orderBy: { name: 'asc' } })
  ]);

  async function handleStatusChange(formData: FormData) {
    'use server';
    const taskId = formData.get('taskId') as string;
    const status = formData.get('status') as string;
    if (taskId && status) {
      await updateTaskStatus(taskId, status);
      revalidatePath('/tasks');
    }
  }

  async function handleCreateTask(formData: FormData) {
    'use server';
    const title = formData.get('title') as string;
    const projectId = formData.get('projectId') as string;
    const assigneeId = formData.get('assigneeId') as string | undefined;
    const description = formData.get('description') as string | undefined;

    if (title && projectId) {
      await createTask(title, projectId, assigneeId || undefined, description || undefined);
      revalidatePath('/tasks');
    }
  }

  const columns = [
    { id: 'TODO', title: 'To Do' },
    { id: 'IN_PROGRESS', title: 'In Progress' },
    { id: 'REVIEW', title: 'Review' },
    { id: 'DONE', title: 'Done' },
  ];

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
        <h1 className="text-2xl font-bold text-gray-900">Task Board</h1>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6">
        <h2 className="text-lg font-semibold mb-4">Add New Task</h2>
        <form action={handleCreateTask} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
          <div className="col-span-1 lg:col-span-2">
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
            <input type="text" id="title" name="title" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:border-blue-500 focus:ring-blue-500" />
          </div>
          <div>
            <label htmlFor="projectId" className="block text-sm font-medium text-gray-700">Project</label>
            <select id="projectId" name="projectId" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:border-blue-500 focus:ring-blue-500">
              <option value="">Select Project...</option>
              {projects.map(p => (
                <option key={p.id} value={p.id}>{p.business.name} - {p.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="assigneeId" className="block text-sm font-medium text-gray-700">Assignee</label>
            <select id="assigneeId" name="assigneeId" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:border-blue-500 focus:ring-blue-500">
              <option value="">Unassigned</option>
              {users.map(u => (
                <option key={u.id} value={u.id}>{u.name}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors w-full h-[42px]">
            Add Task
          </button>
        </form>
      </div>

      <div className="flex-1 overflow-x-auto">
        <div className="flex space-x-4 h-full min-w-max pb-4">
          {columns.map((column) => (
            <div key={column.id} className="w-80 bg-gray-100 rounded-lg p-4 flex flex-col max-h-full">
              <h3 className="font-semibold text-gray-700 mb-4 flex justify-between items-center">
                {column.title}
                <span className="bg-gray-200 text-gray-600 px-2 py-1 rounded-full text-xs">
                  {tasks.filter(t => t.status === column.id).length}
                </span>
              </h3>

              <div className="flex-1 overflow-y-auto space-y-3">
                {tasks.filter(t => t.status === column.id).map(task => (
                  <div key={task.id} className="bg-white p-4 rounded shadow-sm border border-gray-200">
                    <h4 className="font-medium text-gray-900">{task.title}</h4>
                    <p className="text-xs text-gray-500 mt-1 mb-3">
                      {task.project.business.name} • {task.project.name}
                    </p>

                    <div className="flex justify-between items-end mt-2">
                      <div className="text-xs font-medium text-gray-600 bg-gray-100 px-2 py-1 rounded">
                        {task.assignee?.name || 'Unassigned'}
                      </div>

                      <StatusSelect
                        taskId={task.id}
                        currentStatus={task.status}
                        updateAction={handleStatusChange}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
