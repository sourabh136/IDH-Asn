import { FrequentItem } from "@/types";

export default function DataTable({ data }: { data: FrequentItem[] }) {
    return (
        <table className="table table-hover">
            <thead>
                <tr>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Frequency</th>
                    <th>Unit</th>
                    <th>Source</th>
                </tr>
            </thead>
            <tbody>
                {data.map((item) => (
                    <tr key={item.id}>
                        <td>{item.title}</td>
                        <td>{item.cat}</td>
                        <td>{item.freq}</td>
                        <td>{item.unit}</td>
                        <td>{item.src}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
