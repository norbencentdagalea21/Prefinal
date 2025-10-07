const express = require("express")
const router = express.Router()

//import model
const {Enrollment,Student,Course} = require('../models')
const Enrollment = require("../models/Enrollment")

router.post('/enrollments', async(req,res) => {
  try{
    //add new cost
    const enrollment = req.body
    await Enrollment.create(enrollment)
    res.status(200).send({
        message:"Successfully created"
    })

 }catch(error){
    res.status(500).send({
        message: "An error occured during adding new enrollment",
        error
    })
 }
})
router.get("/student/:id", async(req, res) =>{
    const StudentId = req.params.id
    try{
    const StudentList = await Student.findAll({where: {EnrollmentId: StudentId} })
    res.status(200).json(StudentList)
    } catch(error){
        res.status.send({
            message: "error while retrieving CourseList under the enrollment"
        })
    }
})
router.get('/course/:id', async(req,res) => {         
    const CourseId = req.body                                                                                                                                                                                                                                                                                           
    try{
        const Courselist = await Course.findAll({
            attributes:["enrollment_date", " status"],
            include:[
                {
                 model: Course,        
                }
                    ], where: (CourseId = CourseId)
        }); res.status(200).json(Courselist)
    } catch(error) {
        res.status(500).send({
            message: "an error occured while retrieving the data for enrollment",
            error
        })
    }
})

router.put('/:id', async(req,res) => {
try{
    //get id
    const id = req.params.id;
    const {enrollment_date, status } = req.body
    await Pig.update(
        {

            enrollment_date: enrollment_date,
            status: status,
        },
        {where: {id: id}},
    )
 res.status(200).send({
    message: "succesfully updated"
 })
}catch(error){
    res.status(500).send({
        message: "An error occured during updating new enrollment",
        error
    })
 }
})

router.delete("/:id", async(req,res) =>{
    try{
        const id = req.params.id
        const deleteEnroll = await Enrollment.destroy({
            where: {id:id},
        })
        res.status(200).send({
            message: "Delete Successfully",
            Enrollment: deleteEnroll,
        })
    }catch(error){
        res.status(500).send({
            message: "An error occured while deleting data in enrollment",
            error,
        })


    }
})

module.exports = router;