import express from 'express';
import { urlRouter } from './routes/url';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/urls', urlRouter);

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export { app };
