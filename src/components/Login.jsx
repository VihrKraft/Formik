import { useNavigate } from "react-router-dom"
import { Form } from "./form/Form"


export const Login = () => {
  const navigate = useNavigate()

  const handleSubmit = () => {
    navigate('/home')
  }

  return (
    <Form handleSubmit={handleSubmit}/>
  )
}