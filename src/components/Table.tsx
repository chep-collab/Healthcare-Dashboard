import React from 'react';

interface TableProps {
  data: { id: number; name: string; status: string }[];
}

const Table: React.FC<TableProps> = ({ data }) => (
  <table className="min-w-full bg-white shadow rounded overflow-hidden">
    <thead className="bg-gray-200">
      <tr>
        <th className="text-left p-2">ID</th>
        <th className="text-left p-2">Name</th>
        <th className="text-left p-2">Status</th>
      </tr>
    </thead>
    <tbody>
      {data.map((row) => (
        <tr key={row.id} className="border-b">
          <td className="p-2">{row.id}</td>
          <td className="p-2">{row.name}</td>
          <td className="p-2">{row.status}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

export default Table;
