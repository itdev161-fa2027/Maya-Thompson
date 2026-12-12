import { useState } from "react";
import './ProfileForm.css';

const ProfileForm = ({ intialData, onSubmit, onCancel, loading}) => {
    const [profileData, setProfileData] = useState({
        bio: intialData?.bio || '',
        avatarURL: intialData?.avatarURL || '',
    });

    const [errors, setErrors] = useState({});

    const {bio, avatarURL} = profileData;

   const onChange = (e) => {
        setProfileData({...profileData, [e.target.name]: e.target.value});
    
        if (errors[e.target.name]){
            setErrors({...errors, [e.target.name]: ''});
        }
   };

   const validateForm = () => {
    const newErrors = {};

    if (bio.length < 500){
        newErrors.body = 'bio limit reached (fix)'
        {console.log("is this getting triggered?")}
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
   };

   const handleSubmit = async (e) => {
    e.preventDefault();
    
    //not being triggered?
    //I have something backwards here
    if(!validateForm()){
        {console.log("is this getting triggered?")}
        return;
    }

    await onSubmit(bio.trim(), avatarURL.trim());
   };

   
   return(
    <div>
        <h2>Edit Profile</h2>
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="bio">Bio</label>
                <textarea
                    id="bio"
                    name="bio"
                    value={bio}
                    onChange={onChange}
                    placeholder="Enter a bio or leave it empty"
                    rows='12'
                    className={errors.bio ? 'input-error' : ''}
                    disabled={loading}
                />
                {errors.bio && <span> {errors.bio} </span>}
                {console.log(errors.bio)}
            </div>

            <div>
                <label htmlFor="avatarURL">Avatar URL</label>
                <input
                    type="url"
                    id="avatarURL"
                    name="avatarURL"
                    value={avatarURL}
                    onChange={onChange}
                    placeholder="Enter a URL address here or leave blank for a placeholder"
                    className={errors.avatarURL ? 'input-error' : ''}
                    disabled={loading}
                />
                {errors.avatarURL && <span>{errors.avatarURL}</span>}

                <div>
                    <button type="submit" disabled={loading}>
                        {loading ? 'Saving...'
                        : 'Save Changes'}
                    </button>
                    <button type="button" onClick={onCancel}
                    disabled={loading}>
                        Cancel
                    </button>
                </div>
            </div>
        </form>
    </div>
   )
}

export default ProfileForm;