// The What's FIRE? icon set, used in place of emoji. One 32 x 32 grid, 2px round strokes in the text colour, and one
// amber piece per icon, the way the logo is a question mark with an amber flame for its dot. Generated from
// domains/whatsfire.com/icons/icons.mjs (build-tsx.mjs): change the drawings there and rebuild, not here.
import type { ReactElement, SVGProps } from 'react'

const A = '#F4A228'

export type IconName =
  | 'fire-basics'
  | 'investing'
  | 'saving'
  | 'retirement'
  | 'tax-strategy'
  | 'healthcare'
  | 'debt'
  | 'side-hustle'
  | 'lean-fire'
  | 'fire'
  | 'fat-fire'
  | 'goal'
  | 'star'
  | 'budget'
  | 'calculator'
  | 'article'

const ICONS: Record<IconName, ReactElement> = {
  'fire-basics': (
    <>
      <path fill={A} stroke="none" d="M16.99 5.7C18.26 8.52 23.06 11.35 23.06 16.43C23.06 20.38 19.95 23.2 16 23.2C12.05 23.2 8.94 20.38 8.94 16.71C8.94 13.89 10.5 12.19 12.19 10.64C12.19 12.47 13.04 13.74 14.45 14.17C13.6 11.2 14.59 8.1 16.99 5.7Z"/>
      <path d="M6.5 23.5 25.5 28M6.5 28 25.5 23.5"/>
    </>
  ),
  'investing': (
    <>
      <path d="M5 5v22h22"/>
      <path d="M9 22l5-6 4 3 4.8-6"/>
      <circle fill={A} stroke="none" cx="25" cy="10.5" r="3.2"/>
    </>
  ),
  'saving': (
    <>
      <path d="M23.6 14.6c-1.7-2.6-4.8-4.1-8.6-4.1-5.6 0-10 3.4-10 8 0 2.6 1.4 4.9 3.6 6.4V28h3.6v-1.8c1 .2 1.9.3 2.8.3s1.9-.1 2.8-.3V28h3.6v-3.1c1.1-.8 2-1.8 2.6-2.9H28v-7.4z"/>
      <path d="M19.2 11.2l1.9-3.4 1.6 4.4M12.5 14h5M23.3 17.6h.01M5 18.2c-1.6 0-2.4-1-2.4-2.3"/>
      <circle fill={A} stroke="none" cx="15" cy="5.4" r="2.9"/>
    </>
  ),
  'retirement': (
    <>
      <path fill={A} stroke="none" d="M8.5 19a7.5 7.5 0 0 1 15 0z"/>
      <path d="M4 19h24M16 5.5v2.5M6.6 9.4l1.8 1.8M25.4 9.4l-1.8 1.8M8 24.5c1.6-1.2 3.4-1.2 5 0s3.4 1.2 5 0 3.4-1.2 5 0"/>
    </>
  ),
  'tax-strategy': (
    <>
      <path d="M19 4H9a2 2 0 0 0-2 2v20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V10z"/>
      <path d="M19 4v6h6M12.5 23.5l7-9.5"/>
      <circle fill={A} stroke="none" cx="12.6" cy="15.4" r="2.1"/>
      <circle fill={A} stroke="none" cx="19.4" cy="22.1" r="2.1"/>
    </>
  ),
  'healthcare': (
    <>
      <path d="M16 4l10 3.6V15c0 6.4-4.3 10.4-10 13-5.7-2.6-10-6.6-10-13V7.6z"/>
      <path fill={A} stroke="none" d="M14.2 10.2h3.6v4h4v3.6h-4v4h-3.6v-4h-4v-3.6h4z"/>
    </>
  ),
  'debt': (
    <>
      <path d="M18.6 8H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h17.5a2 2 0 0 0 2-2v-8.2M3 13.5h16.5M7 20.5h4.5"/>
      <path fill={A} stroke="none" fillRule="evenodd" d="M25.5 2.7a5.3 5.3 0 1 1 0 10.6 5.3 5.3 0 0 1 0-10.6zM22.4 7.1v1.8h6.2V7.1z"/>
    </>
  ),
  'side-hustle': (
    <>
      <path d="M10 11V9a2 2 0 0 1 2-2h3.5a2 2 0 0 1 2 2v2"/>
      <path d="M18.6 11H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h17.5a2 2 0 0 0 2-2v-9.2M3 18.5h21.5"/>
      <path fill={A} stroke="none" fillRule="evenodd" d="M25.5 2.7a5.3 5.3 0 1 1 0 10.6 5.3 5.3 0 0 1 0-10.6zM24.6 4.9v2.2h-2.2v1.8h2.2v2.2h1.8V8.9h2.2V7.1h-2.2V4.9z"/>
    </>
  ),
  'lean-fire': (
    <>
      <path fill={A} stroke="none" d="M16.62 14C17.42 15.77 20.44 17.55 20.44 20.74C20.44 23.23 18.48 25 16 25C13.52 25 11.56 23.23 11.56 20.92C11.56 19.15 12.54 18.08 13.6 17.1C13.6 18.26 14.14 19.06 15.02 19.32C14.49 17.46 15.11 15.51 16.62 14Z"/>
      <path d="M7 28h18"/>
    </>
  ),
  'fire': (
    <>
      <path fill={A} stroke="none" d="M16.9 9C18.06 11.58 22.45 14.16 22.45 18.81C22.45 22.42 19.61 25 16 25C12.39 25 9.55 22.42 9.55 19.06C9.55 16.48 10.97 14.94 12.52 13.52C12.52 15.19 13.29 16.36 14.58 16.74C13.81 14.03 14.71 11.19 16.9 9Z"/>
      <path d="M7 28h18"/>
    </>
  ),
  'fat-fire': (
    <>
      <path fill={A} stroke="none" d="M17.21 3.5C18.77 6.97 24.67 10.44 24.67 16.68C24.67 21.53 20.85 25 16 25C11.15 25 7.33 21.53 7.33 17.02C7.33 13.56 9.24 11.48 11.32 9.57C11.32 11.82 12.36 13.38 14.09 13.9C13.05 10.26 14.27 6.45 17.21 3.5Z"/>
      <path d="M7 28h18"/>
    </>
  ),
  'goal': (
    <>
      <path d="M8 28V4M4.5 28h8"/>
      <path fill={A} stroke="none" d="M9 5h15.5l-4 5.5 4 5.5H9z"/>
    </>
  ),
  'star': (
    <>
      <path fill={A} d="M16 4.6L19.17 12.43L27.6 13.03L21.14 18.47L23.17 26.67L16 22.2L8.83 26.67L10.86 18.47L4.4 13.03L12.83 12.43Z"/>
    </>
  ),
  'budget': (
    <>
      <rect x="8.5" y="3.5" width="15" height="25" rx="3"/>
      <path d="M14.5 24.5h3M12.5 9.5h7M12.5 13.5h4"/>
      <path stroke={A} strokeWidth={2.6} d="M12.5 17.8h7"/>
    </>
  ),
  'calculator': (
    <>
      <rect x="7" y="3.5" width="18" height="25" rx="3"/>
      <rect x="10.5" y="7" width="11" height="5" rx="1"/>
      <path strokeWidth={2.6} d="M11.5 17h.01M16 17h.01M20.5 17h.01M11.5 21.2h.01M16 21.2h.01M11.5 25h.01M16 25h.01"/>
      <rect fill={A} stroke="none" x="18.9" y="19.6" width="3.3" height="6.9" rx="1.65"/>
    </>
  ),
  'article': (
    <>
      <path d="M19 4H9a2 2 0 0 0-2 2v20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V10z"/>
      <path fill={A} stroke="none" d="M19 4v6h6z"/>
      <path d="M11.5 15h9M11.5 19h9M11.5 23h5.5"/>
    </>
  ),
}

type Props = Omit<SVGProps<SVGSVGElement>, 'name'> & { name: IconName }

// Decorative: every icon sits next to a word that says the same thing, so screen readers skip it.
export default function SiteIcon({ name, ...props }: Props) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {ICONS[name]}
    </svg>
  )
}

// Each topic's icon (topic slugs are in lib/utils.ts). The six topics reuse the approved drawings: Accounts gets the
// piggy bank, Early Withdrawals the sunset, Earning More the briefcase. Anything else gets the plain article page.
const TOPIC_ICONS: Record<string, IconName> = {
  'fire-basics': 'fire-basics',
  'investing': 'investing',
  'accounts': 'saving',
  'early-withdrawals': 'retirement',
  'tax-strategy': 'tax-strategy',
  'earning-more': 'side-hustle',
}

export function CategoryIcon({ category, ...props }: Omit<Props, 'name'> & { category: string }) {
  return <SiteIcon name={TOPIC_ICONS[category] ?? 'article'} {...props} />
}
