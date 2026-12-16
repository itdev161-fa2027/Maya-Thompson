# Maya-Thompson

## Final Project Enhancement

### Enhancements Implemented

- [User Profiles]

### Video Demonstration

[https://youtu.be/1_6psEksb7g]

### Features Added

- [User now has a user profile that can be accesed by clicking their name in the header]
- [User can edit profile by adding an avatar or and bio, both are optional]
- [User can view other profiles from other users]
- [Other user profiles are accessed by clicking their name on their posts]
- [When viewing profiles, users can see all posts made by the profile owner]

### Technical Implementation

- [Changed Server.js, api.js, User.js, PostCard.jsx, and PostDetails.jsx. Created UserProfile.jsx, EditProfile.jsx, ProfileForm.jsx and Avatar.jsx. The css of all the applicable files were also changed or created. ]
- [Express, react, react-router-dom ]
- [The main challenge was getting the filtering posts to work which I reached out to my professor for help with. Most other issues I ran into was due to switching over to using the User model instead of posts but I overcame most of my problems by going back to previous assignments and rereading instruction for how things were implemnted]

### New Dependencies

- [N/A]

### Setup Instructions

1. Install the back-end dependencies in the project root: `npm install`
2. Install the front-end dependencies: `cd client`, then `npm install`
3. Create a `.env` file in the project root with `MONGO_URI`, `JWT_SECRET`
4. Start the back end in the project root: `npm run server`
5. Start the front end in a second terminal: `cd client`, then `npm run dev`
