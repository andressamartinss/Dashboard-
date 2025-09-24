// db.js - wrapper simples usando Dexie
const db = new Dexie('RealtimeDashboardDB');
db.version(1).stores({
  points: '++id,timestamp,value'
});

async function addDataPoint(value, timestamp = Date.now()) {
  return db.points.add({ timestamp, value });
}

async function getLastNPoints(n = 100) {
  return db.points.orderBy('timestamp').reverse().limit(n).toArray();
}

async function clearPoints() {
  await db.points.clear();
}
