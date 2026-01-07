import {auth} from '../auth'

export default async function UserAvatar() {
  const session = await auth()

  if(!session?.user) return null

  return (
    <div>
      <p>{JSON.stringify(session.user)}</p>
      <img src={session.user.image} alt="User Avatar" className='w-10 y-10'/>
    </div>
  )
}