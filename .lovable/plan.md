

## Responsiveness and Alignment Fix

Based on the screenshot and code review, here are the issues and fixes needed:

### Issues Identified

1. **Hero Section**: On mobile, the "Open for Projects" badge, heading, description, stats, and CTAs are centered but the profile card is completely hidden — no mobile-friendly alternative. Stats text sizing could be tighter on small screens.

2. **Inconsistent max-width containers**: Some sections use `max-w-7xl`, others `max-w-6xl`, `max-w-5xl` — creates visual misalignment as you scroll.

3. **Padding inconsistency**: Some sections use `px-4 sm:px-6` while others add `lg:px-8`. Need uniform approach.

4. **Skills grid**: 2 columns on mobile with 10 items leaves uneven layout (last row has 1 orphaned item on some breakpoints).

5. **Work section project cards**: Image height `h-40 sm:h-48` may be too short on tablets. Card content padding varies.

6. **Hero stats on small mobile** (< 375px): `text-3xl` stats + `gap-6` can cause overflow.

7. **Mobile hero**: No compact profile info shown at all — should show a minimal name/title inline on mobile.

### Plan

#### 1. Fix HeroSection.tsx — Mobile profile + alignment
- Add a compact mobile profile row (small avatar circle + name + title) visible on `< lg`, hidden on `lg+`
- Reduce stats font size on `xs` screens: `text-2xl sm:text-3xl md:text-4xl lg:text-5xl`
- Reduce stats gap: `gap-4 sm:gap-6 md:gap-10`
- Make CTAs full-width on very small screens, `sm:w-auto` after

#### 2. Standardize container widths across all sections
- Normalize to `max-w-6xl mx-auto` for content sections (About, Services, Process, Skills, Testimonials, Contact, Footer)
- Hero keeps `max-w-7xl` since it's wider by design
- Add consistent `px-4 sm:px-6 lg:px-8` to all sections

#### 3. Fix SkillsSection.tsx grid
- Change grid to `grid-cols-2 sm:grid-cols-3 lg:grid-cols-5` (drop `md:grid-cols-4`) so 10 items always fill rows evenly

#### 4. Fix WorkSection.tsx card responsiveness
- Ensure project image height scales: `h-36 sm:h-44 md:h-48`
- Standardize card padding

#### 5. Fix ServicesSection.tsx container
- Change `max-w-7xl` to `max-w-6xl` for alignment with other sections

#### 6. Minor fixes across sections
- Ensure `ProcessSection`, `TestimonialsSection`, `FAQSection` all use `px-4 sm:px-6 lg:px-8`
- Ensure `ContactSection` container matches others

### Files to Edit
- `src/components/HeroSection.tsx` — mobile profile, stats sizing, CTA alignment
- `src/components/ServicesSection.tsx` — container width
- `src/components/SkillsSection.tsx` — grid columns
- `src/components/WorkSection.tsx` — card image heights
- `src/components/AboutSection.tsx` — padding consistency
- `src/components/ProcessSection.tsx` — padding consistency
- `src/components/TestimonialsSection.tsx` — padding consistency

