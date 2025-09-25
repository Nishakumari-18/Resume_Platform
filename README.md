# Resume Builder Platform  

Full-stack demo project for the **Full Stack Developer **.  

## 🔧 Tech Stack  
- Frontend: React + TailwindCSS  
- Backend: FastAPI (Python)  
- Database: Redis  
- Authentication: JWT  

## ✨ Features (MVP)  
- User signup/login (JWT authentication)  
- Resume builder form (personal, education, experience, skills)  
- Save, edit, and delete multiple resume versions  
- Download resume as PDF  
- Dashboard to manage resumes  

## 🔑 Demo Login  
- Email: hire-me@anshumat.org  
- Password: HireMe@2025!  

## 📌 API Endpoints  
- `POST /auth/signup` → Register  
- `POST /auth/login` → Login & return token  
- `GET /auth/me` → Get user profile  
- `POST /resume` → Create resume  
- `GET /resume` → Fetch resumes  
- `PUT /resume/{id}` → Update resume  
- `DELETE /resume/{id}` → Delete resume  

## ⚙️ Setup Instructions  

```bash
# Clone repo
git clone https://github.com/your-username/resume-builder.git
cd resume-builder

# Backend
cd backend
pip install -r requirements.txt
uvicorn main:app --reload

# Frontend
cd frontend
npm install
npm start
yaml
Copy code
