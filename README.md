# Calculadora de IMC - Academia Fitness

Sistema completo para cálculo do Índice de Massa Corporal (IMC) com interface moderna e código orientado a objetos.

## Funcionalidades

- Formulário controlado com validação em tempo real
- Cálculo do IMC baseado na fórmula: peso / (altura²)
- Classificação em 6 categorias (padrão OMS)
- Feedback visual com cores específicas por categoria
- Mensagens personalizadas com recomendações
- Botão para limpar formulário e resultado
- Design responsivo para todos os dispositivos
- Tema claro e profissional

## Estrutura do Projeto

```
calculadora-imc-projeto/
├── index.html       # Estrutura HTML
├── styles.css       # Estilos e tema claro
├── script.js        # Lógica JavaScript (POO)
└── README.md        # Documentação
```

## Como Usar

1. Abra o arquivo `index.html` em qualquer navegador moderno
2. Digite seu peso em quilogramas (ex: 70.5)
3. Digite sua altura em metros (ex: 1.75)
4. Clique no botão "Calcular IMC"
5. Visualize seu resultado com a classificação e recomendação
6. Use o botão "Limpar" para fazer um novo cálculo

## Classificações do IMC

| Faixa de IMC | Classificação       |
|--------------|---------------------|
| Abaixo de 18.5 | Abaixo do Peso    |
| 18.5 - 24.9  | Peso Normal        |
| 25.0 - 29.9  | Sobrepeso          |
| 30.0 - 34.9  | Obesidade Grau I   |
| 35.0 - 39.9  | Obesidade Grau II  |
| Acima de 40.0 | Obesidade Grau III |

## Arquitetura do Código

### Princípios Aplicados

- **Programação Orientada a Objetos (POO)**
- **SOLID Principles**
- **Código Limpo (Clean Code)**
- **Separação de Responsabilidades**

### Classes Implementadas

#### ClassificadorIMC
Responsável pela classificação do IMC em faixas conforme padrão da OMS.

#### CalculadoraIMC
Realiza o cálculo matemático do IMC.

#### ValidadorDados
Valida os dados de entrada (peso e altura).

#### InterfaceIMC
Gerencia toda a interação com o DOM.

#### SistemaIMC
Classe controladora que orquestra todo o fluxo do sistema.

## Tecnologias Utilizadas

- HTML5
- CSS3 (com CSS Variables)
- JavaScript ES6+ (Classes, Arrow Functions, etc)

## Validações Implementadas

- Peso entre 1 e 500 kg
- Altura entre 0.5 e 3 metros
- Verificação de campos vazios
- Verificação de valores numéricos válidos
- Mensagens de erro específicas para cada campo

## Segurança

- Validação de tipos de dados
- Tratamento de erros com try/catch
- Limites mínimos e máximos para entrada
- Sanitização de inputs no HTML

## Compatibilidade

- Chrome (versão 90+)
- Firefox (versão 88+)
- Safari (versão 14+)
- Edge (versão 90+)

## Licença

Este projeto é de uso livre para fins educacionais.

## Autor

Desenvolvido como exemplo de boas práticas em desenvolvimento web.
