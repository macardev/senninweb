import { useEffect } from 'react'
import useReleaseStaticBody from '../hooks/useReleaseStaticBody'
import { authorPage } from '../content/author'

export default function EnglishAuthor() {
  useReleaseStaticBody()
  useEffect(() => {
    document.documentElement.lang = 'en'
    document.title = authorPage.title
  }, [])
  return <>
    <script type="application/ld+json">{JSON.stringify(authorPage.jsonLd)}</script>
    <div dangerouslySetInnerHTML={{ __html: authorPage.bodyHtml }} />
  </>
}
