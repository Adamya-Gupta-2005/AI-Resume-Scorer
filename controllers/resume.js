const resumeModel = require('../models/resume');
const multer = require('multer');
const pdfParse = require("pdf-parse");
const path = require("path");
const { CohereClient } = require('cohere-ai');

const cohere = new CohereClient({
    token: "vl7fT4iIuWXG9E0BjZ1Ygut1cpw6jZNmvVepGn0Z"
})


exports.addResume = async (req, res) => {
    try {
        const { job_desc, user } = req.body;

        const pdfBuffer = req.file.buffer || null;
        const pdfPath = req.file.path;
        const fs = require('fs');

        const dataBuffer = fs.readFileSync(pdfPath);
        const pdfData = await pdfParse(dataBuffer);

        const prompt = `
            You are a resume screening assistant.
            Compare the following resume text with the provided Job Description (JD)
            and give a match score (0-100) and feedback.

            Resume:
            ${pdfData.text}

            Job Description:
            ${job_desc}

            Return the score and a brief explanation in this format:
            Score: XX
            Reason: .....
            `;

        const response = await cohere.chat({
            model: "command-a-03-2025",
            message: prompt,
            temperature: 0.7
        });

        let result = response.text;

        const match = result.match(/Score:\s*(\d+)/);
        const score = match ? parseInt(match[1], 10) : null;

        const reasonMatch = result.match(/Reason:\s*([\s\S]*)/)
        const reason = reasonMatch ? reasonMatch[1].trim() : null;

        const newResume = new resumeModel({
            user,
            resume_name: req.file.originalname,
            job_desc,
            score,
            feedback: reason
        });

        await newResume.save();

        fs.unlinkSync(pdfPath);

        res.status(200).json({ message: "Your analysis are ready", data: newResume });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Server error', message: error.message });
    }
}

exports.getAllResumeForUser = async (req,res) => {
    try {
        const { user } = req.params;
        let resume = await resumeModel.find({user:user}).sort({createdAt: -1});
        return res.status(200).json({message:'Your previous History', resumes: resume});
    } catch (error) {
        return res.status(500).json({error:"Server Error", message: error.message});
    }
}

exports.getAllResumeForAdmin = async (req,res) => {
    try {
        let resume = await resumeModel.find({}).sort({createdAt: -1}).populate(user);
        return res.status(200).json({message:'Fetched all resumes', resumes: resume});
    } catch (error) {
        return res.status(500).json({error:"Server Error", message: error.message});
    }
}