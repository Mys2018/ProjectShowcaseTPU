import {
  getProjectDates,
  isActiveParticipatingProject,
  type ProjectCardData,
} from '@/entities/project'
import type { User } from '@/entities/user'

type ProjectInfo = {
  project: ProjectCardData
  competencyId: string
}

type FilteredProjects = {
  activeProjects: ProjectInfo[]
  archivedProjects: ProjectInfo[]
}

const findCompetenceId = (project: ProjectCardData, studentId: string): string => {
  for (const role of project.roles) {
    if (role.placeUserIds.some(id => String(id) === studentId)) {
      return role.roleTypeId || role.roleId
    }
  }
  return project.roles[0]?.roleTypeId || project.roles[0]?.roleId || ''
}

const getProjectGrade = (studyStartYear: number, openingDate: Date): number => {
  const isAutumnHalf = openingDate.getMonth() > 6
  return openingDate.getFullYear() - studyStartYear + (isAutumnHalf ? 1 : 0)
}

export const getFilteredProjects = (projects: ProjectCardData[], student: Pick<User, 'id' | 'grade'>, grade: number): FilteredProjects => {
  const activeProjects: ProjectInfo[] = []
  const archivedProjects: ProjectInfo[] = []

  const now = new Date()
  const isAutumnHalf = now.getMonth() > 6
  const studyStartYear = student.grade ? now.getFullYear() - student.grade + (isAutumnHalf ? 1 : 2) : null

  projects.forEach(project => {
    // NotImplemented / Completed / Archived / Rejected — не активные.
    if (isActiveParticipatingProject(project)) {
      const competencyId = findCompetenceId(project, student.id)
      activeProjects.push({ project, competencyId })
    } else if (studyStartYear) {
      const { opening } = getProjectDates(project.checkpoints.checkpoints)
      const projectGrade = opening && getProjectGrade(studyStartYear, opening)
      if (projectGrade && grade === projectGrade) {
        const competencyId = findCompetenceId(project, student.id)
        archivedProjects.push({ project, competencyId })
      }
    }
  })

  return { activeProjects, archivedProjects }
}
