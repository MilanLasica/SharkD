module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,html,mdx}"],
  darkMode: "class",
  theme: {
    screens: {
      sm: '640px',   
      md: '768px',    
      lg: '1024px',   
      xl: '1280px',
      '2xl': '1536px'
    },
    extend: {
      colors: {
        // Primary Colors
        primary: {
          background: "var(--primary-background)",
          foreground: "var(--primary-foreground)",
          dark: "var(--primary-dark)"
        },
        // Secondary Colors
        secondary: {
          background: "var(--secondary-background)",
          foreground: "var(--secondary-foreground)",
          light: "var(--secondary-light)"
        },
        // Accent Colors
        accent: {
          color: "var(--accent-color)",
          foreground: "var(--accent-foreground)",
          success: "var(--accent-success)"
        },
        // Text Colors
        text: {
          primary: "var(--text-primary)",
          secondary: "var(--text-secondary)",
          accent: "var(--text-accent)",
          success: "var(--text-success)"
        },
        // Background Colors
        background: {
          main: "var(--bg-main)",
          card: "var(--bg-card)",
          dark: "var(--bg-dark)",
          primary: "var(--bg-primary)"
        },
        // Component-specific colors
        header: {
          background: "var(--header-bg)",
          text: "var(--header-text)"
        },
        footer: {
          background: "var(--footer-bg)"
        },
        button: {
          primary: "var(--button-bg-primary)",
          accent: "var(--button-bg-accent)",
          textPrimary: "var(--button-text-primary)",
          textSecondary: "var(--button-text-secondary)"
        },
        search: {
          background: "var(--search-bg)"
        },
        input: {
          background: "var(--input-bg)",
          text: "var(--input-text)"
        }
      },
      fontSize: {
        'xs': 'var(--font-size-xs)',
        'sm': 'var(--font-size-sm)',
        'base': 'var(--font-size-base)',
        'lg': 'var(--font-size-lg)',
        'xl': 'var(--font-size-xl)',
        '2xl': 'var(--font-size-2xl)',
        '3xl': 'var(--font-size-3xl)',
        '4xl': 'var(--font-size-4xl)',
        '5xl': 'var(--font-size-5xl)',
        '6xl': 'var(--font-size-6xl)'
      },
      fontWeight: {
        'normal': 'var(--font-weight-normal)',
        'medium': 'var(--font-weight-medium)',
        'bold': 'var(--font-weight-bold)',
        'black': 'var(--font-weight-black)'
      },
      lineHeight: {
        'tight': 'var(--line-height-tight)',
        'normal': 'var(--line-height-normal)',
        'relaxed': 'var(--line-height-relaxed)',
        'loose': 'var(--line-height-loose)',
        'xl': 'var(--line-height-xl)',
        '2xl': 'var(--line-height-2xl)',
        '3xl': 'var(--line-height-3xl)',
        '4xl': 'var(--line-height-4xl)',
        '5xl': 'var(--line-height-5xl)',
        '6xl': 'var(--line-height-6xl)'
      },
      spacing: {
        'xs': 'var(--spacing-xs)',
        'sm': 'var(--spacing-sm)',
        'md': 'var(--spacing-md)',
        'lg': 'var(--spacing-lg)',
        'xl': 'var(--spacing-xl)',
        '2xl': 'var(--spacing-2xl)',
        '3xl': 'var(--spacing-3xl)',
        '4xl': 'var(--spacing-4xl)',
        '5xl': 'var(--spacing-5xl)',
        '6xl': 'var(--spacing-6xl)',
        '7xl': 'var(--spacing-7xl)',
        '8xl': 'var(--spacing-8xl)',
        '9xl': 'var(--spacing-9xl)',
        '10xl': 'var(--spacing-10xl)',
        '11xl': 'var(--spacing-11xl)',
        '12xl': 'var(--spacing-12xl)',
        '13xl': 'var(--spacing-13xl)',
        '14xl': 'var(--spacing-14xl)',
        '15xl': 'var(--spacing-15xl)',
        '16xl': 'var(--spacing-16xl)',
        '17xl': 'var(--spacing-17xl)',
        '18xl': 'var(--spacing-18xl)',
        '19xl': 'var(--spacing-19xl)',
        '20xl': 'var(--spacing-20xl)',
        '21xl': 'var(--spacing-21xl)',
        '22xl': 'var(--spacing-22xl)',
        '23xl': 'var(--spacing-23xl)',
        '24xl': 'var(--spacing-24xl)',
        '25xl': 'var(--spacing-25xl)',
        '26xl': 'var(--spacing-26xl)',
        '27xl': 'var(--spacing-27xl)',
        '28xl': 'var(--spacing-28xl)',
        '29xl': 'var(--spacing-29xl)',
        '30xl': 'var(--spacing-30xl)',
        '31xl': 'var(--spacing-31xl)',
        '32xl': 'var(--spacing-32xl)',
        '33xl': 'var(--spacing-33xl)',
        '34xl': 'var(--spacing-34xl)',
        '35xl': 'var(--spacing-35xl)',
        '36xl': 'var(--spacing-36xl)',
        '37xl': 'var(--spacing-37xl)',
        '38xl': 'var(--spacing-38xl)',
        '39xl': 'var(--spacing-39xl)',
        '40xl': 'var(--spacing-40xl)',
        '41xl': 'var(--spacing-41xl)',
        '42xl': 'var(--spacing-42xl)',
        '43xl': 'var(--spacing-43xl)',
        '44xl': 'var(--spacing-44xl)',
        '45xl': 'var(--spacing-45xl)'
      },
      borderRadius: {
        'sm': 'var(--radius-sm)',
        'md': 'var(--radius-md)',
        'lg': 'var(--radius-lg)',
        'xl': 'var(--radius-xl)',
        '2xl': 'var(--radius-2xl)',
        '3xl': 'var(--radius-3xl)',
        '4xl': 'var(--radius-4xl)',
        '5xl': 'var(--radius-5xl)',
        '6xl': 'var(--radius-6xl)',
        '7xl': 'var(--radius-7xl)',
        '8xl': 'var(--radius-8xl)',
        '9xl': 'var(--radius-9xl)'
      },
      width: {
        'xs': 'var(--width-xs)',
        'sm': 'var(--width-sm)',
        'md': 'var(--width-md)',
        'lg': 'var(--width-lg)',
        'xl': 'var(--width-xl)',
        'logo': 'var(--width-logo)',
        'logo-alt': 'var(--width-logo-alt)',
        'container': 'var(--width-container)',
        'full-custom': 'var(--width-full)'
      }
    }
  },
  plugins: []
};