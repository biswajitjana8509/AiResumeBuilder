
import fs from "fs";
import mongoose from "mongoose";
import Resume from "../models/Resume.js"
//controller for creating a new resume

import imageKit from "../config/imageKit.js";

//POST:/api/resumes/create
export const createResume =async (req,res) => {
    try {
        const userId =req.userId;
        const {title} =req.body;
        //create new resume
        const newResume =await Resume.create({userId,title})

        //return success message
        return res.status(201).json({message:'Resume created successfully',resume:newResume})
    } catch (error) {
        console.error('Resume creation error:', error);
        return res.status(500).json({message:'Internal server error'});
    }
}

//controller for deleting a resume
//DELETE:/api/resumes/delete
export const deleteResume =async (req,res) => {
    try {
        const userId =req.userId;
        const {resumeId} =req.params;
        await Resume.findOneAndDelete({userId,_id:resumeId})

        //return success message
        return res.status(200).json({message:'Resume deleted successfully'})
    } catch (error) {
        console.error('Resume deletion error:', error);
        return res.status(500).json({message:'Internal server error'});
    }
}


//get user resume by id
//GET:/api/resumes/get

export const getResumeById =async (req,res) => {
    try {
        const userId =req.userId;
        const {resumeId} =req.params;
       const resume =await Resume.findOne({userId,_id:resumeId})

       if(!resume){
         return res.status(404).json({message:"Resume not found"});
       }
       
      resume.__v =undefined;
      resume.createdAt =undefined;
      resume.updatedAt=undefined;

        //return success message
        return res.status(200).json({resume})
    } catch (error) {
        console.error('Resume fetch error:', error);
        return res.status(500).json({message:'Internal server error'});
    }
}


//get resume by id public
//GET:/api/resumes/public
export const getPublicResumeById =async (req,res) =>{
    try {
        const {resumeId} =req.params;
        const resume =await Resume.findOne({public:true,_id:resumeId})

         if(!resume){
         return res.status(404).json({message:"Resume not found"});
       }
       //return success message
        return res.status(200).json({resume})
    } catch (error) {
        console.error('Public resume fetch error:', error);
        return res.status(500).json({message:'Internal server error'});
    }
}

// controller for updated resume
// PUT:/api/resumes/update
export const updateResume =async (req,res)=>{
    try {

        const userId =req.userId;
        const {resumeId,resumeData,removeBackground} =req.body;
        const image=req.file;

        console.log('Raw req.body:', req.body);
        console.log('Update request:', { userId, resumeId, resumeData, hasImage: !!image });

        // Validate required fields
        if (!resumeId) {
            return res.status(400).json({message: 'Resume ID is required'});
        }

        // Parse resumeData if it's a string (from FormData)
        let parsedResumeData = resumeData;
        if (typeof resumeData === 'string') {
            try {
                parsedResumeData = JSON.parse(resumeData);
            } catch (error) {
                return res.status(400).json({message: 'Invalid resume data format'});
            }
        }

        if (!parsedResumeData || typeof parsedResumeData !== 'object') {
            return res.status(400).json({message: 'Resume data is required'});
        }

        // Ensure resumeId is a valid ObjectId
        let resumeObjectId;
        try {
            resumeObjectId = new mongoose.Types.ObjectId(resumeId);
        } catch (error) {
            return res.status(400).json({message: 'Invalid resume ID format'});
        }

        // Ensure userId is a valid ObjectId
        let userObjectId;
        try {
            userObjectId = new mongoose.Types.ObjectId(userId);
        } catch (error) {
            return res.status(400).json({message: 'Invalid user ID format'});
        }

        let resumeDataCopy =JSON.parse(JSON.stringify(parsedResumeData));

        if(image){

            const imageBufferData = fs.createReadStream(image.path)

            const response = await imageKit.files.upload({
            file: imageBufferData,
            fileName: 'resume.png',
            folder:'user-resumes',
            transformation:{
                pre:'w-300,h-300,fo-face,z-0.75' +(removeBackground? ',e-bgremove' : "")
            }
});

            // Ensure personal_info exists before setting image
            if (!resumeDataCopy.personal_info) {
                resumeDataCopy.personal_info = {};
            }
            resumeDataCopy.personal_info.image =response.url

        }

        const resume = await Resume.findOneAndUpdate({userId: userObjectId,_id: resumeObjectId}, resumeDataCopy,{new:true})
        console.log('Update result:', resume ? 'Success' : 'Resume not found');
        console.log('Query details:', { userId: userObjectId, resumeId: resumeObjectId, query: {userId: userObjectId, _id: resumeObjectId} });

        if (!resume) {
            return res.status(404).json({message:'Resume not found'});
        }

        return res.status(200).json({message:'saved successfully',resume})
    } catch (error) {
         console.error('Resume update error:', error);
         return res.status(500).json({message:'Internal server error'});
    }
}