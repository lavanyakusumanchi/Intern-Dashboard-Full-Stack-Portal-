
# 🌐 Intern Dashboard – Full Stack Portal

A simple full stack **Intern Portal** built using **React (Frontend)** and **Node.js + Express (Backend)**. This project is part of Round 1 Task for Internship evaluation. It includes a login page, intern dashboard, referral system, rewards section, and a leaderboard.

---

## 🚀 Features

✅ Dummy login/signup page  
✅ Intern dashboard displaying:
- Intern name  
- Referral code (static e.g., yourname2025)  
- Total donations raised  
- Rewards section (static)  

✅ Leaderboard (static/dynamic dummy data)  
✅ REST API to serve backend data  

---

## 🛠️ Tech Stack

| Layer       | Technology          |
|------------|----------------------|
| Frontend   | React.js, HTML/CSS   |
| Backend    | Node.js, Express     |
| Database   | MongoDB *(optional)* |
| Styling    | Basic CSS            |

---

## 📂 Folder Structure

intern-dashboard/
├── client/ # React frontend
│ └── src/
│ ├── App.js
│ ├── Login.js
│ ├── Dashboard.js
│ └── Leaderboard.js
├── server/ # Node backend
│ ├── routes/
│ ├── config/
│ └── index.js


---

## 📦 Installation

### 🔹 Prerequisites
- Node.js & npm
- (Optional) MongoDB installed locally

---

### 🔹 Backend Setup

```bash
cd server
npm install
node index.js

Frontend Setup
cd client
npm install
npm start



🧪 API Endpoints
Method	Route	Description
GET	/api/user	Returns intern details
GET	/api/leaderboard	Returns top interns



![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)
![alt text](image-3.png)![alt text](image-4.png)