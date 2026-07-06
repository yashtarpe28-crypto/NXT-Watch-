import NxtWatchContext from '../../NxtWatchContext'
import './index.css'

const NotFound = () => (
  <NxtWatchContext.Consumer>
    {({isDarkTheme}) => (
      <div className={`not-found-page ${isDarkTheme ? 'dark' : 'light'}`}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png"
          alt="not found"
          className="not-found-img"
        />
        <h1 className="not-found-title">Page Not Found</h1>
        <p className="not-found-desc">
          we are sorry, the page you requested could not be found.
        </p>
      </div>
    )}
  </NxtWatchContext.Consumer>
)

export default NotFound
