# Diet FAQ Chatbot — Healthiclick Assignment

A full-stack diet-related FAQ chatbot built as part of the Healthiclick Frontend Developer Internship — Round 2 Assignment.
Users can log in using Google, ask diet questions, and get AI-powered answers referencing a FAQ database.

⸻
## Features

	1. Google Authentication
		•	Secure Google Login using Firebase Auth
		•	Redirects users to chat screen after login
		•	Displays user profile photo + name inside the chat UI

	2. Chatbot Interface
		•	Clean, modern, mobile-responsive UI using TailwindCSS
		•	User & Bot message bubbles
		•	Auto-scrolling chat window
		•	“Bot is typing…” indicator
		•	Prevents sending messages while the bot is responding

	3. LLM Integration
		•	Backend uses Google Gemini 2.5 Flash
		•	Finds the closest matching FAQ using similarity scoring
		•	Feeds FAQ as context to the LLM
		•	Response includes:
		```
			Answer text
			(Ref: Question #X)
		```
	4. Database
	•	MongoDB with 50 diet FAQ questions & answers
	•	/faqs endpoint to fetch all FAQs
	•	/query endpoint to process user queries

	5. Deployment
		•	Frontend: Vercel
		•	Backend: Render
		•	CORS + Firebase Admin configured for secure communication
##  Live Demo Links

	Frontend (Vercel)

	🔗 https://healthiclick-assign.vercel.app/

	Backend (Render)

	🔗 https://healthiclick-assign.onrender.com/

## 🧠 Tech Stack

	Frontend
		•	React + Vite
		•	TailwindCSS
		•	Firebase Auth
		•	Context API
		•	Axios

	Backend
		•	Node.js + Express
		•	MongoDB + Mongoose
		•	Firebase Admin SDK
		•	Google Gemini API
		•	Dotenv

## 🔧 Setup Instructions
	 Clone Repository
		```
			git clone https://github.com/Suyalvivek/Healthiclick-Assign
			cd Healthclick-Assign
		```
🖥️ Backend Setup
	1. Install dependencies
		```
			cd backend
			npm install
		```
	2. Create .env
		```
			PORT=7777
			MONGO_URI=your_mongodb_url
			GEMINI_API_KEY=your_gemini_key
			GOOGLE_SERVICE_ACCOUNT_KEY=your_firebase_admin_json_string
		```
	3. Run Backend
		```
			npm run dev
		```
💻 Frontend Setup
	1. Install dependencies
		```
			cd frontend
			npm install
		```
	2. Create .env
		```
			VITE_API_URL=https://healthiclick-assign.onrender.com
			VITE_FIREBASE_API_KEY=xxxx
			VITE_FIREBASE_AUTH_DOMAIN=xxxx
		```
	3. Run Frontend
		```
			npm run dev
		```
## 🔗 API Routes
	GET /faqs
		Returns all diet FAQs.
	POST /query 
		Request body:
		```
			{
  			"question": "How many calories should I eat?"
			}
		```
		Response:
		```
			{
  			"answer": "Most adults need 1600–2500 calories depending on age and activity. (Ref: Question #3)"
			}
		```
