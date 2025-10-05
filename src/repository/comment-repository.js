const CrudRepositoy = require('./crud-repository.js');
const Comment = require('../models/comment.js');
class CommentRepository extends CrudRepositoy {
    constructor(){
        super(Comment);
    }
}

module.exports = CommentRepository;