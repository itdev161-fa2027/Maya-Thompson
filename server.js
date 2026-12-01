import express from 'express';
import connectDatabase from './config/db.js';
import { check, validationResult } from 'express-validator';
import User from './models/User.js';
import Post from './models/Post.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import auth from './middleware/auth.js';
//cors is middleware that tells the browser that the API can accept
//requests from other origins
import cors from 'cors';

//Load environment variables
dotenv.config();

//Intialize express application
const app = express();

//Connect to the database
connectDatabase();

//Enable CORS
app.use(cors());

//Configure Middleware
app.use(express.json());


//API endpoints
//GET REQUEST
app.get('/', (req, res) =>
    res.send('http get request sent to root api endpoint')
);

/*
POST api/users
Register user
*/
app.post('/api/users',[
    check('name', 'Please enter your name').not().isEmpty(),
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Please enter a password with 6 or more characters').isLength({min: 6})

    ], async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({errors: errors.array()});
        }

        const { name, email, password } = req.body;

        try {
                // Check if user already exists
                let user = await User.findOne({email: email.toLowerCase()});
                if (user) {
                    return res.status(400).json({
                        errors: [{msg: 'User with this email already exists'}]
                    });
                }
            
                //Create new user instance
                user = new User ({
                    name,
                    email: email.toLowerCase(),
                    password
                });

                //Hash or encodes the password
                const salt = await bcrypt.genSalt(10);
                user.password = await bcrypt.hash(password, salt);

                // Save user to database 
                await user.save();

                //Create JWT payload
                const payload = {
                    user: {
                        id: user.id,
                        name: user.name
                    }
                };

                //Generate JWT token
                jwt.sign (
                    payload,
                    process.env.JWT_SECRET,
                    { expiresIn: '1h' },
                    (err, token) => {
                        if (err) throw err;
                        res.json({
                            msg: 'User registered successfully',
                            token
                        });
                    }
                );
            }
        catch (error){
        console.error(error.message);
        res.status(500).send('Server error');
        }   

    }
);

//POST
//Login user
app.post('/api/auth', [
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Password is required').exists()
    ], async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array()});
        }

        const { email, password } = req.body;

        try {
                //check if user exists
                let user = await User.findOne({email: email.toLowerCase()});
                if (!user) {
                    return res.status(400).json ({
                        errors: [{msg: 'Invalid credentials'}]
                    });
                }

                //verify password
                const isMatch = await bcrypt.compare(password, user.password);
                if(!isMatch) {
                    return res.status(400).json({
                        errors: [{msg: 'Invalid credentials'}]
                    });
                }

                //Create JWT payload
                const payload = {
                    user: {
                        id: user.id,
                        name: user.name
                    }
                };

                //Generate JWT token
                jwt.sign(
                    payload,
                    process.env.JWT_SECRET,
                    { expiresIn: '1h'},
                    (err, token) => {
                        if (err) throw err;
                        res.json ({
                            msg: 'User logged in successfully',
                            token
                        });
                    }
                );

            }
        catch (error) {
            console.error(error.message);
            res.status(500).send('Server error');
        }
    }
);

// Get all posts

//Add the ability to filter by user 
app.get('/api/posts', async (req, res) => {
    try {
        const posts = await Post.find()
        .populate('user', 'name')
        .sort({ createDate: -1});

        res. json(posts);
    }
    catch (error) {
        console.error(error.message);
        res.status(500).send('Server error');
    }
});

//Get single post
app.get('/api/posts/:id', async (req, res) => {
    try {
        const post = await Post.findById(req.params.id).populate('user', 'name');

        if (!post){
            return res.status(404).json({msg: 'Post not found'});
        }
        res.json(post);
    }
    catch (error) {
        console.error(error.message);
        if (error.kind === 'ObjectId') {
            return res.status(404).json({msg: 'Post not found'});
        }
        res.status(500).send('Server error');
    }
});

