const Hashtag = require('../models/hashtag.js');
const CrudRepositoy = require('./crud-repository.js')
    class HashtagRepository extends CrudRepositoy{

        constructor(){
            super(Hashtag);
        }


        async bulkCreate(data) {
            try{
                const tags = await Hashtag.insertMany(data);
                return tags;
            }catch(error){
                console.log(error);
                throw error;
            }
        }

        async findByName(text){
            try{
             const hashtag =    await Hashtag.find({
                text:text
             });
             return hashtag;
            }catch(error) {
                console.log(error);
                throw error;
            }
        }

        async getHashtag(id){
            try{
             const hashtag =    await Hashtag.findById(id);
             return hashtag;
            }catch(error) {
                console.log(error);
                throw error;
            }
        }

        async deleteHashtag(data){
            try{
             const hashtag =    await Hashtag.deleteOne(data);
             return hashtag;
            }catch(error) {
                console.log(error);
                throw error;
            }
        }

    }



    module.exports = HashtagRepository;