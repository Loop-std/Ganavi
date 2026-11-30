import { useEffect } from 'react'

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  const selector = `meta[${attribute}="${key}"]`
  let tag = document.querySelector(selector)
  if (!(tag instanceof HTMLMetaElement)) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, key)
    document.head.appendChild(tag)
  }
  const previous = tag.getAttribute('content')
  tag.setAttribute('content', content)
  return previous
}

export function useDocumentTitle(title: string, description?: string) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = title

    const previousDescription = description ? setMeta('name', 'description', description) : null
    const summary = description ?? previousDescription ?? ''
    const previousOgTitle = setMeta('property', 'og:title', title)
    const previousOgDescription = setMeta('property', 'og:description', summary)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', 'GANAVI')
    const previousOgUrl = setMeta('property', 'og:url', window.location.href)
    const previousTwitterTitle = setMeta('name', 'twitter:title', title)
    const previousTwitterDescription = setMeta('name', 'twitter:description', summary)

    return () => {
      document.title = previousTitle
      if (description && previousDescription) setMeta('name', 'description', previousDescription)
      if (previousOgTitle) setMeta('property', 'og:title', previousOgTitle)
      if (previousOgDescription) setMeta('property', 'og:description', previousOgDescription)
      if (previousOgUrl) setMeta('property', 'og:url', previousOgUrl)
      if (previousTwitterTitle) setMeta('name', 'twitter:title', previousTwitterTitle)
      if (previousTwitterDescription) setMeta('name', 'twitter:description', previousTwitterDescription)
    }
  }, [title, description])
}