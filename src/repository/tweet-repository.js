const Tweet = require('../models/tweet.js');
const CrudRepositoy = require('./crud-repository.js');
    class TweetRepository extends CrudRepositoy{

        constructor(){
            super(Tweet);
        }

        async create(data){
            try{
             const tweet =    await Tweet.create(data);
             return tweet;
            }catch(error) {
                console.log("error",error);
                throw error;
            }
        }

        async getAllTweets(){
            try{
             const tweets =    await Tweet.find({});
             return tweets;
            }catch(error) {
                console.log(error);
                throw error;
            }
        }

        async getTweet(id){
            try{
             const tweets =    await Tweet.findById(id);
             return tweets;
            }catch(error) {
                console.log(error);
                throw error;
            }
        }

        async deleteTweet(data){
            try{
             const tweets =    await Tweet.deleteOne(data);
             return tweets;
            }catch(error) {
                console.log(error);
                throw error;
            }
        }

    }



    module.exports = TweetRepository;