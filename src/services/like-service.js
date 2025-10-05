const LikeRepository = require('../repository/like-repository.js');
const TweetRepository = require('../repository/tweet-repository.js');
class LikeService {
    constructor(){
        this.likeRepository = new LikeRepository();
        this.tweetRepository = new TweetRepository();
    }

    async toggleLike(modelId,modelType,userId) { ////api/like/toggle?id={tweet/comment?id={}} ? modelType = Tweet/comment?userId
        if(modelType==='Tweet') {
            const likeable = await this.tweetRepository.getTweet(modelId);
        } else if(modelType === 'Comment') {

        }else{
            console.log("wrong modeType");
        }
        const exists = await this.likeRepository.findByUserAndLikeable({
            user: userId,
            onModel: modelType,
            likeable: modelId
        })
        console.log(exists);
        let isAdded;
        if(exists){
            likeable.likes.pull(exists.id);
            await likeable.save();
            await this.likeRepository.destroy(exists.id);
            isAdded = false;
        }else{
            const newLike = await this.likeRepository.findByUserAndLikeable({
                user: userId,
                onModel: modelType,
                likeable:modelId
            })
            likeable.likes.push(newLike);
            await likeable.save();
            isAdded = true;
        }

        return isAdded;

    }
}

    module.exports = LikeService;