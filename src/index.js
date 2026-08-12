export default {
  async fetch(request) {
    return new Response('Data Sanctuary Worker is deployed and ready.', {
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' }
    });
  }
};
