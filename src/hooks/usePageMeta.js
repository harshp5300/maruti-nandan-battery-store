import { useEffect } from 'react'
import { setPageMeta } from '../utils/seo'

export function usePageMeta({ title, description, path }) {
  useEffect(() => {
    setPageMeta({ title, description, path })
  }, [title, description, path])
}
