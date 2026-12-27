import { Formik, Form as FormikForm, Field, ErrorMessage } from 'formik'
import * as yup from 'yup'


const validations = yup.object().shape({
  user: yup.string().email().required(), 
  password: yup.string().min(8).required()
});


export const Form = ({ handleSubmit }) => {
  const handleValidate = (checkErrors, callback) => {
    checkErrors().then(errors => Object.keys(errors).forEach(key => callback(key)))
  }

  let initialValues = yup.object()

  return (
    <Formik onSubmit={handleSubmit} initialValues={initialValues} validationSchema={validations}>
      {({isValid, setFieldTouched, validateForm}) => {
        return(
          <FormikForm action="" className="Form">
            <h1 className="Form-Welcome">Welcome</h1>
            <h2 className="Form-Info">Type your user and password to access the system</h2>
            <div className="Form-Group">
              <Field type="text" className="Form-Field" name="user" placeholder="User"/>
              <ErrorMessage className='Form-Error' component="span" name="user"/>
            </div>
            <div className="Form-Group">
              <Field type="password" className="Form-Field" name="password" placeholder="Password"/>
              <ErrorMessage className='Form-Error' component="span" name="password"/>
            </div>
            <button disabled={!isValid} type="submit" className="Form-Btn">Login</button>
            <button onClick={() => handleValidate(validateForm, setFieldTouched)} type="button" className="Form-Btn">Validate</button>
          </FormikForm>
        )
      }}
    </Formik>
  )
}