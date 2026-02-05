import React from 'react'
import { useTheme } from '../context/ThemeContext'

const ThemeBtn = () => {

    const {themeMode, lightTheme, darkTheme} = useTheme()

    const handleTheme = () => {
        if(themeMode === "light") {
            darkTheme()
        } else {
            lightTheme()
        }
    }

  return (
    <>
    
    <button onClick={handleTheme} className={`p-2 border rounded-md ${themeMode === "light" ? "bg-gray-200 text-gray-800 border-gray-800 " : "bg-gray-800 text-gray-200 border-gray-200 "}`}>
        {themeMode}
    </button>
    </>
  )
}

export default ThemeBtn