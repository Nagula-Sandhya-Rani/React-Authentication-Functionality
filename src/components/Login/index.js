import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'

const Login = props => {
  const {history} = props

  const onSubmitSuccess = jwtToken => {
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  const onClickLogin = async () => {
    const userDetails = {
      username: 'rahul',
      password: 'rahul@2021',
    }

    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch('https://apis.ccbp.in/login', options)

    if (response.ok) {
      const data = await response.json()
      onSubmitSuccess(data.jwt_token)
    }
  }

  const jwtToken = Cookies.get('jwt_token')

  if (jwtToken !== undefined) {
    return <Redirect to="/" />
  }

  return (
    <>
      <h1 className="heading">Please Login</h1>
      <div className="button-container">
        <button type="button" className="login" onClick={onClickLogin}>
          Login with Sample Creds
        </button>
      </div>
    </>
  )
}

export default Login
