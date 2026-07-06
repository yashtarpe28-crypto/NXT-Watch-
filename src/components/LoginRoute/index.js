import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import NxtWatchContext from '../../NxtWatchContext'
import './index.css'

class LoginRoute extends Component {
  state = {
    username: '',
    password: '',
    showPassword: false,
    errorMsg: '',
    showError: false,
  }

  onChangeUsername = e => this.setState({username: e.target.value})

  onChangePassword = e => this.setState({password: e.target.value})

  onToggleShowPassword = e => this.setState({showPassword: e.target.checked})

  onSubmitSuccess = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({showError: true, errorMsg})
  }

  onSubmitForm = async e => {
    e.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  render() {
    const {username, password, showPassword, errorMsg, showError} = this.state
    const token = Cookies.get('jwt_token')
    if (token !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <NxtWatchContext.Consumer>
        {({isDarkTheme}) => {
          const logoUrl = isDarkTheme
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

          return (
            <div className={`login-page ${isDarkTheme ? 'dark' : 'light'}`}>
              <div className={`login-card ${isDarkTheme ? 'dark' : ''}`}>
                <img src={logoUrl} alt="website logo" className="login-logo" />
                <form onSubmit={this.onSubmitForm} className="login-form">
                  <div className="input-field">
                    <label
                      htmlFor="username"
                      className={`input-label ${isDarkTheme ? 'dark' : ''}`}
                    >
                      USERNAME
                    </label>
                    <input
                      type="text"
                      id="username"
                      className={`input-box ${isDarkTheme ? 'dark' : ''}`}
                      placeholder="Username"
                      value={username}
                      onChange={this.onChangeUsername}
                    />
                  </div>
                  <div className="input-field">
                    <label
                      htmlFor="password"
                      className={`input-label ${isDarkTheme ? 'dark' : ''}`}
                    >
                      PASSWORD
                    </label>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      className={`input-box ${isDarkTheme ? 'dark' : ''}`}
                      placeholder="Password"
                      value={password}
                      onChange={this.onChangePassword}
                    />
                  </div>
                  <div className="show-pwd-container">
                    <input
                      type="checkbox"
                      id="showPassword"
                      checked={showPassword}
                      onChange={this.onToggleShowPassword}
                    />
                    <label
                      htmlFor="showPassword"
                      className={`show-pwd-label ${isDarkTheme ? 'dark' : ''}`}
                    >
                      Show Password
                    </label>
                  </div>
                  <button
                    type="submit"
                    className="login-btn"
                    style={{color: '#ffffff'}}
                  >
                    Login
                  </button>
                  {showError && <p className="error-msg">*{errorMsg}</p>}
                </form>
              </div>
            </div>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }
}

export default LoginRoute
