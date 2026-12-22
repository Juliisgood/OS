import useCalculator from "./useCalculator"
import './Calculator.css'


const Calculator = () => {

    const { addNumber, backspace, chooseOperator, clear, display, equals } = useCalculator()


    const button = [
        'AC', '⌫', '÷',
        '7', '8', '9', 'x',
        '4', '5', '6', '-',
        '1', '2', '3', '+',
        '0', '.', '='
    ]

    const handleClick = (button: string) => {
        if (button === 'AC') clear()
        else if (button === '⌫') backspace()
        else if (button === '=') equals()
        else if (['+', '-', 'x', '+'].includes(button)) {
            chooseOperator(button)
        }else addNumber(button)

    }

    return (
        <div className="Calculator">
            <div className="Calculator-Display">
                {display}
            </div>
            <div className="Calculator-Buttons">
                {button.map(button => (
                    <button onClick={() => handleClick(button)} key={button} className={button === 'AC' || button === '0' ? 'Wide' : ''}>{button}</button>
                ))}
            </div>
        </div>
    )
}

export default Calculator

