import {Link, withRouter} from 'react-router-dom'
import NxtWatchContext from '../../NxtWatchContext'
import './index.css'

const Sidebar = props => {
  const {location} = props
  const currentPath = location.pathname

  return (
    <NxtWatchContext.Consumer>
      {({isDarkTheme}) => (
        <div className={`sidebar ${isDarkTheme ? 'dark' : 'light'}`}>
          <ul className="nav-list">
            <li className="nav-list-item">
              <Link
                to="/"
                className={`nav-link ${isDarkTheme ? 'dark' : ''} ${
                  currentPath === '/' ? 'active' : ''
                }`}
              >
                <span className="nav-icon">🏠</span>
                Home
              </Link>
            </li>
            <li className="nav-list-item">
              <Link
                to="/trending"
                className={`nav-link ${isDarkTheme ? 'dark' : ''} ${
                  currentPath === '/trending' ? 'active' : ''
                }`}
              >
                <span className="nav-icon">🔥</span>
                Trending
              </Link>
            </li>
            <li className="nav-list-item">
              <Link
                to="/gaming"
                className={`nav-link ${isDarkTheme ? 'dark' : ''} ${
                  currentPath === '/gaming' ? 'active' : ''
                }`}
              >
                <span className="nav-icon">🎮</span>
                Gaming
              </Link>
            </li>
            <li className="nav-list-item">
              <Link
                to="/saved-videos"
                className={`nav-link ${isDarkTheme ? 'dark' : ''} ${
                  currentPath === '/saved-videos' ? 'active' : ''
                }`}
              >
                <span className="nav-icon">🗂️</span>
                Saved videos
              </Link>
            </li>
          </ul>
          <div className="sidebar-bottom">
            <p className="contact-text">CONTACT US</p>
            <div className="social-links">
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                alt="facebook logo"
                className="social-icon"
              />
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                alt="twitter logo"
                className="social-icon"
              />
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                alt="linked in logo"
                className="social-icon"
              />
            </div>
            <p className="sidebar-tagline">
              Enjoy! Now to see your channels and recommendations!
            </p>
          </div>
        </div>
      )}
    </NxtWatchContext.Consumer>
  )
}

export default withRouter(Sidebar)
