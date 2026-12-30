export default function Caregivers() {
  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">For Caregivers</h1>
      <p className="mb-6">Steady work with families who need reliable help in rural areas. Fair rates, flexible hours.</p>
      <div className="bg-white p-6 rounded shadow">
        <ul className="list-disc pl-5 space-y-2 mb-4">
          <li>Background-checked platform</li>
          <li>Direct family connections</li>
          <li>You set your rate and availability</li>
        </ul>
        <a href="mailto:caregivers@ruralcarematch.com" className="bg-emerald-600 text-white px-6 py-3 rounded inline-block">
          Join as Caregiver
        </a>
      </div>
    </main>
  );
}