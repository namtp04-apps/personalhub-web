import { Spinner } from '@repo/ui'

export const RoutePending = () => {
  return (
    <div className='flex min-h-screen items-center justify-center'>
        <Spinner size='md' className='animate-[spin_1.5s_linear_infinite] motion-reduce:animate-none'/>
    </div>
  )
}
