import React from "react";

export default function CoursesList({ courses = [] }) {
    if (!courses || courses.length === 0) {
        return (
            <div className="bg-white p-4 rounded-xl shadow">
                <div className="text-sm text-gray-600">No enrolled courses.</div>
            </div>
        );
    }

    return (
        <div className="bg-white p-4 rounded-xl shadow">
            <h3 className="text-lg font-semibold mb-3">Enrolled Courses</h3>
            <ul className="space-y-3">
                {courses.map((c) => {
                    // handle a couple of possible shapes: c.course or c directly
                    const course = c?.course ?? c;
                    return (
                        <li key={course?.id ?? course?.courseId ?? Math.random()} className="p-3 border rounded-md">
                            <div className="font-semibold">{course.title ?? course.name ?? course.code ?? "Course"}</div>
                            <div className="text-sm text-gray-600">{course.description ?? course.title ?? ""}</div>
                            <div className="text-xs text-gray-500 mt-1">
                                {course.code ? `Code: ${course.code}` : null}
                                {course.credit ? ` • Credits: ${course.credit}` : null}
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
