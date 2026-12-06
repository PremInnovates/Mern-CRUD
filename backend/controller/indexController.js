import Course from "../model/indexModel.js"

const addCourse =async(req,res)=>{
    try{
        const course=await Course.create(req.body);
        res.status(200).json(course)
    }catch(error){
        res.status(500).json({message:error.message})
    }
}


const getCourses = async(req,res)=>{
    try{
        const courses = await Course.find()
        res.status(200).json(courses)
    }
    catch(error){
        res.status(500).json({message:error.message})
    }
};


const getCourseById = async(req,res)=>{
    try{
        const course = await Course.findById(req.params.id)
        res.status(200).json(course)
    }
    catch(error){
        res.status(500).json({message:error.message})
    }
}



const updateCourse =async(req,res)=>{
    try{
        const course = await Course.findByIdAndUpdate(req.params.id,req.body,{new:true,runvalidator:true})
        res.status(200).json(course)
    }
    catch(error){
        res.status(500).json({message:error.message})
    }
}


const deleteCourse =async(req,res)=>{
    try{
        const course = await Course.findByIdAndDelete(req.params.id)
        res.status(200).json(course)
    }
    catch(error){
        res.status(500).json({message:error.message})
    }
};

export {addCourse,getCourses,getCourseById,updateCourse,deleteCourse}