import { useEffect, useState } from 'react'
import './App.css'
import { ThemeProvider } from './context/ThemeContext'
import ThemeBtn from './components/ThemeBtn'
import CardUi from './components/CardUi'

function App() {
  const [themeMode, setThemeMode] = useState("light")

  const darkTheme = () => {
    setThemeMode("dark")
  }

  const lightTheme = () => {
    setThemeMode("light")
  }

  useEffect(() => {
    document.documentElement.classList.remove("dark", "light");
    document.documentElement.classList.add(themeMode);
  }, [themeMode]);
  
  return (
    <>
      <ThemeProvider value={{themeMode, darkTheme, lightTheme}}>
        <div className='p-4 min-h-screen flex flex-col items-center justify-center gap-4 bg-gray-200 dark:bg-gray-600'>
        <h1 className='text-red-500 dark:text-white font-bold underline'>Hello World</h1>

        <ThemeBtn />
        <CardUi />
        </div>
        
      </ThemeProvider>
    </>
  )
}

export default App
