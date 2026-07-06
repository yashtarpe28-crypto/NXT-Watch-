import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import Sidebar from '../Sidebar'
import NxtWatchContext from '../../NxtWatchContext'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class GamingRoute extends Component {
  state = {
    videosList: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getVideos()
  }

  getVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/videos/gaming'
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const updatedData = data.videos.map(video => ({
        id: video.id,
        title: video.title,
        thumbnailUrl: video.thumbnail_url,
        viewCount: video.view_count,
      }))
      this.setState({
        videosList: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#4f46e5" height="50" width="50" />
    </div>
  )

  renderFailureView = isDarkTheme => {
    const imgUrl = isDarkTheme
      ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
    return (
      <div className="failure-view">
        <img src={imgUrl} alt="failure view" className="failure-img" />
        <h1 className="failure-title">Oops! Something Went Wrong</h1>
        <p className="failure-desc">
          We are having some trouble to complete your request. Please try again.
        </p>
        <button type="button" className="retry-btn" onClick={this.getVideos}>
          Retry
        </button>
      </div>
    )
  }

  renderVideosList = () => {
    const {videosList} = this.state
    return (
      <ul className="gaming-list">
        {videosList.map(video => (
          <li key={video.id} className="gaming-item">
            <Link to={`/videos/${video.id}`} className="gaming-link">
              <img
                src={video.thumbnailUrl}
                alt="video thumbnail"
                className="gaming-thumbnail"
              />
              <p className="gaming-title">{video.title}</p>
              <p className="gaming-views">
                {video.viewCount} Watching Worldwide
              </p>
            </Link>
          </li>
        ))}
      </ul>
    )
  }

  renderContent = isDarkTheme => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return this.renderLoader()
      case apiStatusConstants.failure:
        return this.renderFailureView(isDarkTheme)
      case apiStatusConstants.success:
        return this.renderVideosList()
      default:
        return null
    }
  }

  render() {
    return (
      <NxtWatchContext.Consumer>
        {({isDarkTheme}) => (
          <div
            className={`gaming-page ${isDarkTheme ? 'dark' : 'light'}`}
            data-testid="gaming"
            style={{backgroundColor: isDarkTheme ? '#0f0f0f' : '#f9f9f9'}}
          >
            <Header />
            <div className="page-body">
              <Sidebar />
              <div className="page-content">
                <div className={`page-header ${isDarkTheme ? 'dark' : ''}`}>
                  <div className="page-header-icon">🎮</div>
                  <h1 className="page-title">Gaming</h1>
                </div>
                {this.renderContent(isDarkTheme)}
              </div>
            </div>
          </div>
        )}
      </NxtWatchContext.Consumer>
    )
  }
}

export default GamingRoute
