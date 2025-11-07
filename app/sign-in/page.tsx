import SignIn from '@/components/sign-in'
import React from 'react'

function SignInPage() {
  return (
    <main className='flex flex-col justify-center items-center min-h-screen gap-8'>
      <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">Portail administrateur</h1>
        <SignIn/>
    </main>
  )
}

export default SignInPage