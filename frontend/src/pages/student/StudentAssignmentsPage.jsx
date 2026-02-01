import React, { useEffect, useState } from "react";
import Card from "../../components/UI/Card";
import { listAssignments } from "../../services/studentService";
import { Link } from "react-router-dom";

export default function StudentAssignmentsPage() {
    const [assignments, setAssignments] = useState([]);
    const [loading, setLoading] = useState(true);

    async function loadAssignments() {
        try {
            const res = await listAssignments();

            // handle both responses: {assignments: []} OR []
            const list = Array.isArray(res) ? res : res.assignments;
            setAssignments(list || []);
        } catch (err) {
            console.error("Assignment Load Error:", err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadAssignments();
    }, []);

    if (loading) return <p className="p-6">Loading assignments...</p>;

    return (
        <div className="p-6 space-y-6">
            <h1 className="text-2xl font-bold text-[#112A46]">Assignments</h1>

            {assignments.length === 0 ? (
                <p>No assignments found.</p>
            ) : (
                assignments.map((a) => (
                    <Card key={a.id} className="p-6 space-y-4">
                        <h2 className="text-lg font-semibold">{a.title}</h2>
                        <p className="text-gray-700">{a.description}</p>

                        <p className="text-sm text-gray-500">
                            Due Date: <strong>{new Date(a.dueDate).toLocaleDateString()}</strong>
                        </p>

                        <div className="pt-2">
                            <Link
                                to={`/student/assignments/${a.id}/submit`}
                                className="px-4 py-2 bg-[#112A46] text-white rounded hover:bg-[#0d1f33]"
                            >
                                Submit Assignment
                            </Link>
                        </div>
                    </Card>
                ))
            )}
        </div>
    );
}
