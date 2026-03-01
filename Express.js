const express = require('express');
const Datastore = require('nedb-promises');

const app = express();
const PORT = 3000;

const db = Datastore.create({
  filename: 'hitFile.json',
  autoload: true
});

const allowedPages = ['index', 'page1', 'page2'];

app.use(express.static('public'));

app.get('/hits/:page', async (req, res) => {
  try {
    const page = req.params.page;

    if (!allowedPages.includes(page)) {
      return res.status(404).json({ error: 'Page not found' });
    }

    const result = await db.update(
      { page },
      { $inc: { hits: 1 } },
      { upsert: true, returnUpdatedDocs: true }
    );

    res.json({ page, hits: result.hits });

  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
