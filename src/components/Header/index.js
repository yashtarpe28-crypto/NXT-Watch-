import {withRouter, Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'
import NxtWatchContext from '../../NxtWatchContext'
import './index.css'

const Header = props => (
  <NxtWatchContext.Consumer>
    {({isDarkTheme, toggleTheme}) => {
      const logoUrl = isDarkTheme
        ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

      const onClickConfirm = () => {
        const {history} = props
        Cookies.remove('jwt_token')
        history.replace('/login')
      }

      return (
        <nav className={`header-nav ${isDarkTheme ? 'dark' : 'light'}`}>
          <Link to="/">
            <img src={logoUrl} alt="website logo" className="header-logo" />
          </Link>
          <div className="header-actions">
            <button
              type="button"
              className="theme-btn icon-btn"
              data-testid="theme"
              onClick={toggleTheme}
            >
              {isDarkTheme ? (
                <img
                  src="https://assets.ccbp.in/frontend/react-js/light-theme-img.png"
                  alt="theme"
                  className="theme-icon"
                />
              ) : (
                <img
                  src="https://assets.ccbp.in/frontend/react-js/dark-theme-img.png"
                  alt="theme"
                  className="theme-icon"
                />
              )}
            </button>
            <img
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
              alt="profile"
              className="profile-img"
            />
            <Popup
              modal
              trigger={
                <button type="button" className="logout-btn">
                  Logout
                </button>
              }
            >
              {close => (
                <div className="popup-content">
                  <p className="popup-text">Are you sure, you want to logout</p>
                  <div className="popup-btns">
                    <button
                      type="button"
                      className="cancel-btn"
                      onClick={close}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      className="confirm-btn"
                      onClick={onClickConfirm}
                    >
                      Confirm
                    </button>
                  </div>
                </div>
              )}
            </Popup>
          </div>
        </nav>
      )
    }}
  </NxtWatchContext.Consumer>
)

export default withRouter(Header)
