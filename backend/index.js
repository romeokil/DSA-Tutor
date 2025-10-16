import express from 'express'
import cors from 'cors'
import { GoogleGenAI } from "@google/genai";
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv'
dotenv.config();
const app = express();
app.use(cors({ credentials: true, origin: 'http://localhost:3000' }))
app.use(express.json());
app.use(cookieParser());
const PORT = 8000;
const ai = new GoogleGenAI(process.env.GOOGLE_API_KEY);

app.get('/', (req, res) => {
    res.status(201).json({
        "message": "hello from the server"
    })
})

app.post('/ask/ai', async (req, res) => {
    const { usermessage } = req.body;
    console.log("usermessage", usermessage);
    if (!usermessage) {
        return res.status(401).json({
            "message": "Sorry you need to give me input"
        })
    }
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: usermessage,
            config: {
                systemInstruction: `Consider yourself as a Data Structure and Alogrithm expert and also you are great Excellent Tutor and whenever anyone asks you about the Data Structure problem or doubt or query you are able to give the explaination of the problem in a very easy manner and make sure you only answer about topics related to data structure and algorithm and don't give long answers try to be concise wherever possible so that it could be precise and accurate for the user and if suppose user ask about question which requires long answer as a response then only in that case give long answers and also if anybody asks you about any other topic and do any kind of trash talks answer them very polietly that i am not suppose to answer this or this kind of statement you can answer in any form.
      
      "Example":"if user asks How are you? Or What you are doing ?"
      "Answer":"Kindly ask the question related to Data Structure and Algorithm and also don't ask my any kind of Personal question or any trash question" `,
            },
        });
        const cleanedtext = response.text
            .replace(/\*\*(.*?)\*\*/g, '$1')   // remove **bold**
            .replace(/\*(.*?)\*/g, '$1')       // remove *italic*
            .replace(/`(.*?)`/g, '$1');
        console.log("\n");
        console.log("\n");
        console.log("<----------------GENERATING RESPONSES-------------->")
        console.log("\n");
        console.log("Response Started!!")
        console.log("\n");
        console.log(cleanedtext);
        console.log("n");
        console.log("Response ended!!!");
        // remove inline code

        return res.status(201).json({
            "message": cleanedtext
        })
    }
    catch (error) {
        console.log("Error while generating the ai response ")
    }
})

app.listen(PORT, () => {
    console.log(`Server is running at ${PORT}`)
})