import React, { useEffect } from 'react'
import { ToolItem } from '@/types/tool'
import { useHistory } from '@/context/HistoryContext'
import { ToolHeader } from '@/components/common/ToolHeader'

interface ToolWrapperPageProps {
  tool: ToolItem
  securityNotice?: string
  children: React.ReactNode
}

export const ToolWrapperPage: React.FC<ToolWrapperPageProps> = ({
  tool,
  securityNotice,
  children,
}) => {
  const { addRecent } = useHistory()

  useEffect(() => {
    addRecent(tool.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [tool.id, addRecent])

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <ToolHeader tool={tool} securityNotice={securityNotice} />
      <div className="space-y-6">{children}</div>
    </div>
  )
}
