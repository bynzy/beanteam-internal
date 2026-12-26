import { addEmployee } from '@/app/(internal)/employees/actions'

export default function NewEmployeePage() {
  return (
    <main className="mx-auto max-w-3xl p-6 md:p-10">
      
<div className="mb-6">
  <p className="text-sm font-semibold text-blue-600">
    Employee Profile
  </p>
  <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">
    Add Employee
  </h1>
  <p className="mt-2 text-sm text-slate-500">
    Create a new employee profile with contact and employment information.
  </p>
</div>


      <form
  action={addEmployee}
  className="rounded-3xl border border-blue-200 bg-white p-6 shadow-sm space-y-5"
>

        <div>
          <label className="block mb-1 text-sm font-semibold text-blue-700">First Name</label>
          <input
            name="first_name"
            required
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-semibold text-blue-700">Last Name</label>
          <input
            name="last_name"
            required
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-semibold text-blue-700">Job Title</label>
          <input
            name="job_title"
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-semibold text-blue-700">Home Address</label>
          <input
            name="home_address"
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-semibold text-blue-700">Cell Phone</label>
          <input
            name="cell_phone"
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-semibold text-blue-700">Email</label>
          <input
            name="email"
            type="email"
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-semibold text-blue-700">Hire Date</label>
          <input
            name="hire_date"
            type="date"
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-semibold text-blue-700">Work Anniversary Date</label>
          <input
            name="anniversary_date"
            type="date"
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-semibold text-blue-700">Notes</label>
          <textarea
            name="notes"
            rows={4}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        

        <div className="flex justify-end border-t border-blue-100 pt-5">
  <button
    type="submit"
    className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 cursor-pointer"
  >
    Save Employee
  </button>
</div>


      </form>
    </main>
  )
}