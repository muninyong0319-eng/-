
class LottoGenerator extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });

        const template = document.createElement('template');
        template.innerHTML = `
            <style>
                .container {
                    background: rgba(255, 255, 255, 0.1);
                    padding: 30px;
                    border-radius: 15px;
                    text-align: center;
                    box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
                    backdrop-filter: blur(5px);
                    -webkit-backdrop-filter: blur(5px);
                    border: 1px solid rgba(255, 255, 255, 0.3);
                }
                h1 {
                    margin-bottom: 20px;
                    font-size: 2em;
                    color: #fff;
                }
                .numbers-container {
                    display: flex;
                    justify-content: center;
                    gap: 10px;
                    margin-bottom: 30px;
                }
                .number {
                    width: 60px;
                    height: 60px;
                    border-radius: 50%;
                    background-color: #fff;
                    color: #333;
                    font-size: 1.5em;
                    font-weight: bold;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    animation: pop-in 0.5s ease-out forwards;
                    opacity: 0;
                }
                @keyframes pop-in {
                    to {
                        opacity: 1;
                        transform: scale(1);
                    }
                    from {
                        opacity: 0;
                        transform: scale(0.5);
                    }
                }
                button {
                    padding: 15px 30px;
                    font-size: 1em;
                    cursor: pointer;
                    border: none;
                    border-radius: 10px;
                    background-color: #ff4081;
                    color: white;
                    box-shadow: 0 0 10px #ff4081, 0 0 20px #ff4081;
                    transition: all 0.3s ease-in-out;
                }
                button:hover {
                    transform: scale(1.05);
                    box-shadow: 0 0 15px #ff4081, 0 0 30px #ff4081;
                }
            </style>
            <div class="container">
                <h1>Lotto Number Generator</h1>
                <div class="numbers-container"></div>
                <button>Generate Numbers</button>
            </div>
        `;

        shadow.appendChild(template.content.cloneNode(true));

        this.numbersContainer = shadow.querySelector('.numbers-container');
        this.generateBtn = shadow.querySelector('button');

        this.generateBtn.addEventListener('click', () => {
            this.displayNumbers(this.generateNumbers());
        });

        this.displayNumbers(this.generateNumbers());
    }

    generateNumbers() {
        const numbers = new Set();
        while (numbers.size < 6) {
            const randomNumber = Math.floor(Math.random() * 45) + 1;
            numbers.add(randomNumber);
        }
        return Array.from(numbers).sort((a, b) => a - b);
    }

    displayNumbers(numbers) {
        this.numbersContainer.innerHTML = '';
        numbers.forEach((number, index) => {
            const numberElement = document.createElement('div');
            numberElement.classList.add('number');
            numberElement.textContent = number;
            numberElement.style.animationDelay = `${index * 100}ms`;

            const color = this.getColorForNumber(number);
            numberElement.style.background = color;
            numberElement.style.color = 'white';

            this.numbersContainer.appendChild(numberElement);
        });
    }

    getColorForNumber(number) {
        if (number <= 10) return '#f44336';
        if (number <= 20) return '#ff9800';
        if (number <= 30) return '#ffc107';
        if (number <= 40) return '#4caf50';
        return '#2196f3';
    }
}

customElements.define('lotto-generator', LottoGenerator);
