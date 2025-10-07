const express = require("express")
const router = express.Router()

//import model
const {Student} = require('../models')

router.post('/students', async(req,res) => {
  try{
    //add new cost
    const student = req.body
    await Student.create(student)
    res.status(200).send({
        message:"Successfully created"
    })

 }catch(error){
    res.status(500).send({
        message: "An error occured during adding new student",
        error
    })
    console.log(Student)
 }
})

router.get('/:id', async(req,res) => {
    try{
        const ListOfStudents = await Student.findAll();
        res.status(200).json(ListOfStudents)
    }catch(error) {
        res.status(500).send({
            message: "an error occured while retrieving the data for student",
            error
        })
    }
})



module.exports = router;