'use client'

import { Button } from '@/components/page/reports/ui-components'
import { signIn } from 'next-auth/react'
import React from 'react'

const LoginPage = () => {
  return (
    <div>
      <Button className='text-xl m-10 text-black bg-green-700' onClick={() => signIn('keycloak')}>Login with Keycloak</Button>
    </div>
  )
}

export default LoginPage
