import { createClient } from 'next-sanity'
import { projectId, dataset, useCdn } from '../env'

export const client = createClient({
  projectId,
  dataset,
  useCdn,
  apiVersion: '2024-01-01',
})
