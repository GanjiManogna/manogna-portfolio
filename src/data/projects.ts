import { profile } from "./portfolio";

type ProjectId = "deepfake" | "veyacare" | "aircraft" | "sustainability" | "house-prices" | "winter-arc" | "voice-assistant" | "air-quality";

export type ProjectVisual = { src: string; alt: string; caption: string };

function visual(file: string, caption: string, alt: string): ProjectVisual {
  return { src: "/project-evidence/" + file + ".webp", caption, alt };
}

export type Project = {
  id: ProjectId;
  title: string;
  displayTitle?: string;
  subtitle?: string;
  featured?: boolean;
  highlights: readonly string[];
  category: string;
  summary: string;
  details?: string;
  evaluation?: string;
  tags?: string[];
  repository?: string;
  demo?: string;
  screenshot?: ProjectVisual;
  thumbnail?: { src: string; alt: string };
  evidence?: readonly ProjectVisual[];
};

export const projects: Project[] = [
  {
    id: "deepfake",
    title: "Video-Based Deepfake Detection Using Spatio-Temporal and Physiological Features",
    displayTitle: "Deepfake Video Detection",
    featured: true,
    category: "Computer vision",
    summary: "Identifying manipulated video with spatial, temporal and physiological features.",
    highlights: ["Video preprocessing with FFmpeg", "ResNeXt CNN for spatial features", "Bidirectional LSTM across frames", "Blink and pulse signal analysis"],
    details: "The detector preprocesses video with FFmpeg and crops faces for analysis. A ResNeXt CNN extracts spatial features and a bidirectional LSTM tracks how they change across frames. Blink patterns and estimated pulse add physiological cues, while optical flow captures motion. Combining these signals lets the pipeline compare evidence across a clip instead of relying on isolated frames.",
    evaluation: "Final college project report — reported academic results (not a new evaluation): CNN-only 50% accuracy, LSTM-only 62.5%, and hybrid CNN–LSTM 87.5%. The reported balanced dataset subset contains 200 videos (100 real and 100 fake), with an 80/20 training/validation split. A separate college presentation reports 87.89% validation accuracy; that figure is not combined with the report comparison.",
    tags: ["Python", "PyTorch", "CNN", "LSTM", "MediaPipe", "FFmpeg"],
    repository: profile.github + "/Deepfake-Video-Detection-using-Hybrid-CNN-and-LSTM-model",
    screenshot: visual("deepfake-interface", "Hybrid CNN+LSTM result - repository screenshot", "Actual hybrid CNN+LSTM detection result for a sample video, labeled FAKE with 93.6% confidence"),
    evidence: [visual("deepfake-model-comparison", "Accuracy comparison · final academic project report", "Reported academic accuracy comparison: CNN-only 50%, LSTM-only 62.5%, and hybrid CNN–LSTM 87.5%. Final college project report; not a newly executed evaluation. Dataset subset: 200 balanced videos; training/validation split: 80/20.")],
  },
  {
    id: "veyacare",
    title: "VeyaCare: Voice AI Doctor Appointment Assistant",
    displayTitle: "VeyaCare",
    featured: true,
    category: "Voice AI",
    summary: "A voice assistant for checking doctor availability, booking appointments and cancelling visits.",
    highlights: ["Live WebRTC voice conversations", "Doctor availability and booking", "Phone and booking confirmation", "Patient-specific history and cancellation"],
    details: "The React interface and WebRTC voice assistant share FastAPI appointment logic backed by SQLite, so both use the same availability and booking rules. Pipecat connects Gemini tool calls and ElevenLabs speech services. The voice flow confirms the phone number and final booking details before committing a visit. The backend blocks conflicting active bookings and scopes history and cancellation to the supplied phone number.",
    tags: ["React", "FastAPI", "Pipecat", "Gemini API", "ElevenLabs", "SQLite", "WebRTC"],
    repository: profile.github + "/VeyaCare",
    screenshot: visual("veyacare-assistant", "Voice assistant call interface · VeyaCare app screenshot", "VeyaCare voice assistant during an active call, with audio meters and call controls; the transcript panel is collapsed"),
    evidence: [visual("veyacare-availability", "Doctor availability and booking slots · VeyaCare app screenshot", "VeyaCare doctor availability page showing doctors and selectable appointment slots")],
  },
  {
    id: "winter-arc",
    title: "Winter Arc",
    featured: true,
    category: "Full-stack development",
    summary: "A full-stack wellness app built with React, Supabase and PostgreSQL.",
    highlights: ["Habit and wellness tracking", "Supabase authentication", "PostgreSQL row-level access"],
    details: "Winter Arc models daily rituals, sleep, and reflections separately in a React and Supabase application. PostgreSQL row-level security protects personal entries. The private challenge leaderboard uses scoped database functions to show aggregate progress without exposing individual wellness records. Push reminders use a service worker and scheduled server-side delivery.",
    tags: ["React", "Supabase", "PostgreSQL"],
    repository: profile.github + "/Winter-Arc",
    demo: "https://winter-arc-three-gilt.vercel.app/",
    screenshot: visual("winter-arc-live", "Public landing page · captured from live deployment", "Winter Arc’s live landing page with a mountain illustration and sign-in entry point"),
    evidence: [
      visual("winter-arc-dashboard-redacted", "Today dashboard · personal progress redacted · Winter Arc mobile app", "Original Winter Arc Today dashboard with personal date, progress and ritual details blurred for privacy"),
      visual("winter-arc-challenge-redacted", "Challenge and sleep tracking · personal values redacted · Winter Arc mobile app", "Original Winter Arc challenge and sleep features with member progress and recorded sleep time blurred for privacy"),
      visual("winter-arc-rituals", "Four daily moments · Winter Arc mobile app", "Winter Arc mobile page presenting the Rise, Build, Learn and Be Still daily moments"),
      visual("winter-arc-connection", "Challenge and sleep feature preview · project screenshot", "Winter Arc feature cards introducing private challenges and sleep tracking"),
    ],
  },
  {
    id: "sustainability",
    title: "Sustainability E-commerce Website with AI Integration",
    displayTitle: "EcoRevive",
    subtitle: "Sustainable E-commerce Platform",
    category: "Web development",
    summary: "A sustainability-focused storefront with AI-assisted product analysis.",
    highlights: ["Responsive React storefront", "Account registration and browsing", "AI-assisted product analysis"],
    details: "The React storefront handles product discovery and account flows. The Node.js backend manages storefront data in MongoDB, while a separate Python service handles AI-assisted image analysis and redesign. Keeping image processing separate leaves browsing and account operations in the storefront backend. Django provides the administration interface.",
    tags: ["React", "Node.js", "Python", "Django"],
    repository: profile.github + "/sustainability-e-commerece-webiste-with-AI-integration",
    screenshot: visual("ecorevive-storefront", "EcoRevive storefront · repository screenshot", "EcoRevive landing page with product browsing and redesign entry points"),
    evidence: [visual("ecorevive-products", "All Products browsing · EcoRevive repository README screenshot", "EcoRevive All Products page showing a responsive product grid, item condition, prices and cart actions")],
  },
  {
    id: "aircraft",
    title: "Aircraft Deviation & No-Fly Zone Violation Detection",
    displayTitle: "AI Aircraft Risk & Route Planning",
    category: "Applied AI",
    summary: "Detects flight anomalies and restricted-airspace violations, assesses risk, and plans alternative routes.",
    highlights: ["Isolation Forest anomaly detection", "LSTM with a kinematic fallback", "Geofencing and dynamic risk", "A* alternative route planning"],
    details: "The project integrates Isolation Forest anomaly detection and LSTM trajectory prediction with a kinematic fallback. Geofencing checks the trajectory against configured zones, dynamic scoring combines the risk signals, and the A* planner compares alternative routes against those constraints. The reports distinguish a fully rerouted path from one that still has violations.",
    evaluation: "In the saved Coimbatore–Bengaluru example, the original path had one violation and the rerouted path had zero non-airport violations under that run’s zone configuration. This is one example run.",
    tags: ["Isolation Forest", "LSTM", "Kinematic Fallback", "Geofencing", "Dynamic Risk Assessment", "A* Pathfinding"],
    screenshot: visual("aircraft-route-comparison", "Original vs. rerouted path · local run", "Saved A* route comparison showing the original and alternative paths for the Coimbatore–Bengaluru example"),
    evidence: [
      visual("aircraft-no-fly-zones", "No-fly zone analysis - Coimbatore-Bengaluru run", "Actual flight path, detected no-fly zone violations and A* safe path from the Coimbatore-Bengaluru project run"),
      visual("aircraft-risk-scores", "Risk scores - separate local run", "Saved aircraft output plotting risk over time and the distribution of risk levels"),
    ],
  },
  {
    id: "house-prices",
    title: "House Price Prediction Using Big Data Analytics",
    displayTitle: "House Price Prediction",
    category: "Big data analytics",
    summary: "Estimating house prices using linear regression in PySpark.",
    highlights: ["Housing data preprocessing", "Feature engineering", "PySpark linear regression"],
    details: "The notebook converts housing data into Spark DataFrames and uses VectorAssembler to turn selected property features into regression inputs. It evaluates a PySpark linear regression baseline using a seeded 80/20 split. Actual-versus-predicted and residual plots show how the fit changes across the price range.",
    evaluation: "The saved test split reports an RMSE of 67,184 in the dataset’s sale-price units and an R² of 0.367.",
    tags: ["Python", "PySpark", "Jupyter Notebook"],
    repository: profile.github + "/House-price-prediction-using-BDA",
    screenshot: visual("housing-predictions", "Actual vs. predicted sale prices · notebook output", "Scatterplot of observed versus predicted house prices with a diagonal reference line"),
    evidence: [visual("housing-residuals", "Residuals vs. predicted price · notebook output", "Residual error plotted against predicted sale price, with several larger errors toward the high end")],
  },
  {
    id: "voice-assistant",
    title: "Voice Assistant",
    category: "Voice interfaces",
    summary: "A Python notebook that recognizes spoken commands and responds with synthesized speech.",
    highlights: ["Spoken command recognition", "Synthesized voice responses", "Web and application commands"],
    details: "The Python notebook connects microphone input and SpeechRecognition to a command dispatcher. It normalizes transcribed phrases before matching commands such as opening a browser or telling the time. pyttsx3 returns spoken feedback, and the saved console transcript shows how the recognizer and command handling interact.",
    tags: ["Python", "Jupyter Notebook", "Speech Recognition"],
    repository: profile.github + "/voice-assistant",
    screenshot: visual("voice-assistant-output", "Voice assistant console transcript · repository screenshot", "Console output showing recognized commands, assistant replies, and command handling"),
    thumbnail: {
      src: "/project-evidence/voice-assistant-excerpt.webp",
      alt: "Cropped excerpt from the original Voice Assistant console showing a spoken joke request and the recorded reply",
    },
  },
  {
    id: "air-quality",
    title: "Air Quality Classification",
    category: "Environmental data",
    summary: "Classifying air quality from environmental sensor data with a random forest model.",
    highlights: ["Environmental sensor data", "Random forest classification", "Confusion matrix and feature ranking"],
    details: "The notebook converts pollutant readings to numeric features, fills missing readings, and builds air-quality labels from concentration thresholds. It evaluates a scikit-learn random forest with a confusion matrix and feature importances. The saved test split contains three of the four defined label ranges.",
    evaluation: "The saved split reports 94.3% accuracy across 421 rows, but recall for the Good class was 47%. Labels are derived from pollutant thresholds, so this run does not establish performance against independently graded air quality.",
    tags: ["Random Forest", "Machine Learning"],
    repository: profile.github + "/Environmental-monitoring",
    screenshot: visual("air-quality-confusion", "Confusion matrix · notebook output", "Confusion matrix for the Good, Moderate, and Poor labels in the saved test split"),
    evidence: [visual("air-quality-importance", "Random forest feature importances · notebook output", "Horizontal bar chart ranking the pollutant and time features used by the classifier")],
  },
];
