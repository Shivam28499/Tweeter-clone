const express = require('express');
const connect = require('./config/databse.js');
const router = require('./routes');
const TweetRepository = require('./repository/tweet-repository.js');
const bodyParser = require('body-parser');
const passport = require('passport');
const { passportAuth } = require('./middlewares/jwt-middleware.js');
const app = express();

//middlewares
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));

app.use(passport.initialize());
passportAuth(passport);

app.use('/api',router);

app.listen(3000, async ()=>{
 console.log("PORT NUMBER", 3000);

 connect();

 console.log("Mongo DB connected");

    //  Tweet.create({
    //     content :"This is my first tweet",
    //     likes:25,
    //     NoOfRetweets: 5,
    //     comment: "This is my first comment"
    // })

    // Hashtag.create({
    //     text: "travel",
    //     tweets: ['68132a9ae46fb085b5f0ee62']
    // })


});