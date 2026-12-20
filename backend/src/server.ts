import { app } from './app.ts';
import { port } from './config/environment.ts';

app.listen(port, (error) => {
  if (error) {
    console.error('Could not start the API server. Check the configured port.');
    process.exitCode = 1;
    return;
  }

  console.log(`API listening on port ${port}`);
});
