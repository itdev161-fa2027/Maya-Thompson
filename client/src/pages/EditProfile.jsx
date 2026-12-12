import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/authContext";
import { getUserById, updateProfile } from "../services/api";
import ProfileForm from "../components/ProfileForm";
import './EditProfile.css';

const EditProfile = () => {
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
                if (data._id !== user.id) {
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

    
    const handleSubmit = async (bio, avatarURL) => {
        try {
            setError(null);
            setSubmitting(true);

            await updateProfile(id, bio, avatarURL);

            navigate(`/users/${id}`);
        } catch (err) {
            const errorMsg = err.response?.data?.errors?.[0]?.msg ||
            err.response?.data?.msg ||
            'Failed to update profile. Please try again.';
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

    if (error && !profile) {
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
                {error && (
                    <div>
                        {error}
                    </div>)}
            <ProfileForm
            intialData={profile}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            loading={submitting}/>
            </div>
        </div>
    )
}

export default EditProfile;