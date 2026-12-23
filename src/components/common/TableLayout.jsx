
export default function TableLayout({ columns, data }) {
    return (
        <div className="w-full overflow-x-auto bg-white rounded-xl border mt-5 border-gray-100">
            <table className="w-full text-sm text-center">
                <thead className="bg-gray-50  text-gray-500">
                    <tr>
                        {columns.map((column) => (
                            <th key={column.key} className="px-10 py-2.5 font-semibold text-primary whitespace-nowrap">
                                {column.label}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody className="divide-y divide-gray-100 ">
                    {data.length > 0 ? (
                        data.map((row, rowIndex) => (
                            <tr key={row.id ?? rowIndex} className="hover:bg-gray-50 transition">
                                {columns.map((column) => (
                                    <td key={column.key} className="px-5 py-4 text-gray-600 whitespace-nowrap">
                                        {column.render
                                            ? column.render(row)
                                            : row[column.key]}
                                    </td>
                                ))}
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={columns.length} className="text-center py-8 text-gray-400">
                                No records found
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}
