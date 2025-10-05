const  mongoose = require('mongoose');

const tweetSchema = new mongoose.Schema({
    content :{
        type:String,
        required: true
    },
    likes:[ 
        {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Like'
    }
],
    NoOfRetweets: {
        type: Number
    },
    comments: [ 
        {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Like'
    }
] 
});

const Tweet = mongoose.model('Tweet',tweetSchema);

module.exports = Tweet;