import { Route, Routes } from "react-router-dom";
import './App.css'
import Header from './components/Header'
import UserForm from './components/UserForm'
import Quiz from './components/Quiz'
import { UserProvider } from './components/UserContext'

function App() {
  return (
    <UserProvider>
      <Header />
      <Routes>
        <Route path="/" element={<UserForm />} />
        <Route path="/quiz" element={<Quiz />} />
      </Routes>
    </UserProvider>
  )
}

export default App
