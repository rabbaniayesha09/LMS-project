import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { getProfile } from "../api/teacher";

export default function Profile() {
    const { token } = useContext(AuthContext);
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        getProfile(token)
            .then(res => setProfile(res.data.teacher))
            .catch(console.error);
    }, [token]);

    if (!profile) return <p>Loading...</p>;

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">My Profile</h1>
            <div className="bg-white p-4 rounded shadow">
                <p><strong>Name:</strong> {profile.user.name}</p>
                <p><strong>Email:</strong> {profile.user.email}</p>
                <p><strong>Employee No:</strong> {profile.employeeNo}</p>
                <p><strong>Department:</strong> {profile.department}</p>
            </div>
        </div>
    );
}
