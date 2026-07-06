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

class HomeRoute extends Component {
  state = {
    videosList: [],
    apiStatus: apiStatusConstants.initial,
    searchInput: '',
    showBanner: true,
  }

  componentDidMount() {
    this.getVideos()
  }

  getVideos = async () => {
    const {searchInput} = this.state
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/videos/all?search=${searchInput}`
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
        publishedAt: video.published_at,
        channel: {
          name: video.channel.name,
          profileImageUrl: video.channel.profile_image_url,
        },
      }))
      this.setState({
        videosList: updatedData,
        apiStatus:
          updatedData.length === 0
            ? apiStatusConstants.success
            : apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onChangeSearchInput = e => this.setState({searchInput: e.target.value})

  onClickSearch = () => this.getVideos()

  onClickCloseBanner = () => this.setState({showBanner: false})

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

  renderNoVideosView = () => (
    <div className="no-videos-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
        alt="no videos"
        className="no-videos-img"
      />
      <h1 className="no-videos-title">No Search results found</h1>
      <p className="no-videos-desc">
        Try different key words or remove search filter
      </p>
      <button type="button" className="retry-btn" onClick={this.getVideos}>
        Retry
      </button>
    </div>
  )

  renderVideosList = isDarkTheme => {
    const {videosList} = this.state
    if (videosList.length === 0) return this.renderNoVideosView()
    return (
      <ul className="videos-list">
        {videosList.map(video => (
          <li key={video.id} className="video-item">
            <Link to={`/videos/${video.id}`} className="video-link">
              <img
                src={video.thumbnailUrl}
                alt="video thumbnail"
                className="video-thumbnail"
              />
              <div className="video-details">
                <img
                  src={video.channel.profileImageUrl}
                  alt="channel logo"
                  className="channel-logo"
                />
                <div className="video-text">
                  <p className={`video-title ${isDarkTheme ? 'dark' : ''}`}>
                    {video.title}
                  </p>
                  <p className={`channel-name ${isDarkTheme ? 'dark' : ''}`}>
                    {video.channel.name}
                  </p>
                  <p className={`video-stats ${isDarkTheme ? 'dark' : ''}`}>
                    <span>{video.viewCount} views</span>
                    <span className="dot">•</span>
                    <span>{video.publishedAt}</span>
                  </p>
                </div>
              </div>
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
        return this.renderVideosList(isDarkTheme)
      default:
        return null
    }
  }

  render() {
    const {searchInput, showBanner} = this.state
    return (
      <NxtWatchContext.Consumer>
        {({isDarkTheme}) => (
          <div
            className={`home-page ${isDarkTheme ? 'dark' : 'light'}`}
            data-testid="home"
            style={{backgroundColor: isDarkTheme ? '#181818' : '#f9f9f9'}}
          >
            <Header />
            <div className="home-body">
              <Sidebar />
              <div className="home-content">
                {showBanner && (
                  <div
                    className="banner"
                    data-testid="banner"
                    style={{
                      backgroundImage:
                        'url(https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png)',
                      backgroundSize: 'cover',
                    }}
                  >
                    <div className="banner-left">
                      <img
                        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                        alt="nxt watch logo"
                        className="banner-logo"
                      />
                      <p className="banner-desc">
                        Buy Nxt Watch Premium prepaid plans with UPI
                      </p>
                      <button type="button" className="get-now-btn">
                        GET IT NOW
                      </button>
                    </div>
                    <button
                      type="button"
                      data-testid="close"
                      className="banner-close-btn"
                      onClick={this.onClickCloseBanner}
                    >
                      ✕
                    </button>
                  </div>
                )}
                <div className="search-container">
                  <input
                    type="search"
                    className={`search-input ${isDarkTheme ? 'dark' : ''}`}
                    placeholder="Search"
                    value={searchInput}
                    onChange={this.onChangeSearchInput}
                  />
                  <button
                    type="button"
                    className={`search-btn ${isDarkTheme ? 'dark' : ''}`}
                    data-testid="searchButton"
                    onClick={this.onClickSearch}
                  >
                    🔍
                  </button>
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

export default HomeRoute
