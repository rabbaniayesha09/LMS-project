import React, { useEffect, useState } from "react";
import Card from "../../components/UI/Card";
import { getAttendance } from "../../services/studentService";

export default function StudentAttendance() {
    const [attendance, setAttendance] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            try {
                const res = await getAttendance();
                setAttendance(res || []);
            } catch (e) {
                console.error("Attendance Load Error", e);
            } finally {
                setLoading(false);
            }
        }
        load();
    }, []);

    if (loading) return <p className="p-6">Loading...</p>;

    return (
        <div className="p-6 space-y-6">
            <h1 className="text-2xl font-bold">Attendance Record</h1>

            <Card className="p-6">
                {attendance.length === 0 ? (
                    <p className="text-gray-600">No attendance records found.</p>
                ) : (
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b">
                                <th className="py-2">Date</th>
                                <th className="py-2">Status</th>
                                <th className="py-2">Course</th>
                            </tr>
                        </thead>
                        <tbody>
                            {attendance.map((a, i) => (
                                <tr key={i} className="border-b">
                                    <td className="py-2">{new Date(a.date).toLocaleDateString()}</td>
                                    <td className="py-2 capitalize">{a.status}</td>
                                    <td className="py-2">{a.course?.name ?? "—"}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </Card>
        </div>
    );
}
