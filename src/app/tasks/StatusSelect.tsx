'use client';

import { useTransition } from 'react';

export function StatusSelect({
  taskId,
  currentStatus,
  updateAction
}: {
  taskId: string;
  currentStatus: string;
  updateAction: (formData: FormData) => void
}) {
  const [isPending, startTransition] = useTransition();

  const columns = [
    { id: 'TODO', title: 'To Do' },
    { id: 'IN_PROGRESS', title: 'In Progress' },
    { id: 'REVIEW', title: 'Review' },
    { id: 'DONE', title: 'Done' },
  ];

  return (
    <form action={updateAction}>
      <input type="hidden" name="taskId" value={taskId} />
      <select
        name="status"
        defaultValue={currentStatus}
        onChange={(e) => {
          const form = e.target.form;
          if (form) {
            startTransition(() => {
              form.requestSubmit();
            });
          }
        }}
        disabled={isPending}
        className="text-xs border-gray-300 rounded p-1 bg-gray-50 disabled:opacity-50"
      >
        {columns.map(c => (
          <option key={c.id} value={c.id}>{c.title}</option>
        ))}
      </select>
    </form>
  );
}
