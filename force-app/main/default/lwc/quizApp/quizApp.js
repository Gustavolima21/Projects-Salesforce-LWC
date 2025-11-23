import { LightningElement } from 'lwc';

export default class QuizApp extends LightningElement {
    selected = {};
    isSubmitted = false;
    questions = [
        {
            id:'Questão 1',
            questionText: 'qual das seguintes opções não é um loop',
            options: {
                a: 'for:each',
                b: 'iterator',                
                c: 'if'
            },
            correctOption: 'c'
        },

        {
            id:'Questão 2',
            questionText: 'qual a linguagem usada no banco de dados do salesforce',
            options: {
                a: 'Apex',
                b: 'Javascript',                
                c: 'PHP'
            },
            correctOption: 'a'
        },

        {
            id:'Questão 3',
            questionText: 'a sintaxe do apex se parece com qual linguagem?',
            options: {
                a: 'Java',
                b: 'PHP',                
                c: 'C++'
            },
            correctOption: 'a'
        }
    ];

    correctQuestions = 0;

    get allNotSelected() {
        return !(Object.keys(this.selected).length === this.questions.length);
    }

    get isScoredFull() {
        return `slds-text-heading_large ${this.questions.length === this.correctQuestions ? 
            'slds-text-color_success' : 'slds-text-color_error'}`
    }

    changeHandler(event) {
        const {name, value} = event.target;

        this.selected = {...this.selected, [name]: value}
    };

    submitHandler(event) {
        event.preventDefault()
        let correct = this.questions.filter(item => this.selected[item.id] === item.correctOption);
        this.correctQuestions = correct.length;
        this.isSubmitted = true;
    };

    resetHandler() {
        this.selected = {};
        this.correctQuestions = 0;
    };
}