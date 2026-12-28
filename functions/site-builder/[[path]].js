// Our own source files, not pages. The website uses them when it's built, so nobody needs to open them here.
export const onRequest = () => new Response('Not found', { status: 404 });
