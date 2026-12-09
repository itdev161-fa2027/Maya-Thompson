import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/authContext";
import { getUserById, updateProfile } from "../services/api";
//I will make UserForm a component later
import './EditProfile.css';

const EdiProfile = () => {
    const {id} = useParams();
    const {user} = useContext(AuthContext);
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                setLoading(true);
                const data = await getUserById(id);

                //Verify if user owns post by comparing ids
                if (data.user?._id !== user.id) {
                    setError("You don't have permission to edit this profile.");
                    setLoading(false);
                    return;
                }

                setProfile(data);
                setError(null);
                setLoading(false);
            } catch (err) {
                setError('Failed to load user. They may not exist or the server is down');
                console.error(err);
                setLoading(false);
            }
        };
        fetchUser();
    }, [id, user]);

    //attempting to reuse handle sumbit, it should work since userProfile will call
    //EditProfile and should use variables from there
    const handleSubmit = async (avatarURL, bio) => {
        try {
            setError(null);
            setSubmitting(true);

            await updateProfile(id, avatarURL, bio);

            navigate(`/users/${id}`);
        } catch (err) {
            const errorMsg = err.response?.data?.errors?.[0]?.msg ||
            err.response?.data?.msg ||
            'Failed to update post. Please try again.';
            setError(errorMsg);
            setSubmitting(false);

        }
    };

    const handleCancel = () => {
        navigate(`/users/${id}`);
    };

    if (loading) {
        return <div className="container loading">
            Loading profile...
        </div>
    }

    if (error && !user) {
        return (
            <div className="container error">
                <p>{error}</p>
                <button onClick={() => navigate ('/')} className="back-button">
                    {'\u2190'} Back to Home
                </button>
            </div>
        );
    }

    return (
        <div>
            <div>
                Similarly to PostForm, this will be populated with Profile form
            </div>
        </div>
    )
}

export default EdiProfile;