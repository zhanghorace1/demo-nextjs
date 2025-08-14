import { PrismaClient } from '@/generated/prisma';

const prisma = new PrismaClient();

export default async function UsersPage() {
  const users = await prisma.name.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6 text-gray-900">Users</h1>
      {users.length === 0 ? (
        <div className="text-gray-700 text-lg">No users found.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 bg-white shadow-lg rounded-lg">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-3 border border-gray-300 text-left text-gray-900 font-semibold">ID</th>
                <th className="px-4 py-3 border border-gray-300 text-left text-gray-900 font-semibold">First Name</th>
                <th className="px-4 py-3 border border-gray-300 text-left text-gray-900 font-semibold">Last Name</th>
                <th className="px-4 py-3 border border-gray-300 text-left text-gray-900 font-semibold">Created At</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 border border-gray-300 text-gray-900">{user.id}</td>
                  <td className="px-4 py-3 border border-gray-300 text-gray-900 font-medium">{user.firstName}</td>
                  <td className="px-4 py-3 border border-gray-300 text-gray-900 font-medium">{user.lastName}</td>
                  <td className="px-4 py-3 border border-gray-300 text-gray-700">{new Date(user.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
  