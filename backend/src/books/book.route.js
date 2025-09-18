const express = require('express')
const Book = require('./book.model');
const { postABook, getAllBooks, getSingleBook, UpdateBook, deleteABook } = require('./book.controller');
const verifyAdminToken = require('../middleware/verifyAdminToken');
const router = express.Router();




// post = when submitiing something from frontend to db

// get = when getting something back from db

// put/patch = when edit or update data

// delete = when deleting something 

// post a book
router.post('/create-book', verifyAdminToken, postABook)

// get all books
router.get("/", getAllBooks)

// single book endpoint
router.get("/:id", getSingleBook)

// update a book endpoint
router.put("/edit/:id", verifyAdminToken, UpdateBook)

router.delete("/:id", verifyAdminToken, deleteABook)






module.exports = router