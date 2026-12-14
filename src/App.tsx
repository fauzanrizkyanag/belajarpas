import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import QuizPage from "./pages/QuizPage";
import UserFormPage from "./pages/UserFormPage";
import ResultPage from "./pages/ResultPage";
import type { QuizAnswers, UserData } from "./types/quiz";

function AppContent() {
  // State jawaban kuis
  const [answers, setAnswers] = useState<QuizAnswers>({});

  // State data pengguna
  const [userData, setUserData] = useState<UserData>({
    name: "",
    email: "",
  });

  const isQuizCompleted = Object.keys(answers).length === 8;

  const isUserDataComplete =
    userData.name.trim() !== "" && userData.email.trim() !== "";

  const handleRestart = () => {
    setAnswers({});
    setUserData({
      name: "",
      email: "",
    });
  };

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route
        path="/quiz"
        element={
          <QuizPage
            answers={answers}
            setAnswers={setAnswers}
            onComplete={() => {}}
          />
        }
      />

      <Route
        path="/user-form"
        element={
          isQuizCompleted ? (
            <UserFormPage
              userData={userData}
              setUserData={setUserData}
              onComplete={() => {}}
            />
          ) : (
            <Navigate to="/quiz" replace />
          )
        }
      />

      <Route
        path="/result"
        element={
          isQuizCompleted && isUserDataComplete ? (
            <ResultPage
              answers={answers}
              userData={userData}
              onRestart={handleRestart}
            />
          ) : (
            <Navigate to={isQuizCompleted ? "/user-form" : "/quiz"} replace />
          )
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
