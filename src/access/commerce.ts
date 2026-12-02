import type { Access, FieldAccess } from 'payload'

export const isAdmin: Access = ({ req }) => req.user?.collection === 'admins'

export const publicRead: Access = () => true

export const authenticatedUser: Access = ({ req }) => req.user?.collection === 'users'

export const ownDocuments = (ownerField = 'customer'): Access => ({ req }) => {
  if (req.user?.collection === 'admins') return true
  if (req.user?.collection !== 'users') return false
  return { [ownerField]: { equals: req.user.id } }
}

export const serverOwnedField: FieldAccess = ({ req }) =>
  req.user?.collection === 'admins' || req.context?.validatedCheckout === true
