import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Avatar from '../components/Avatar';
import { getUserById } from '../services/api';
import { getPostsByUser } from '../services/api';
import PostCard from '../components/PostCard';
import './UserProfile.css';
import { AuthContext } from '../context/authContext';

const UserProfile = () => {
    const {id} = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [profile, setProfile] = useState([]);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                setLoading(true);
                const data = await getUserById(id);
                setProfile(data);
                const postData = await getPostsByUser(id);
                setPosts(postData);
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
            <div className='container error'>
                <p>{error}</p>
                <button onClick={() => navigate('/')} className='back-button'>
                    {'\u2190'} Back to Home
                    </button>
            </div>
        );
    }

    if(!profile) {
        return <div className='container error'>User not found.</div>
    }

    //Checks if the id of the profile is equal to the id of the current user
    const canModify = user && profile && profile._id === user?.id;

    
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
                    {profile.bio?.split('\n').map((paragraph, index) =>
                    (<p key={index}>
                        {paragraph}
                    </p>))}
                    
                </div>
            </div>

            <div className='user-posts'>
                <h2 id='post-header'>Posts</h2>
                <div className='container'>
                    
                    {posts.length === 0 ? (
                        <div className="no-posts">  
                            <div>                 
                                <p>No posts yet. Check back later!</p>
                            </div>
                            <div>
                                {canModify && (
                                <Link to="/posts/create" className='create-post-button'>
                                    Create New Post
                                </Link>)}
                            </div>
                            
                        </div>
                        
                    ) : (
                        <div className="posts-list">
                            {posts.map((post) => (
                                <PostCard key ={post._id} post={post} />
                            ))}
                        </div> 
                    )}
                </div>
            </div>
        </div>
    )
}

export default UserProfile;