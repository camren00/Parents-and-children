import React, { useState } from 'react'
import Child from './Child'

export default function Parent() {
  const [children, setChildren] = useState([
    {
      id: 1,
      header: 'Child One',
      content: 'This is content A',
      image: 'https://picsum.photos/seed/1/300/160'
    },
    {
      id: 2,
      header: 'Child Two',
      content: 'This is content B',
      image: 'https://picsum.photos/seed/2/300/160'
    }
  ])

  // payload can be a string (new content) or an object like { content, image }
  function handleChildAction(id, payload) {
    setChildren(prev =>
      prev.map(c => {
        if (c.id !== id) return c
        if (typeof payload === 'string') return { ...c, content: payload }
        return { ...c, ...(payload.content ? { content: payload.content } : {}), ...(payload.image ? { image: payload.image } : {}) }
      })
    )
  }

  return (
    <div className="parent">
      {children.map(c => (
        <Child
          key={c.id}
          id={c.id}
          header={c.header}
          content={c.content}
          image={c.image}
          onAction={(payload) => handleChildAction(c.id, payload)}
        />
      ))}
    </div>
  )
}
