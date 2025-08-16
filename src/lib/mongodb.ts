// This approach is taken from https://github.com/vercel/next.js/tree/canary/examples/with-mongodb
import { MongoClient } from "mongodb"

const uri = process.env.MONGODB_URI

if (!uri) {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Invalid/Missing environment variable: "MONGODB_URI"');
  }
}

const options = {}

let client: MongoClient;
let clientPromise: Promise<MongoClient>

if (!uri) {
  // In development, if URI is not set, we can create a dummy client
  // that will not connect but will prevent the app from crashing.
  // This is useful for UI development without a database.
  console.warn('MONGODB_URI environment variable not set. Using a mock client for development.');
  
  // A promise that never resolves, or a mock client could be used.
  // For simplicity, we'll just not initialize the clientPromise here,
  // and handle it in the export.
  const dummyClient = new MongoClient('mongodb://dummy:27017');
  clientPromise = Promise.resolve(dummyClient);

} else if (process.env.NODE_ENV === "development") {
  // In development mode, use a global variable so that the value
  // is preserved across module reloads caused by HMR (Hot Module Replacement).
  let globalWithMongo = global as typeof globalThis & {
    _mongoClientPromise?: Promise<MongoClient>
  }

  if (!globalWithMongo._mongoClientPromise) {
    client = new MongoClient(uri, options)
    globalWithMongo._mongoClientPromise = client.connect()
  }
  clientPromise = globalWithMongo._mongoClientPromise
} else {
  // In production mode, it's best to not use a global variable.
  client = new MongoClient(uri, options)
  clientPromise = client.connect()
}

// Export a module-scoped MongoClient promise. By doing this in a
// separate module, the client can be shared across functions.
export default clientPromise;