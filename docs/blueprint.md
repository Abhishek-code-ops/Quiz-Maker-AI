# **App Name**: QuizKar: Enterprise MCQ Generator

## Core Features:

- PDF Upload & Processing: Upload and process PDF files to extract text, automatically clean the text by removing headers, footers and noise, split content into topics, and cache processed PDFs. File validation to ensure only PDFs are processed. Firebase Storage.
- Rule-Based MCQ Generation (Fallback): Generate MCQs from definitions and key sentences identified in the processed text, with similar keywords or same-topic terms used as distractors. Operates locally, and can function even when AI APIs are not available. Includes fill-in-the-blank and option randomization features.
- AI-Enhanced MCQ Generation (Optional): If API quota is available, use the external AI LLM as a tool to improve and refine questions. Falls back to rule-based generation if the API quota has been reached or no API is available.
- Secure Exam Engine: Present one question at a time, with a server-synced secure timer and randomized question order. Supports auto-submission on timeout and quiz resumption on reload and helps prevent cheating via refresh.
- Quiz Configuration: Configure the number of questions, difficulty level (easy, medium, hard), topic selection, and time limit for each quiz. Stores configurations in Firestore.
- User Authentication & Roles: Implement role-based access control (user/admin) using Firebase Authentication (Email + Google). Secure routes using JWTs and enforce Firestore rules for data protection.
- Analytics & Reporting: Capture and display score, accuracy, time spent, and question-wise analysis. Identifies weak topics, and securely stores and allows export of results as PDFs from the Cloud SQL database.

## Style Guidelines:

- Primary color: Deep blue (#3F51B5), conveying professionalism and trustworthiness for enterprise use.
- Background color: Light gray (#F0F2F5), provides a clean and modern backdrop, ensuring readability and reducing eye strain.
- Accent color: Vibrant orange (#FF9800), used for CTAs and important UI elements to draw attention without overwhelming the user.
- Body font: 'Inter', sans-serif, provides a clean and modern look, suitable for long blocks of text; headline font: 'Space Grotesk', sans-serif, provides a clean and modern look, suitable for short headers.
- Use a set of consistent, professional icons that clearly represent actions and topics within the quiz application. Icons should be simple and easily recognizable.
- Employ a dashboard-based layout that is fully responsive, providing an optimal experience across devices. Utilize skeleton loaders and toast notifications for user feedback.
- Use subtle animations to enhance user experience. This could include smooth transitions between questions or animated progress bars.