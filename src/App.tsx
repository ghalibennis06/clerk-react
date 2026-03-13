import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignOutButton,
  useUser,
} from '@clerk/clerk-react'
import './App.css'

function App() {
  const { user } = useUser()

  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <SignedOut>
        <h1>Welcome</h1>
        <p style={{ marginBottom: '1rem', color: '#666' }}>Sign in to continue.</p>
        <SignInButton mode="modal">
          <button style={{ padding: '0.5rem 1.5rem', cursor: 'pointer' }}>
            Sign In
          </button>
        </SignInButton>
      </SignedOut>

      <SignedIn>
        <h1>Hello, {user?.firstName ?? user?.username ?? 'there'} 👋</h1>
        <p style={{ margin: '1rem 0', color: '#555' }}>
          You are signed in as <strong>{user?.primaryEmailAddress?.emailAddress}</strong>.
        </p>
        <SignOutButton>
          <button style={{ padding: '0.5rem 1.5rem', cursor: 'pointer' }}>
            Sign Out
          </button>
        </SignOutButton>
      </SignedIn>
    </div>
  )
}

export default App
