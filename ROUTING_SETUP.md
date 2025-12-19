# IRU APP HUB - Routing Setup

## Dashboard Routing Structure

Your dashboards are now properly routed with dedicated layouts for admin and developer sections.

### Routes Overview

#### Admin Dashboard
- **Base Route:** `/admin`
- **Layout:** `components/Layout for admin/DashboardLayout.tsx`
- **Pages:**
  - `/admin/` or `/admin/overview` → Admin Overview
  - `/admin/apps` → Apps Management
  - `/admin/users` → Users Management
  - `/admin/developers` → Developers Management
  - `/admin/categories` → Categories Management
  - `/admin/analytics` → Analytics
  - `/admin/storage` → Storage

#### Developer Dashboard
- **Base Route:** `/developer`
- **Layout:** `components/Layout for developer/Dashboard.tsx`
- **Pages:**
  - `/developer/` or `/developer/upload` → Upload Apps
  - `/developer/history` → Version History
  - `/developer/stats` → Statistics
  - `/developer/profile` → Profile / Settings

### Features

✅ **Separate Layouts**
- Admin dashboard uses `DashboardLayout` component with Sidebar and Navbar
- Developer dashboard uses custom `Dashboard` layout with Sidebar and Topbar

✅ **Access Control**
- Both dashboards require user login
- Shows restricted access message with login prompt if not authenticated

✅ **Navigation**
- Sidebar components handle navigation between pages
- URLs update automatically when navigating
- Mobile-responsive navigation (hamburger menu on small screens)

✅ **Nested Routing**
- Routes are properly nested under `/admin/*` and `/developer/*`
- Allows for clean URL structures and easy page navigation

### Usage

1. **Accessing Admin Dashboard:**
   - Login first at the homepage
   - Navigate to `/admin` or use admin menu (when implemented in Header/navigation)

2. **Accessing Developer Dashboard:**
   - Login first at the homepage
   - Navigate to `/developer` or use developer menu

3. **Default Pages:**
   - Admin defaults to `/admin/overview`
   - Developer defaults to `/developer/upload`

### Modified Files

- `src/App.tsx` - Added admin and developer routes with nested routing
- `src/components/Layout for admin/DashboardLayout.tsx` - Updated with proper navigation handling
- `src/components/Layout for developer/Dashboard.tsx` - Refactored as layout with Routes

### Next Steps

1. Update Header component to include admin/developer navigation links
2. Implement role-based access control (admin vs developer)
3. Add proper authentication state management
4. Implement all admin page components if not already done
