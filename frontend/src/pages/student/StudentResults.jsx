import React, { useEffect, useState } from "react";
import Card from "../../components/UI/Card";
import { getGrades } from "../../services/studentService";

export default function StudentResults() {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            try {
                const res = await getGrades();
                setResults(res || []);
            } finally {
                setLoading(false);
            }
        }
        load();
    }, []);

    if (loading) return <p className="p-6">Loading...</p>;

    return (
        <div className="p-6 space-y-6">
            <h1 className="text-2xl font-bold">Your Results</h1>

            <Card className="p-6">
                {results.length === 0 ? (
                    <p>No results found.</p>
                ) : (
                    <table className="w-full">
                        <thead>
                            <tr className="border-b">
                                <th className="py-2">Course</th>
                                <th className="py-2">Total Marks</th>
                                <th className="py-2">Obtained</th>
                                <th className="py-2">Grade</th>
                            </tr>
                        </thead>
                        <tbody>
                            {results.map((r) => (
                                <tr key={r.id} className="border-b">
                                    <td className="py-2">{r.course?.name}</td>
                                    <td className="py-2">{r.totalMarks}</td>
                                    <td className="py-2">{r.obtainedMarks}</td>
                                    <td className="py-2">{r.grade ?? "—"}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </Card>
        </div>
    );
}
