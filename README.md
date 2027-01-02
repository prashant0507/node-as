# node-as
- node api, 
- swagger, 
- redis, 
- mongo

# project setup
- step1: npm init
- step2: npm i express (node_modules and package-lock.json file will create)
- step3: npm i -g nodemon (auto refresh)
- step4: npm i mongoose
- step5: npm i validator
- step6: npm i bcrypt
- npm i cookie-parser (https://www.npmjs.com/package/cookie-parser - To read cookies)
- npm i jsonwebtoken (https://www.npmjs.com/package/jsonwebtoken)
- npm i swagger-jsdoc (https://www.npmjs.com/package/swagger-jsdoc)
- npm i swagger-ui-express (https://www.npmjs.com/package/swagger-ui-express)
- Check redis setup

# redis setup
- Redis server Setup  
    - brew install redis (install redis server and cli tools, need to run once)
    - brew services start redis (start redis, Need to run Once, it starts again when you log in to your Mac)
    - redis-cli ping (check redis server is up it will return pong, Only when you want to check that Redis is running)
    - brew services stop redis (to stop redis)
    - port is 6379
- Redis client setup  
    - npm i redis (https://www.npmjs.com/package/redis)

# info
- ^ carrot > ^4.19.2 (major.minor.patch)
    - ^: Auto update on 4.X.X (auto update on minor and patch version). to know exact version check package.lock.json file
    - If there is no sign before version it will not auto update
    - ~: TODO PLEASE FIND THE DETAIL

- patch: small changes, bugfix
- minor: minor feature updates and will support backward compatibility
- major: Major change, It can break your existing repo

# commits
- COMMIT#1
    - Create a repository <br/>
    - Initialize the repository <br/>
    - node_modules, package.json, package-lock.json <br/>
    - Install express <br/>
    - Create a server <br/>
    - Listen to port 7777 <br/>
    - Write request handlers for /test , / <br/>
    - Install nodemon and update scripts inside package.json <br/>
    - What are dependencies <br/>
    - What is the use of "-g" while npm install <br/>
    - Difference between caret and tilde ( ^ vs ~ ) <br/>
    - Add CLAUDE.md <br/>

- COMMIT#2
    - Familier with postman <br/>
    - explore GET/POST/DELETE <br/>
    - http://localhost:3000/user?userId=101&city=gwalior (query ?userId=101&city=gwalior) <br/>
    - http://localhost:3000/user/1 (params /1 ) <br/>
    - Read req.query <br/>
    - Read req.params <br/>
    - app.get("/user", (req, res) => {}) <br/>
    - app.get("/user/:userID", (req,res) => {}) <br/>
    - app.post("/user", (req, res) => {}) <br/>
    - app.delete("/user", (req, res) => {}) <br/>
    - order matter in route
    - wildcard route always should be in end ("/", (re, res) => {})

- COMMIT#3 - (Route hanler and next)
    - This is Route > "/user"
    - This is Route Handler > (req, res) => { res.send("Data saved") })
    - (req, res, next) : next will call to next route handler
    - Can have multiple route handler

- COMMIT#4 - (Middleware)    
    - Middleware
    - Why Middleware: exa, we have to check is user authenticate so we check logic in middleware instead of each route
    - Middleware for admin
    - Middleware for user
    - How to apply middleware for all admin routes
    - How to apply middleware for specific routes /user

- COMMIT#5 - (Error Handling)    
    - Error Handling
    - Always use try/catch
    - Error handling using app.use
    - wildcard error route always should be in end

- COMMIT#6 - (Initialize the DB, Create User Schema, Connection of DB)    
    - Go to mongo db website
    - create free M0 cluster
    - Create a user
    - Get the connection string
    - install mongodb compass 
    - Create DB and collection in compass
    - Single cluster can have multiple database
    - install mongoose library
    - make database connection with app
    - call the connectDB function and connect to DB before starting app
    - Create UserSchema and user model
    - don't touch auto created field like _id and __v
    - Create POST /signup

- COMMIT#7 - (dynamic payload)    
    - app.use(express.json()) is required to read req.body otherwise will give undefined
    - Make your signup api dynamic to rcv data from postman

- COMMIT#8 - (explore DELETE/PATCH/GET and some model of mongoose)     
    - Read patch vs put
    - Model.find({}) // all data
    - Model.find({emailId: userEmail}) // specific condition data, return array
    - Model.findOne({emailId: userEmail}) // return single doc instead of array
    - Model.findByIdAndDelete(req.body.userId)
    - Model.findByIdAndUpdate({_id: req.body.userId}, req.body)
    - Model.findOneAndUpdate({emailId: req.body.emailId}, data)
    - Model.findByIdAndUpdate({_id: userId}, data, {returnDocument: 'before'}); // return doc before updated
    - Model.findByIdAndUpdate({_id: userId}, data, {returnDocument: 'after'}); // return doc after update
       
- COMMIT#9 - (explore DB Schema, validation)
    - add validation without library like gender
    - default option
    - required
    - validation gender
    - timestamp
    - runValidators: true : run validation on existing record
    - improve DB schema
    - install validator library - https://www.npmjs.com/package/validator
    - explore validator library

- COMMIT#10 - (Encrypt password)
    - https://www.npmjs.com/package/bcrypt for password
    - validation for /signup
    - await bcrypt.hash(password, 10); // during signup
    - await bcrypt.compare(password, user.password) // during login or reset
    - implement validation.js
    - add /login api

- COMMIT#11 - (JWT/cookies)    
    - whenever login happen, server create token and attach in the cookies and send back 
    - Now cookies will be stored by the browser
    - any request which is coming up next that cookie will be send along
    - We will validate once again and will perform the task 
    - https://www.jwt.io/
    - jwt contain three part (first part is header, second part is payload and third part is signature)
    - https://www.npmjs.com/package/jsonwebtoken
    - set cookie and get cookie
    - in login API create jwt token
    - read cookies inside profile
    - app.use(cookieParser())

- COMMIT#12 - (Auth middleware, expired Token and Cookies, Apply middleware on profile) 
    - Create auth middleware
    - Update /profile api
    - Create /sendConnectionRequest
    - Add expire time in token
    - Add expire time in cookies
    - Add auth middleware

- COMMIT#13 - (moongose schema method)
    - Never use Arrow function for schema method
    - Create userSchema method for getJWT()
    - Create userSchema method for compare(passwordInputByUser, hashPassword)
    - Update /login api

- COMMIT#14 - (api and express router)    
    - Group multiple routes under respective router 
    - Seprate the API under routes folder
    - import these routes under app.js

- COMMIT#15 - (/logout, /profile/edit, res.json)    
    - /logout API
    - /profile/edit
    - Use res.json instead of res.send()
    - IMPORTANT - Make you validate all data in every POST and PATCH APIs

- COMMIT#16 - (/connectionRequest, add validation by enum, use schema.pre)
    - New model for connectionRequest
    - Add validation by enum on gender under user model and remove custom validation
    - schema.pre => https://mongoosejs.com/docs/middleware.html#pre
    - add some more validation (sender and receiver can not same, if person A send request to B, B can not send the request to A)
    - $or in mongo

- COMMIT#17 - (compoundIndex)
    - We are using many times Model.findOne({emailId: emailId}) for get the records so we can use index on this field   
    - mongoDB automatically create index for unique: true, field   
    - manual way index: true
    - Exa. of compoundIndex =>  schema.index({firstName: 1, lastName: 1}) // 1 = ASC, -1 = DSC
    - Not apply index for all field
    - https://mongoosejs.com/docs/production/indexes.html

- COMMIT#18 - (review api)    
    - Implement /request/review/:status/:requestId

- COMMIT#19 - (/user/requests/received)
    - Implement => /user/requests/received  

- COMMIT#20 - (relation b/w two collection using ref, populate)
    - Relation b/w of two collection (connectionRequestSchema and userSchema)
    - ref: "User" // Reference to the user collection
    - Modification in /user/requests/received to fetch firstName and lastName using Ref feature
    - Implement populate and ref

- COMMIT#21 - (Implement ref/populate on both toUserId and fromUserId, create /user/connections)    
    - List all connection API /user/connections
    - Implement ref/populate on toUserId also
    - In this api get data from both kind of ref/populate toUserId and fromUserId

- COMMIT#22 - (Implement Swagger)    
    - Created swagger.md 
    - Updated CLAUDE.md
    - https://www.npmjs.com/package/swagger-jsdoc
    - https://www.npmjs.com/package/swagger-ui-express
    - components (swagger.js): 
        - the container for definitions you want to reuse across APIs. It's a fixed keyword from the OpenAPI standard, so you can't rename it.
    - securitySchemes (swagger.js):
        - It tells Swagger how your API knows who is logged in: through a cookie named token.
        - apiKey is just OpenAPI's category name. You don't need an actual API key; here the value is your JWT
    - schemas (swagger.js):
        - schemas holds named descriptions of your data objects: which fields they have and what type each one is.
        - Your swagger.js has two, User and ConnectionRequest.
        - You can ref (inside yaml file) this schema from yaml file ($ref: "#/components/schemas/User")
    - apis (swagger.js):
        - absolute path, so it works from whichever folder you start node in   
        - apis: [path.join(__dirname, "../docs/*.yaml")] 
        - under doc file we will create yaml file respect to every routes file (routes/auth.js > docs/auth.yaml)
        - We created all yaml file manually. and AI also suggested manual is the correct approach
    - url for swagger - http://localhost:3000/api-docs/#/

- COMMIT#23 - (Redis - part 1)
    - Setup for redis server
    - Setup for redis client
    - Create config file for redis
    - Add in app.js

- COMMIT#24 - (Fixed api known issue)
    - Fixed in routes/request.js api    
    - Fixed in routes/user.js api
    - Fixed both issue as per swagger.md

- COMMIT#25 - (Redis cache common function setup - part 2)    
    - Create common Get, Set, Delete method
    - Set 5 min expired
    - We can use these common method for all of the places 

