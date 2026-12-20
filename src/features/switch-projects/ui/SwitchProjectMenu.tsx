import clsx from 'clsx'
import { ROUTES } from '@/shared/config'
import { RouterTabs, type TabItem } from '@/shared/ui/router-tabs'
import styles from './SwitchProjectMenu.module.css'

const PROJECT_TABS: TabItem[] = [
  { label: 'В наборе', to: ROUTES.PROJECTS.RECRUITMENT },
  { label: 'В работе', to: ROUTES.PROJECTS.IN_PROGRESS }
]

interface SwitchProjectMenuProps {
  className?: string
}

export const SwitchProjectMenu = ({ className }: SwitchProjectMenuProps) => {
  return (
    <nav className={clsx(styles.nav, className)} aria-label="Раздел каталога проектов">
      <RouterTabs items={PROJECT_TABS} className={styles.tabs} />
    </nav>
  )
}