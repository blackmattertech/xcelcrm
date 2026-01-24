# Figma Design Extraction Guide

## Login Page Design - Desktop

**Figma Link:** https://www.figma.com/design/oBIxTiUIv9YbfdsfFdIzig/XCEL-PPF?node-id=235-1691&m=dev

## How to Extract Design Tokens from Figma

### Step 1: Open Figma in Dev Mode
1. Open the Figma link above
2. Click the "Dev Mode" toggle in the top toolbar
3. Select the Login Page frame (node-id: 235-1691)

### Step 2: Extract Colors
1. Select any element (background, button, text)
2. In the right panel, check the **Fill** or **Text** color
3. Note the hex code (e.g., #3b82f6)
4. Update `design-tokens.json` → `colors` section

**Common elements to check:**
- Background color
- Primary button color
- Text colors (heading, body, labels)
- Border colors
- Error/alert colors

### Step 3: Extract Typography
1. Select text elements
2. In the right panel, check:
   - **Font family** (e.g., Inter, Roboto)
   - **Font size** (e.g., 16px, 24px)
   - **Font weight** (e.g., 400, 600, 700)
   - **Line height** (e.g., 1.5, 24px)
3. Update `design-tokens.json` → `typography` section

**Text elements to check:**
- Page title ("Welcome Back")
- Subtitle/description
- Form labels
- Input placeholder text
- Button text

### Step 4: Extract Spacing
1. Select elements and check spacing between them
2. Use the **Spacing** tool or check **Auto Layout** settings
3. Note padding and margin values
4. Update `design-tokens.json` → `spacing` section

**Spacing to check:**
- Card padding
- Gap between form fields
- Margin around logo
- Button padding

### Step 5: Extract Border Radius
1. Select rounded elements (buttons, inputs, cards)
2. Check **Corner radius** in the right panel
3. Update `design-tokens.json` → `borders.radius` section

### Step 6: Extract Shadows
1. Select elements with shadows (cards, buttons)
2. Check **Effects** → **Drop shadow** in the right panel
3. Note: blur, offset, color, opacity
4. Update `design-tokens.json` → `shadows` section

## Current Implementation

The login page has been implemented with a modern, professional design. To match your Figma design exactly:

1. **Update Colors:**
   - Edit `tailwind.config.js` → `theme.extend.colors`
   - Or update CSS variables in `src/index.css`

2. **Update Typography:**
   - Edit `tailwind.config.js` → `theme.extend.fontFamily`
   - Update font sizes in the Login component

3. **Update Spacing:**
   - Adjust padding/margin classes in `Login.jsx`
   - Update gap values between elements

4. **Update Border Radius:**
   - Change `rounded-lg`, `rounded-xl` classes to match Figma

5. **Update Shadows:**
   - Modify `shadow-lg`, `shadow-md` classes
   - Or add custom shadows in `tailwind.config.js`

## Quick Reference

After extracting tokens from Figma, update these files:
- `figma-ui/design-tokens.json` - Store extracted values
- `tailwind.config.js` - Apply to Tailwind config
- `src/pages/auth/Login.jsx` - Update component classes
- `src/index.css` - Add custom styles if needed

## Example Extraction

```json
{
  "colors": {
    "primary": {
      "500": "#3b82f6",  // From Figma button
      "600": "#2563eb"   // From Figma button hover
    },
    "background": "#ffffff",  // From Figma canvas
    "text": {
      "primary": "#111827",   // From Figma heading
      "secondary": "#6b7280"   // From Figma description
    }
  },
  "typography": {
    "heading": {
      "fontSize": "32px",
      "fontWeight": 700,
      "lineHeight": 1.2
    }
  }
}
```
