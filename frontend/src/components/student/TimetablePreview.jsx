import React from "react";

// expects timetable: array of { dayOfWeek, startTime, endTime, course: { title }, room }
export default function TimetablePreview({ timetable = [] }) {
    if (!timetable || timetable.length === 0) {
        return (
            <div className="bg-white p-4 rounded-xl shadow">
                <h3 className="text-lg font-semibold mb-3">Timetable Preview</h3>
                <p className="text-sm text-gray-500">No timetable entries found.</p>
            </div>
        );
    }

    // group by dayOfWeek
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const byDay = {};
    timetable.forEach((t) => {
        const d = t.dayOfWeek ?? t.day ?? "Other";
        if (!byDay[d]) byDay[d] = [];
        byDay[d].push(t);
    });

    return (
        <div className="bg-white p-4 rounded-xl shadow">
            <h3 className="text-lg font-semibold mb-3">Timetable Preview</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {days.map((d) => (
                    <div key={d}>
                        <div className="text-sm font-semibold mb-2">{d}</div>
                        <div className="space-y-2">
                            {(byDay[d] || []).length === 0 ? (
                                <div className="text-xs text-gray-400">No classes</div>
                            ) : (
                                (byDay[d] || []).map((t, idx) => (
                                    <div key={idx} className="p-2 border rounded flex justify-between items-center">
                                        <div>
                                            <div className="font-medium">{t.course?.title ?? t.courseTitle ?? "Course"}</div>
                                            <div className="text-xs text-gray-600">{t.room ? `Room: ${t.room}` : ""}</div>
                                        </div>
                                        <div className="text-sm text-gray-700">{t.startTime} - {t.endTime}</div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
