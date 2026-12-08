import clsx from 'clsx'
import styles from './LikeProjectButton.module.css'
import LikeIcon from '../assets/like.svg?react'
import { useToggleLikeProject } from '../api/mutations'
import type { MouseEventHandler } from 'react'

interface LikeProjectButtonProps {
  projectId: string
  liked: boolean
  className?: string
  onClick?: MouseEventHandler<HTMLButtonElement>
}

export function LikeProjectButton({ projectId, liked, className, onClick }: LikeProjectButtonProps) {
  const { mutate: toggleLikeProject, isPending } = useToggleLikeProject(liked)
  return (
    <button
      type='button'
      aria-label={liked ? 'Убрать из избранного' : 'Добавить в избранное'}
      aria-pressed={liked}
      className={clsx(styles.button, liked && styles.active, className)}
      disabled={isPending}
      onClick={e => {
        // Двойной клик до ре-рендера дважды слал like (мутация выбирается из
        // пропа liked) — блокируем кнопку, пока запрос в полёте.
        if (isPending) return
        toggleLikeProject(projectId)
        onClick?.(e)
      }}
    >
      <LikeIcon className={styles.like} />
    </button>
  )
}
