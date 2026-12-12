import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Avatar from '../components/Avatar';
import { getUserById } from '../services/api';
import './UserProfile.css';
import { AuthContext } from '../context/authContext';

const UserProfile = () => {
    const {id} = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [profile, setProfile] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                setLoading(true);
                const data = await getUserById(id);
                setProfile(data);
                setError(null);
            } catch (err){
                setError ('Failed to load user. '
                    + 'Make sure the backend server is running');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchUser();
    }, [id]);


    const handleEdit = () => {
        navigate(`/users/${id}/edit`)
    }

    if(loading){
        return <div>Loading post...</div>
    }

    if (error){
        return (
            <div>
                <p>{error}</p>
                <button onClick={() => navigate('/')}>{'\u2190'} Back to Home</button>
            </div>
        );
    }

    if(!profile) {
        return <div> User not found. </div>
    }

    //Checks if the id of the profile is equal to the id of the current user
    const canModify = user && profile && profile._id === user.id;

    //Checks if the bio is empty
    const emptyBio = !profile.bio;
    

    return(
        <div>
            <div className='top-section'>
                <button onClick={() => navigate('/')} className='back-button'>
                            {'\u2190'} Back to Posts
                </button>
                {canModify && (
                    <button onClick={handleEdit}className='edit-button'>
                        Edit Profile
                    </button>
                )}
                
            </div>
            <div className='user-profile'>
                
                <div>
                    <h1 className='user-name'>
                        {profile.name || 'Unknown'}
                    </h1>
                </div>
                <div>
                    <Avatar key={profile._id} user = {profile}/>
                </div>
                <div className='user-bio'>
                    {/*If bio is empty, this won't appear*/}
                    {!emptyBio && (profile.bio.split('\n').map((paragraph, index) =>
                    (<p key={index}>
                        {paragraph}
                    </p>)))}
                    
                </div>
            </div>
        </div>
    )
}

export default UserProfile;