import { useEffect, useState } from "react";
import Layout from "../../components/layout/Layout";
import api from "../../services/api";

function Profile() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const token = localStorage.getItem("token");

            const { data } = await api.get("/auth/profile", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setUser(data.user);
        } catch (error) {
            console.log(error);
        }
    };

    if (!user) {
        return (
            <Layout>
                <h2>Loading...</h2>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="profile-page">
                <h1>My Profile</h1>

                <div className="profile-card">
                    <h3>Name</h3>
                    <p>{user.name}</p>

                    <h3>Email</h3>
                    <p>{user.email}</p>

                    <h3>Role</h3>
                    <p>{user.role}</p>
                </div>
            </div>
        </Layout>
    );
}

export default Profile;