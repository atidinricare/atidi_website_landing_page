import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'

async function run() {
  if (!process.env.DATABASE_URI) {
    throw new Error('DATABASE_URI is not set in environment or .env')
  }

  // Use the same registered migrations as production startup. Do not replay the
  // legacy SQL bundle, which republishes drafts and inserts placeholder content.
  const payload = await getPayload({ config, disableOnInit: true })
  try {
    const result = await payload.db.migrate({ shouldPrompt: false })
    console.log('Database migrations completed:', result.migrated)
  } finally {
    await payload.destroy()
  }
}

run().catch((error) => {
  console.error('Database migration failed:', error.message)
  process.exitCode = 1
})
