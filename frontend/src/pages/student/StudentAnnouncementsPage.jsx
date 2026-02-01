import React, { useEffect, useState } from "react";
import { getAnnouncements } from "../../services/studentService";

export default function StudentAnnouncementsPage() {
    const [ann, setAnn] = useState([]);
    useEffect(() => {
        (async () => {
            try {
                const res = await getAnnouncements();
                setAnn(res.data.announcements || res.data || []);
            } catch (err) {
                console.error(err);
            }
        })();
    }, []);

    return (
        <div>
            <h2 className="text-2xl mb-4">Announcements</h2>
            <div className="space-y-3">
                {ann.length === 0 && <div>No announcements.</div>}
                {ann.map(a => (
                    <div key={a.id} className="bg-white p-4 rounded shadow">
                        <div className="font-semibold">{a.title}</div>
                        <div className="text-sm text-gray-600">{a.content}</div>
                        <div className="text-xs text-gray-400 mt-2">{new Date(a.createdAt).toLocaleString()}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}
