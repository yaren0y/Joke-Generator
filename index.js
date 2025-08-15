import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

const app=express();
const port=3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req,res)=>{
   res.render("index.ejs", { joke: "Click and see the jokes..."});
});

app.post("/submit", async(req,res) =>{
    try{
        const result=await axios.get("https://v2.jokeapi.dev/joke/Any?format=json&blacklistFlags=nsfw,racist,sexist,explicit"); //I used axios to send HTTP requests to JokeAPI.
       let jokeText;
       if(result.data.type==="single"){
        jokeText=result.data.joke; // for the jokes without an answer.
       }else{
        jokeText=`${result.data.setup} ${result.data.delivery}`; // for the jokes with question and answer.
       }
       res.render("index.ejs", {
        joke: jokeText,
       })
    }catch(error){
        console.log(error.response.data);
        res.status(500);
    }
});
app.listen(port,()=>{
    console.log(`Server running on port ${port}.`)
});

