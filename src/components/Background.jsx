import React from 'react'
import './Background.css'

/**
 * Animated background with liquid blobs for USCAPES
 */
const Background = () => {
  return (
    <div className="uscapes-bg" aria-hidden="true">
      <div className="blob b1"></div>
      <div className="blob b2"></div>
    </div>
  )
}

export default Background

