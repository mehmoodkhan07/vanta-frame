export type Role = 'owner' | 'admin' | 'editor';

export type Permission =
  | 'portfolio:read'
  | 'portfolio:create'
  | 'portfolio:update'
  | 'portfolio:publish'
  | 'portfolio:delete'
  | 'media:read'
  | 'media:upload'
  | 'media:delete'
  | 'services:read'
  | 'services:manage'
  | 'leads:read'
  | 'leads:update'
  | 'leads:delete'
  | 'testimonials:manage'
  | 'faqs:manage'
  | 'settings:manage'
  | 'users:manage'
  | 'audit:read';

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  owner: [
    'portfolio:read',
    'portfolio:create',
    'portfolio:update',
    'portfolio:publish',
    'portfolio:delete',
    'media:read',
    'media:upload',
    'media:delete',
    'services:read',
    'services:manage',
    'leads:read',
    'leads:update',
    'leads:delete',
    'testimonials:manage',
    'faqs:manage',
    'settings:manage',
    'users:manage',
    'audit:read',
  ],
  admin: [
    'portfolio:read',
    'portfolio:create',
    'portfolio:update',
    'portfolio:publish',
    'portfolio:delete',
    'media:read',
    'media:upload',
    'media:delete',
    'services:read',
    'services:manage',
    'leads:read',
    'leads:update',
    'leads:delete',
    'testimonials:manage',
    'faqs:manage',
    'settings:manage',
    'audit:read',
  ],
  editor: [
    'portfolio:read',
    'portfolio:create',
    'portfolio:update',
    'portfolio:publish',
    'media:read',
    'media:upload',
    'services:read',
    'testimonials:manage',
    'faqs:manage',
  ],
};

export function hasPermission(role: Role, permission: Permission): boolean {
  const permissions = ROLE_PERMISSIONS[role] || [];
  return permissions.includes(permission);
}
