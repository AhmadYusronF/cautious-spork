import 'dotenv/config';
import server from './server/index.js';

const port = process.env.PORT || 3000;
const host = process.env.HOST || 'localhost';

server.listen(port, () => {
  console.log(`Server running in http://${host}:${port}`);
});
