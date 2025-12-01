import React, { useState } from 'react'

export default function Child({ id, header, content, image, onAction }) {
  const [localValue, setLocalValue] = useState('')
  const [imageValue, setImageValue] = useState('')

  function handleContentClick() {
    const newContent = localValue.trim() !== '' ? localValue : `Updated by child ${id} at ${new Date().toLocaleTimeString()}`
    onAction({ content: newContent })
    setLocalValue('')
  }

  function handleImageClick() {
    // If user provided a URL use it, otherwise request a random image
    const newImage = imageValue.trim() !== '' ? imageValue.trim() : `https://picsum.photos/seed/${id}-${Date.now()}/300/160`
    onAction({ image: newImage })
    setImageValue('')
  }

  return (
    <div className="child">
      <h2>{header}</h2>
      <img src={image} alt={`${header} image`} className="child-image" />
      <p className="content">{content}</p>
      <div className="controls">
        <input
          value={localValue}
          onChange={(e) => setLocalValue(e.target.value)}
          placeholder="Type new content (optional)"
        />
        <button onClick={handleContentClick}>Apply Content</button>
      </div>
      <div className="controls" style={{ marginTop: 8 }}>
        <input
          value={imageValue}
          onChange={(e) => setImageValue(e.target.value)}
          placeholder="Image URL (leave empty for random)"
        />
        <button onClick={handleImageClick}>Change Image</button>
      </div>
    </div>
  )
}
