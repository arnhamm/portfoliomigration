import { groq } from 'next-sanity'

export const projectsQuery = groq`*[_type == "project"] | order(year desc) {
  _id,
  name,
  slug,
  year,
  roleTitle,
  client,
  summary,
  isFeatured,
  isNDA,
  outcomesShort,
  cardImage,
  heroImage,
  tags,
}`

export const featuredProjectsQuery = groq`*[_type == "project" && isFeatured == true] | order(year desc) [0...3] {
  _id,
  name,
  slug,
  year,
  roleTitle,
  client,
  summary,
  isFeatured,
  cardImage,
  tags,
}`

export const projectBySlugQuery = groq`*[_type == "project" && slug.current == $slug][0] {
  _id,
  name,
  slug,
  year,
  roleTitle,
  client,
  summary,
  isNDA,
  heroImage,
  tags,
  overview,
  problem,
  approach,
  solution,
  outcomes,
  reflection,
  gallery,
  externalLink,
}`
