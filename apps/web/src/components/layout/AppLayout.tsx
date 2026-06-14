import { Outlet } from 'react-router-dom'
import { DemoBanner } from '../DemoBanner'
import { SiteHeader } from './SiteHeader'

export function AppLayout() {
  return (
    <>
      <SiteHeader />
      <DemoBanner />
      <Outlet />
    </>
  )
}
