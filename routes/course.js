const express = require("express")
const router = express.Router()

//import model
const {Course} = require('../models')

router.post('/courses', async(req,res) => {
  try{
    //add new cost
    const course = req.body
    await Course.create(course)
    res.status(200).send({
        message:"Successfully created"
    })

 }catch(error){
    res.status(500).send({
        message: "An error occured during adding new course",
        error
    })
 }
})

router.get('/courses', async(req,res) => {
    try{
        const ListOfcourse = await Course.findAll();
        res.status(200).json(ListOfcourse)
    }catch(error) {
        res.status(500).send({
            message: "an error occured while retrieving the data for course",
            error
        })
    }
})



module.exports = router;