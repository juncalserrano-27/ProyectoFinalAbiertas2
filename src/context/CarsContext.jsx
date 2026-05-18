import { createContext, useContext, useState, useEffect } from 'react'
import { initialCars } from '../data/initialCars'

const CarsContext = createContext(null)

export const CarsProvider = ({ children }) => {
  const [cars, setCars] = useState(() => {
    try {
      const stored = localStorage.getItem('autoelite_cars')
      return stored ? JSON.parse(stored) : initialCars
    } catch {
      return initialCars
    }
  })

  useEffect(() => {
    localStorage.setItem('autoelite_cars', JSON.stringify(cars))
  }, [cars])

  const addCar = (carData) => {
    const newCar = { ...carData, id: Date.now() }
    setCars((prev) => [...prev, newCar])
  }

  const updateCar = (id, carData) => {
    setCars((prev) =>
      prev.map((car) => (car.id === Number(id) ? { ...carData, id: Number(id) } : car))
    )
  }

  const deleteCar = (id) => {
    setCars((prev) => prev.filter((car) => car.id !== id))
  }

  return (
    <CarsContext.Provider value={{ cars, addCar, updateCar, deleteCar }}>
      {children}
    </CarsContext.Provider>
  )
}

export const useCars = () => {
  const context = useContext(CarsContext)
  if (!context) throw new Error('useCars must be used within CarsProvider')
  return context
}
