# Design System Documentation

## 1. Overview & Creative North Star: "The Terminal Aperture"
This design system is a high-fidelity tribute to the evolution of the machine interface. It transitions away from the "friendly" consumer web toward a "Terminal Aperture"—a sophisticated, high-tech window into raw data and digital precision. 

The Creative North Star is **The Sentient Console**. We are not building a standard website; we are designing a high-end command center. We move beyond "glitch" as a gimmick and use it as a deliberate editorial tool to represent speed and data-processing power. The experience breaks the "template" look by utilizing intentional asymmetry, bracketed framing, and a rigid 0px border-radius scale that feels architectural and uncompromising.

## 2. Colors: The Void and The Pulse
The palette is rooted in a "Pure Black" ethos, utilizing a hierarchy of dark neutrals to create depth without relying on traditional lighting.

*   **Primary (Matrix Green):** Use `primary` (#ebffe2) and `primary_fixed_dim` (#00e639) for critical data and success states. This is the pulse of the system.
*   **Secondary (Electric Cyan):** Use `secondary_fixed` (#00fbfb) for interactive navigation and secondary actions. It represents the "cool" logic of the machine.
*   **Tertiary (Neon Magenta):** Use `tertiary_fixed_dim` (#ffabf3) sparingly for "glitch" highlights, errors, or high-energy warnings.

### The "No-Line" Rule
Standard 1px solid borders are strictly prohibited for sectioning content. Boundaries must be defined through:
1.  **Background Shifts:** Contrast a `surface_container_lowest` (#0e0e0e) section against the `surface` (#131313) background.
2.  **Dashed/Dotted Accents:** Use `outline_variant` (#3b4b37) but only in dashed or dotted patterns to mimic technical schematics.
3.  **Negative Space:** Use large gaps in the grid to separate logic blocks.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical "data planes." 
*   **Deepest Layer:** `surface_container_lowest` (#0e0e0e) for the main canvas.
*   **Active Modules:** `surface_container` (#1f1f1f) for cards or grouped content.
*   **High-Priority Overlays:** `surface_container_highest` (#353535) for modals or "floating" terminal windows.

### Signature Textures
To avoid a flat "vector" look, apply a subtle CSS scanline overlay (a repeating linear gradient of 2px height with 5% opacity) over `surface_bright` sections. For CTAs, use a subtle gradient transitioning from `primary_fixed_dim` to `on_primary_container` to give the green a "glowing phosphor" soul.

## 3. Typography: Monospaced Authority
The system utilizes **Space Grotesk** across all scales, but it must be styled to evoke the precision of monospaced type (JetBrains Mono/Fira Code vibes).

*   **Display & Headline Scales:** These are the "System Status" headers. Use `display-lg` (3.5rem) with `-0.05em` letter-spacing to make it feel dense and intentional.
*   **Label & Body Scales:** Use `label-md` (0.75rem) for metadata. This should often be all-caps with `0.1em` letter-spacing to mimic console output.
*   **Visual Hierarchy:** Pair a massive `display-sm` headline with a tiny `label-sm` metadata tag immediately above it. This "Power vs. Detail" contrast is the hallmark of the editorial high-tech look.

## 4. Elevation & Depth: Tonal Layering
Traditional drop shadows are replaced with **Tonal Layering** and **Atmospheric Glitch**.

*   **The Layering Principle:** Depth is achieved by stacking. A `surface_container_high` card sitting on a `surface` background creates a natural, sharp lift. 
*   **Ambient Shadows:** If a floating effect is required (e.g., a critical modal), use a wide, 0-opacity-to-10% shadow using the `surface_tint` color (#00e639). This creates a "glow" rather than a "shadow."
*   **The "Ghost Border" Fallback:** For interactive inputs, use the `outline_variant` at 20% opacity. It should feel like a faint ghost of a container, not a heavy box.
*   **Bracket Framing:** Instead of full borders, use L-shaped corner brackets at the four corners of a container using the `secondary` (#ffffff) token.

## 5. Components

### Buttons
*   **Primary:** Solid `primary_container` (#00ff41) background with `on_primary` (#003907) text. **Style:** 0px radius. Add a 1px dashed `outline` for a "technical" feel.
*   **Secondary (Bracketed):** No background. Text is `secondary_fixed_dim`. Format: `[ ACTION_VALUE ]`. On hover, the brackets should "glitch" or shift 2px horizontally.
*   **Tertiary:** `label-md` text only, with a `tertiary` (#fff7f9) underline that is also dashed.

### Input Fields
*   **Structure:** No four-sided boxes. Use a single bottom border (`outline_variant`, dashed).
*   **Focus State:** The bottom border turns solid `secondary_fixed` (#00fbfb), and a subtle CRT flicker effect is applied to the text cursor.

### Chips
*   **Selection:** Small rectangular blocks. Use `surface_variant` for unselected and `primary_fixed` for selected.
*   **Glitch State:** When a chip is active, add a 1px offset "ghost" of the text in `tertiary` at 30% opacity.

### Cards & Lists
*   **Forbid Divider Lines:** Use `surface_container_low` for the list item background and `surface_container_lowest` for the gap between them.
*   **The "Data Stream" List:** For lists, use `label-sm` for timestamps on the left, followed by the main content, creating a columnar "log file" appearance.

### Specialized Component: The Terminal Header
Every major section should be introduced with a "Terminal Header": A `headline-sm` title accompanied by a `label-sm` version number (e.g., v1.0.4) and a horizontal dashed line that extends to the edge of the viewport.

## 6. Do's and Don'ts

### Do:
*   **Embrace Asymmetry:** Let a column on the left be 30% wide and the right be 70%. Balance is achieved through visual weight, not perfect centering.
*   **Use Mono-Spacing for Numbers:** Any numerical data (prices, dates, percentages) must use the `label` scales to ensure alignment.
*   **Intentional "Glitch":** Use `tertiary` colors for hover states to create a "system interference" feel.

### Don't:
*   **No Rounded Corners:** Every `borderRadius` token must be `0px`. Roundness suggests "organic/soft," which contradicts the digital precision of this system.
*   **No Generic Icons:** Avoid rounded, "bubbly" icons. Use sharp-edged, high-stroke-weight icons or, better yet, use keyboard characters (e.g., `>`, `_`, `//`, `[ ]`) to represent actions.
*   **No Solid Heavy Borders:** Never use 100% opaque, 1px solid white or grey borders. They break the "Terminal Aperture" illusion.