import { createBrowserRouter, Navigate } from 'react-router-dom'
import { RootRoute } from './RootRoute'
import { ProtectedRoute } from './ProtectedRoute'
import { RoleRoute } from './RoleRoute'
import { LoginPage } from '@/pages/login-page/ui/LoginPage'
import { MainLayout } from '@/pages/main-layout/ui/MainLayout'
import { CatalogLayout, Catalog, ProjectPage } from '@/pages/catalog-layout'
import { MyPlatformPage, ProjectActivitiesLayout } from '@/pages/my-platform'
import { MyProfile } from '@/pages/my-profile'
import { CreateProjectPage } from '@/pages/create-project'
import { NotFoundPage } from '@/pages/not-found-page'
import { SomeoneProfile } from '@/pages/someone-profile'
import {NotificationsPage} from "@/pages/notifications-page";
import { ROUTES } from '@/shared'

export const router = createBrowserRouter([
  {
    element: <RootRoute />,
    children: [
      {
        path: ROUTES.LOGIN,
        element: <LoginPage />
      },
      {
        path: ROUTES.MAIN,
        element: <MainLayout />,
        children: [
          {
            element: <ProtectedRoute />,
            children: [
              {
                index: true,
                element: <MyPlatformPage />
              },
              {
                path: ROUTES.ACTIVITY.BASE,
                element: <ProjectActivitiesLayout />
              },
              {
                path: ROUTES.MANAGE.BASE,
                element: (
                  <RoleRoute roles={["Curator"]} />
                ),
                children: [
                  {
                    index: true,
                    element: <ProjectActivitiesLayout />
                  }
                ]
              },
              {
                path: ROUTES.MODERATION.BASE,
                element: (
                  <RoleRoute roles={["Moderator"]} />
                ),
                children: [
                  {
                    index: true,
                    element: <ProjectActivitiesLayout />
                  }
                ]
              },
              {
                path: ROUTES.PROJECTS.CREATE,
                element: <CreateProjectPage />
              },
              {
                path: ROUTES.PROFILE.BASE,
                element: <MyProfile />
              },
              {
                path: ROUTES.NOTIFICATION.BASE,
                element: <NotificationsPage/>
              }
            ]
          },
          {
            path: ROUTES.PROJECTS.BASE,
            element: <CatalogLayout />,
            children: [
              {
                index: true,
                element: <Navigate to={ROUTES.PROJECTS.RECRUITMENT} replace />
              },
              {
                path: ROUTES.PROJECTS.RECRUITMENT,
                element: <Catalog />
              },
              {
                path: ROUTES.PROJECTS.IN_PROGRESS,
                element: <Catalog />
              },
              {
                path: ROUTES.PROJECTS.PROJECT,
                element: <ProjectPage />
              }
            ]
          },
          {
            path: ROUTES.PROFILE.BY_ID,
            element: <SomeoneProfile />
          }
        ]
      },
      {
        path: '*',
        element: <NotFoundPage />
      }
    ]
  }
])
