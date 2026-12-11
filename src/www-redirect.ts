export default {
  fetch(request: Request): Response {
    const source = new URL(request.url);
    const destination = new URL('https://www.hardesk.com');
    destination.pathname = source.pathname;
    destination.search = source.search;
    return Response.redirect(destination, 301);
  },
};