//Create a post
app.post ('/api/posts', 
    [
        auth,
        check('title', 'Title is required').not().isEmpty(),
        check('body', 'Body is required').not().isEmpty(),
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({errors: errors.array()});
         }

    try {
        const {title, body} = req.body;

        const newPost = new Post({
            user: req.user.id,
            title,
            body,
        });

        const post = await newPost.save();

        //Populate user data before returning
        await post.populate('user', 'name');

        res.json(post);
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server error');
    }
    }
);

//Update a post
app.put('/api/posts/:id',
    [
        auth,
        check('title', 'Title is required').not().isEmpty(),
        check('body', 'Body is required').not().isEmpty(),
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors:errors.array()});
        }
        try {
            const {title, body} = req.body;

            const post = await Post.findById(req.params.id);

            if (!post) {
                return res.status(404).json ({msg: 'Post not found'});
            }

            //check if user owns the post
            if (post.user.toString() !== req.user.id) {
                return res.status(401).json({msg: 'User not authorized'});
            }

            post.title = title;
            post.body = body;

            await post.save();
            await post.populate('user', 'name');

            res.json(post);
        } catch (error) {
            console.error(error.message);
            if (error.kind === 'ObjectId'){
                return res.status(404).json({msg: 'Post not found'});
            }
            res.status(500).send ('Server error');
        }
    }
);

//Delete a post
app.delete('/api/posts/:id', auth, async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({msg: 'Post not found'});
        }

        //check if user owns the post
        if (post.user.toString() !== req.user.id) {
            return res.status(401).json({msg: 'User is not authorized'});
        }

        await Post.findByIdAndDelete(req.params.id);
        res.json({msg: 'Post removed'});
    } catch (error){
            console.error(error.message);
            if (error.kind === 'ObjectId'){
                return res.status(404).json({msg: 'Post not found'});
            }
            res.status(500).send ('Server error');
    }
});

//GET a user's profile
//For some reason in Postman, avatarURL is first and bio is second
app.get('/api/users/:id', async (req, res) => {
    try{
        //look for user by passing in the user id
        //.select('-password') prevents the user's password from appearing in the search
        const profile = await User.findById(req.params.id).select('-password');

        if (!profile){
            return res.status(404).json({msg: 'User not found'});
        }
        res.json(profile);
    }catch (error){
        console.error(error.message);
        if (error.kind === 'ObjectId') {
            return res.status(404).json({msg: 'User not found'});
        }
        res.status(500).send('Server error')
    }
    //if there are no posts from that user that should be handled elsewhere likely in the jsx
});

//PUT, update user's profile (protected)
 app.put('/api/users/:id', 
    [
        auth,
        check('bio', 'Bio is over max character length of 500').isLength({max: 500}),
        check('avatarURL', 'Please include a valid URL').isURL()
    ],
    async (req, res) => {
        //If the check fails, it returns the error with the offender and a msg
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({errors: errors.array()});
         }
    try {
        const {bio, avatarURL} = req.body;

        const profile = await User.findById(req.params.id).select('-password');

        if (!profile){
            return res.status(404).json({msg: 'User not found'});
        }

        //check if user is the owner of the profile by id
        if (profile.id.toString() !== req.user.id){
            return res.status(403).json({msg: 'User not authorized'});
        }
        //400 (Bad Request) seems apropriate for a user validation violation
        // if (bio.length > 500){
        //     return res.status(400).json({msg:'Bio is over max character length of 500'});
        // }
        profile.bio = bio;
        profile.avatarURL = avatarURL;

        
        await profile.save();
        
        res.json(profile);
    }catch (error) {
        console.error(error.message);
        if (error.kind === 'ObjectId') {
            
            return res.status(404).json({msg: 'User not found'});
        }
        res.status(500).send('Server error');
    }

 });

//Connection listener
app.listen(3000, () => console.log ('Express server running on port 3000'));