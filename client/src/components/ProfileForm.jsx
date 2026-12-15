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

    if (bio.length > 500){
        newErrors.bio = '500 character limit reached'
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
   };

   const handleSubmit = async (e) => {
    e.preventDefault();
    
    if(!validateForm()){
        return;
    }

    await onSubmit(bio.trim(), avatarURL.trim());
   };

   
   return(
    <div className="profile-form">
        <h2>Edit Profile</h2>
        <form onSubmit={handleSubmit}>
            
            <div className="form-group">
                <label htmlFor="avatarURL">Avatar URL</label>
                {/*Type url validates what's entered into the text box
                so errors.avatarURL doesn't need to exist*/}
                <input
                    type="url"
                    id="avatarURL"
                    name="avatarURL"
                    value={avatarURL}
                    onChange={onChange}
                    placeholder="Enter a URL address here or leave blank for a placeholder"
                    disabled={loading}
                />
            </div>

            <div className="form-group">
                <label htmlFor="bio">Bio</label>
                <textarea
                    id="bio"
                    name="bio"
                    value={bio}
                    onChange={onChange}
                    placeholder="Enter a bio or leave it empty. The bio has a character limit of 500"
                    rows='12'
                    className={errors.bio ? 'input-error' : ''}
                    disabled={loading}
                />
                {errors.bio && <span className="field-error"> 
                    {errors.bio} </span>}
            </div>

            <div className="form-actions">
                    <button type="submit" className="submit-button"disabled={loading}>
                        {loading ? 'Saving...'
                        : 'Save Changes'}
                    </button>
                    <button type="button" className="cancel-button"
                    onClick={onCancel} disabled={loading}>
                        Cancel
                    </button>
            </div>
            
        </form>
    </div>
   )
}

export default ProfileForm;