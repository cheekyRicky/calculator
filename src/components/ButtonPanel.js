import Button from "react-bootstrap/Button";

export default function ButtonPanel ( {onClick} ) {
    const buttons = [
        { id: 'clear', value: 'C', label: 'AC', area: 'clear' },
        { id: 'divide', value: '/', label: '/' , area: 'divide' },
        { id: 'multiply', value: '*', label: 'x', area: 'multiply' },
        { id: 'subtract', value: '-', label: '-', area: 'subtract' },
        
        { id: 'seven', value: '7', label: '7', area: 'seven' },
        { id: 'eight', value: '8', label: '8', area: 'eight' },
        { id: 'nine', value: '9', label: '9', area: 'nine' },
        { id: 'add', value: '+', label: '+', area: 'add' },
        
        { id: 'four', value: '4', label: '4', area: 'four' },
        { id: 'five', value: '5', label: '5', area: 'five' },
        { id: 'six', value: '6', label: '6', area: 'six' },
        { id: 'equals', value: '=', label: '=', area: 'equals' },
        
        { id: 'one', value: '1', label: '1', area: 'one' },
        { id: 'two', value: '2', label: '2', area: 'two' },
        { id: 'three', value: '3', label: '3', area: 'three' },
        
        { id: 'zero', value: '0', label: '0', area: 'zero' },
        { id: 'decimal', value: '.', label: '.', area: 'decimal' },
    ];

    return (
        <div className="button-panel">
            {buttons.map((btn) => (
                <Button 
                    key={btn.id}
                    id={btn.id}
                    className={`calc-btn btn-area-${btn.area}`}
                    style={{ gridArea: btn.area }}
                    onClick={() => onClick(btn.value)}
                >
                    {btn.label}
                </Button>
            ))}
        </div>
    );
}