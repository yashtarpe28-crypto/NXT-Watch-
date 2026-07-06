import React from 'react'

const NxtWatchContext = React.createContext({
  isDarkTheme: false,
  savedVideosList: [],
  toggleTheme: () => {},
  addVideo: () => {},
  removeVideo: () => {},
})

export default NxtWatchContext
