import { LoaderCircle } from "lucide-react";

export default function TableLayout({ columns, data = [], loading = false }) {
    return (
        <div className="w-full overflow-x-auto bg-white rounded-xl border border-gray-100">
            <table className="w-full text-sm text-center">
                <thead className="bg-gray-50  text-gray-500">
                    <tr>
                        {columns.map((column) => (
                            <th
                                key={column.key}
                                className={`px-8 py-2.5 font-semibold text-primary whitespace-nowrap ${column.align || 'text-center'
                                    }`}
                            >
                                {column.label}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody className="divide-y divide-gray-100 ">
                    {loading ? (
                        <tr>
                            <td colSpan={columns.length} className="py-12">
                                <div className="flex items-center justify-center gap-3">
                                    <LoaderCircle className="animate-spin text-primary" size={28} />

                                </div>
                            </td>
                        </tr>
                    ) : data.length > 0 ? (
                        data.map((row, rowIndex) => (
                            <tr key={row.id ?? rowIndex} className="hover:bg-gray-50 transition">
                                {columns.map((column) => (
                                    <td
                                        key={column.key}
                                        className={`px-8 py-3 text-gray-600 whitespace-nowrap ${column.align || 'text-center'
                                            }`}
                                    >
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
