import { useContext } from 'react'
import { RouterContext } from './routerContext.js'

export function useRouter() {
  const ctx = useContext(RouterContext)
  if (!ctx) {
    throw new Error('useRouter doit être utilisé sous <RouterProvider>.')
  }
  return ctx
}
