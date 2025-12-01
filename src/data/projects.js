import p1 from "../images/p1.png";
import p2 from "../images/p2.png";
import p3 from "../images/p3.png"; // example for project 3

const projects =
  [
    {
      "id": 1,
      "title": "Shopping App",
      "desc": "Designed a shopping app prototype in Figma with reusable components and auto-layout for scalability. Created high-fidelity mockups with interactive prototypes to simulate real user flows. Applied UI/UX best practices with a consistent design system for accessibility and brand identity.",
      "tech": ["Figma", "UI/UX Design"],
      "github": null,
      "live": "http://figma.com/design/KWOMP0UpxLwZAJGlE0rOWu/Shopping-app?t=qTmLV05q7GMHiIjs-0",
      "img": p2,
    },
    {
      "id": 2,
      "title": "Tour Management",
      "desc": "Developed a full-stack Tour Management web application using the MERN stack. Implemented OTP-based email verification and JWT-secured authentication for user and admin access. Built a platform for booking and managing tours with reviews and an admin dashboard for tour/content management.",
      "tech": ["MongoDB", "Express.js", "React.js", "Node.js", "JWT"],
      "github": "https://github.com/DhruviSapovadiya29",
      "live":"https://github.com/DhruviSapovadiya29",
      "img":p1

    },
    {
      "id": 3,
      "title": "Decision Prediction",
      "desc": "Developed an AI-based Health Checker system recommending medicines and precautions based on user symptoms. Implemented SVC and Random Forest algorithms in Python to predict diseases. Designed a responsive interface with HTML, CSS, and Bootstrap. Deployed on Render.",
      "tech": ["Python", "SVC", "Random Forest", "HTML", "CSS", "Bootstrap"],
      "github": "https://github.com/DhruviSapovadiya29/health-check",
      "live": "https://health-check-nvm7.onrender.com",
      "img":p3
    }
  ];

export default projects;
