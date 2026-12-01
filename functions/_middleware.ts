const OLD_HOST = 'easyscraper.pages.dev'
const CANONICAL_ORIGIN = 'https://www.ewscraper.com'

export const onRequest: PagesFunction = (context) => {
  const url = new URL(context.request.url)

  if (
    url.hostname === OLD_HOST &&
    !url.pathname.startsWith('/api/') &&
    (context.request.method === 'GET' || context.request.method === 'HEAD')
  ) {
    return Response.redirect(`${CANONICAL_ORIGIN}${url.pathname}${url.search}`, 301)
  }

  return context.next()
}
