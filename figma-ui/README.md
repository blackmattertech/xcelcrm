# Figma UI Reference

This folder contains Figma design links and extracted design tokens for the Xcel PFP CRM application.

## Files

- `design-links.json` - All Figma frame links organized by page/component
- `design-tokens.json` - Extracted design tokens (colors, typography, spacing) - *To be generated*

## How to Add Figma Links

### Method 1: Direct Frame Link
1. Open your Figma file
2. Select the frame you want to link
3. Click the **Share** button (top right)
4. Enable "Anyone with the link can view" (or set appropriate permissions)
5. Copy the link
6. Open `design-links.json`
7. Find the corresponding section (e.g., `auth.login`)
8. Paste the link in the `"link"` field

### Method 2: Frame ID Only
If you have the main Figma file link, you can also add just the frame ID:
1. Get the frame link (same as above)
2. Extract the `node-id` parameter from the URL
   - Example: `https://www.figma.com/file/ABC123/Design?node-id=123-456`
   - Frame ID: `123-456`
3. Add it to the `"frameId"` field

## Structure

The `design-links.json` file is organized by:
- **auth** - Authentication pages (Login, Forgot Password)
- **setup** - Setup pages (Company, Profile)
- **dashboard** - Dashboard views for different roles
- **team** - Team management pages
- **leads** - Lead management pages
- **components** - Reusable UI components
- **layout** - Responsive layout variations

## Design Tokens

After adding Figma links, you can extract design tokens using Figma MCP:
- Colors
- Typography
- Spacing
- Shadows
- Borders

These will be stored in `design-tokens.json` for easy reference during development.

## Quick Access

Once links are added, you can:
- Click any link to open the frame in Figma
- Use frame IDs to jump directly to specific frames
- Reference design tokens while coding
- Share links with team members

## Example

```json
{
  "login": {
    "name": "Login Page",
    "link": "https://www.figma.com/file/ABC123/CRM-Design?node-id=123-456",
    "frameId": "123-456",
    "notes": "Email + Password login form"
  }
}
```
