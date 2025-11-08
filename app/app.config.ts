export default defineAppConfig({
  ui: {
    colors: {
      primary: 'zinc',
      neutral: 'neutral',
    },
    footer: {
      slots: {
        // The 'root' slot targets the main container of the footer component.
        root: 'lg:py-0 xl:py-24 border-t-[1px] border-neutral-800',
      }
    },
    card: {
      slots: {
        root: 'rounded-sm'
      }
    }
  },
  footer: {
    credits: `DanBennett.dev`,
    colorMode: true,
    links: [
      {
        'icon': 'i-logos-google-gmail',
        'to': 'email:bennett.daniel@gmail.com',
        'aria-label': 'Email',
        'style': 'color: crimson'
      }, {
        'icon': 'i-logos-github-icon',
        'to': 'https://github.com/drbenn',
        'target': '_blank',
        'aria-label': 'GitHub'
      }, {
        'icon': 'i-logos-linkedin-icon',
        'to': 'https://www.linkedin.com/in/bennettdanielr/',
        'target': '_blank',
        'aria-label': 'LinkedIn',
        'style': 'color: blue'
      }
    ]
  },
})