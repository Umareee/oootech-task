import { getBusinesses, createBusiness, createProject } from '@/actions/dashboard';
import { revalidatePath } from 'next/cache';

export default async function BusinessesPage() {
  const businesses = await getBusinesses();

  async function handleCreateBusiness(formData: FormData) {
    'use server';
    const name = formData.get('name') as string;
    const description = formData.get('description') as string;
    if (name) {
      await createBusiness(name, description);
      revalidatePath('/businesses');
    }
  }

  async function handleCreateProject(formData: FormData) {
    'use server';
    const name = formData.get('name') as string;
    const type = formData.get('type') as string;
    const businessId = formData.get('businessId') as string;
    if (name && type && businessId) {
      await createProject(name, type, businessId);
      revalidatePath('/businesses');
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Businesses & Projects</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold mb-4">Add New Business</h2>
          <form action={handleCreateBusiness} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
              <input type="text" id="name" name="name" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:border-blue-500 focus:ring-blue-500" />
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
              <textarea id="description" name="description" rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:border-blue-500 focus:ring-blue-500"></textarea>
            </div>
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">
              Add Business
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold mb-4">Add Project to Business</h2>
          <form action={handleCreateProject} className="space-y-4">
            <div>
              <label htmlFor="businessId" className="block text-sm font-medium text-gray-700">Business</label>
              <select id="businessId" name="businessId" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:border-blue-500 focus:ring-blue-500">
                <option value="">Select Business...</option>
                {businesses.map(b => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="projectName" className="block text-sm font-medium text-gray-700">Project Name</label>
              <input type="text" id="projectName" name="name" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:border-blue-500 focus:ring-blue-500" />
            </div>
            <div>
              <label htmlFor="projectType" className="block text-sm font-medium text-gray-700">Project Type</label>
              <select id="projectType" name="type" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:border-blue-500 focus:ring-blue-500">
                <option value="SEO">SEO</option>
                <option value="Website">Website</option>
                <option value="Marketing">Marketing</option>
                <option value="Design">Design</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">
              Add Project
            </button>
          </form>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {businesses.map((business) => (
          <div key={business.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900">{business.name}</h3>
            {business.description && <p className="text-gray-500 mt-2 text-sm">{business.description}</p>}
            <div className="mt-4 text-sm text-gray-600 font-medium">
              Projects ({business.projects.length})
            </div>
            {business.projects.length > 0 ? (
              <ul className="mt-2 space-y-2 text-sm">
                {business.projects.map(p => (
                  <li key={p.id} className="bg-gray-50 p-2 rounded flex justify-between items-center border border-gray-100">
                    <div>
                      <span className="font-medium">{p.name}</span>
                      <span className="text-gray-500 text-xs ml-2 px-1.5 py-0.5 bg-gray-200 rounded">{p.type}</span>
                    </div>
                    <span className="text-gray-500 text-xs">{p.tasks.length} tasks</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-400 mt-2 italic">No projects yet.</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
