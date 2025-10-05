const CrudRepositoy = require('./crud-repository.js');
const Like = require('../models/like.js');
class LikeRepository extends CrudRepositoy{
    constructor() {
        super(Like);
    }

    async findByUserAndLikeable(data){
        try{
            const like = await Like.findOne(data);
        }catch(error) {

        }
    }
}
 
module.exports = LikeRepository;