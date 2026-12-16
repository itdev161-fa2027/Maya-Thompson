# Final Project Plan

## Milestone 1: Plan

Path: [A]

### Enhancement: [User Profiles]

What the user will see: Logged in users will see a clickable link to their profile in the header. Anyone, visitors or logged in users, will see a link to the author's profile when viewing a post. Anyone can view a user's profile.
Back-end changes: Edit user model, add routes for user pages, and validation of the bio and avatar URL.
Front-end changes: Edit header for logged in users, PostCard and PostDetail will have a clickable link to the author's page, adding the profile page.
New packages: None.
What I will test:

- User can edit their own profile and the information will update else where.
- It isn't possible to edit someone else's profile.
- Profiles are visible to all.
- Editing the URL will not allow for editing of someone else's profile.

### Task List

1. [Editing of user schema, routes, validation and checking that the profile creating, editing, and viewing works through Postman.] - [22-28]
2. [Creation of profile pages, adding links to the current front-end that links to the new pages, and working on css] - [29-5]
3. [Further testing and tweaking of both the back-end and front-end until I'm satisfied] - [6-14]

### Questions or Risks

I'm a bit worried about attempting to implement what we've learned in these activities over the semster into my own project. To overcome this, I will be sure to give myself time and do any further reading to assure my understand of a concept before and after adding to my project aswell as continous testing.


## Milestone 2: Progress

Task status:

1. [Back-End Editing] - [In Progress]
2. [Front-End Editing] - [In Progress]

What works now: [Update UserSchema and server.js, the UserSchema now supports the avatarURL and bio while server.js allows to get a profile by id and updating of a profile if the user owns that profile. Update Profile Page, this update is a bit more sporatic due to me forgetting to commit things seperately but the UserProfile page is what every instance of an author's name links to and it has css. EditProfile also exists but is a placeholder for the most part.]
Changes to the plan: [None]
Problems: [Issues that I've run into really have mostly been just attempting to adapt existing code to work with the User model compared to the Post model. ]
Remaining work: [I still need to finish the EditProfile page and make the route protected so that only the only can edit that, I also need to add the search posts by user, besides that I also need to finish the css]


## Final: Test Results

- [User can edit their own profile and the information will update else where.] - [pass]
- [It isn't possible to edit someone else's profile.] - [pass]
- [Profiles are visible to all.] - [pass]
- [Editing the URL will not allow for editing of someone else's profile.] - [pass]

Known issues: [The entirety of the PostCard component links to PostDetails and with the addition of the link to the author's profile a hydration error occurs, a <a> element cannot contain a nested <a>, in the console. This doesn't affect the ability to use the links but the error shows up in both the Home page and UserProfile page.]


## AI Usage
[N/A]

