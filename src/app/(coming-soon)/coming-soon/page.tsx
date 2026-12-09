const APPLICATIONS = [
  {
    text: 'Apply as a nonprofit partner',
    href: 'https://tally.so/r/yP1xNW',
    variant: 'primary',
  },
  {
    text: 'Apply to start a chapter',
    href: 'https://tally.so/r/q4zO69',
    variant: 'secondary',
  },
]

export default function ComingSoonPage() {
  return (
    <main>
      <h1>Hack4Impact</h1>
      <p>
        This website is under construction. In the meantime, nonprofits and
        students can still apply to work with us.
      </p>
      <div className='actions'>
        {APPLICATIONS.map((item) => (
          <a
            key={item.href}
            className={`button ${item.variant}`}
            href={item.href}
            target='_blank'
            rel='noopener noreferrer'
          >
            {item.text}
            <span className='visually-hidden'>(opens in a new tab)</span>
          </a>
        ))}
      </div>
    </main>
  )
}
