import type { Access, CollectionConfig } from 'payload'
import { parseWorkspace } from '../lib/approvals'

const ownAccount: Access = ({ req }) => req.user?.collection === 'users'
  ? { id: { equals: req.user.id } }
  : false

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: { hidden: true, useAsTitle: 'name' },
  access: { create: ({ req }) => !req.user, read: ownAccount, update: ownAccount, delete: () => false, admin: () => false },
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: 70 },
    {
      name: 'workspace',
      type: 'json',
      access: { create: () => false, update: ({ req }) => req.user?.collection === 'users' },
      validate: value => value == null || Boolean(parseWorkspace(value)) || 'Invalid approval tracker.',
    },
  ],
}
