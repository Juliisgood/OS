import { useState } from "react"



const useCalculator = () => {
    const [display, setDisplay] = useState('0')
    const [firstNumberm, setFirstNumber] = useState<number | null>(null)
    const [operator, setOperator] = useState('')
    const [newNumber, setNewNumber] = useState(false)

    const clear = () => {
        setDisplay('0')
        setFirstNumber(null)
        setOperator('')
        setNewNumber(false)
    }

    const addNumber = (number: string) => {
        if (newNumber || display === 'Error') {
            setDisplay(number === '.' ? '0.' : number)
            setNewNumber(false)
            return
        }

        if (number === '.' && display.includes('.')) return

        setDisplay(display === '0' && number !== '.' ? number : display + number)
    }

    const calculate = (a: number, b: number, op: string) => {
        if (op === '+') return a + b
        if (op === '-') return a - b
        if (op === '×') return a * b
        if (op === '÷') return a / b

        return b
    }

    const chooseOperator = (op: string) => {
        if (display === 'Error') return

        let result = Number(display)

        if (firstNumberm !== null && operator && !newNumber) {
            result = calculate(firstNumberm, result, operator)
        }

        if (!Number.isFinite(result)) {
            clear()
            setDisplay('Error')
            return
        }

        setDisplay(String(result))
        setFirstNumber(result)
        setOperator(op)
        setNewNumber(true)
    }

    const equals = () => {
        if (firstNumberm === null || !operator || newNumber) return

        const result = calculate(firstNumberm, Number(display), operator)

        setDisplay(Number.isFinite(result) ? String(Number(result.toPrecision(12))) : "Error")

        setFirstNumber(null)
        setOperator('')
        setNewNumber(true)
    }


    const backspace = () => {
        if (!newNumber) {
            setDisplay(display.slice(0, -1) || '0')
        }
    }

    const expression = operator ? `${firstNumberm} ${operator} ${newNumber ?  '' : display}` : display

    return {display, addNumber, chooseOperator, equals, clear, backspace, expression}

}


export default useCalculator
