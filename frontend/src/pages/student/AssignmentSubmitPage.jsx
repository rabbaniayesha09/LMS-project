import React, { useEffect, useState } from "react";
import { listAssignments, uploadAssignmentFile } from "../../services/studentService";
import { useParams, useNavigate } from "react-router-dom";

export default function AssignmentSubmitPage() {
    const { id } = useParams();
    const [assignment, setAssignment] = useState(null);
    const [file, setFile] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        (async () => {
            try {
                // load all assignments
                const all = await listAssignments();

                // find the one matching :id
                const found = all.find((a) => String(a.id) === String(id));

                setAssignment(found || null);
            } catch (err) {
                console.error("Error loading assignment:", err);
            }
        })();
    }, [id]);

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!file) return alert("Select a file");

        try {
            const formData = new FormData();
            formData.append("file", file);

            await uploadAssignmentFile(id, formData);

            alert("Assignment submitted successfully.");
            navigate("/student/assignments");
        } catch (err) {
            console.error(err);
            alert("Upload failed");
        }
    };

    if (!assignment) return <div>Loading assignment...</div>;

    return (
        <div className="max-w-xl bg-white p-6 rounded shadow">
            <h3 className="text-xl font-semibold mb-2">{assignment.title}</h3>
            <p className="text-sm text-gray-600 mb-4">{assignment.description}</p>

            <form onSubmit={handleUpload} className="space-y-3">
                <input type="file" onChange={(e) => setFile(e.target.files[0])} />
                <button className="px-4 py-2 bg-[#112A46] text-white rounded">
                    Submit Assignment
                </button>
            </form>
        </div>
    );
}
