Joke Generator Web App

A simple web application that gives you random jokes from the JokeAPI and displays them when you click a button. Built with Node.js, Express, Axios, and EJS.

-Fetches random jokes (single-part or two-part) from an external API.

-Clean, responsive UI with a button to generate new jokes.

-Filters out NSFW, racist, sexist, or explicit content.

** Setup & Installation **
Prerequisites:

-Node.js (v14+)

-npm (comes with Node.js)

Steps:
Clone the repository

bash
git clone https://github.com/your-username/your-repo.git
cd your-repo
Install dependencies

bash
npm install
Start the server

bash
nodemon index.js  # For development (auto-restarts on changes)
OR

bash
node index.js     # For production
Open in browser
Visit http://localhost:3000 to see the app in action!

Technologies Used:
*Backend: Node.js + Express

*Frontend: HTML/CSS + EJS (for templating)

*HTTP Requests: Axios

*API: JokeAPI

The app handles both single-part (joke) and two-part (setup + delivery) jokes.

If the API fails, it shows a user-friendly error message.

