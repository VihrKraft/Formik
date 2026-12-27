import { useNavigate } from "react-router-dom"


export const HomePage = () => {
  const navigate = useNavigate()
  const handleLogout = () => {
    navigate('/')
  }

  return (
    <div className="Form">
      <h1 className="Form-Welcome">Home Page</h1>
      <button onClick={() => handleLogout()} className="Form-Btn">Logout</button>
    </div>
  )

}