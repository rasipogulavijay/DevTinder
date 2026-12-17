- Create a repository
- Initialize the repository
- node_modules, package.json, package-lock.json
- Install express
- Create a server
- Listen to post 7777
- Write request handlers for /hello, /test
- Install nodemon and update scripts inside package.json
- Difference between Caret and tilde (^ vs ~)
- What are dependencies
- What is the use of "-g" while npm install 

- Initialize git
- .gitingone 
- Create a remote repo on github
- Push all code to remote origin
- Play with routes and route extensions ex. /hello, /, hello/2, /xyz
- Order of routes matter a lot
- Install Postman app and make a workspace/collection > test API call
- Write logic to handle GET, POST, PATCH, DELETE, API calls and test them on Postman
- Explore routing and use of ?, +, (), * in the routes
- Use of regex in routes /a/, /.*fly$/
- Reading the dynamic routes

- Multiple Route Handlers - Play with code
- next()
- next function and errors along with res.send()
- app.use("/route", rH1, rH2, rH3, rH4, rH5);

- What is Middleware? Why we need it?
- How express JS basically handles requests behind the scenes
- Difference app.use and app.all
- Write a dummy auth middleware for admin
- Write a dummy auth middleware for all user routes, except /user/login
- Error handling using app.use("/", (err, req, res, next) => {})

- Create a free cluster on MongoDB official website (Mongo Atlas)
- Install mongoose library
- Connect your application to the Database "connection-url"/devTinder
- Call the connectDB function and connect database before starting application on 3000

- Create a userSchema & user Model
- Create a POST /signup API to add data to database
- Push some documents using API calls from postman
- Error handling using try, catch

- JS Object vs JSON (difference)
- Add the express.json middleware to your app
- Make your signup API dynamic to receive data from the end user
- User.findOne with duplicate email ids, which object returned
- API - GET user by emailId
- API - Feed API - GET /feed -get all the users from the database
- API -GET user by ID
- Explore mongoose Documentation for Model methods
- What are the options in a Model.findOneAndUpdate method, explore more about it
- API - Update the user by emailId

- Explore Schema Type options from the documentation
- add required, unique, lowercase, uppercase, min, minLenght, trim
- Add default
- Create a custom validate function for gender
- Improve DB schema - PUT all the appropriate validations on each field in Schema
- Add timestamps to the userSchema
- Add API level validation on PATCH request & Signup post api
- DATA SANITIZING - Add API validation for each field in Schema
- Install npm validator.js library
- Explore validator library function and use validator funcs for password, email, url
- NEVER TRUST req.body

- Validate data in signup API
- Install bcrypt package
- Create PasswordHash using bcrypt.hash & save the user is encrypted password
- Create login API
- Compare passwords and throw errors if email or password is invalid

- Install cookie-parser package
- Just send a dummy cookie to user
- Install jsonwebtoken library
- In /login API, After email and password validation, create a JWT token and send it to a user in cookie
- Read the cookies inside your profile API ad find the logged in user
- Write separate userAuth Middleware 
- Add the userAuth middleware in profile API and a new sendConnectionRequest API
- Set the expiry of JWT token and cookies to 7 days
- Create userScheme method to getJWT()
- Create userScheme method to comparepassword(passwordInputByUser)