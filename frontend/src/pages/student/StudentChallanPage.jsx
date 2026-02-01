import React, { useEffect, useState } from "react";
import { getFeeChallans, downloadChallan } from "../../services/studentService";

export default function StudentChallanPage() {
    const [challans, setChallans] = useState([]);
    useEffect(() => {
        (async () => {
            try {
                const res = await getFeeChallans();
                setChallans(res.data.challans || res.data || []);
            } catch (err) {
                console.error(err);
            }
        })();
    }, []);

    const handleDownload = async (id, filename = "challan.pdf") => {
        try {
            const res = await downloadChallan(id);
            const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
            const a = document.createElement("a");
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (err) {
            console.error("Download failed", err);
            alert("Download failed");
        }
    };

    return (
        <div>
            <h2 className="text-2xl mb-4">My Fee Challans</h2>
            <div className="space-y-3">
                {challans.length === 0 && <div>No challans found.</div>}
                {challans.map(c => (
                    <div key={c.id} className="bg-white p-4 rounded shadow flex justify-between">
                        <div>
                            <div className="font-semibold">Challan #{c.id}</div>
                            <div className="text-sm text-gray-500">Amount: Rs {c.amount}</div>
                        </div>
                        <div>
                            <button onClick={() => handleDownload(c.id)} className="px-3 py-1 bg-[#112A46] text-white rounded">Download PDF</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
