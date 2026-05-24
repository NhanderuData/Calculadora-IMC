/**
 * Classe responsável pela classificação do IMC
 * Aplicando Princípio da Responsabilidade Única (SRP)
 */
class ClassificadorIMC {
    constructor() {
        // Configuração das faixas de IMC seguindo padrões da OMS
        this.faixas = [
            {
                max: 18.5,
                classificacao: 'Abaixo do Peso',
                classe: 'abaixo-peso',
                descricao: 'Você está abaixo do peso ideal. Recomendamos consultar um nutricionista para avaliar sua alimentação e ganhar massa de forma saudável.'
            },
            {
                min: 18.5,
                max: 24.9,
                classificacao: 'Peso Normal',
                classe: 'normal',
                descricao: 'Parabéns! Seu peso está dentro da faixa ideal. Continue mantendo uma alimentação equilibrada e praticando exercícios regularmente.'
            },
            {
                min: 25,
                max: 29.9,
                classificacao: 'Sobrepeso',
                classe: 'sobrepeso',
                descricao: 'Você está com sobrepeso. Recomendamos ajustar sua alimentação e aumentar a prática de atividades físicas. Nossa academia pode te ajudar!'
            },
            {
                min: 30,
                max: 34.9,
                classificacao: 'Obesidade Grau I',
                classe: 'obesidade-1',
                descricao: 'Obesidade Grau I identificada. É importante buscar orientação médica e nutricional para um programa de emagrecimento saudável.'
            },
            {
                min: 35,
                max: 39.9,
                classificacao: 'Obesidade Grau II',
                classe: 'obesidade-2',
                descricao: 'Obesidade Grau II (severa). Recomendamos fortemente acompanhamento médico especializado e início imediato de tratamento.'
            },
            {
                min: 40,
                classificacao: 'Obesidade Grau III',
                classe: 'obesidade-3',
                descricao: 'Obesidade Grau III (mórbida). É essencial buscar acompanhamento médico imediato para avaliação e tratamento adequado.'
            }
        ];
    }

    /**
     * Classifica o IMC e retorna informações detalhadas
     * @param {number} imc - Valor do IMC calculado
     * @returns {Object} Objeto com classificação, classe CSS e descrição
     */
    classificar(imc) {
        for (let faixa of this.faixas) {
            if (this._imcNaFaixa(imc, faixa)) {
                return {
                    classificacao: faixa.classificacao,
                    classe: faixa.classe,
                    descricao: faixa.descricao
                };
            }
        }
        
        // Fallback caso não encontre classificação (não deveria acontecer)
        return this.faixas[this.faixas.length - 1];
    }

    /**
     * Verifica se o IMC está dentro de uma faixa específica
     * @private
     */
    _imcNaFaixa(imc, faixa) {
        const dentroDoMinimo = !faixa.min || imc >= faixa.min;
        const dentroDoMaximo = !faixa.max || imc < faixa.max;
        return dentroDoMinimo && dentroDoMaximo;
    }
}

/**
 * Classe responsável pelo cálculo do IMC
 * Aplicando SRP - apenas calcula, não classifica
 */
class CalculadoraIMC {
    /**
     * Calcula o IMC baseado no peso e altura
     * @param {number} peso - Peso em quilogramas
     * @param {number} altura - Altura em metros
     * @returns {number} Valor do IMC com 1 casa decimal
     */
    calcular(peso, altura) {
        if (altura <= 0 || peso <= 0) {
            throw new Error('Peso e altura devem ser maiores que zero');
        }
        
        const imc = peso / (altura * altura);
        return parseFloat(imc.toFixed(1));
    }
}

/**
 * Classe responsável pela validação dos dados
 * Aplicando SRP - apenas valida
 */
class ValidadorDados {
    /**
     * Valida peso informado
     * @param {number} peso - Peso a ser validado
     * @returns {Object} Objeto com status de validação e mensagem
     */
    validarPeso(peso) {
        if (!peso || isNaN(peso)) {
            return { valido: false, mensagem: 'Por favor, insira um peso válido' };
        }
        
        if (peso < 1 || peso > 500) {
            return { valido: false, mensagem: 'Peso deve estar entre 1 e 500 kg' };
        }
        
        return { valido: true };
    }

    /**
     * Valida altura informada
     * @param {number} altura - Altura a ser validada
     * @returns {Object} Objeto com status de validação e mensagem
     */
    validarAltura(altura) {
        if (!altura || isNaN(altura)) {
            return { valido: false, mensagem: 'Por favor, insira uma altura válida' };
        }
        
        if (altura < 0.5 || altura > 3) {
            return { valido: false, mensagem: 'Altura deve estar entre 0.5 e 3 metros' };
        }
        
        return { valido: true };
    }
}

