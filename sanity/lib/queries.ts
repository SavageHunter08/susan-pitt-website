import { groq } from 'next-sanity'

export const allPublicationsQuery = groq`
  *[_type == "publication"] | order(isFeatured desc, year desc)
`

export const featuredPublicationsQuery = groq`
  *[_type == "publication" && isFeatured == true] | order(year desc)
`

export const publicationsByAreaQuery = groq`
  *[_type == "publication" && researchArea == $area] | order(year desc)
`

export const allMediaAppearancesQuery = groq`
  *[_type == "mediaAppearance"] | order(date desc)
`

export const allBlogPostsQuery = groq`
  *[_type == "blogPost"] | order(publishDate desc)
`

export const allAwardsQuery = groq`
  *[_type == "award"] | order(year desc)
`

export const allGrantsQuery = groq`
  *[_type == "grant"] | order(isCurrent desc)
`

export const currentGrantsQuery = groq`
  *[_type == "grant" && isCurrent == true]
`

export const allTeamMembersQuery = groq`
  *[_type == "teamMember"] | order(isCurrent desc)
`

export const currentTeamMembersQuery = groq`
  *[_type == "teamMember" && isCurrent == true]
`

export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0]
`
