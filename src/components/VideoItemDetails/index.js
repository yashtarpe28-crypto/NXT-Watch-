import {Component} from 'react'
import Cookies from 'js-cookie'
import ReactPlayer from 'react-player'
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

class VideoItemDetails extends Component {
  state = {
    videoDetails: {},
    apiStatus: apiStatusConstants.initial,
    isLiked: false,
    isDisliked: false,
  }

  componentDidMount() {
    this.getVideoDetails()
  }

  getVideoDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {match} = this.props
    const {params} = match
    const {id} = params
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/videos/${id}`
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const v = data.video_details
      const videoDetails = {
        id: v.id,
        title: v.title,
        videoUrl: v.video_url,
        thumbnailUrl: v.thumbnail_url,
        viewCount: v.view_count,
        publishedAt: v.published_at,
        description: v.description,
        channel: {
          name: v.channel.name,
          profileImageUrl: v.channel.profile_image_url,
          subscriberCount: v.channel.subscriber_count,
        },
      }
      this.setState({videoDetails, apiStatus: apiStatusConstants.success})
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onClickLike = () => {
    this.setState(p => ({isLiked: !p.isLiked, isDisliked: false}))
  }

  onClickDislike = () => {
    this.setState(p => ({isDisliked: !p.isDisliked, isLiked: false}))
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
        <button
          type="button"
          className="retry-btn"
          onClick={this.getVideoDetails}
        >
          Retry
        </button>
      </div>
    )
  }

  renderVideoDetails = (
    isDarkTheme,
    savedVideosList,
    addVideo,
    removeVideo,
  ) => {
    const {videoDetails, isLiked, isDisliked} = this.state
    const {
      title,
      videoUrl,
      viewCount,
      publishedAt,
      description,
      channel,
    } = videoDetails

    const isSaved = savedVideosList.some(v => v.id === videoDetails.id)

    const onClickSave = () => {
      if (isSaved) {
        removeVideo(videoDetails)
      } else {
        addVideo(videoDetails)
      }
    }

    const likeColor = isLiked ? '#2563eb' : '#64748b'
    const dislikeColor = isDisliked ? '#2563eb' : '#64748b'
    const saveColor = isSaved ? '#2563eb' : '#64748b'

    return (
      <div className="video-detail" data-testid="videoItemDetails">
        <div className="player-container">
          <ReactPlayer url={videoUrl} width="100%" height="100%" controls />
        </div>
        <p className={`video-detail-title ${isDarkTheme ? 'dark' : ''}`}>
          {title}
        </p>
        <div className={`meta-row ${isDarkTheme ? 'dark' : ''}`}>
          <p className="meta-text">
            {viewCount} views • {publishedAt}
          </p>
          <div className="action-btns">
            <button
              type="button"
              className="action-btn"
              style={{color: likeColor}}
              onClick={this.onClickLike}
            >
              👍 Like
            </button>
            <button
              type="button"
              className="action-btn"
              style={{color: dislikeColor}}
              onClick={this.onClickDislike}
            >
              👎 Dislike
            </button>
            <button
              type="button"
              className="action-btn"
              style={{color: saveColor}}
              onClick={onClickSave}
            >
              🗂 {isSaved ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>
        <hr className={`divider ${isDarkTheme ? 'dark' : ''}`} />
        <div className="channel-row">
          <img
            src={channel.profileImageUrl}
            alt="channel logo"
            className="channel-logo"
          />
          <div>
            <p className={`channel-name ${isDarkTheme ? 'dark' : ''}`}>
              {channel.name}
            </p>
            <p className="subscriber-count">
              {channel.subscriberCount} subscribers
            </p>
            <p className={`description ${isDarkTheme ? 'dark' : ''}`}>
              {description}
            </p>
          </div>
        </div>
      </div>
    )
  }

  renderContent = (isDarkTheme, savedVideosList, addVideo, removeVideo) => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return this.renderLoader()
      case apiStatusConstants.failure:
        return this.renderFailureView(isDarkTheme)
      case apiStatusConstants.success:
        return this.renderVideoDetails(
          isDarkTheme,
          savedVideosList,
          addVideo,
          removeVideo,
        )
      default:
        return null
    }
  }

  render() {
    return (
      <NxtWatchContext.Consumer>
        {({isDarkTheme, savedVideosList, addVideo, removeVideo}) => (
          <div
            className={`video-detail-page ${isDarkTheme ? 'dark' : 'light'}`}
            style={{backgroundColor: isDarkTheme ? '#0f0f0f' : '#f9f9f9'}}
          >
            <Header />
            <div className="page-body">
              <Sidebar />
              <div className="page-content">
                {this.renderContent(
                  isDarkTheme,
                  savedVideosList,
                  addVideo,
                  removeVideo,
                )}
              </div>
            </div>
          </div>
        )}
      </NxtWatchContext.Consumer>
    )
  }
}

export default VideoItemDetails