/**
 * Classe responsável pela interface do usuário
 * Aplicando SRP - apenas manipula a UI
 */
class InterfaceIMC {
    constructor() {
        this.elementos = {
            form: document.getElementById('formImc'),
            peso: document.getElementById('peso'),
            altura: document.getElementById('altura'),
            btnLimpar: document.getElementById('btnLimpar'),
            resultadoContainer: document.getElementById('resultadoContainer'),
            imcValor: document.getElementById('imcValor'),
            imcClassificacao: document.getElementById('imcClassificacao'),
            imcDescricao: document.getElementById('imcDescricao'),
            erroPeso: document.getElementById('erroPeso'),
            erroAltura: document.getElementById('erroAltura')
        };
    }

    /**
     * Obtém os valores dos campos
     * @returns {Object} Objeto com peso e altura
     */
    obterValores() {
        return {
            peso: parseFloat(this.elementos.peso.value),
            altura: parseFloat(this.elementos.altura.value)
        };
    }

    /**
     * Exibe erro de validação
     * @param {string} campo - Campo com erro ('peso' ou 'altura')
     * @param {string} mensagem - Mensagem de erro
     */
    exibirErro(campo, mensagem) {
        const elementoErro = campo === 'peso' ? this.elementos.erroPeso : this.elementos.erroAltura;
        elementoErro.textContent = mensagem;
        elementoErro.classList.add('ativo');
    }

    /**
     * Limpa mensagens de erro
     */
    limparErros() {
        this.elementos.erroPeso.classList.remove('ativo');
        this.elementos.erroAltura.classList.remove('ativo');
    }

    /**
     * Exibe o resultado do cálculo
     * @param {number} imc - Valor do IMC
     * @param {Object} classificacao - Dados da classificação
     */
    exibirResultado(imc, classificacao) {
        // Remove classes anteriores
        this.elementos.resultadoContainer.className = 'resultado-container ativo';
        
        // Adiciona classe da classificação atual
        this.elementos.resultadoContainer.classList.add(classificacao.classe);
        
        // Atualiza conteúdo
        this.elementos.imcValor.textContent = imc.toFixed(1);
        this.elementos.imcClassificacao.textContent = classificacao.classificacao;
        this.elementos.imcDescricao.textContent = classificacao.descricao;
    }

    /**
     * Limpa todos os campos e resultado
     */
    limpar() {
        this.elementos.form.reset();
        this.elementos.resultadoContainer.classList.remove('ativo');
        this.limparErros();
        this.elementos.peso.focus();
    }
}

/**
 * Classe principal que coordena todo o sistema
 * Aplicando padrão Controller/Facade
 */
class SistemaIMC {
    constructor() {
        // Instancia todas as dependências
        this.calculadora = new CalculadoraIMC();
        this.classificador = new ClassificadorIMC();
        this.validador = new ValidadorDados();
        this.interface = new InterfaceIMC();
        
        this._inicializarEventos();
    }

    /**
     * Inicializa os event listeners
     * @private
     */
    _inicializarEventos() {
        this.interface.elementos.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.processar();
        });

        this.interface.elementos.btnLimpar.addEventListener('click', () => {
            this.interface.limpar();
        });

        // Limpa erros quando usuário começa a digitar
        this.interface.elementos.peso.addEventListener('input', () => {
            this.interface.limparErros();
        });

        this.interface.elementos.altura.addEventListener('input', () => {
            this.interface.limparErros();
        });
    }

    /**
     * Processa o cálculo do IMC
     * Método principal que orquestra todo o fluxo
     */
    processar() {
        try {
            // 1. Limpa erros anteriores
            this.interface.limparErros();

            // 2. Obtém valores dos campos
            const { peso, altura } = this.interface.obterValores();

            // 3. Valida peso
            const validacaoPeso = this.validador.validarPeso(peso);
            if (!validacaoPeso.valido) {
                this.interface.exibirErro('peso', validacaoPeso.mensagem);
                return;
            }

            // 4. Valida altura
            const validacaoAltura = this.validador.validarAltura(altura);
            if (!validacaoAltura.valido) {
                this.interface.exibirErro('altura', validacaoAltura.mensagem);
                return;
            }

            // 5. Calcula IMC
            const imc = this.calculadora.calcular(peso, altura);

            // 6. Classifica resultado
            const classificacao = this.classificador.classificar(imc);

            // 7. Exibe resultado
            this.interface.exibirResultado(imc, classificacao);

        } catch (erro) {
            console.error('Erro ao processar IMC:', erro);
            alert('Ocorreu um erro ao calcular o IMC. Por favor, tente novamente.');
        }
    }
}

// Inicializa o sistema quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    new SistemaIMC();
});
