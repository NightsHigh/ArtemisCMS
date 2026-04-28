import { useEffect, useState } from 'react'
import {createClient} from 'contentful'

const client = createClient({
  space: import.meta.env.VITE_PUBLIC_ID,
  accessToken: import.meta.env.VITE_PUBLIC_ACCESS_TOKEN,
})
function assetUrl(asset) {
  return asset?.fields?.file?.url
}

function App() {
  const [header, setHeader] = useState(null)
  const [items, setItems] = useState([])

  useEffect(() => {
    client.getEntries({ content_type: 'blogpost' })
      .then((res) => setHeader(res.items[0]))
    client.getEntries({ content_type: 'galleryItem' })
      .then((res) => setItems(res.items))
  }, [])
  const headerImageUrl = assetUrl(header?.fields.headerImage)

  return (
    <>
      <header>
        
          <img
            className="hero-image"
            src={headerImageUrl}
            alt={header?.fields.imagealt}
          />
        <h1>{header?.fields.subHeader}</h1>
        <p>{header?.fields.paragraph}</p>
      </header>

      <section>
        <h2>Gallery</h2>
        <div className="gallery">
          {items.map((item) => {
            const url = assetUrl(item.fields.image)
            return (
              <figure key={item.sys.id} className="gallery-item">
                <img src={url} alt={item.fields.imagetext ?? ''} />
                <figcaption>{item.fields.imagetext}</figcaption>)
              </figure>
            )
          })}
        </div>
      </section>

      <footer>
        <p>Made by NightsHigh</p>
      </footer>
    </>
  )
}

export default App
