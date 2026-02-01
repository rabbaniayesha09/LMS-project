import React, { useEffect, useState } from "react";
import { getGrades } from "../../services/studentService";

export default function StudentGradesPage() {
    const [grades, setGrades] = useState([]);

    useEffect(() => {
        async function loadGrades() {
            try {
                const data = await getGrades();   // already res.data
                setGrades(data.grades || data || []);
            } catch (err) {
                console.error("Grades Load Error:", err);
            }
        }
        loadGrades();
    }, []);

    return (
        <div>
            <h2 className="text-2xl mb-4">My Grades</h2>
            <div className="bg-white rounded shadow p-4">
                {grades.length === 0 && <div>No grades found.</div>}

                <table className="w-full">
                    <thead className="text-left text-sm text-gray-500">
                        <tr>
                            <th>Course</th>
                            <th>Assessment</th>
                            <th>Score</th>
                            <th>Max</th>
                        </tr>
                    </thead>
                    <tbody>
                        {grades.map(g => (
                            <tr key={g.id} className="border-t">
                                <td className="py-2">{g.courseName}</td>
                                <td>{g.assessment}</td>
                                <td>{g.score}</td>
                                <td>{g.maxScore}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
