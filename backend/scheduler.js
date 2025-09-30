import cron from 'node-cron';

import pool from './config/db.js';   // MySQL connection
import { postToTwitter } from './ai_clients.js';

function startScheduler() {
  // run every minute
  cron.schedule('* * * * *', async () => {
    try {
      const now = new Date();

      // Get all scheduled posts that are due
      const [posts] = await pool.query(
        "SELECT * FROM posts WHERE status = 'scheduled' AND scheduled_at <= ?",
        [now]
      );

      for (const p of posts) {
        try {
          // Send to Twitter
          const resp = await postToTwitter({ text: `${p.content} ${p.hashtags || ''}` });

          // Update post as posted
          await pool.query(
            "UPDATE posts SET status = 'posted', posted_at = ?, external_url = ? WHERE id = ?",
            [new Date(), resp.url || null, p.id]
          );

          console.log(`Posted ${p.id} -> ${resp.url || 'mock'}`);
        } catch (err) {
          console.error('Error posting scheduled post', p.id, err?.message || err);
        }
      }
    } catch (err) {
      console.error('scheduler error', err);
    }
  });

  console.log('Scheduler started (cron every minute).');
}

export { startScheduler };
