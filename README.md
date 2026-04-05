# MotionForge

### **AI-Powered Mathematical Animation Engine**


MotionForge is a professional-grade platform that transforms natural language prompts into stunning, high-fidelity mathematical and technical animations. By leveraging the **Manim Community Engine** and **Google Gemini AI**, it allows educators, researchers, and content creators to visualize concepts through simple descriptions.

---

## Key Features

- **Natural Language to Animation:** Describe your scene in plain English and let AI generate the Python code.
- **High-Fidelity Rendering:** Powered by [Manim](https://www.manim.community/), the engine behind 3Blue1Brown's visuals.
- **Interactive Dashboard:** Manage your animation library, preview results, and re-generate scenes.
- **Glassmorphic UI:** A modern, sleek interface built for a premium user experience.
- **Automatic Optimization:** Refines AI-generated scripts to ensure compatibility and visual excellence.

## 📸 Screen Gallery

| Landing Page | Features & Workflow |
| :---: | :---: |
| ![Home](assets/home.png) | ![Workflow](assets/workflow.png) |
| **Animation Library** | **AI Generation Lab** |
| ![Library](assets/library.png) | ![Create](assets/create.png) |

## Tech Stack

### Frontend
- **Framework:** React 18 with Vite
- **Styling:** Vanilla CSS + Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React

### Backend
- **Framework:** FastAPI (Python)
- **AI Core:** Google Gemini Generative AI
- **Rendering Engine:** Manim (Community Edition)
- **Database:** SQLAlchemy with SQLite
- **Security:** JWT Authentication with Bcrypt hashing

## Getting Started

### 1. Prerequisites
- **Python 3.10+**
- **Node.js 18+**
- **FFmpeg** (Required for video rendering)
- **LaTeX** (Optional, for formulas)

### 2. Installation

1. **Clone the Repo:**
   ```bash
   git clone https://github.com/avyasaini/MotionForge.git
   cd MotionForge
   ```

2. **Backend Setup:**
   ```bash
   cd server
   pip install -r requirements.txt
   # Copy .env.example to .env and add your GEMINI_API_KEY
   cp .env.example .env
   python -m uvicorn app:app --port 8081 --reload
   ```

3. **Frontend Setup:**
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

## License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---


