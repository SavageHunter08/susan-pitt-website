import publication from './schemas/publication'
import mediaAppearance from './schemas/mediaAppearance'
import blogPost from './schemas/blogPost'
import award from './schemas/award'
import grant from './schemas/grant'
import teamMember from './schemas/teamMember'
import siteSettings from './schemas/siteSettings'

export const schema = {
  types: [
    publication,
    mediaAppearance,
    blogPost,
    award,
    grant,
    teamMember,
    siteSettings,
  ],
}
