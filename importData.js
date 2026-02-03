const admin = require('firebase-admin');
const XLSX = require('xlsx');
const path = require('path');

// Initialize Firebase Admin
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

async function importData() {
  try {
    console.log('Starting data import...');

    // Read Excel file
    const workbook = XLSX.readFile(path.join(__dirname, 'YouTube_Playlists_Categorized.xlsx'));
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet);

    console.log(`Found ${data.length} rows to import`);

    const batch = db.batch();
    let count = 0;

    for (const row of data) {
      const videoRef = db.collection('videos').doc();
      
      const videoData = {
        subject: row['Subject'] || '',
        chapterTopic: row['Chapter / Topic'] || '',
        contentType: row['Content Type'] || '',
        shortTitle: row['Short Title'] || '',
        playlistLink: row['Playlist Link'] || '',
        videoLink: row['Video Link'] || '',
        createdAt: admin.firestore.FieldValue.serverTimestamp()
      };

      batch.set(videoRef, videoData);
      count++;

      // Firestore batch limit is 500
      if (count % 500 === 0) {
        await batch.commit();
        console.log(`Imported ${count} videos...`);
      }
    }

    // Commit remaining
    await batch.commit();
    console.log(`✅ Successfully imported ${count} videos!`);

  } catch (error) {
    console.error('Error importing data:', error);
  } finally {
    process.exit();
  }
}

importData();
