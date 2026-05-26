import app from './app';
import { connectDB } from './db';

const PORT = process.env.PORT ? Number(process.env.PORT) : 8000;
const codespace = process.env.CODESPACE_NAME;
const baseHost = codespace ? `${codespace}-8000.githubpreview.dev` : `localhost:${PORT}`;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(JSON.stringify({ level: 'info', message: 'Server started', port: PORT, baseHost }));
    });
  })
  .catch(err => {
    console.error('Failed to connect to DB', err);
    process.exit(1);
  });
