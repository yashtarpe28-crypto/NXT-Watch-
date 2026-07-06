import {Link} from 'react-router-dom'
import Header from '../Header'
import Sidebar from '../Sidebar'
import NxtWatchContext from '../../NxtWatchContext'
import './index.css'

const SavedVideosRoute = () => (
  <NxtWatchContext.Consumer>
    {({isDarkTheme, savedVideosList}) => (
      <div
        className={`saved-page ${isDarkTheme ? 'dark' : 'light'}`}
        data-testid="savedVideos"
        style={{backgroundColor: isDarkTheme ? '#0f0f0f' : '#f9f9f9'}}
      >
        <Header />
        <div className="page-body">
          <Sidebar />
          <div className="page-content">
            {savedVideosList.length === 0 ? (
              <div className="no-saved-view">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
                  alt="no saved videos"
                  className="no-saved-img"
                />
                <h1 className="no-saved-title">No saved videos found</h1>
                <p className="no-saved-desc">
                  You can save your videos while watching them
                </p>
              </div>
            ) : (
              <>
                <div className={`page-header ${isDarkTheme ? 'dark' : ''}`}>
                  <div className="page-header-icon">🗂️</div>
                  <h1 className="page-title">Saved Videos</h1>
                </div>
                <ul className="saved-list">
                  {savedVideosList.map(video => (
                    <li key={video.id} className="saved-item">
                      <Link to={`/videos/${video.id}`} className="video-link">
                        <img
                          src={video.thumbnailUrl}
                          alt="video thumbnail"
                          className="saved-thumbnail"
                        />
                        <div className="saved-text">
                          <p
                            className={`video-title ${
                              isDarkTheme ? 'dark' : ''
                            }`}
                          >
                            {video.title}
                          </p>
                          <p
                            className={`channel-name ${
                              isDarkTheme ? 'dark' : ''
                            }`}
                          >
                            {video.channel.name}
                          </p>
                          <p
                            className={`video-stats ${
                              isDarkTheme ? 'dark' : ''
                            }`}
                          >
                            <span>{video.viewCount} views</span>
                            <span className="dot">•</span>
                            <span>{video.publishedAt}</span>
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>
    )}
  </NxtWatchContext.Consumer>
)

export default SavedVideosRoute
