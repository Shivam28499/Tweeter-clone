const TweetRepository = require('../repository/tweet-repository.js');
const HashtagRepository = require('../repository/hashtag-repository.js');

class TweetService {
    constructor(){
        this.tweetRepository = new TweetRepository();
        this.hashtagRepository = new HashtagRepository();
    }

    async create (data) {

        const content = data.content;
        const tags = content.match((/#+[a-zA-Z0-9(_)]+/g)).
        map((tag) => tag.substring(1).toLowerCase());
        //storing the tweet
        const tweet = await this.tweetRepository.create(data);

        //storing the hashtags ---
        const alreadyPresentTags = await this.hashtagRepository.findByName(tags);
        let textOfTags = alreadyPresentTags.map(tags => tags.text);
        const  newTags = tags.filter(tag => !textOfTags.includes(tag));
        newTags = newTags.map( tag => {
            return {
                text :tag,
                tweets: [tweet.id]
            }
        })
        await this.hashtagRepository.bulkCreate(newTags);
        alreadyPresentTags.forEach((tag) => {
            tag.tweets.push(tweet.id);
            tag.save();
        });
        return tweet;
    }

    async getTweet(tweetId){
        const tweet = await this.tweetRepository.getTweet(tweetId);
        return tweet;
    }

}

module.exports = TweetService;