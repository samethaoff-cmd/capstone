import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'



  it('check footer tag', () => {

    render(<App />)

    const footer = document.querySelector('footer')

expect(footer).not.toBeNull()

  })

 it('check copyright content', () => {

    render(<App />)

   expect(
      screen.getByText(
        'Your copyright content'
      )
    ).toBeInTheDocument()

  })

