import type { Project } from "./projects";

export const skillEvidenceLabels = {
  portfolio: "Used in this portfolio",
  foundation: "Foundational knowledge",
  academic: "Academic knowledge",
  practical: "Hands-on tool use",
  forage: "Accenture engineering job simulation",
} as const;

type Evidence = Project["id"] | readonly Project["id"][] | keyof typeof skillEvidenceLabels;
export type Skill = readonly [name: string, description: string, evidence: Evidence, logo?: string];

type SkillGroup = {
  title: string;
  tone: "lavender" | "rose" | "mint" | "blue" | "peach";
  items: readonly Skill[];
};

export const skills: readonly SkillGroup[] = [
  { title: "Programming Languages", tone: "lavender", items: [
    ["Java", "General-purpose language for object-oriented programming.", "foundation"],
    ["Python", "Runs the clinic backend and voice pipeline.", "veyacare", "python"],
    ["C", "Procedural programming and low-level fundamentals.", "foundation", "c"],
    ["C++", "Systems programming and object-oriented fundamentals.", "foundation", "cplusplus"],
    ["JavaScript", "Implements the React client and interactive habit tracking.", "winter-arc", "javascript"],
    ["TypeScript", "Types page components and the portfolio content model.", "portfolio", "typescript"],
    ["SQL", "Defines migrations, data policies and database functions.", "winter-arc"],
  ] },
  { title: "Frontend Development", tone: "rose", items: [
    ["HTML5", "Structures the portfolio with semantic sections and controls.", "portfolio", "html5"],
    ["CSS3", "Styles layouts, responsive media queries and theme palettes.", "portfolio", "css"],
    ["React.js", "Renders the doctor directory and appointment booking UI.", "veyacare", "react"],
    ["Next.js", "Powers the App Router and optimized images in this portfolio.", "portfolio", "nextdotjs"],
    ["Tailwind CSS", "Provides utility styling for the portfolio interface.", "portfolio", "tailwindcss"],
    ["Vite", "Builds the React client and serves it during development.", "veyacare", "vite"],
    ["Responsive Design", "Adapts the habit-tracking interface to different screen sizes.", "winter-arc"],
  ] },
  { title: "Backend & APIs", tone: "mint", items: [
    ["Node.js", "Runs the storefront’s JavaScript backend.", "sustainability", "nodedotjs"],
    ["Express.js", "Provides routing for the storefront’s Node.js backend.", "sustainability", "express"],
    ["Flask", "Serves the video analysis web interface.", "deepfake", "flask"],
    ["FastAPI", "Exposes clinic availability and appointment operations.", "veyacare", "fastapi"],
    ["REST APIs", "Connects the React client to doctor and appointment endpoints.", "veyacare"],
    ["Pydantic", "Validates appointment inputs and application settings.", "veyacare", "pydantic"],
    ["SQLAlchemy", "Manages database models and sessions for clinic data.", "veyacare", "sqlalchemy"],
    ["Django", "Provides the storefront’s administration interface.", "sustainability", "django"],
  ] },
  { title: "AI & Machine Learning", tone: "blue", items: [
    ["Machine Learning", "Classifies environmental sensor readings into air-quality categories.", "air-quality"],
    ["Deep Learning", "Combines frame features with temporal patterns to detect manipulated video.", "deepfake"],
    ["CNN", "Extracts spatial features from video frames.", "deepfake"],
    ["LSTM", "Models changes across video frames and predicts aircraft trajectories with a kinematic fallback.", ["deepfake", "aircraft"]],
    ["TensorFlow", "Used for the deepfake framework described in the resume.", "deepfake", "tensorflow"],
    ["PyTorch", "Runs the repository’s ResNeXt and LSTM models.", "deepfake", "pytorch"],
    ["OpenCV", "Processes video frames and motion features.", "deepfake", "opencv"],
    ["Scikit-learn", "Trains and evaluates the air-quality classifier.", "air-quality", "scikitlearn"],
    ["NLP", "Supports spoken-command parsing in the resume’s voice assistant.", "voice-assistant"],
    ["MediaPipe", "Tracks eye landmarks for blink analysis.", "deepfake", "mediapipe"],
    ["Random Forest", "Classifies air quality using an ensemble of decision trees.", "air-quality"],
    ["Isolation Forest", "Detects anomalies in aircraft behavior.", "aircraft"],
    ["Kinematic Fallback", "Provides a fallback for LSTM trajectory prediction.", "aircraft"],
    ["Geofencing", "Detects no-fly zone violations.", "aircraft"],
    ["Dynamic Risk Assessment", "Evaluates flight risk as conditions change.", "aircraft"],
    ["A* Pathfinding", "Plans alternative aircraft routes.", "aircraft"],
  ] },
  { title: "Generative AI & Voice AI", tone: "lavender", items: [
    ["Large Language Models", "Handles conversation and selects appointment tools.", "veyacare"],
    ["Gemini API", "Runs the conversational model and invokes booking tools.", "veyacare", "googlegemini"],
    ["Pipecat", "Connects the model, speech services and WebRTC transport.", "veyacare"],
    ["ElevenLabs", "Provides real-time transcription and synthesized speech.", "veyacare", "elevenlabs"],
    ["Speech-to-Text", "Transcribes a caller’s speech for the booking pipeline.", "veyacare"],
    ["Text-to-Speech", "Reads appointment responses aloud.", "veyacare"],
    ["Prompt Engineering", "Uses text prompts to guide product redesign outputs.", "sustainability"],
    ["Stable Diffusion", "Generates redesigned product visuals from text prompts.", "sustainability"],
    ["SpeechRecognition", "Captures and transcribes spoken commands in the Python notebook.", "voice-assistant"],
    ["pyttsx3", "Speaks responses in the Python voice assistant.", "voice-assistant"],
    ["WebRTC", "Transports real-time audio between browser and clinic backend.", "veyacare"],
    ["Silero VAD", "Detects speech activity to group caller utterances.", "veyacare"],
  ] },
  { title: "Databases", tone: "mint", items: [
    ["MySQL", "Relational database and SQL fundamentals.", "foundation", "mysql"],
    ["PostgreSQL", "Stores habit entries and enforces row-level security.", "winter-arc", "postgresql"],
    ["MongoDB", "Stores storefront data through Mongoose models.", "sustainability", "mongodb"],
    ["SQLite", "Stores doctor and appointment records in the FastAPI app.", "veyacare", "sqlite"],
    ["Supabase", "Provides authentication, PostgreSQL and scheduled functions.", "winter-arc", "supabase"],
    ["Microsoft SQL Server", "Worked with Microsoft’s relational database platform.", "practical"],
    ["SSMS", "Used SQL Server Management Studio to work with SQL Server.", "practical"],
  ] },
  { title: "Data Science & Cloud", tone: "peach", items: [
    ["Pandas", "Loads housing data before analysis with Spark DataFrames.", "house-prices", "pandas"],
    ["NumPy", "Supports numerical preprocessing of environmental data.", "air-quality", "numpy"],
    ["Google Cloud", "Cloud computing concepts covered by the Google Cloud Foundations credential.", "foundation", "googlecloud"],
    ["Azure Fundamentals", "Foundational knowledge of Azure services and cloud concepts.", "foundation"],
    ["Databricks", "Notebook environment used for housing price analysis.", "house-prices", "databricks"],
    ["PySpark", "Processes housing data and trains a linear regression model.", "house-prices", "apachespark"],
    ["Delta Lake", "Stores versioned housing datasets, as documented in the resume.", "house-prices"],
    ["MLlib", "Provides Spark’s regression tooling for the housing model.", "house-prices"],
  ] },
  { title: "Developer Tools & CS Fundamentals", tone: "blue", items: [
    ["Git", "Version control for source code and project changes.", "foundation", "git"],
    ["GitHub", "Hosts the portfolio’s public project repositories.", "portfolio", "github"],
    ["VS Code", "Code editing and project navigation.", "foundation"],
    ["OOP", "Practiced in the Accenture engineering job simulation.", "forage"],
    ["DBMS", "Schemas, relationships and access controls for stored data.", "winter-arc"],
    ["FFmpeg", "Preprocesses video for deepfake detection.", "deepfake"],
    ["Data Structures and Algorithms", "Practiced data structures and algorithmic problem-solving in Java.", "academic"],
    ["SDLC", "Studied the stages of the software development life cycle.", "academic"],
    ["Linux/UNIX", "Foundational familiarity with Linux and UNIX environments.", "foundation"],
  ] },
];
